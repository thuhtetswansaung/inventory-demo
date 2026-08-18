import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ICreateProduct } from "../interface/product";
import { createProduct, getProducts } from "../api/product";
import { toast } from "react-toastify";


export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ICreateProduct) =>
      createProduct(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to create product.";

      toast.error(message);
    },
  });
};

export const useGetProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    retry: 1,
  });
};
