import React from 'react';

const MobileMenu = ({ isOpen, onClose }) => (
    <div
        className={`fixed inset-0 bg-black z-50 transform transition-transform duration-300 flex flex-col justify-center items-center gap-8 lg:hidden ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
    >
        <button className="absolute top-6 right-6 text-white" onClick={onClose} aria-label="Close menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
        <a href="#products" className="text-3xl font-display font-bold hover:text-neutral-400" onClick={onClose}>
            NEW ARRIVALS
        </a>
        <a href="#categories" className="text-3xl font-display font-bold hover:text-neutral-400" onClick={onClose}>
            COLLECTIONS
        </a>
        <a href="#lookbook" className="text-3xl font-display font-bold hover:text-neutral-400" onClick={onClose}>
            LOOKBOOK
        </a>
        <a href="#footer" className="text-3xl font-display font-bold hover:text-neutral-400" onClick={onClose}>
            ABOUT
        </a>
    </div>
);

export default MobileMenu;
