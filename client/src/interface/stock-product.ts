import type { IProduct } from "./product";

export interface ICreateStockProduct {
  productId: string;
  SKU: string;
  price: number;
  quantity: number;
}

export interface IUpdateStock {
  id: string;
  quantity: number;
}

export interface IStockProduct {
  id: string;
  productId: string;
  SKU: string;
  price: number;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface IStockProductWithProduct
  extends IStockProduct {
  product: IProduct;
}

export interface ILowStockResponse {
  success: boolean;
  data: IStockProductWithProduct[];
}

export interface IStockProductResponse {
  success: boolean;
  data: IStockProduct;
}

export interface IStockProductListResponse {
  success: boolean;
  data: IStockProductWithProduct[];
}