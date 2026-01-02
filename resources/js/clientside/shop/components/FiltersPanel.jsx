import React from 'react';
import { categories, sizes } from '../data';

const FiltersPanel = ({
    isOpen,
    onClose,
    selectedCategories,
    onToggleCategory,
    maxPrice,
    onPriceChange,
    selectedSizes,
    onToggleSize,
    inStockOnly,
    onToggleStock,
    onClear,
    statsText,
}) => (
    <aside
        id="filter-panel"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-dark transform transition-transform duration-300 md:translate-x-0 md:static md:w-64 md:block md:bg-transparent border-r border-white/5 md:border-none overflow-y-auto hide-scroll p-6 md:pt-8 md:pl-6 md:h-[calc(100vh-80px)] md:sticky md:top-20 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
    >
        <div className="flex justify-between items-center md:hidden mb-6">
            <h3 className="font-serif italic text-xl">Filters</h3>
            <button onClick={onClose} className="text-gray-400">
                &times;
            </button>
        </div>

        <div className="md:hidden mb-6 pb-6 border-b border-white/10">
            <div className="text-xs text-gray-400 uppercase tracking-widest">{statsText}</div>
        </div>

        <div className="mb-8">
            <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-4">Category</h4>
            <div className="space-y-2" id="filter-category">
                {categories.map((category) => (
                    <label
                        key={category}
                        className="flex items-center gap-3 text-sm text-gray-300 hover:text-white cursor-pointer group"
                    >
                        <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() => onToggleCategory(category)}
                            className="appearance-none w-3 h-3 border border-gray-600 checked:bg-white checked:border-white transition-colors"
                        />
                        <span className="group-hover:translate-x-1 transition-transform">{category}</span>
                    </label>
                ))}
            </div>
        </div>

        <div className="mb-8">
            <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-4">Max Price</h4>
            <input
                type="range"
                min="0"
                max="2000000"
                step="50000"
                value={maxPrice}
                onChange={(event) => onPriceChange(Number(event.target.value))}
                className="w-full bg-transparent appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
                <span>Rp 0</span>
                <span id="price-label">&lt; Rp {maxPrice.toLocaleString('id-ID')}</span>
            </div>
        </div>

        <div className="mb-8">
            <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-4">Size</h4>
            <div className="flex flex-wrap gap-2" id="filter-size">
                {sizes.map((size) => (
                    <button
                        key={size}
                        type="button"
                        onClick={() => onToggleSize(size)}
                        className={`size-btn border border-white/20 px-3 py-1 text-xs hover:border-white transition-colors ${
                            selectedSizes.includes(size) ? 'bg-white text-black' : ''
                        }`}
                        data-value={size}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>

        <div className="mb-8 border-t border-white/10 pt-6">
            <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-300">In Stock Only</span>
                <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(event) => onToggleStock(event.target.checked)}
                    className="appearance-none w-8 h-4 bg-gray-800 rounded-full relative checked:bg-white transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-gray-400 after:w-2 after:h-2 after:rounded-full after:transition-transform checked:after:translate-x-4 checked:after:bg-black"
                />
            </label>
        </div>

        <button
            onClick={onClear}
            className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
        >
            Clear All Filters
        </button>
    </aside>
);

export default FiltersPanel;
