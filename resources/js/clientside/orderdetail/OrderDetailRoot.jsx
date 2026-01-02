import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BuyerSection from './components/BuyerSection';
import CheckoutSteps from './components/CheckoutSteps';
import Header from './components/Header';
import InitialLoader from './components/InitialLoader';
import NoiseOverlay from './components/NoiseOverlay';
import OrderSummary from './components/OrderSummary';
import PaymentSection from './components/PaymentSection';
import ShippingMethodSection from './components/ShippingMethodSection';
import ShippingSection from './components/ShippingSection';
import SuccessModal from './components/SuccessModal';
import Toast from './components/Toast';
import { fallbackCart, provinces, shippingRates } from './constants';

gsap.registerPlugin(ScrollTrigger);

const CART_STORAGE_KEY = 'dc_cart';

const formatIDR = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
        .format(value)
        .replace(/\u00A0/g, ' ');

const OrderDetailRoot = () => {
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [shippingMethod, setShippingMethod] = useState('regular');
    const [sameBilling, setSameBilling] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [voucherCode, setVoucherCode] = useState('');
    const [appliedVoucher, setAppliedVoucher] = useState(null);
    const [voucherMessage, setVoucherMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [province, setProvince] = useState('');
    const [successOpen, setSuccessOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const refs = {
        fullname: useRef(null),
        email: useRef(null),
        phone: useRef(null),
        postal: useRef(null),
        address1: useRef(null),
        city: useRef(null),
        cc_num: useRef(null),
        cc_cvc: useRef(null),
        cc_exp: useRef(null),
        cc_name: useRef(null),
    };

    useEffect(() => {
        document.body.className = 'overflow-x-hidden';
        return () => {
            document.body.className = '';
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const stored = window.localStorage.getItem(CART_STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setCart(parsed.map((item) => ({
                        id: item.id,
                        name: item.name,
                        variant: item.variant || 'Monochrome',
                        size: item.size || 'M',
                        qty: item.qty || item.quantity || 1,
                        price: item.price,
                        category: item.category || 'Outerwear',
                    })));
                    return;
                }
            } catch (error) {
                console.warn('Failed to parse cart');
            }
        }
        setCart(fallbackCart);
    }, []);

    useEffect(() => {
        if (loading) return;
        const sections = gsap.utils.toArray('.gsap-reveal');
        sections.forEach((section) => {
            gsap.to(section, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                },
            });
        });

        const itemRows = document.querySelectorAll('.item-row');
        gsap.to(itemRows, { opacity: 1, x: 0, stagger: 0.1, delay: 0.3, duration: 0.5 });

        ScrollTrigger.create({
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
                const progress = document.getElementById('scroll-progress');
                if (progress) progress.style.width = `${self.progress * 100}%`;
            },
        });
    }, [loading, cart.length]);

    const cities = useMemo(() => provinces[province] || [], [province]);

    const shippingCost = useMemo(() => {
        const baseCost = shippingRates[shippingMethod]?.price || 0;
        if (appliedVoucher === 'FREESHIP' && shippingMethod === 'regular') {
            return 0;
        }
        return baseCost;
    }, [shippingMethod, appliedVoucher]);

    const summary = useMemo(() => {
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        let discount = 0;
        if (appliedVoucher === 'DC10') {
            discount = Math.min(subtotal * 0.1, 100000);
        }
        const rawAdmin = (subtotal - discount) * 0.015;
        const admin = Math.min(Math.ceil(rawAdmin / 100) * 100, 25000);
        const total = subtotal - discount + shippingCost + admin;
        const date = new Date();
        const daysToAdd = shippingMethod === 'regular' ? 5 : 2;
        date.setDate(date.getDate() + daysToAdd);
        const dateStr = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

        return {
            subtotal,
            discount,
            shipping: shippingCost,
            admin,
            total,
            estimatedDelivery: dateStr,
            voucherMessage,
        };
    }, [cart, appliedVoucher, shippingCost, shippingMethod, voucherMessage]);

    const registerField = (name) => ({
        ref: refs[name],
        onInput: () => setErrors((prev) => ({ ...prev, [name]: false })),
    });

    const handleProvinceChange = (value) => {
        setProvince(value);
        setErrors((prev) => ({ ...prev, province: false, city: false }));
    };

    const showToast = (title, message) => {
        const toast = document.getElementById('toast');
        const titleEl = document.getElementById('toast-title');
        const msgEl = document.getElementById('toast-msg');
        const icon = document.getElementById('toast-icon');
        if (!toast || !titleEl || !msgEl || !icon) return;

        titleEl.innerText = title;
        msgEl.innerText = message;
        icon.className = `w-2 h-2 rounded-full ${title === 'Error' ? 'bg-brand-error' : 'bg-green-500'}`;

        gsap.to(toast, { x: 0, duration: 0.3, ease: 'power2.out' });
        setTimeout(() => {
            gsap.to(toast, { x: '100%', duration: 0.3, ease: 'power2.in' });
        }, 3000);
    };

    const applyVoucher = () => {
        const code = voucherCode.toUpperCase().trim();
        if (!code) return;

        if (code === 'DC10') {
            setAppliedVoucher('DC10');
            setVoucherMessage('Voucher applied: 10% Discount');
            showToast('Success', 'Voucher DC10 applied!');
        } else if (code === 'FREESHIP') {
            setAppliedVoucher('FREESHIP');
            setVoucherMessage('Voucher applied: Free Regular Shipping');
            showToast('Success', 'Free Shipping applied!');
        } else {
            setAppliedVoucher(null);
            setVoucherMessage('Invalid voucher code');
            showToast('Error', 'Invalid voucher code');
        }
    };

    const validateForm = () => {
        const required = ['fullname', 'email', 'phone', 'postal', 'address1'];
        const newErrors = {};

        required.forEach((field) => {
            if (!refs[field].current?.value?.trim()) {
                newErrors[field] = true;
            }
        });

        if (!province) newErrors.province = true;
        if (!refs.city.current?.value) newErrors.city = true;

        if (!paymentMethod) {
            showToast('Error', 'Please select a payment method');
            document.getElementById('sec-payment')?.scrollIntoView({ behavior: 'smooth' });
            setErrors(newErrors);
            return false;
        }

        if (paymentMethod === 'cc') {
            if (!refs.cc_num.current?.value?.trim()) newErrors.cc_num = true;
            if (!refs.cc_cvc.current?.value?.trim()) newErrors.cc_cvc = true;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event) => {
        if (event) event.preventDefault();
        if (!validateForm()) return;

        setSubmitting(true);
        setTimeout(() => {
            const orderData = {
                id: 'DC-2026-00041',
                buyer: {
                    name: refs.fullname.current?.value || '',
                    email: refs.email.current?.value || '',
                },
                items: cart,
                totals: summary,
                date: new Date().toISOString(),
            };
            localStorage.setItem('differentclubs_last_order', JSON.stringify(orderData));
            setSubmitting(false);
            setSuccessOpen(true);
        }, 1500);
    };

    return (
        <div className="bg-brand-black text-brand-light overflow-x-hidden selection:bg-white selection:text-black">
            <NoiseOverlay />
            <Toast />
            <InitialLoader visible={loading} />
            <div className="fixed top-0 left-0 h-[2px] bg-white z-[60] w-0 transition-all duration-300" id="scroll-progress" />
            <Header />

            <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
                <CheckoutSteps />

                <form className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative" onSubmit={handleSubmit}>
                    <div className="lg:col-span-7 space-y-12">
                        <BuyerSection registerField={registerField} errors={errors} />
                        <ShippingSection
                            registerField={registerField}
                            errors={errors}
                            province={province}
                            onProvinceChange={handleProvinceChange}
                            cities={cities}
                        />
                        <ShippingMethodSection
                            method={shippingMethod}
                            onChange={setShippingMethod}
                            sameBilling={sameBilling}
                            onToggleBilling={setSameBilling}
                        />
                        <PaymentSection
                            paymentMethod={paymentMethod}
                            onChange={setPaymentMethod}
                            registerField={registerField}
                            errors={errors}
                        />
                    </div>

                    <div className="lg:col-span-5 relative">
                        <OrderSummary
                            cart={cart}
                            summary={summary}
                            voucher={voucherCode}
                            onVoucherChange={setVoucherCode}
                            onApplyVoucher={applyVoucher}
                            onSubmit={handleSubmit}
                            submitting={submitting}
                        />
                    </div>
                </form>
            </main>

            <SuccessModal
                open={successOpen}
                paymentMethod={paymentMethod}
                total={summary.total}
                onClose={() => setSuccessOpen(false)}
            />
        </div>
    );
};

export default OrderDetailRoot;
