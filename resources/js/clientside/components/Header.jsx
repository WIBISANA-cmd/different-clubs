import React from 'react';

const Header = ({ cartCount, cartPulse, onMenuOpen, onCartOpen }) => (
    <header id="navbar" className="fixed top-[32px] w-full z-40 transition-all duration-300 py-6 border-b border-transparent">
        <div className="container mx-auto px-6 flex justify-between items-center">
            <button className="lg:hidden text-white hover:text-gray-400 transition" onClick={onMenuOpen} aria-label="Open menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            <a href="#" className="text-2xl font-display font-bold tracking-tighter uppercase relative group">
                DifferentClubs
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>

            <nav className="hidden lg:flex gap-8 font-sans text-sm tracking-wide">
                <a href="#products" className="text-neutral-400 hover:text-white transition">
                    NEW
                </a>
                <a href="#products" className="text-neutral-400 hover:text-white transition">
                    SHOP
                </a>
                <a href="#categories" className="text-neutral-400 hover:text-white transition">
                    COLLECTIONS
                </a>
                <a href="#lookbook" className="text-neutral-400 hover:text-white transition">
                    LOOKBOOK
                </a>
                <a href="#footer" className="text-neutral-400 hover:text-white transition">
                    ABOUT
                </a>
            </nav>

            <div className="flex items-center gap-6">
                <button className="text-white hover:text-gray-400 transition" aria-label="Search">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
                <button className="text-white hover:text-gray-400 transition relative" aria-label="Cart" onClick={onCartOpen}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                    </svg>
                    <span
                        className={[
                            'absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center transition-opacity',
                            cartCount === 0 ? 'opacity-0' : 'opacity-100',
                            cartPulse ? 'animate-bounce' : '',
                        ].join(' ')}
                    >
                        {cartCount}
                    </span>
                </button>
            </div>
        </div>
    </header>
);

export default Header;
