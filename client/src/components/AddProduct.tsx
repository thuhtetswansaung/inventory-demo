import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type { ICreateProduct } from "../interface/product";
import { useCreateProduct } from "../hook/product";
import { useNavigate } from "react-router-dom";


const AddProduct = () => {
    const navigate = useNavigate()
    const { register, handleSubmit, reset, formState: { errors } } = useForm<ICreateProduct>();

    const { mutate: createProduct, isPending } = useCreateProduct();

    const onSubmit = (data: ICreateProduct) => {
        createProduct(data, {
            onSuccess: () => {
                reset();
                toast.success("Product created successfully");
                navigate('/')
                reset();
            },

            onError: (error: any) => {
                toast.error(
                    error?.response?.data?.message ||
                    "Failed to create product"
                );
            },
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-xl">
                <div className="rounded-lg bg-white p-6 shadow">
                    <h1 className="mb-6 text-2xl font-semibold">
                        Add Product
                    </h1>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        {/* Product Name */}

                        <div>
                            <label
                                htmlFor="productName"
                                className="mb-1 block text-sm font-medium"
                            >
                                Product Name
                            </label>

                            <input
                                id="productName"
                                type="text"
                                placeholder="Enter product name"
                                {...register("productName", {
                                    required: "Product name is required",
                                })}
                                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2"
                            />

                            {errors.productName && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.productName.message}
                                </p>
                            )}
                        </div>

                        {/* Category */}

                        <div>
                            <label
                                htmlFor="category"
                                className="mb-1 block text-sm font-medium"
                            >
                                Category
                            </label>

                            <select
                                id="category"
                                {...register("category", {
                                    required: "Category is required",
                                })}
                                className="w-full rounded-md border bg-white px-3 py-2 outline-none focus:ring-2"
                            >
                                <option value="">
                                    Select category
                                </option>

                                <option value="IT">
                                    IT
                                </option>

                                <option value="OFFICE_SUPPLY">
                                    Office Supply
                                </option>

                                <option value="FURNITURE">
                                    Furniture
                                </option>
                            </select>

                            {errors.category && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.category.message}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full rounded-md bg-black px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isPending
                                ? "Creating..."
                                : "Create Product"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;