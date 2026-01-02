import React from 'react';

const formatIDR = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const OrderSummary = ({ cart, summary, voucher, onVoucherChange, onApplyVoucher, onSubmit, submitting }) => (
    <div className="sticky top-28 space-y-8">
        <div className="bg-brand-gray border border-white/10 p-6 md:p-8 gsap-reveal opacity-0 translate-y-8 relative overflow-hidden" id="order-summary-box">
            <h3 className="font-serif italic text-xl mb-6">Order Summary</h3>

            <div id="order-items" className="space-y-6 mb-8 max-h-80 overflow-y-auto hide-scroll pr-2">
                {cart.length === 0 ? (
                    <div className="text-xs text-gray-500">No items found.</div>
                ) : (
                    cart.map((item) => (
                        <div key={`${item.id}-${item.size}`} className="flex gap-4 items-start group opacity-0 translate-x-4 item-row">
                            <div className="w-16 h-20 bg-gray-800 flex-shrink-0 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-20" />
                                <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="text-sm font-medium text-white truncate pr-2">{item.name}</h4>
                                    <span className="text-sm font-mono text-gray-300">{formatIDR(item.price * item.qty)}</span>
                                </div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">
                                    {item.variant || 'Monochrome'} / {item.size}
                                </p>
                                <p className="text-[10px] text-gray-500">
                                    Qty: {item.qty} x {formatIDR(item.price)}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="mb-8">
                <div className="flex gap-2">
                    <input
                        type="text"
                        id="voucher-code"
                        placeholder="VOUCHER CODE"
                        className="bg-brand-black border border-white/10 px-4 py-3 text-xs uppercase tracking-widest w-full focus:outline-none focus:border-white transition-colors text-white"
                        value={voucher}
                        onChange={(event) => onVoucherChange(event.target.value)}
                    />
                    <button
                        type="button"
                        id="apply-voucher"
                        onClick={onApplyVoucher}
                        className="bg-white text-black px-4 py-3 text-xs uppercase font-bold hover:bg-gray-200 transition-colors"
                    >
                        Apply
                    </button>
                </div>
                <p id="voucher-msg" className="text-[10px] mt-2 text-gray-400 h-4">
                    {summary.voucherMessage}
                </p>
            </div>

            <div className="space-y-3 text-sm border-t border-white/10 pt-6">
                <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span id="summary-subtotal" className="font-mono text-white">
                        {formatIDR(summary.subtotal)}
                    </span>
                </div>
                {summary.discount > 0 && (
                    <div className="flex justify-between text-gray-400">
                        <span>Discount</span>
                        <span id="summary-discount" className="font-mono text-brand-error">
                            -{formatIDR(summary.discount)}
                        </span>
                    </div>
                )}
                <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span id="summary-shipping" className="font-mono text-white">
                        {summary.shipping === 0 ? 'Free' : formatIDR(summary.shipping)}
                    </span>
                </div>
                <div className="flex justify-between text-gray-400">
                    <span>Admin Fee</span>
                    <span id="summary-admin" className="font-mono text-white">
                        {formatIDR(summary.admin)}
                    </span>
                </div>
                <div className="flex justify-between text-lg font-serif italic mt-4 pt-4 border-t border-white/10">
                    <span>Total</span>
                    <span id="summary-total">{formatIDR(summary.total)}</span>
                </div>
                <p className="text-[10px] text-gray-500 text-right mt-1" id="est-delivery">
                    Est. Delivery: {summary.estimatedDelivery}
                </p>
            </div>

            <button
                type="submit"
                id="submit-btn"
                onClick={onSubmit}
                disabled={submitting}
                className="w-full bg-white text-black py-4 mt-8 uppercase tracking-widest text-xs font-bold hover:bg-gray-200 transition-colors relative overflow-hidden group disabled:opacity-60"
            >
                <span className={`relative z-10 group-hover:opacity-0 transition-opacity ${submitting ? 'opacity-0' : ''}`} id="btn-text">
                    Place Order & Pay
                </span>
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity z-20 ${submitting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    <span className="mr-2">Processing</span>
                    <div className="w-2 h-2 bg-black rounded-full animate-bounce" />
                </div>
            </button>
        </div>

        <div className="text-[10px] text-gray-500 text-center px-4 leading-relaxed gsap-reveal opacity-0">
            <p>
                By placing this order, you agree to our Terms of Service. <br /> Returns accepted within 7 days of delivery for unworn items with tags
                attached.
            </p>
        </div>
    </div>
);

export default OrderSummary;
