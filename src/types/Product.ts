export interface Product {
    id: number;
    name: string;
    price: string;
    priceValue: number;
    image: string;
    hoverImage: string;
    tag?: string;
    category: string;
    description: string;
    details: string[];
    images: string[];
    sizes?: string[];
    colors?: string[];
    inStock: boolean;
    rating?: number;
    reviewCount?: number;
}

export interface CartItem {
    id: number;
    name: string;
    price: string;
    image: string;
    quantity: number;
    size?: string;
    color?: string;
}
