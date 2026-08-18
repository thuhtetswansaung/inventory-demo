import { useForm } from "react-hook-form";
import type {
  IStockProductWithProduct,
  IUpdateStock,
} from "../interface/stock-product";

interface UpdateStockFormProps {
  products: IStockProductWithProduct[];
  onSubmit: (data: IUpdateStock) => void;
  isLoading?: boolean;
}

interface UpdateStockFormData {
  id: string;
  quantity: number;
  type: "IN" | "OUT";
}

const UpdateStockForm = ({
  products,
  onSubmit,
  isLoading = false,
}: UpdateStockFormProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdateStockFormData>();

  const submitHandler = (data: UpdateStockFormData) => {
    const quantity =
      data.type === "OUT"
        ? -Math.abs(data.quantity)
        : Math.abs(data.quantity);

    onSubmit({
      id: data.id,
      quantity,
    });
    reset()
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-5"
    >
      {/* Stock Product */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Stock Product
        </label>

        <select
          {...register("id", {
            required: "Stock product is required",
          })}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          defaultValue=""
        >
          <option value="" disabled>
            Select a stock product
          </option>

          {products.map((stock) => (
            <option key={stock.id} value={stock.id}>
              {stock.product.productName} - {stock.SKU} (
              {stock.quantity} in stock)
            </option>
          ))}
        </select>

        {errors.id && (
          <p className="mt-1 text-sm text-red-500">
            {errors.id.message}
          </p>
        )}
      </div>

      {/* Transaction Type */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Transaction Type
        </label>

        <select
          {...register("type", {
            required: "Transaction type is required",
          })}
          defaultValue="IN"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="IN">Stock In (+)</option>
          <option value="OUT">Stock Out (-)</option>
        </select>

        {errors.type && (
          <p className="mt-1 text-sm text-red-500">
            {errors.type.message}
          </p>
        )}
      </div>

      {/* Quantity */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Quantity
        </label>

        <input
          type="number"
          {...register("quantity", {
            required: "Quantity is required",
            valueAsNumber: true,
            min: {
              value: 1,
              message: "Quantity must be at least 1",
            },
          })}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          placeholder="Enter quantity"
        />

        {errors.quantity && (
          <p className="mt-1 text-sm text-red-500">
            {errors.quantity.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || products.length === 0}
        className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? "Updating..." : "Update Stock"}
      </button>
    </form>
  );
};

export default UpdateStockForm;