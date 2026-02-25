export interface Product {
    id: number;
    title: string;
    brand?: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    availabilityStatus: string;
    thumbnail: string;
}

export interface ProductApiResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}
