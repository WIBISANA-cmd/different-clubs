import React from 'react';
import { membershipTiers } from '../data';

const CommunitySection = ({ onOpenModal }) => (
    <section id="community" className="py-32 px-6 md:px-12 bg-zinc-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif italic mb-4">Membership Tiers</h2>
            <p className="text-gray-400">Join the inner circle.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 max-w-5xl mx-auto h-auto md:h-96">
            {membershipTiers.map((tier) => {
                if (tier.emphasis === 'light') {
                    return (
                        <div
                            key={tier.name}
                            className="flex-1 bg-white text-black p-8 flex flex-col justify-between hover:flex-[1.5] transition-all duration-500 group cursor-pointer relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-black opacity-5 rounded-bl-full" />
                            <div>
                                <h3 className="text-xl uppercase tracking-widest font-bold">{tier.name}</h3>
                                <div className="w-8 h-[1px] bg-black/20 my-4 group-hover:w-full transition-all duration-500" />
                                <ul className="text-sm space-y-2 font-medium">
                                    {tier.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="text-3xl font-serif mt-8">{tier.price}</div>
                        </div>
                    );
                }

                return (
                    <div
                        key={tier.name}
                        className="flex-1 bg-black border border-white/10 p-8 flex flex-col justify-between hover:flex-[1.5] transition-all duration-500 group cursor-pointer"
                    >
                        <div>
                            <h3 className="text-xl uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">
                                {tier.name}
                            </h3>
                            <div className="w-8 h-[1px] bg-white/20 my-4 group-hover:w-full transition-all duration-500" />
                            <ul className="text-sm text-gray-500 space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
                                {tier.features.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={`text-3xl font-serif mt-8 ${tier.name === 'Patron' ? 'text-white' : ''}`}>
                            {tier.price}
                        </div>
                    </div>
                );
            })}
        </div>

        <div className="text-center mt-12">
            <button
                id="open-modal"
                className="px-10 py-4 border border-white hover:bg-white hover:text-black transition-colors uppercase tracking-[0.2em] text-xs magnet-btn"
                onClick={onOpenModal}
            >
                Apply for Membership
            </button>
        </div>
    </section>
);

export default CommunitySection;
