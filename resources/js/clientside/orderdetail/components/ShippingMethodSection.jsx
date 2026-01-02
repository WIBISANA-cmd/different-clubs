import React from 'react';
import { shippingRates } from '../constants';

const ShippingMethodSection = ({ method, onChange, sameBilling, onToggleBilling }) => (
    <section className="gsap-reveal opacity-0 translate-y-8" id="sec-shipping">
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
            <h2 className="text-2xl font-serif italic">03. Shipping Method</h2>
        </div>

        <div className="space-y-4">
            <label className="block cursor-pointer group">
                <input
                    type="radio"
                    name="shipping_method"
                    value="regular"
                    className="custom-radio sr-only"
                    checked={method === 'regular'}
                    onChange={() => onChange('regular')}
                />
                <div className="border border-white/10 p-4 transition-all duration-300 group-hover:border-white/30 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="radio-indicator w-4 h-4 border border-gray-500 rounded-full flex items-center justify-center transition-colors">
                            <div className="w-2 h-2 bg-white rounded-full opacity-0 transform scale-50 transition-all duration-200" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-white">Regular Standard</div>
                            <div className="text-xs text-gray-500 mt-1">Est. 3-5 Working Days</div>
                        </div>
                    </div>
                    <div className="text-sm font-mono text-gray-400" id="ship-cost-reg">
                        Rp {shippingRates.regular.price.toLocaleString('id-ID')}
                    </div>
                </div>
            </label>

            <label className="block cursor-pointer group">
                <input
                    type="radio"
                    name="shipping_method"
                    value="express"
                    className="custom-radio sr-only"
                    checked={method === 'express'}
                    onChange={() => onChange('express')}
                />
                <div className="border border-white/10 p-4 transition-all duration-300 group-hover:border-white/30 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="radio-indicator w-4 h-4 border border-gray-500 rounded-full flex items-center justify-center transition-colors">
                            <div className="w-2 h-2 bg-white rounded-full opacity-0 transform scale-50 transition-all duration-200" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-white">Express Next Day</div>
                            <div className="text-xs text-gray-500 mt-1">Est. 1-2 Working Days</div>
                        </div>
                    </div>
                    <div className="text-sm font-mono text-gray-400" id="ship-cost-exp">
                        Rp {shippingRates.express.price.toLocaleString('id-ID')}
                    </div>
                </div>
            </label>
        </div>

        <div className="mt-6 flex items-center gap-3">
            <input
                type="checkbox"
                id="same_billing"
                checked={sameBilling}
                onChange={(event) => onToggleBilling(event.target.checked)}
                className="accent-white w-4 h-4 cursor-pointer"
            />
            <label
                htmlFor="same_billing"
                className="text-xs uppercase tracking-widest text-gray-400 cursor-pointer select-none"
            >
                Billing address same as shipping
            </label>
        </div>
    </section>
);

export default ShippingMethodSection;
