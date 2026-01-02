import React from 'react';

const ShippingSection = ({ registerField, errors, province, onProvinceChange, cities }) => (
    <section className="gsap-reveal opacity-0 translate-y-8" id="sec-address">
        <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
            <h2 className="text-2xl font-serif italic">02. Shipping Details</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-group relative col-span-2 md:col-span-1">
                <select
                    id="country"
                    name="country"
                    className="w-full bg-brand-black border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors appearance-none text-gray-400"
                    defaultValue="ID"
                >
                    <option value="ID">Indonesia</option>
                    <option value="SG">Singapore</option>
                    <option value="MY">Malaysia</option>
                </select>
                <div className="absolute right-0 top-4 pointer-events-none text-[8px] text-gray-500">▼</div>
                <label className="absolute left-0 -top-5 text-[10px] uppercase tracking-widest text-gray-500">Country</label>
            </div>

            <div className="input-group relative col-span-2 md:col-span-1">
                <input
                    type="text"
                    id="postal"
                    name="postal"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('postal')}
                />
                <label
                    htmlFor="postal"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Postal Code *
                </label>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.postal ? 'opacity-100' : 'opacity-0'}`}>
                    Postal code required
                </span>
            </div>

            <div className="input-group relative col-span-2 md:col-span-1">
                <select
                    id="province"
                    name="province"
                    value={province}
                    onChange={(event) => onProvinceChange(event.target.value)}
                    className="w-full bg-brand-black border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors appearance-none text-gray-400"
                >
                    <option value="" disabled>
                        Select Province
                    </option>
                    <option value="JB">Jawa Barat</option>
                    <option value="DKI">DKI Jakarta</option>
                    <option value="DIY">DI Yogyakarta</option>
                    <option value="BALI">Bali</option>
                </select>
                <div className="absolute right-0 top-4 pointer-events-none text-[8px] text-gray-500">▼</div>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.province ? 'opacity-100' : 'opacity-0'}`}>
                    Province required
                </span>
            </div>

            <div className="input-group relative col-span-2 md:col-span-1">
                <select
                    id="city"
                    name="city"
                    disabled={!cities.length}
                    defaultValue=""
                    className="w-full bg-brand-black border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors appearance-none text-gray-400"
                    {...registerField('city')}
                >
                    <option value="" disabled>
                        Select City
                    </option>
                    {cities.map((city) => (
                        <option key={city} value={city}>
                            {city}
                        </option>
                    ))}
                </select>
                <div className="absolute right-0 top-4 pointer-events-none text-[8px] text-gray-500">▼</div>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.city ? 'opacity-100' : 'opacity-0'}`}>
                    City required
                </span>
            </div>

            <div className="input-group relative col-span-2">
                <input
                    type="text"
                    id="address1"
                    name="address1"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                    {...registerField('address1')}
                />
                <label
                    htmlFor="address1"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Address Line 1 (Street, House No) *
                </label>
                <span className={`error-msg text-[10px] text-brand-error absolute -bottom-4 left-0 transition-opacity ${errors.address1 ? 'opacity-100' : 'opacity-0'}`}>
                    Address required
                </span>
            </div>

            <div className="input-group relative col-span-2">
                <input
                    type="text"
                    id="address2"
                    name="address2"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer"
                />
                <label
                    htmlFor="address2"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Address Line 2 (Unit, Floor) - Optional
                </label>
            </div>

            <div className="input-group relative col-span-2">
                <textarea
                    id="notes"
                    name="notes"
                    rows="1"
                    placeholder=" "
                    className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors placeholder-transparent peer resize-none"
                />
                <label
                    htmlFor="notes"
                    className="absolute left-0 top-3 text-sm text-gray-500 transition-all duration-300 pointer-events-none"
                >
                    Notes for Courier (Optional)
                </label>
            </div>
        </div>
    </section>
);

export default ShippingSection;
