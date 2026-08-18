import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type {
  ICreateStockProduct,
  IUpdateStock,
} from "../interface/stock-product";

import {
  createStockProduct,
  getAllStock,
  getLowStock,
  updateStock,
} from "../api/stock-product";
import { toast } from "react-toastify";

export const useCreateStockProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ICreateStockProduct) =>
      createStockProduct(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["stock-products"],
      });

      queryClient.invalidateQueries({
        queryKey: ["low-stock"],
      });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to create stock.";

      toast.error(message);
    },
  });
};

export const useUpdateStock = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IUpdateStock) =>
      updateStock(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["stock-products"],
      });

      queryClient.invalidateQueries({
        queryKey: ["low-stock"],
      });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to update stock.";

      toast.error(message);
    },
  });
};

export const useGetLowStock = () => {
  return useQuery({
    queryKey: ["low-stock"],
    queryFn: getLowStock,
    retry: 1,
  });
};

export const useGetAllStock = () => {
  return useQuery({
    queryKey: ["stock-products"],
    queryFn: getAllStock,
    retry: 1,
  });
};