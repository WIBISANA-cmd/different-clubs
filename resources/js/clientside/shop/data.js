export const categories = ['Outerwear', 'Tops', 'Bottoms', 'Accessories'];
export const sizes = ['S', 'M', 'L', 'XL'];

export const generateProducts = () => {
    const names = [
        'Void Parka', 'Structure Blazer', 'Oversized Tee', 'Pleated Trouser',
        'Utility Vest', 'Asymmetric Shirt', 'Wide Cargo', 'Leather Pouch',
        'Mock Neck', 'Cropped Hoodie', 'Tech Runner', 'Silver Chain',
        'Layered Short', 'Bomber Jacket', 'Ribbed Tank', 'Bucket Hat'
    ];

    return names.map((name, index) => ({
        id: index + 1,
        name,
        category: categories[index % categories.length],
        price: Math.floor(Math.random() * (150 - 25) + 25) * 10000 + 49000,
        colors: ['Black', index % 2 === 0 ? 'White' : 'Grey'],
        sizes,
        inStock: Math.random() > 0.15,
        isNew: index < 4,
        rating: (Math.random() * 2 + 3).toFixed(1),
    }));
};
