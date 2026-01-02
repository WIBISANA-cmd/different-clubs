import React from 'react';

const PaymentSection = ({ paymentMethod, onChange, registerField, errors }) => (
    <section className="gsap-reveal opacity-0 translate-y-8" id="sec-payment">
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
            <h2 className="text-2xl font-serif italic">04. Payment</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
            <label className="cursor-pointer">
                <input
                    type="radio"
                    name="payment_method"
                    value="qris"
                    className="peer sr-only"
                    checked={paymentMethod === 'qris'}
                    onChange={() => onChange('qris')}
                />
                <div className="border border-white/10 hover:border-white/30 p-4 h-full flex flex-col justify-between peer-checked:bg-white peer-checked:text-black peer-checked:border-white transition-all">
                    <span className="text-xs uppercase tracking-widest font-bold">QRIS</span>
                    <span className="text-[10px] mt-2 opacity-60">Scan & Pay</span>
                </div>
            </label>
            <label className="cursor-pointer">
                <input
                    type="radio"
                    name="payment_method"
                    value="va"
                    className="peer sr-only"
                    checked={paymentMethod === 'va'}
                    onChange={() => onChange('va')}
                />
                <div className="border border-white/10 hover:border-white/30 p-4 h-full flex flex-col justify-between peer-checked:bg-white peer-checked:text-black peer-checked:border-white transition-all">
                    <span className="text-xs uppercase tracking-widest font-bold">Virtual Account</span>
                    <span className="text-[10px] mt-2 opacity-60">BCA / Mandiri / BNI</span>
                </div>
            </label>
            <label className="cursor-pointer">
                <input
                    type="radio"
                    name="payment_method"
                    value="cc"
                    className="peer sr-only"
                    checked={paymentMethod === 'cc'}
                    onChange={() => onChange('cc')}
                />
                <div className="border border-white/10 hover:border-white/30 p-4 h-full flex flex-col justify-between peer-checked:bg-white peer-checked:text-black peer-checked:border-white transition-all">
                    <span className="text-xs uppercase tracking-widest font-bold">Credit Card</span>
                    <span className="text-[10px] mt-2 opacity-60">Visa / Mastercard</span>
                </div>
            </label>
        </div>

        <div className={`${paymentMethod === 'cc' ? '' : 'hidden'} border-l-2 border-white/20 pl-6 py-2 space-y-6 transition-all duration-300`} id="cc-form">
            <div className="input-group relative">
                <input
                    type="text"
                    id="cc_num"
                    placeholder=" "
                    maxLength="19"
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('cc_num')}
                />
                <label className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none">Card Number</label>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.cc_num ? 'opacity-100' : 'opacity-0'}`}>
                    Card number required
                </span>
            </div>
            <div className="grid grid-cols-2 gap-6">
                <div className="input-group relative">
                    <input
                        type="text"
                        id="cc_exp"
                        placeholder=" "
                        maxLength="5"
                        className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                        {...registerField('cc_exp')}
                    />
                    <label className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none">MM/YY</label>
                </div>
                <div className="input-group relative">
                    <input
                        type="text"
                        id="cc_cvc"
                        placeholder=" "
                        maxLength="3"
                        className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                        {...registerField('cc_cvc')}
                    />
                    <label className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none">CVC</label>
                    <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.cc_cvc ? 'opacity-100' : 'opacity-0'}`}>
                        CVC required
                    </span>
                </div>
            </div>
            <div className="input-group relative">
                <input
                    type="text"
                    id="cc_name"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('cc_name')}
                />
                <label className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none">Name on Card</label>
            </div>
        </div>
    </section>
);

export default PaymentSection;
