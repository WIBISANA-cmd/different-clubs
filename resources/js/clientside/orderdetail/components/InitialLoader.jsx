import React from 'react';

const InitialLoader = ({ visible }) => (
    <div
        id="initial-loader"
        className={`fixed inset-0 z-[200] bg-brand-black flex flex-col items-center justify-center transition-opacity duration-500 ${
            visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
        <h1 className="font-serif italic text-2xl mb-4 tracking-widest animate-pulse">DifferentClubs</h1>
        <div className="w-32 h-[1px] bg-gray-800 overflow-hidden relative">
            <div className="absolute top-0 left-0 h-full w-full bg-white origin-left animate-shimmer" />
        </div>
    </div>
);

export default InitialLoader;
