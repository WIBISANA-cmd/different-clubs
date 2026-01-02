import React from 'react';

const ShopHeader = ({ statsText, sort, onSortChange }) => (
    <div className="py-8 md:py-12 flex flex-col md:flex-row justify-between items-end md:items-center border-b border-white/5 mb-8 gap-4">
        <div>
            <h1 className="text-4xl md:text-5xl font-serif italic mb-2">Shop</h1>
            <p className="text-gray-400 text-sm">Monochrome essentials, curated drops.</p>
        </div>
        <div className="flex flex-col items-end gap-4">
            <div className="text-xs font-mono text-gray-500 text-right">{statsText}</div>
            <div className="relative">
                <select
                    value={sort}
                    onChange={(event) => onSortChange(event.target.value)}
                    className="appearance-none bg-transparent text-xs uppercase tracking-widest border border-white/20 px-4 py-2 pr-8 focus:outline-none focus:border-white cursor-pointer"
                >
                    <option value="newest" className="bg-black">
                        Newest Arrivals
                    </option>
                    <option value="price-asc" className="bg-black">
                        Price: Low to High
                    </option>
                    <option value="price-desc" className="bg-black">
                        Price: High to Low
                    </option>
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-[8px]">▼</div>
            </div>
        </div>
    </div>
);

export default ShopHeader;
