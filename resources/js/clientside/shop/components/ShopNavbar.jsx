import React from 'react';
import ScrollProgress from './ScrollProgress';

const ShopNavbar = ({ onToggleFilters, onToggleCart, cartCount, onSearch, onToggleView }) => (
    <nav className="fixed top-0 w-full z-40 bg-brand-black/80 backdrop-blur-md border-b border-white/5 transition-all" id="navbar">
        <ScrollProgress />
        <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4 md:hidden">
                <button onClick={onToggleFilters} className="text-gray-400 hover:text-white" aria-label="Filters">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M3 6h18M7 12h10M10 18h4" />
                    </svg>
                </button>
            </div>

            <a href="/" className="text-xl font-serif italic font-bold tracking-tighter">
                DifferentClubs
            </a>

            <div className="flex items-center gap-4 md:gap-6">
                <div className="hidden md:flex items-center border-b border-white/20 focus-within:border-white transition-colors">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent py-1 text-sm focus:outline-none w-32 focus:w-48 transition-all placeholder-gray-600"
                        onChange={(event) => onSearch(event.target.value)}
                    />
                    <svg width="14" height="14" className="text-gray-400" fill="none" stroke="currentColor">
                        <circle cx="6" cy="6" r="5" />
                        <path d="M12 12L9.5 9.5" />
                    </svg>
                </div>

                <button onClick={onToggleView} className="hidden md:block text-gray-400 hover:text-white" title="Toggle View">
                    <svg id="view-icon" width="18" height="18" fill="none" stroke="currentColor">
                        <rect x="2" y="2" width="6" height="6" />
                        <rect x="10" y="2" width="6" height="6" />
                        <rect x="2" y="10" width="6" height="6" />
                        <rect x="10" y="10" width="6" height="6" />
                    </svg>
                </button>

                <button onClick={onToggleCart} className="relative text-white hover:text-gray-300">
                    <span className="uppercase text-xs tracking-widest mr-1">Cart</span>
                    <span
                        id="cart-badge"
                        className={`absolute -top-2 -right-2 bg-white text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold transition-opacity ${
                            cartCount > 0 ? 'opacity-100' : 'opacity-0'
                        }`}
                    >
                        {cartCount}
                    </span>
                </button>
            </div>
        </div>
    </nav>
);

export default ShopNavbar;
