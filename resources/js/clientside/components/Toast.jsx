import React from 'react';

const Toast = ({ visible, message }) => (
    <div
        className={`fixed bottom-6 right-6 bg-white text-black px-6 py-4 transform transition-transform duration-300 z-[110] flex items-center gap-4 shadow-lg border-l-4 border-neutral-800 ${
            visible ? 'translate-y-0' : 'translate-y-24'
        }`}
    >
        <svg width="20" height="20" className="text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
        <div>
            <h4 className="font-bold text-sm uppercase">Added to Cart</h4>
            <p className="text-xs text-neutral-600">{message}</p>
        </div>
    </div>
);

export default Toast;
