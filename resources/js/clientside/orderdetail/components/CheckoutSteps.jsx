import React from 'react';

const CheckoutSteps = () => (
    <div className="flex justify-center mb-12" id="checkout-steps">
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest">
            <div className="text-gray-500">Cart</div>
            <div className="w-8 h-[1px] bg-gray-800" />
            <div className="text-white font-bold">Details</div>
            <div className="w-8 h-[1px] bg-gray-800" />
            <div className="text-gray-500">Payment</div>
            <div className="w-8 h-[1px] bg-gray-800" />
            <div className="text-gray-500">Done</div>
        </div>
    </div>
);

export default CheckoutSteps;
