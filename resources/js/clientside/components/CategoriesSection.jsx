import React from 'react';

const CategoriesSection = ({ categories }) => (
    <section id="categories" className="py-24 bg-black relative">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map((category) => (
                    <div
                        key={category.title}
                        className="group relative h-[500px] overflow-hidden border border-neutral-800 bg-neutral-900 cursor-pointer tilt-card reveal"
                        style={{ transitionDelay: `${category.delay}ms` }}
                    >
                        <img
                            src={category.image}
                            alt={category.title}
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition duration-700 group-hover:scale-110 grayscale"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-8 tilt-inner">
                            <h3 className="text-3xl font-display font-bold uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition duration-500">
                                {category.title}
                            </h3>
                            <div className="w-full h-[1px] bg-white transform scale-x-0 group-hover:scale-x-100 transition duration-500 origin-left" />
                            <p className="text-xs text-neutral-300 mt-2 opacity-0 group-hover:opacity-100 transition delay-100 duration-500">
                                {category.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default CategoriesSection;
