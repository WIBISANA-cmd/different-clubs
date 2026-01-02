import React from 'react';

const FooterSection = () => (
    <footer id="contact" className="bg-black pt-24 pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            <div>
                <h2 className="text-3xl font-serif italic mb-6">Contact Us</h2>
                <form className="space-y-6 max-w-md">
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors placeholder-gray-600"
                        />
                    </div>
                    <div className="relative group">
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors placeholder-gray-600"
                        />
                    </div>
                    <div className="relative group">
                        <textarea
                            placeholder="Message"
                            rows="2"
                            className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-white transition-colors placeholder-gray-600 resize-none"
                        />
                    </div>
                    <button type="button" className="text-xs uppercase tracking-widest hover:text-gray-400 transition-colors">
                        Send Transmission ->
                    </button>
                </form>
            </div>
            <div className="flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-8 text-sm text-gray-400">
                    <ul>
                        <li className="uppercase text-xs text-white mb-4 tracking-widest">Socials</li>
                        <li className="mb-2">
                            <a href="#" className="hover:text-white">
                                Instagram
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="#" className="hover:text-white">
                                Twitter
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="#" className="hover:text-white">
                                Behance
                            </a>
                        </li>
                    </ul>
                    <ul>
                        <li className="uppercase text-xs text-white mb-4 tracking-widest">Legal</li>
                        <li className="mb-2">
                            <a href="#" className="hover:text-white">
                                Privacy
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="#" className="hover:text-white">
                                Terms
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="#" className="hover:text-white">
                                Returns
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <div className="border-y border-white/10 py-4 mb-8 marquee-container">
            <div className="marquee-content text-6xl md:text-8xl font-serif italic text-white/10 whitespace-nowrap">
                DIFFERENTCLUBS &nbsp;—&nbsp; REDEFINE SILHOUETTE &nbsp;—&nbsp; MONOCHROME AESTHETIC &nbsp;—&nbsp; NOISE & GRAIN &nbsp;—&nbsp; DIFFERENTCLUBS &nbsp;—&nbsp;
            </div>
        </div>

        <div className="text-center text-[10px] uppercase tracking-widest text-gray-600">
            &copy; 2026 DifferentClubs. Engineered for the future.
        </div>
    </footer>
);

export default FooterSection;
