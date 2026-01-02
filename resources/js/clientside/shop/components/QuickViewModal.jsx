import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const formatIDR = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const QuickViewModal = ({ product, onClose, onAddToCart }) => {
    const dialogRef = useRef(null);
    const contentRef = useRef(null);
    const [qty, setQty] = useState(1);
    const [size, setSize] = useState('M');

    useEffect(() => {
        if (!product) return;
        setQty(1);
        setSize(product.sizes?.[0] || 'M');
    }, [product]);

    useEffect(() => {
        if (!product) return;
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) {
            dialog.showModal();
        }
        if (contentRef.current) {
            gsap.to(contentRef.current, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.1)' });
        }
    }, [product]);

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

    if (!product) return null;

    return (
        <dialog
            ref={dialogRef}
            className="bg-transparent p-0 w-full h-full max-w-none max-h-none fixed inset-0 z-[60] backdrop:bg-black/80 backdrop:backdrop-blur-sm open:flex items-center justify-center"
            onClick={(event) => {
                if (event.target === dialogRef.current) handleClose();
            }}
        >
            <div
                ref={contentRef}
                className="bg-brand-dark border border-white/10 w-full max-w-4xl h-full md:h-auto max-h-[90vh] grid grid-cols-1 md:grid-cols-2 relative shadow-2xl overflow-hidden transform scale-95 opacity-0 transition-all duration-300"
            >
                <button className="absolute top-4 right-4 z-20 p-2 text-gray-400 hover:text-white" onClick={handleClose}>
                    &times;
                </button>

                <div className="h-64 md:h-full w-full gradient-mesh relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity" />
                    <div className="absolute bottom-4 left-4 text-xs font-mono text-gray-500">
                        REF. <span>{String(product.id).padStart(3, '0')}</span>
                    </div>
                </div>

                <div className="p-8 md:p-12 flex flex-col h-full overflow-y-auto">
                    <div className="mb-auto">
                        <span className="text-[10px] uppercase tracking-widest border border-white/20 px-2 py-1 rounded-full mb-4 inline-block">
                            {product.isNew ? 'New' : 'Essential'}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-serif italic mb-2">{product.name}</h2>
                        <p className="text-xl text-white font-light mb-6">{formatIDR(product.price)}</p>
                        <p className="text-sm text-gray-400 leading-relaxed mb-8">
                            Crafted from premium heavyweight cotton with a relaxed silhouette. Features raw hems and our signature monochrome
                            treatment. Engineered for the modern void.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <label className="text-xs uppercase tracking-widest text-gray-500 mb-2 block">Size</label>
                                <div className="flex gap-2 flex-wrap">
                                    {product.sizes.map((value) => (
                                        <label key={value} className="cursor-pointer">
                                            <input
                                                type="radio"
                                                name="qv-size"
                                                value={value}
                                                checked={size === value}
                                                onChange={() => setSize(value)}
                                                className="peer sr-only"
                                            />
                                            <span className="block w-10 h-10 flex items-center justify-center border border-white/20 text-xs peer-checked:bg-white peer-checked:text-black hover:border-white transition-all">
                                                {value}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/10">
                        <div className="flex gap-4">
                            <div className="flex items-center border border-white/20">
                                <button
                                    className="px-3 py-2 hover:bg-white/10"
                                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                                >
                                    -
                                </button>
                                <span className="w-8 text-center text-sm">{qty}</span>
                                <button className="px-3 py-2 hover:bg-white/10" onClick={() => setQty((prev) => prev + 1)}>
                                    +
                                </button>
                            </div>
                            <button
                                className="flex-1 bg-white text-black uppercase tracking-widest text-xs font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => {
                                    onAddToCart(product, size, qty);
                                    handleClose();
                                }}
                                disabled={!product.inStock}
                            >
                                {product.inStock ? 'Add to Cart' : 'Sold Out'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>
    );
};

export default QuickViewModal;
