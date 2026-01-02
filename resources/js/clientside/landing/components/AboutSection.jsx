import React from 'react';

const AboutSection = () => (
    <section id="about" className="min-h-screen py-24 px-6 md:px-12 flex items-center bg-brand-black relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
                <div className="absolute -top-10 -left-10 text-[10rem] font-serif opacity-5 leading-none">"</div>
                <h2 className="split-text text-3xl md:text-5xl font-light leading-snug">
                    Fashion is not just about clothes. It is a form of{' '}
                    <span className="font-serif italic text-white">rebellion</span> against the ordinary.
                </h2>
            </div>
            <div className="text-gray-400 text-sm md:text-base leading-relaxed space-y-6">
                <p className="reveal-para transform translate-y-8 opacity-0">
                    At DifferentClubs, we deconstruct the traditional boundaries of streetwear and tailoring. We believe in the brutal honesty of monochrome and the subtle complexity of texture.
                </p>
                <p className="reveal-para transform translate-y-8 opacity-0 transition-delay-200">
                    Designed in the void, crafted for the concrete jungle. Our drop system ensures exclusivity, while our community ensures belonging.
                </p>
                <div className="pt-4 reveal-para transform translate-y-8 opacity-0">
                    <span className="block w-16 h-[1px] bg-white mb-2" />
                    <span className="text-xs uppercase tracking-widest text-white">The Directors</span>
                </div>
            </div>
        </div>
    </section>
);

export default AboutSection;
