import React from 'react';

const Header = () => (
    <header
        className="fixed top-0 w-full z-50 bg-brand-black/80 backdrop-blur-md border-b border-white/5 transition-all duration-300"
        id="header"
    >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-8">
                <a href="/" className="text-xl font-serif italic font-bold tracking-tighter hover:opacity-80 transition-opacity">
                    DifferentClubs
                </a>

                <nav className="hidden md:flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest">
                    <a href="/shop" className="hover:text-white transition-colors">
                        Shop
                    </a>
                    <span>/</span>
                    <a href="/shop" className="hover:text-white transition-colors">
                        Cart
                    </a>
                    <span>/</span>
                    <span className="text-white">Order Detail</span>
                </nav>
            </div>

            <div className="flex items-center gap-4 md:gap-8">
                <div className="text-right hidden sm:block">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">Order ID</div>
                    <div className="text-xs font-mono text-white">DC-2026-00041</div>
                </div>
                <div className="px-3 py-1 bg-yellow-900/20 border border-yellow-700/50 text-yellow-500 text-[10px] uppercase tracking-widest rounded-full">
                    Pending Payment
                </div>
                <a
                    href="/shop"
                    className="hidden md:block text-xs uppercase tracking-widest border-b border-transparent hover:border-white transition-all pb-0.5"
                >
                    Back to Shop
                </a>
            </div>
        </div>
    </header>
);

export default Header;
