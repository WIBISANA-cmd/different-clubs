import React from 'react';

const Loader = () => (
    <div id="loader" className="fixed inset-0 z-[100] bg-brand-black flex items-center justify-center">
        <div className="flex flex-col items-center">
            <div className="text-xs uppercase tracking-[0.5em] mb-4">Loading Collection</div>
            <div className="w-48 h-[1px] bg-gray-800 relative overflow-hidden">
                <div id="loader-bar" className="absolute top-0 left-0 h-full w-0 bg-white" />
            </div>
        </div>
    </div>
);

export default Loader;
