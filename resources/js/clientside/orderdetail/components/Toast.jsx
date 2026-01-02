import React from 'react';

const Toast = () => (
    <div id="toast" className="fixed top-24 right-4 md:right-8 z-[100] transform translate-x-full transition-transform duration-300 pointer-events-none">
        <div className="bg-brand-gray border border-white/10 px-6 py-4 shadow-2xl flex items-center gap-4 min-w-[300px]">
            <div id="toast-icon" className="w-2 h-2 rounded-full bg-white" />
            <div>
                <h4 id="toast-title" className="text-sm font-serif italic text-white">
                    Notification
                </h4>
                <p id="toast-msg" className="text-xs text-gray-400 mt-1">
                    Message here
                </p>
            </div>
        </div>
    </div>
);

export default Toast;
