import React, { useEffect, useRef, useState } from 'react';

const LookbookSection = ({ items }) => {
    const sliderRef = useRef(null);
    const [progressTranslate, setProgressTranslate] = useState(0);

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return undefined;

        const onScroll = () => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            const percentage = maxScroll > 0 ? slider.scrollLeft / maxScroll : 0;
            const translateVal = Math.min(300, Math.max(0, percentage * 300));
            setProgressTranslate(translateVal);
        };

        slider.addEventListener('scroll', onScroll);
        onScroll();

        return () => slider.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <section id="lookbook" className="py-24 overflow-hidden bg-black border-y border-neutral-900">
            <div className="container mx-auto px-6 mb-10 flex justify-between items-center reveal">
                <h2 className="text-3xl font-display font-bold uppercase">Lookbook</h2>
                <div className="flex gap-4">
                    <button
                        className="p-3 border border-neutral-700 hover:bg-white hover:text-black transition rounded-full"
                        onClick={() => sliderRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
                        aria-label="Previous"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        className="p-3 border border-neutral-700 hover:bg-white hover:text-black transition rounded-full"
                        onClick={() => sliderRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
                        aria-label="Next"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div ref={sliderRef} className="flex gap-6 overflow-x-auto px-6 pb-8 snap-x snap-mandatory hide-scroll">
                {items.map((item) => (
                    <div key={item.label} className="min-w-[85vw] md:min-w-[400px] h-[600px] relative snap-center group cursor-grab active:cursor-grabbing">
                        <img
                            src={item.image}
                            className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-100 transition duration-500"
                            alt={item.title}
                        />
                        <div className="absolute bottom-6 left-6">
                            <span className="text-xs font-mono bg-black text-white px-2 py-1">{item.label}</span>
                            <p className="text-lg font-bold mt-2">{item.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="container mx-auto px-6 mt-4">
                <div className="w-full h-[1px] bg-neutral-800">
                    <div className="h-full bg-white w-1/4 transition-all duration-300" style={{ transform: `translateX(${progressTranslate}%)` }} />
                </div>
            </div>
        </section>
    );
};

export default LookbookSection;
