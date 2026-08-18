

export interface CreateStockProductRequest {
    productId: string;
    SKU: string;
    price: number;
    quantity: number;
}


export interface UpdateStockRequest {
  id: string;
  quantity: number;
}