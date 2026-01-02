export const shippingRates = {
    regular: { price: 25000, est: '3-5 Days' },
    express: { price: 55000, est: '1-2 Days' },
};

export const provinces = {
    JB: ['Bandung', 'Bekasi', 'Depok', 'Bogor'],
    DKI: ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Utara', 'Jakarta Barat'],
    DIY: ['Yogyakarta', 'Sleman', 'Bantul'],
    BALI: ['Denpasar', 'Badung', 'Gianyar'],
};

export const fallbackCart = [
    { id: 101, name: 'Void Parka', variant: 'Black', size: 'L', qty: 1, price: 450000 },
    { id: 102, name: 'Structure Vest', variant: 'Grey', size: 'M', qty: 1, price: 320000 },
    { id: 103, name: 'Asymmetric Tee', variant: 'White', size: 'M', qty: 2, price: 120000 },
    { id: 104, name: 'Silver Chain', variant: 'Silver', size: 'OS', qty: 1, price: 280000 },
];
