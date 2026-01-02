import React from 'react';

const TopMarqueeBar = () => (
    <div className="bg-white text-black text-xs font-bold py-2 overflow-hidden relative z-50">
        <div className="whitespace-nowrap flex animate-marquee hover:[animation-play-state:paused] cursor-default">
            {Array.from({ length: 2 }).map((_, loopIndex) => (
                <React.Fragment key={loopIndex}>
                    <span className="mx-4">FREE SHIPPING ABOVE $80</span> •
                    <span className="mx-4">NEW DROP OUT NOW</span> •
                    <span className="mx-4">LIMITED STOCK AVAILABLE</span> •
                    <span className="mx-4">WORLDWIDE DELIVERY</span> •
                    <span className="mx-4">WEAR THE DIFFERENCE</span> •
                </React.Fragment>
            ))}
        </div>
    </div>
);

export default TopMarqueeBar;
