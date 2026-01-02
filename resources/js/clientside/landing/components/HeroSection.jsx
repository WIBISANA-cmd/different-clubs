import React from 'react';

const HeroSection = () => (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-3" />
            <div className="absolute bottom-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent transform skew-y-3" />
        </div>

        <div className="relative z-10 text-center px-4">
            <p className="hero-sub text-xs md:text-sm uppercase tracking-[0.4em] mb-6 text-gray-400 opacity-0 transform translate-y-4">
                Est. 2026 // Global
            </p>
            <h1
                id="hero-title"
                className="text-6xl md:text-8xl lg:text-9xl font-serif italic mb-8 leading-none mix-blend-overlay"
            >
                DifferentClubs
            </h1>
            <div className="hero-cta opacity-0 mt-8 flex flex-col md:flex-row gap-6 justify-center items-center">
                <a
                    href="#lookbook-section"
                    className="px-8 py-3 border border-white/20 hover:bg-white hover:text-black transition-all duration-500 uppercase text-xs tracking-widest magnet-btn"
                >
                    Explore Collection
                </a>
                <a
                    href="#about"
                    className="text-xs uppercase tracking-widest border-b border-transparent hover:border-white transition-all pb-1 magnet-btn"
                >
                    Read Manifesto
                </a>
            </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
    </section>
);

export default HeroSection;
