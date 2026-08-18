import type { ICreateProduct, IProduct, IProductListResponse } from "../interface/product";
import { api } from "./api";

export const createProduct = async (data: ICreateProduct) => {
  const res = await api.post<IProduct>("/products", data);
  return res.data;
};


export const getProducts = async (): Promise<IProduct[]> => {
    const res = await api.get<IProductListResponse>("/products");

    return res.data.data;
};