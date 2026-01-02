import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const formatIDR = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const SuccessModal = ({ open, paymentMethod, total, onClose }) => {
    const dialogRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        if (!open) return;
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) {
            dialog.showModal();
        }
        if (contentRef.current) {
            gsap.to(contentRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.2)' });
        }
    }, [open]);

    const handleClose = () => {
        if (!contentRef.current) {
            onClose();
            return;
        }
        gsap.to(contentRef.current, {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            onComplete: () => {
                dialogRef.current?.close();
                onClose();
            },
        });
    };

    if (!open) return null;

    return (
        <dialog
            ref={dialogRef}
            className="bg-transparent p-0 w-full h-full max-w-none max-h-none fixed inset-0 z-[1000] backdrop:bg-black/90 backdrop:backdrop-blur-sm open:flex items-center justify-center"
            onClick={(event) => {
                if (event.target === dialogRef.current) handleClose();
            }}
        >
            <div
                ref={contentRef}
                id="modal-content"
                className="bg-brand-gray border border-white/10 p-8 md:p-12 w-full max-w-lg relative shadow-2xl transform scale-95 opacity-0 transition-all duration-500 flex flex-col items-center text-center"
            >
                <div className="w-16 h-16 border border-white rounded-full flex items-center justify-center mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                <h2 className="text-3xl font-serif italic mb-2">Order Confirmed</h2>
                <p className="text-gray-400 text-sm mb-8">
                    Thank you for your purchase. Your order ID is <span className="text-white font-mono">DC-2026-00041</span>.
                </p>

                <div className="w-full bg-black/30 p-4 mb-8 text-left text-xs space-y-2 border border-white/5">
                    <div className="flex justify-between">
                        <span>Payment Method:</span>
                        <span className="text-white uppercase" id="modal-payment">
                            {paymentMethod || 'QRIS'}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span>Total Paid:</span>
                        <span className="text-white font-mono" id="modal-total">
                            {formatIDR(total)}
                        </span>
                    </div>
                </div>

                <div className="flex flex-col gap-3 w-full">
                    <button className="w-full bg-white text-black py-3 uppercase tracking-widest text-xs font-bold hover:bg-gray-200 transition-colors">
                        Download Invoice
                    </button>
                    <a href="/shop" className="w-full py-3 uppercase tracking-widest text-xs text-gray-400 hover:text-white transition-colors">
                        Back to Shop
                    </a>
                </div>
            </div>
        </dialog>
    );
};

export default SuccessModal;
