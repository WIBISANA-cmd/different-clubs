import React from 'react';

const formatIDR = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const CartDrawer = ({ isOpen, items, subtotal, onClose, onRemove, onUpdateQty }) => (
    <aside
        id="cart-drawer"
        className={`fixed top-0 right-0 w-full md:w-[400px] h-full bg-brand-dark border-l border-white/10 z-[70] transform transition-transform duration-500 ease-out flex flex-col ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
    >
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-brand-dark/95 backdrop-blur">
            <h2 className="font-serif italic text-xl">
                Your Cart (<span>{items.reduce((sum, item) => sum + item.qty, 0)}</span>)
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
                Close
            </button>
        </div>

        <div id="cart-items" className="flex-1 overflow-y-auto p-6 space-y-6 hide-scroll">
            {items.length === 0 ? (
                <div className="text-center text-gray-500 mt-20 flex flex-col items-center">
                    <span className="text-4xl mb-2 opacity-20">ø</span>
                    Your cart is empty.
                </div>
            ) : (
                items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-4 items-start animate-fade-in">
                        <div className="w-20 h-24 bg-gray-800 gradient-mesh border border-white/10 flex-shrink-0" />
                        <div className="flex-1">
                            <div className="flex justify-between">
                                <h4 className="font-serif italic">{item.name}</h4>
                                <button
                                    onClick={() => onRemove(item.id, item.size)}
                                    className="text-gray-500 hover:text-red-500 text-xs"
                                >
                                    &times;
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 mb-2">
                                {item.size} / {item.category}
                            </p>
                            <div className="flex justify-between items-center mt-2">
                                <div className="flex border border-white/20">
                                    <button
                                        className="px-2 py-1 text-xs hover:bg-white/10"
                                        onClick={() => onUpdateQty(item.id, item.size, -1)}
                                    >
                                        -
                                    </button>
                                    <span className="px-2 py-1 text-xs w-6 text-center">{item.qty}</span>
                                    <button
                                        className="px-2 py-1 text-xs hover:bg-white/10"
                                        onClick={() => onUpdateQty(item.id, item.size, 1)}
                                    >
                                        +
                                    </button>
                                </div>
                                <span className="text-sm">{formatIDR(item.price * item.qty)}</span>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>

        <div className="p-6 border-t border-white/10 bg-brand-dark">
            <div className="flex justify-between mb-2 text-sm text-gray-400">
                <span>Subtotal</span>
                <span className="text-white">{formatIDR(subtotal)}</span>
            </div>
            <div className="flex justify-between mb-6 text-xl font-serif italic">
                <span>Total</span>
                <span>{formatIDR(subtotal)}</span>
            </div>
            <a
                href="/order-detail"
                className="w-full bg-white text-black py-4 uppercase tracking-widest text-xs font-bold hover:bg-gray-200 transition-colors text-center"
            >
                Checkout
            </a>
        </div>
    </aside>
);

export default CartDrawer;
