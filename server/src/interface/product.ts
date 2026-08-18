export type ProductCategory =
    "IT" |
    "OFFICE_SUPPLY" |
    "FURNITURE"

export interface CreateProductRequest {
    productName: string;
    category: ProductCategory;
}


