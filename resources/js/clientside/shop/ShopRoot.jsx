import React, { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CartDrawer from './components/CartDrawer';
import FiltersPanel from './components/FiltersPanel';
import NoiseOverlay from './components/NoiseOverlay';
import ProductGrid from './components/ProductGrid';
import QuickViewModal from './components/QuickViewModal';
import ShopHeader from './components/ShopHeader';
import ShopLoader from './components/ShopLoader';
import ShopNavbar from './components/ShopNavbar';
import { generateProducts } from './data';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'dc_cart';

const formatIDR = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const ShopRoot = () => {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('newest');
    const [view, setView] = useState('grid');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [maxPrice, setMaxPrice] = useState(2000000);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

    useEffect(() => {
        document.body.className = 'bg-brand-black text-brand-light overflow-x-hidden';
        return () => {
            document.body.className = '';
        };
    }, []);

    useEffect(() => {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) setCart(parsed);
            } catch (error) {
                console.warn('Failed to parse cart');
            }
        }
    }, []);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setProducts(generateProducts());
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const handler = () => {
            const scroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (scroll / height) * 100 : 0;
            const bar = document.getElementById('scroll-progress');
            if (!bar) return;
            bar.style.width = `${scrolled}%`;
            bar.style.opacity = scrolled > 1 ? 1 : 0;
        };

        window.addEventListener('scroll', handler);
        handler();
        return () => window.removeEventListener('scroll', handler);
    }, []);

    useEffect(() => {
        if (loading) return;
        gsap.to('.product-card', {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power2.out',
            overwrite: 'auto',
        });

        const cards = document.querySelectorAll('.product-card');
        const handlers = [];

        cards.forEach((card) => {
            if (window.matchMedia('(hover: hover)').matches) {
                const onMove = (event) => {
                    const img = card.querySelector('.gradient-mesh');
                    if (!img) return;
                    const rect = img.getBoundingClientRect();
                    const x = event.clientX - rect.left;
                    const y = event.clientY - rect.top;
                    const xPct = (x / rect.width - 0.5) * 10;
                    const yPct = (y / rect.height - 0.5) * -10;

                    gsap.to(img, { rotationY: xPct, rotationX: yPct, scale: 1.02, duration: 0.4 });
                };
                const onLeave = () => {
                    const img = card.querySelector('.gradient-mesh');
                    if (!img) return;
                    gsap.to(img, { rotationY: 0, rotationX: 0, scale: 1, duration: 0.4 });
                };
                card.addEventListener('mousemove', onMove);
                card.addEventListener('mouseleave', onLeave);
                handlers.push({ card, onMove, onLeave });
            }
        });

        return () => {
            handlers.forEach(({ card, onMove, onLeave }) => {
                card.removeEventListener('mousemove', onMove);
                card.removeEventListener('mouseleave', onLeave);
            });
        };
    }, [loading, view, products]);

    const filtered = useMemo(() => {
        return products.filter((product) => {
            const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
            const matchSize = selectedSizes.length === 0 || product.sizes.some((size) => selectedSizes.includes(size));
            const matchPrice = product.price <= maxPrice;
            const matchStock = !inStockOnly || product.inStock;
            const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
            return matchCategory && matchSize && matchPrice && matchStock && matchSearch;
        });
    }, [products, selectedCategories, selectedSizes, maxPrice, inStockOnly, search]);

    const sortedProducts = useMemo(() => {
        const list = [...filtered];
        if (sort === 'price-asc') return list.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') return list.sort((a, b) => b.price - a.price);
        return list.sort((a, b) => b.id - a.id);
    }, [filtered, sort]);

    const statsText = useMemo(() => {
        if (sortedProducts.length === 0) return '0 Items';
        const prices = sortedProducts.map((product) => product.price);
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        return `${sortedProducts.length} Items • ${formatIDR(min)} - ${formatIDR(max)}`;
    }, [sortedProducts]);

    const cartSubtotal = useMemo(
        () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
        [cart]
    );

    const handleToggleCategory = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
        );
    };

    const handleToggleSize = (size) => {
        setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]));
    };

    const clearFilters = () => {
        setSelectedCategories([]);
        setSelectedSizes([]);
        setMaxPrice(2000000);
        setInStockOnly(false);
        setSearch('');
    };

    const addToCart = (product, size, qty = 1) => {
        if (!product || !product.inStock) return;
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id && item.size === size);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id && item.size === size ? { ...item, qty: item.qty + qty } : item
                );
            }
            return [...prev, { ...product, size, qty }];
        });
        setCartOpen(true);
    };

    const removeFromCart = (id, size) => {
        setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
    };

    const updateCartQty = (id, size, change) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === id && item.size === size) {
                    return { ...item, qty: Math.max(1, item.qty + change) };
                }
                return item;
            })
        );
    };

    return (
        <div className="bg-brand-black text-brand-light overflow-x-hidden selection:bg-white selection:text-black">
            <NoiseOverlay />
            <ShopLoader visible={loading} />
            <ShopNavbar
                onToggleFilters={() => setFilterPanelOpen((prev) => !prev)}
                onToggleCart={() => setCartOpen(true)}
                cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
                onSearch={setSearch}
                onToggleView={() => setView((prev) => (prev === 'grid' ? 'list' : 'grid'))}
            />

            <main className="pt-20 min-h-screen flex flex-col md:flex-row">
                <FiltersPanel
                    isOpen={filterPanelOpen}
                    onClose={() => setFilterPanelOpen(false)}
                    selectedCategories={selectedCategories}
                    onToggleCategory={handleToggleCategory}
                    maxPrice={maxPrice}
                    onPriceChange={setMaxPrice}
                    selectedSizes={selectedSizes}
                    onToggleSize={handleToggleSize}
                    inStockOnly={inStockOnly}
                    onToggleStock={setInStockOnly}
                    onClear={clearFilters}
                    statsText={`Showing ${sortedProducts.length} products`}
                />

                <div className="flex-1 px-4 md:px-8 pb-20 w-full max-w-screen-2xl mx-auto">
                    <ShopHeader statsText={statsText} sort={sort} onSortChange={setSort} />
                    <ProductGrid
                        products={sortedProducts}
                        view={view}
                        onOpenQuickView={setQuickViewProduct}
                        onAddToCart={addToCart}
                        loading={loading}
                    />
                </div>

                <div
                    id="filter-backdrop"
                    onClick={() => setFilterPanelOpen(false)}
                    className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity ${
                        filterPanelOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                />
            </main>

            <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} onAddToCart={addToCart} />

            <CartDrawer
                isOpen={cartOpen}
                items={cart}
                subtotal={cartSubtotal}
                onClose={() => setCartOpen(false)}
                onRemove={removeFromCart}
                onUpdateQty={updateCartQty}
            />
        </div>
    );
};

export default ShopRoot;
