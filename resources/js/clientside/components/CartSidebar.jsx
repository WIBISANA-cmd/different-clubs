import React from 'react';

const formatMoney = (value) => `$${value.toFixed(2)}`;

const CartSidebar = ({
    isOpen,
    items,
    summary,
    onClose,
    onRemoveItem,
    onUpdateQuantity,
    onClear,
}) => (
    <div className={`fixed inset-0 z-[120] ${isOpen ? '' : 'pointer-events-none'}`}>
        <div
            className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
            onClick={onClose}
        />
        <aside
            className={`absolute right-0 top-0 h-full w-full max-w-md bg-neutral-950 border-l border-neutral-800 transform transition-transform duration-300 ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-800">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Cart</p>
                    <h2 className="text-2xl font-display font-bold">Your Picks</h2>
                </div>
                <button onClick={onClose} className="text-neutral-400 hover:text-white transition" aria-label="Close cart">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-col h-[calc(100%-168px)] overflow-y-auto px-6">
                {items.length === 0 && (
                    <div className="flex flex-col items-center justify-center text-center py-16 text-neutral-500">
                        <div className="w-16 h-16 border border-neutral-800 rounded-full flex items-center justify-center mb-6">
                            <svg width="26" height="26" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                />
                            </svg>
                        </div>
                        <p className="uppercase text-xs tracking-[0.3em]">Cart empty</p>
                        <p className="text-sm mt-3">Add items to unlock free shipping and a quick checkout.</p>
                    </div>
                )}

                {items.map((item) => (
                    <div key={item.id} className="flex gap-4 py-5 border-b border-neutral-800">
                        <div className="w-20 h-24 bg-neutral-900 overflow-hidden border border-neutral-800">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-sm font-bold uppercase">{item.name}</p>
                                    <p className="text-xs text-neutral-500 mt-1">{item.collection} Collection</p>
                                </div>
                                <button
                                    className="text-xs uppercase text-neutral-500 hover:text-white transition"
                                    onClick={() => onRemoveItem(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center gap-2">
                                    <button
                                        className="w-8 h-8 border border-neutral-700 hover:border-white text-xs"
                                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                    >
                                        -
                                    </button>
                                    <span className="text-sm w-6 text-center">{item.quantity}</span>
                                    <button
                                        className="w-8 h-8 border border-neutral-700 hover:border-white text-xs"
                                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                    >
                                        +
                                    </button>
                                </div>
                                <p className="text-sm text-neutral-300">{formatMoney(item.price * item.quantity)}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="border-t border-neutral-800 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm text-neutral-400">
                    <span>Subtotal</span>
                    <span>{formatMoney(summary.subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-neutral-400">
                    <span>Shipping</span>
                    <span>{summary.shipping === 0 ? 'Free' : formatMoney(summary.shipping)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-neutral-400">
                    <span>Tax</span>
                    <span>{formatMoney(summary.tax)}</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>{formatMoney(summary.total)}</span>
                </div>

                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="DISCOUNT CODE"
                        className="flex-1 bg-transparent border border-neutral-700 px-3 py-2 text-xs uppercase tracking-widest text-white placeholder-neutral-600"
                    />
                    <button className="px-4 py-2 border border-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition">
                        Apply
                    </button>
                </div>

                <button className="w-full bg-white text-black py-3 uppercase tracking-widest text-sm font-bold hover:bg-neutral-200 transition">
                    Checkout
                </button>
                <button
                    className="w-full border border-neutral-700 py-3 uppercase tracking-widest text-xs text-neutral-300 hover:text-white hover:border-white transition"
                    onClick={onClose}
                >
                    Continue Shopping
                </button>

                {items.length > 0 && (
                    <button className="w-full text-xs uppercase tracking-widest text-neutral-500 hover:text-white transition" onClick={onClear}>
                        Clear Cart
                    </button>
                )}
            </div>
        </aside>
    </div>
);

export default CartSidebar;
