import React from 'react';

const NewsletterSection = ({ isDone, onSubmit }) => (
    <section id="newsletter" className="py-32 bg-black relative overflow-hidden">
        <div
            className="absolute inset-0 opacity-10"
            style={{
                backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                backgroundSize: '40px 40px',
            }}
        />

        <div className="container mx-auto px-6 relative z-10 text-center reveal">
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-4">Join The Club</h2>
            <p className="text-neutral-400 mb-8 max-w-lg mx-auto">
                Subscribe for early access to drops, exclusive discounts, and behind-the-scenes content.
            </p>

            {!isDone && (
                <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4" onSubmit={onSubmit}>
                    <input
                        type="email"
                        placeholder="ENTER YOUR EMAIL"
                        required
                        className="flex-1 bg-transparent border border-neutral-700 text-white px-6 py-4 focus:outline-none focus:border-white transition placeholder-neutral-600 uppercase text-sm"
                    />
                    <button type="submit" className="bg-white text-black px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-neutral-300 transition">
                        Subscribe
                    </button>
                </form>
            )}
            {isDone && <p className="text-green-400 mt-4 text-sm font-bold uppercase tracking-widest">Welcome to the club.</p>}
        </div>
    </section>
);

export default NewsletterSection;
