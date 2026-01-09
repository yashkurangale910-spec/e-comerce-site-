import type { Product } from '../types/Product';

export const products: Product[] = [
    {
        id: 1,
        name: "Classic Easy Tote",
        price: "$248",
        priceValue: 248,
        image: "/products/tote-front.png",
        hoverImage: "/products/tote-hover.png",
        tag: "Best Seller",
        category: "bags",
        description: "A timeless tote crafted from premium Italian leather. Perfect for everyday use with a spacious interior and minimalist design.",
        details: [
            "Premium Italian leather",
            "Dimensions: 15\" W x 12\" H x 6\" D",
            "Interior zip pocket",
            "Magnetic snap closure",
            "Adjustable shoulder straps",
            "Handcrafted in Los Angeles"
        ],
        images: [
            "/products/tote-front.png",
            "/products/tote-hover.png",
            "/products/tote-front.png",
            "/products/tote-hover.png"
        ],
        colors: ["Black", "Cognac", "Navy"],
        inStock: true,
        rating: 4.8,
        reviewCount: 127
    },
    {
        id: 2,
        name: "Structured Leather Tote",
        price: "$278",
        priceValue: 278,
        image: "/products/structured-front.png",
        hoverImage: "/products/structured-hover.png",
        tag: "New Arrival",
        category: "bags",
        description: "Sophisticated structured tote with clean lines and premium hardware. Designed for the modern professional.",
        details: [
            "Full-grain leather",
            "Dimensions: 14\" W x 11\" H x 5\" D",
            "Multiple interior compartments",
            "Gold-tone hardware",
            "Detachable crossbody strap",
            "Made in Italy"
        ],
        images: [
            "/products/structured-front.png",
            "/products/structured-hover.png",
            "/products/structured-front.png",
            "/products/structured-hover.png"
        ],
        colors: ["Black", "Taupe", "Burgundy"],
        inStock: true,
        rating: 4.9,
        reviewCount: 89
    },
    {
        id: 3,
        name: "Leather Travel Case Set",
        price: "$128",
        priceValue: 128,
        image: "/products/pouch-front.png",
        hoverImage: "/products/pouch-hover.png",
        category: "accessories",
        description: "Versatile leather pouches perfect for organizing your essentials. Set of three in graduated sizes.",
        details: [
            "Vegetable-tanned leather",
            "Set includes: Large, Medium, Small",
            "Brass zipper closures",
            "Soft suede lining",
            "Water-resistant",
            "Handmade in Spain"
        ],
        images: [
            "/products/pouch-front.png",
            "/products/pouch-hover.png",
            "/products/pouch-front.png",
            "/products/pouch-hover.png"
        ],
        colors: ["Camel", "Black", "Olive"],
        inStock: true,
        rating: 4.7,
        reviewCount: 203
    },
    {
        id: 4,
        name: "Minimalist Crossbody",
        price: "$198",
        priceValue: 198,
        image: "/products/tote-front.png",
        hoverImage: "/products/tote-hover.png",
        category: "bags",
        description: "Sleek crossbody bag with adjustable strap. Perfect for hands-free convenience without compromising style.",
        details: [
            "Soft pebbled leather",
            "Dimensions: 9\" W x 7\" H x 3\" D",
            "Adjustable strap (22\"-26\")",
            "Interior card slots",
            "Magnetic flap closure",
            "Made in Portugal"
        ],
        images: [
            "/products/tote-front.png",
            "/products/tote-hover.png",
            "/products/tote-front.png",
            "/products/tote-hover.png"
        ],
        colors: ["Black", "Tan", "Forest Green"],
        inStock: true,
        rating: 4.6,
        reviewCount: 156
    },
    {
        id: 5,
        name: "Leather Wallet",
        price: "$78",
        priceValue: 78,
        image: "/products/pouch-front.png",
        hoverImage: "/products/pouch-hover.png",
        category: "accessories",
        description: "Slim leather wallet with RFID protection. Holds 8 cards and cash with a minimalist profile.",
        details: [
            "Full-grain leather",
            "RFID blocking technology",
            "8 card slots",
            "Bill compartment",
            "Slim profile (0.3\" thick)",
            "Handcrafted in USA"
        ],
        images: [
            "/products/pouch-front.png",
            "/products/pouch-hover.png",
            "/products/pouch-front.png",
            "/products/pouch-hover.png"
        ],
        colors: ["Black", "Brown", "Navy"],
        inStock: true,
        rating: 4.8,
        reviewCount: 312
    },
    {
        id: 6,
        name: "Everyday Backpack",
        price: "$298",
        priceValue: 298,
        image: "/products/structured-front.png",
        hoverImage: "/products/structured-hover.png",
        tag: "New Arrival",
        category: "bags",
        description: "Versatile leather backpack with laptop compartment. Combines functionality with timeless design.",
        details: [
            "Premium leather construction",
            "Padded laptop sleeve (fits 15\")",
            "Multiple interior pockets",
            "Adjustable padded straps",
            "Top handle for versatility",
            "Made in Italy"
        ],
        images: [
            "/products/structured-front.png",
            "/products/structured-hover.png",
            "/products/structured-front.png",
            "/products/structured-hover.png"
        ],
        colors: ["Black", "Cognac", "Charcoal"],
        inStock: false,
        rating: 4.9,
        reviewCount: 67
    }
];

export const getProductById = (id: number): Product | undefined => {
    return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
};

export const searchProducts = (query: string): Product[] => {
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
    );
};
