import type {
  ICreateStockProduct,
  ILowStockResponse,
  IStockProductListResponse,
  IStockProductResponse,
  IUpdateStock,
} from "../interface/stock-product";

import { api } from "./api";

export const createStockProduct = async (
  data: ICreateStockProduct
) => {
  const res = await api.post<IStockProductResponse>(
    "/stock",
    data
  );

  return res.data.data;
};

export const updateStock = async (
  data: IUpdateStock
) => {
  const res = await api.patch<IStockProductResponse>(
    "/stock/adjust",
    data
  );

  return res.data.data;
};

export const getLowStock = async () => {
  const res = await api.get<ILowStockResponse>(
    "/stock/products/low-stock"
  );

  return res.data.data;
};

export const getAllStock = async () => {
  const res = await api.get<IStockProductListResponse>(
    "/stock"
  );

  return res.data.data;
};