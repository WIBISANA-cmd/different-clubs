import React from 'react';

const CommunitySection = ({ marqueeItems }) => (
    <section className="py-20 bg-neutral-900 border-b border-neutral-800">
        <div className="container mx-auto px-6 text-center mb-10">
            <p className="text-neutral-500 text-sm tracking-widest uppercase mb-4">Community</p>
        </div>
        <div className="marquee-container overflow-hidden whitespace-nowrap">
            <div className="inline-block animate-marquee hover:[animation-play-state:paused]">
                {marqueeItems.concat(marqueeItems.slice(0, 3)).map((quote, index) => (
                    <span
                        key={`${quote}-${index}`}
                        className={`text-2xl md:text-4xl font-display font-bold mx-8 ${index % 2 === 0 ? 'text-neutral-600' : 'text-white'}`}
                    >
                        {quote}
                    </span>
                ))}
            </div>
        </div>
    </section>
);

export default CommunitySection;
