import React from 'react';
import { products } from '../data';

const ProductsSection = () => (
    <section id="products" className="py-32 px-6 md:px-12 min-h-screen bg-brand-black">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-6">
                <h2 className="text-4xl md:text-5xl font-serif italic">Archive</h2>

                <div className="flex flex-wrap gap-4 mt-8 md:mt-0" id="product-filters">
                    <button
                        className="filter-btn text-xs uppercase tracking-widest hover:text-white text-white transition-colors"
                        data-filter="all"
                    >
                        [ All ]
                    </button>
                    <button
                        className="filter-btn text-xs uppercase tracking-widest hover:text-white text-gray-500 transition-colors"
                        data-filter="outer"
                    >
                        [ Outerwear ]
                    </button>
                    <button
                        className="filter-btn text-xs uppercase tracking-widest hover:text-white text-gray-500 transition-colors"
                        data-filter="tops"
                    >
                        [ Tops ]
                    </button>
                    <button
                        className="filter-btn text-xs uppercase tracking-widest hover:text-white text-gray-500 transition-colors"
                        data-filter="acc"
                    >
                        [ Acc ]
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card group" data-category={product.category}>
                        <div className="aspect-[3/4] bg-[#111] border border-white/5 relative overflow-hidden mb-4">
                            <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-transparent opacity-80 z-10" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                                <button className="px-6 py-2 bg-white text-black text-xs uppercase tracking-widest hover:bg-gray-200">View</button>
                            </div>
                            <div className={`w-full h-full ${product.cardClass} group-hover:scale-105 transition-transform duration-700`} />
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-serif italic">{product.name}</h3>
                                <p className="text-xs text-gray-500 mt-1">{product.description}</p>
                            </div>
                            <span className="text-sm">{product.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default ProductsSection;
