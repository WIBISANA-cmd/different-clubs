import React from 'react';

const ProductGrid = ({
    products,
    view,
    onOpenQuickView,
    onAddToCart,
    loading,
}) => {
    if (loading) {
        return (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-12">
                {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="animate-pulse">
                        <div className="aspect-[3/4] bg-gray-900 mb-4 skeleton-shimmer" />
                        <div className="h-4 bg-gray-900 w-3/4 mb-2" />
                        <div className="h-3 bg-gray-900 w-1/4" />
                    </div>
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return <div className="col-span-full text-center py-20 text-gray-500">No products found matching your criteria.</div>;
    }

    return (
        <div
            id="product-grid"
            className={`grid gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-12 min-h-[50vh] ${
                view === 'list' ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'
            }`}
        >
            {products.map((product) => {
                const isSoldOut = !product.inStock;
                const badge = isSoldOut ? 'Sold Out' : product.isNew ? 'New Arrival' : '';
                const badgeClass = isSoldOut ? 'bg-red-900 text-red-100' : 'bg-white text-black';

                return (
                    <div
                        key={product.id}
                        className="product-card group relative opacity-0 translate-y-8"
                        data-id={product.id}
                    >
                        <div
                            className="relative aspect-[3/4] overflow-hidden bg-gray-900 border border-white/5 mb-4 gradient-mesh cursor-pointer"
                            onClick={() => onOpenQuickView(product)}
                        >
                            {badge && (
                                <div className={`absolute top-2 left-2 z-20 text-[10px] uppercase font-bold px-2 py-1 ${badgeClass}`}>
                                    {badge}
                                </div>
                            )}

                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />

                            <div className="absolute bottom-0 left-0 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 flex flex-col">
                                <button
                                    className="bg-white text-black text-xs uppercase font-bold py-3 hover:bg-gray-200"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        if (!isSoldOut) {
                                            onAddToCart(product, 'M');
                                        }
                                    }}
                                >
                                    {isSoldOut ? 'Unavailable' : 'Add to Cart (M)'}
                                </button>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards] pointer-events-none" />
                        </div>

                        <div className="flex justify-between items-start">
                            <div>
                                <h3
                                    className="font-serif italic text-lg leading-tight group-hover:text-white/80 transition-colors cursor-pointer"
                                    onClick={() => onOpenQuickView(product)}
                                >
                                    {product.name}
                                </h3>
                                <p className="text-xs text-gray-500 mt-1">{product.category}</p>
                            </div>
                            <span className="text-sm font-medium tabular-nums">
                                {new Intl.NumberFormat('id-ID', {
                                    style: 'currency',
                                    currency: 'IDR',
                                    maximumFractionDigits: 0,
                                }).format(product.price)}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ProductGrid;
