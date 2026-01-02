import React from 'react';

const QuickViewModal = ({ product, onClose, onAddToCart }) => {
    if (!product) return null;

    return (
        <div className="fixed inset-0 z-[100]">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-4xl bg-neutral-900 border border-neutral-800 shadow-2xl animate-fade-in-up flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
                <button className="absolute top-4 right-4 z-10 text-white hover:text-gray-400 p-2 bg-black/50 rounded-full" onClick={onClose}>
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="w-full md:w-1/2 h-64 md:h-auto bg-neutral-800 relative">
                    <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover grayscale" />
                </div>

                <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                    {product.label && (
                        <span className="text-xs font-bold bg-white text-black px-2 py-1 uppercase tracking-wider mb-4 inline-block">
                            {product.label}
                        </span>
                    )}
                    <h2 className="text-3xl font-display font-bold mb-2">{product.name}</h2>
                    <p className="text-xl text-neutral-300 mb-6">${product.price}</p>
                    <p className="text-neutral-400 text-sm mb-8 leading-relaxed">{product.desc}</p>

                    <div className="mb-8">
                        <p className="text-xs uppercase font-bold mb-3 text-neutral-500">Select Size</p>
                        <div className="flex gap-2">
                            <button className="w-10 h-10 border border-neutral-700 hover:border-white flex items-center justify-center text-sm transition">S</button>
                            <button className="w-10 h-10 border border-white bg-white text-black flex items-center justify-center text-sm transition">M</button>
                            <button className="w-10 h-10 border border-neutral-700 hover:border-white flex items-center justify-center text-sm transition">L</button>
                            <button className="w-10 h-10 border border-neutral-700 hover:border-white flex items-center justify-center text-sm transition">XL</button>
                        </div>
                    </div>

                    <button
                        className="w-full bg-white text-black py-4 font-bold uppercase tracking-widest hover:bg-neutral-300 transition flex items-center justify-center gap-2"
                        onClick={() => onAddToCart(product)}
                    >
                        <span>Add to Cart</span>
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;
