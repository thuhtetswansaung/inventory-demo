export type TransactionType =
 "IN" |
"OUT";

export interface CreateTransactionRequest {
  st_productId: string;
  type: TransactionType;
  quantity: number;
  reason?: string;
}