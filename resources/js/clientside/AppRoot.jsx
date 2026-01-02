import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutSection from './landing/components/AboutSection';
import CommunitySection from './landing/components/CommunitySection';
import CursorFollower from './landing/components/CursorFollower';
import FooterSection from './landing/components/FooterSection';
import GrainOverlay from './landing/components/GrainOverlay';
import HeroSection from './landing/components/HeroSection';
import Loader from './landing/components/Loader';
import LookbookSection from './landing/components/LookbookSection';
import MembershipModal from './landing/components/MembershipModal';
import MobileMenu from './landing/components/MobileMenu';
import Navbar from './landing/components/Navbar';
import ProductsSection from './landing/components/ProductsSection';
import ScrollProgress from './landing/components/ScrollProgress';
import TimelineSection from './landing/components/TimelineSection';

gsap.registerPlugin(ScrollTrigger);

const AppRoot = () => {
    const rootRef = useRef(null);
    const modalRef = useRef(null);
    const modalBoxRef = useRef(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.body.className = 'bg-brand-black text-brand-light overflow-x-hidden cursor-none';
        return () => {
            document.body.className = '';
        };
    }, []);

    useLayoutEffect(() => {
        if (!rootRef.current) return undefined;

        const splitTextToSpans = (element) => {
            if (!element || element.dataset.split === 'true') return;
            const text = element.textContent || '';
            element.innerHTML = '';
            [...text].forEach((char) => {
                const span = document.createElement('span');
                span.className = 'char';
                if (char === ' ') {
                    span.innerHTML = '&nbsp;';
                } else {
                    span.textContent = char;
                }
                element.appendChild(span);
            });
            element.dataset.split = 'true';
        };

        const initHeroAnimations = () => {
            const title = document.getElementById('hero-title');
            splitTextToSpans(title);
            const chars = title?.querySelectorAll('.char') || [];

            gsap.to(chars, {
                opacity: 1,
                y: 0,
                stagger: 0.05,
                duration: 0.8,
                ease: 'back.out(1.7)',
                from: { y: 100, opacity: 0 },
            });

            gsap.to('.hero-sub', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.5,
                ease: 'power2.out',
            });

            gsap.to('.hero-cta', {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.8,
                ease: 'power2.out',
            });
        };

        const initLoader = () => {
            const tl = gsap.timeline();
            tl.to('#loader-bar', {
                width: '100%',
                duration: 1.5,
                ease: 'power2.inOut',
            })
                .to('#loader', {
                    yPercent: -100,
                    duration: 0.8,
                    ease: 'power4.inOut',
                })
                .add(() => {
                    initHeroAnimations();
                }, '-=0.3');
        };

        const initScrollAnimations = () => {
            const splitElements = document.querySelectorAll('.split-text');
            splitElements.forEach((el) => {
                splitTextToSpans(el);
                gsap.fromTo(
                    el.querySelectorAll('.char'),
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.02,
                        duration: 0.6,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            });

            gsap.utils.toArray('.reveal-para').forEach((el) => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                    },
                });
            });

            const lookbookSection = document.getElementById('lookbook-section');
            const lookbookWrapper = document.getElementById('lookbook-wrapper');

            if (lookbookSection && lookbookWrapper && window.matchMedia('(min-width: 768px)').matches) {
                const getScrollAmount = () => -(lookbookWrapper.scrollWidth - window.innerWidth);

                gsap.to(lookbookWrapper, {
                    x: getScrollAmount,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: lookbookSection,
                        start: 'top top',
                        end: () => `+=${lookbookWrapper.scrollWidth - window.innerWidth}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                });
            }

            const timelineSection = document.getElementById('timeline-section');
            const timelineWrapper = document.getElementById('timeline-wrapper');
            const timelineProgress = document.getElementById('timeline-progress');

            if (timelineSection && timelineWrapper && window.matchMedia('(min-width: 768px)').matches) {
                const getTimelineScroll = () => -(timelineWrapper.scrollWidth - window.innerWidth);

                const tlTween = gsap.to(timelineWrapper, {
                    x: getTimelineScroll,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: timelineSection,
                        start: 'top top',
                        end: () => `+=${timelineWrapper.scrollWidth}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => {
                            gsap.set(timelineProgress, { width: `${self.progress * 100}%` });
                        },
                    },
                });

                const timelinePoints = document.querySelectorAll('.timeline-point');
                timelinePoints.forEach((point) => {
                    gsap.fromTo(
                        point.querySelector('.reveal-timeline-text'),
                        { opacity: 0, x: 20 },
                        {
                            opacity: 1,
                            x: 0,
                            duration: 0.5,
                            scrollTrigger: {
                                trigger: point,
                                containerAnimation: tlTween,
                                start: 'left center',
                                toggleActions: 'play none none reverse',
                            },
                        }
                    );
                });
            }
        };

        const initNavbar = () => {
            const nav = document.getElementById('navbar');

            ScrollTrigger.create({
                start: 'top -100',
                onUpdate: (self) => {
                    const progress = document.getElementById('scroll-progress');
                    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
                    if (progress) progress.style.width = `${scrolled}%`;

                    if (nav) {
                        if (self.scroll() > 50) {
                            nav.classList.add('glass', 'border-b', 'border-white/5', 'py-4');
                            nav.classList.remove('py-6');
                        } else {
                            nav.classList.remove('glass', 'border-b', 'border-white/5', 'py-4');
                            nav.classList.add('py-6');
                        }
                    }
                },
            });
        };

        const initFilters = () => {
            const buttons = document.querySelectorAll('.filter-btn');
            const items = document.querySelectorAll('.product-card');

            const handlers = [];

            buttons.forEach((btn) => {
                const handler = () => {
                    const filter = btn.dataset.filter;

                    buttons.forEach((b) => {
                        b.classList.remove('text-white');
                        b.classList.add('text-gray-500');
                    });
                    btn.classList.remove('text-gray-500');
                    btn.classList.add('text-white');

                    items.forEach((item) => {
                        const category = item.dataset.category;
                        if (filter === 'all' || category === filter) {
                            gsap.to(item, { autoAlpha: 1, scale: 1, display: 'block', duration: 0.4 });
                        } else {
                            gsap.to(item, { autoAlpha: 0, scale: 0.9, display: 'none', duration: 0.4 });
                        }
                    });
                };

                btn.addEventListener('click', handler);
                handlers.push({ element: btn, handler });
            });

            return () => {
                handlers.forEach(({ element, handler }) => element.removeEventListener('click', handler));
            };
        };

        const initInteractions = () => {
            const magnets = document.querySelectorAll('.magnet-btn');
            const magnetHandlers = [];

            magnets.forEach((btn) => {
                const onMove = (event) => {
                    const rect = btn.getBoundingClientRect();
                    const x = event.clientX - rect.left - rect.width / 2;
                    const y = event.clientY - rect.top - rect.height / 2;
                    gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
                };

                const onLeave = () => {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
                };

                btn.addEventListener('mousemove', onMove);
                btn.addEventListener('mouseleave', onLeave);
                magnetHandlers.push({ element: btn, onMove, onLeave });
            });

            const cards = document.querySelectorAll('.look-card');
            const cardHandlers = [];

            cards.forEach((card) => {
                const onMove = (event) => {
                    const rect = card.getBoundingClientRect();
                    const x = event.clientX - rect.left;
                    const y = event.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = ((y - centerY) / centerY) * -5;
                    const rotateY = ((x - centerX) / centerX) * 5;

                    gsap.to(card.querySelector('.card-inner'), {
                        rotationX: rotateX,
                        rotationY: rotateY,
                        duration: 0.5,
                        ease: 'power2.out',
                    });
                };

                const onLeave = () => {
                    gsap.to(card.querySelector('.card-inner'), {
                        rotationX: 0,
                        rotationY: 0,
                        duration: 0.5,
                        ease: 'power2.out',
                    });
                };

                card.addEventListener('mousemove', onMove);
                card.addEventListener('mouseleave', onLeave);
                cardHandlers.push({ element: card, onMove, onLeave });
            });

            return () => {
                magnetHandlers.forEach(({ element, onMove, onLeave }) => {
                    element.removeEventListener('mousemove', onMove);
                    element.removeEventListener('mouseleave', onLeave);
                });
                cardHandlers.forEach(({ element, onMove, onLeave }) => {
                    element.removeEventListener('mousemove', onMove);
                    element.removeEventListener('mouseleave', onLeave);
                });
            };
        };

        const initCursor = () => {
            if (!window.matchMedia('(min-width: 768px)').matches) return () => {};

            const cursor = document.getElementById('cursor-follower');
            if (!cursor) return () => {};

            const onMove = (event) => {
                gsap.to(cursor, {
                    x: event.clientX - 8,
                    y: event.clientY - 8,
                    duration: 0.1,
                    ease: 'power2.out',
                });
            };

            document.addEventListener('mousemove', onMove);

            const clickables = document.querySelectorAll('a, button, .look-card, .product-card');
            const hoverHandlers = [];

            clickables.forEach((el) => {
                const onEnter = () => gsap.to(cursor, { scale: 3, duration: 0.3 });
                const onLeave = () => gsap.to(cursor, { scale: 1, duration: 0.3 });
                el.addEventListener('mouseenter', onEnter);
                el.addEventListener('mouseleave', onLeave);
                hoverHandlers.push({ element: el, onEnter, onLeave });
            });

            return () => {
                document.removeEventListener('mousemove', onMove);
                hoverHandlers.forEach(({ element, onEnter, onLeave }) => {
                    element.removeEventListener('mouseenter', onEnter);
                    element.removeEventListener('mouseleave', onLeave);
                });
            };
        };

        let cleanupFilters;
        let cleanupInteractions;
        let cleanupCursor;

        const ctx = gsap.context(() => {
            initLoader();
            initNavbar();
            initScrollAnimations();
            cleanupFilters = initFilters();
            cleanupInteractions = initInteractions();
            cleanupCursor = initCursor();
            ScrollTrigger.refresh();
        }, rootRef);

        return () => {
            cleanupFilters?.();
            cleanupInteractions?.();
            cleanupCursor?.();
            ctx.revert();
        };
    }, []);

    useEffect(() => {
        if (!modalOpen) return;
        const modal = modalRef.current;
        if (modal && !modal.open) {
            modal.showModal();
        }
        if (modalBoxRef.current) {
            gsap.to(modalBoxRef.current, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.2)' });
        }
    }, [modalOpen]);

    const closeModal = () => {
        if (!modalRef.current || !modalBoxRef.current) {
            setModalOpen(false);
            return;
        }

        gsap.to(modalBoxRef.current, {
            scale: 0.95,
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                modalRef.current?.close();
                setModalOpen(false);
            },
        });
    };

    const handleDialogClick = (event) => {
        if (event.target === modalRef.current) {
            closeModal();
        }
    };

    return (
        <div
            ref={rootRef}
            className="bg-brand-black text-brand-light overflow-x-hidden cursor-none antialiased selection:bg-white selection:text-black"
        >
            <GrainOverlay />
            <CursorFollower />
            <Loader />
            <ScrollProgress />
            <Navbar onMenuToggle={() => setMenuOpen(true)} />
            <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

            <main>
                <HeroSection />
                <AboutSection />
                <LookbookSection />
                <ProductsSection />
                <TimelineSection />
                <CommunitySection onOpenModal={() => setModalOpen(true)} />
                <FooterSection />
            </main>

            <MembershipModal
                ref={modalRef}
                modalBoxRef={modalBoxRef}
                isOpen={modalOpen}
                onClose={closeModal}
                onDialogClick={handleDialogClick}
            />
        </div>
    );
};

export default AppRoot;
