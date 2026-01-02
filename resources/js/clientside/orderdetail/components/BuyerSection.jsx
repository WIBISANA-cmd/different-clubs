import React from 'react';

const BuyerSection = ({ registerField, errors }) => (
    <section className="gsap-reveal opacity-0 translate-y-8" id="sec-buyer">
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
            <h2 className="text-2xl font-serif italic">01. Buyer Information</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-group relative col-span-2 md:col-span-1">
                <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('fullname')}
                />
                <label
                    htmlFor="fullname"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Full Name *
                </label>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.fullname ? 'opacity-100' : 'opacity-0'}`}>
                    Name required
                </span>
            </div>

            <div className="input-group relative col-span-2 md:col-span-1">
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('email')}
                />
                <label
                    htmlFor="email"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Email Address *
                </label>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.email ? 'opacity-100' : 'opacity-0'}`}>
                    Valid email required
                </span>
            </div>

            <div className="input-group relative col-span-2">
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('phone')}
                />
                <label
                    htmlFor="phone"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Phone / WhatsApp *
                </label>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.phone ? 'opacity-100' : 'opacity-0'}`}>
                    Valid phone number required
                </span>
            </div>
        </div>
    </section>
);

export default BuyerSection;
