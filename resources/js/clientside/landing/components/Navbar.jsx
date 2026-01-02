import React from 'react';

const Navbar = ({ onMenuToggle }) => (
    <nav
        id="navbar"
        className="fixed top-0 w-full z-40 transition-all duration-300 py-6 px-6 md:px-12 flex justify-between items-center mix-blend-difference"
    >
        <a href="#" className="text-xl font-serif italic font-bold tracking-tighter hover:text-gray-300 transition-colors">
            DifferentClubs
        </a>

        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium">
            <a href="#about" className="hover:line-through decoration-1 underline-offset-4 transition-all magnet-btn">
                Manifesto
            </a>
            <a href="#lookbook-section" className="hover:line-through decoration-1 underline-offset-4 transition-all magnet-btn">
                Lookbook
            </a>
            <a href="/shop" className="hover:line-through decoration-1 underline-offset-4 transition-all magnet-btn">
                Shop
            </a>
            <a href="#community" className="hover:line-through decoration-1 underline-offset-4 transition-all magnet-btn">
                Join
            </a>
        </div>

        <button id="menu-btn" className="md:hidden text-sm uppercase magnet-btn" onClick={onMenuToggle}>
            Menu
        </button>
    </nav>
);

export default Navbar;
