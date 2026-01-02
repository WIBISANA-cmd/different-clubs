import React from 'react';

const HeroSection = () => (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neutral-800 rounded-full mix-blend-screen filter blur-[100px] animate-pulse opacity-30" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neutral-900 rounded-full mix-blend-screen filter blur-[120px] opacity-40" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center" id="hero-content">
            <h2 className="text-sm md:text-base font-sans tracking-[0.3em] text-neutral-400 mb-6 uppercase reveal">Monochrome Essentials</h2>
            <h1
                id="hero-title"
                className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-none tracking-tighter mb-8 reveal"
                style={{ transitionDelay: '100ms' }}
            >
                DIFFERENT
                <br />
                <span className="text-outline">CLUBS</span>
            </h1>
            <p className="text-neutral-400 max-w-md mx-auto mb-10 text-sm md:text-lg reveal" style={{ transitionDelay: '200ms' }}>
                Defining modern streetwear through texture, form, and absolute contrast. No colors, just statement.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center reveal" style={{ transitionDelay: '300ms' }}>
                <a
                    href="#products"
                    className="bg-white text-black px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-neutral-300 transition hover:scale-105 active:scale-95"
                >
                    Shop New Drop
                </a>
                <a
                    href="#lookbook"
                    className="border border-neutral-700 text-white px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-black transition hover:scale-105 active:scale-95"
                >
                    Explore Lookbook
                </a>
            </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
    </section>
);

export default HeroSection;
