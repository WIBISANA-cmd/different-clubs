import React from 'react';
import { lookbookItems } from '../data';

const accentFor = (accent) => {
    if (accent === 'oval') {
        return (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-64 border border-white/20 rounded-full blur-xl group-hover:blur-md transition-all duration-700" />
        );
    }
    if (accent === 'diamond') {
        return <div className="absolute top-10 right-10 w-20 h-20 bg-white/5 rotate-45 backdrop-blur-sm" />;
    }
    if (accent === 'line') {
        return <div className="absolute bottom-20 left-10 w-full h-[1px] bg-white/20" />;
    }
    return <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border rounded-full border-white/10" />;
};

const LookbookSection = () => (
    <section id="lookbook-section" className="h-screen overflow-hidden relative bg-brand-gray">
        <div className="absolute top-8 left-8 md:left-12 z-20 mix-blend-difference">
            <h3 className="text-xs uppercase tracking-widest border-b border-white pb-1">Drop 01 // Lookbook</h3>
        </div>

        <div id="lookbook-wrapper" className="h-full flex items-center pl-12 md:pl-24 gap-12 md:gap-24 w-max will-change-transform">
            {lookbookItems.map((item) => (
                <div
                    key={item.id}
                    className="look-card relative group w-[70vw] md:w-[25vw] h-[60vh] flex-shrink-0 cursor-pointer perspective-1000"
                >
                    <div
                        className={`card-inner w-full h-full ${item.gradientClass} border border-white/10 relative overflow-hidden transition-transform duration-500 ease-out`}
                    >
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                        <div className="absolute bottom-0 left-0 p-6 w-full glass transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                            <h4 className="font-serif italic text-2xl">{item.title}</h4>
                            <p className="text-[10px] uppercase tracking-widest mt-1">{item.subtitle}</p>
                        </div>
                        {accentFor(item.accent)}
                    </div>
                    <div className="mt-4 flex justify-between items-baseline opacity-50 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs font-mono">{item.id}</span>
                        <span className="text-xs uppercase">{item.tag}</span>
                    </div>
                </div>
            ))}
            <div className="w-[10vw]" />
        </div>
    </section>
);

export default LookbookSection;
