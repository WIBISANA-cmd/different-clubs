import React from 'react';

const ProductsSection = ({
    filteredProducts,
    activeFilter,
    setActiveFilter,
    activeSort,
    setActiveSort,
    onAddToCart,
    onOpenModal,
}) => {
    const filterButtonClass = (value) => {
        const base = 'filter-btn px-4 py-2 border text-xs font-bold uppercase rounded-full transition';
        if (activeFilter === value) {
            return `${base} bg-white text-black border-white`;
        }
        return `${base} border-neutral-700 text-neutral-400 hover:text-white`;
    };

    return (
        <section id="products" className="py-24 bg-brand-dark min-h-screen">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 reveal">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-2">Latest Drop</h2>
                        <p className="text-neutral-500">Season 04: Industrial Silence</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
                        <div className="flex gap-2 overflow-x-auto pb-2 hide-scroll">
                            <button className={filterButtonClass('all')} onClick={() => setActiveFilter('all')} data-filter="all">
                                All
                            </button>
                            <button className={filterButtonClass('new')} onClick={() => setActiveFilter('new')} data-filter="new">
                                New
                            </button>
                            <button className={filterButtonClass('sale')} onClick={() => setActiveFilter('sale')} data-filter="sale">
                                Sale
                            </button>
                        </div>
                        <div className="relative group">
                            <select
                                className="appearance-none bg-transparent border border-neutral-700 text-white px-4 py-2 pr-8 text-xs font-bold uppercase rounded-full focus:outline-none cursor-pointer"
                                value={activeSort}
                                onChange={(event) => setActiveSort(event.target.value)}
                            >
                                <option value="popular">Sort: Popular</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                            </select>
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor">
                                    <path d="M1 1L5 5L9 1" strokeWidth="1.5" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
                    {filteredProducts.map((product, index) => (
                        <div key={product.id} className="group relative cursor-pointer reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                            <div className="relative overflow-hidden aspect-[3/4] bg-neutral-900 mb-4 border border-transparent group-hover:border-neutral-700 transition duration-300">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-700"
                                />
                                {product.label && (
                                    <span className="absolute top-2 left-2 bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
                                        {product.label}
                                    </span>
                                )}

                                <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition duration-300 flex">
                                    <button
                                        onClick={() => onAddToCart(product)}
                                        className="flex-1 bg-white text-black py-3 text-xs font-bold uppercase hover:bg-neutral-200 transition"
                                    >
                                        Add
                                    </button>
                                    <button
                                        onClick={() => onOpenModal(product)}
                                        className="flex-1 bg-black/90 backdrop-blur text-white py-3 text-xs font-bold uppercase hover:bg-black transition border-t border-neutral-800"
                                    >
                                        View
                                    </button>
                                </div>

                                <button className="absolute top-2 right-2 text-white opacity-0 group-hover:opacity-100 transition hover:text-red-500" aria-label="Favorite">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-sm uppercase group-hover:underline decoration-1 underline-offset-4">{product.name}</h3>
                                    <span className="text-sm text-neutral-400">${product.price}</span>
                                </div>
                                <p className="text-xs text-neutral-500 mt-1 capitalize">{product.category} Collection</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;
