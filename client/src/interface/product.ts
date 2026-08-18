export type ProductCategory =
    | "IT"
    | "OFFICE_SUPPLY"
    | "FURNITURE";


export interface ICreateProduct {
    productName: string;
    category: ProductCategory;
}


export interface IProduct {
    id: string;
    productName: string;
    category: ProductCategory;
    createdAt: string;
    updatedAt: string;
}

export interface IProductListResponse {
  success: boolean;
  data: IProduct[];
}

export interface IProductListResponse {
    success: boolean;
    data: IProduct[];
}

export interface IProductResponse {
    success: boolean;
    data: IProduct;
}