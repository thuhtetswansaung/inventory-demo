import { useForm } from "react-hook-form";
import type { ICreateStockProduct } from "../interface/stock-product";
import type { IProduct } from "../interface/product";

interface StockProductFormProps {
    products: IProduct[];
    onSubmit: (data: ICreateStockProduct) => void;
    isLoading?: boolean;
}

const StockProductForm = ({
    products,
    onSubmit,
    isLoading = false,
}: StockProductFormProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ICreateStockProduct>();

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
        >
            {/* Product */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Product
                </label>

                <select
                    {...register("productId", {
                        required: "Product is required",
                    })}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    defaultValue=""
                >
                    <option value="" disabled>
                        Select a product
                    </option>

                    {products.map((product) => (
                        <option
                            key={product.id}
                            value={product.id}
                        >
                            {product.productName} - {product.category}
                        </option>
                    ))}
                </select>

                {errors.productId && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.productId.message}
                    </p>
                )}
            </div>

            {/* SKU */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    SKU
                </label>

                <input
                    type="text"
                    {...register("SKU", {
                        required: "SKU is required",
                    })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    placeholder="e.g. MBA-M3-001"
                />

                {errors.SKU && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.SKU.message}
                    </p>
                )}
            </div>

            {/* Price */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Price
                </label>

                <input
                    type="number"
                    {...register("price", {
                        required: "Price is required",
                        valueAsNumber: true,
                        min: {
                            value: 0,
                            message: "Price cannot be negative",
                        },
                    })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    placeholder="Enter price"
                />

                {errors.price && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.price.message}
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
                            value: 0,
                            message: "Quantity cannot be negative",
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
                disabled={isLoading}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isLoading
                    ? "Creating..."
                    : "Add Stock Product"}
            </button>
        </form>
    );
};

export default StockProductForm;