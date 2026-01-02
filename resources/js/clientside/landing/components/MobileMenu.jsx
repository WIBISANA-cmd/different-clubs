import React from 'react';

const MobileMenu = ({ isOpen, onClose }) => (
    <div
        className={`fixed inset-0 bg-black/95 text-white z-[90] flex flex-col items-center justify-center gap-8 transition-opacity duration-300 md:hidden ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
    >
        <button className="absolute top-6 right-6 text-xs uppercase tracking-widest" onClick={onClose}>
            Close
        </button>
        <a href="#about" className="text-2xl font-serif italic" onClick={onClose}>
            Manifesto
        </a>
        <a href="#lookbook-section" className="text-2xl font-serif italic" onClick={onClose}>
            Lookbook
        </a>
        <a href="/shop" className="text-2xl font-serif italic" onClick={onClose}>
            Shop
        </a>
        <a href="#community" className="text-2xl font-serif italic" onClick={onClose}>
            Join
        </a>
    </div>
);

export default MobileMenu;
