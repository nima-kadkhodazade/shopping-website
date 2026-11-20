export type ProductType = "simple" | "variable";
export type ProductStatus = "draft" | "archived" | "published";

export interface Product {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    brand_id: number | null;
    category_id: number;
    product_type: ProductType;
    status: ProductStatus;
    variants: ProductVariant[];
}

export interface ProductVariant {
    id: number;
    product_id: number;
    title: string;
    sku: string | null;
    price: number;
    stock: number;
    is_active: boolean;
    weight_value: number | null;
    weight_unit: "g" | "kg" | null;
}