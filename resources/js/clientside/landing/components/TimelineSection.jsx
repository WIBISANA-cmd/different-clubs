import React from 'react';
import { timelinePoints } from '../data';

const TimelineSection = () => (
    <section id="timeline-section" className="h-screen overflow-hidden relative bg-brand-black border-t border-white/10">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 z-0" />
        <div className="absolute top-1/2 left-0 h-[1px] bg-white z-0" id="timeline-progress" style={{ width: 0 }} />

        <div id="timeline-wrapper" className="h-full flex items-center pl-[50vw] gap-[50vw] w-max z-10">
            {timelinePoints.map((point) => (
                <div key={point.year} className="timeline-point w-80 relative">
                    <div className="text-[10rem] font-bold text-white/5 absolute -top-20 -left-10 font-serif">{point.year}</div>
                    <div className="relative z-10">
                        <span className="text-xs uppercase tracking-widest text-gray-400">{point.label}</span>
                        <h3 className="text-3xl font-serif italic mt-2 mb-4 reveal-timeline-text">{point.title}</h3>
                        <p className="text-sm text-gray-400">{point.description}</p>
                    </div>
                    <div className="absolute -bottom-16 left-0 w-2 h-2 bg-white rounded-full" />
                </div>
            ))}
            <div className="w-[50vw]" />
        </div>
    </section>
);

export default TimelineSection;
