import React, { forwardRef } from 'react';

const MembershipModal = forwardRef(({ onClose, isOpen, modalBoxRef, onDialogClick }, ref) => (
    <dialog
        id="modal"
        ref={ref}
        onClick={onDialogClick}
        className={`bg-transparent p-0 w-full h-full max-w-none max-h-none fixed inset-0 z-[1000] backdrop:bg-black/80 backdrop:backdrop-blur-sm ${
            isOpen ? 'flex' : 'hidden'
        } items-center justify-center`}
    >
        <div
            id="modal-box"
            ref={modalBoxRef}
            className="bg-brand-gray border border-white/10 p-8 md:p-12 w-full max-w-lg relative shadow-2xl transform scale-95 opacity-0 transition-all duration-300"
        >
            <button id="close-modal" className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl" onClick={onClose}>
                &times;
            </button>
            <h2 className="text-2xl font-serif italic mb-2">Join the Club</h2>
            <p className="text-sm text-gray-400 mb-6">Enter your details to begin the initiation process.</p>
            <form method="dialog" className="space-y-4">
                <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-black/50 border border-white/10 p-3 text-white focus:outline-none focus:border-white/50"
                />
                <button className="w-full py-3 bg-white text-black text-xs uppercase tracking-widest hover:bg-gray-200">
                    Submit Application
                </button>
            </form>
        </div>
    </dialog>
));

MembershipModal.displayName = 'MembershipModal';

export default MembershipModal;
