import {
    useGetLowStock,
    useCreateStockProduct,
    useGetAllStock,
    useUpdateStock,
} from "../hook/stock-product";

import type {
    ICreateStockProduct,
    IUpdateStock,
} from "../interface/stock-product";

import { useGetProducts } from "../hook/product";

import LowStockTable from "../components/LowStockTable";
import InventoryTable from "../components/InventoryTable";
import StockManagement from "../components/StockManagement";

const Home = () => {
    // Low stock
    const {
        data: lowStockProducts = [],
        isLoading: isLowStockLoading,
        isError: isLowStockError,
    } = useGetLowStock();

    // All products
    const {
        data: allProducts = [],
        isLoading: isProductsLoading,
        isError: isProductsError,
    } = useGetProducts();

    // All stock
    const {
        data: allStockProducts = [],
        isLoading: isAllStockLoading,
        isError: isAllStockError,
    } = useGetAllStock();

    // Create stock
    const { mutate: createStockProduct, isPending: isCreating } = useCreateStockProduct();

    // Update stock
    const { mutate: updateStock, isPending: isUpdating} = useUpdateStock();

    const handleCreateStockProduct = ( data: ICreateStockProduct ) => {
        createStockProduct(data);
    };

    const handleUpdateStock = (data: IUpdateStock) => {
        updateStock(data);
    };

    const isLoading =
        isLowStockLoading ||
        isProductsLoading ||
        isAllStockLoading;

    const isError =
        isLowStockError ||
        isProductsError ||
        isAllStockError;

    if (isLoading) {
        return (
            <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-gray-50">
                <p className="text-gray-500">
                    Loading inventory...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-gray-50">
                <div className="rounded-lg bg-white p-8 text-center shadow">
                    <h2 className="mb-2 text-lg font-semibold text-red-600">
                        Failed to load inventory
                    </h2>

                    <p className="text-gray-500">
                        Could not load inventory products.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-73px)] bg-gray-50 p-6">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Inventory Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Monitor your inventory and manage stock.
                    </p>
                </div>

                {/* All Inventory */}
                <div className="mb-6">
                    <InventoryTable
                        products={allStockProducts}
                    />
                </div>

                {/* Low Stock */}
                <div className="mb-6">
                    <LowStockTable
                        products={lowStockProducts}
                    />
                </div>

                

                {/* Stock Management */}
                <StockManagement
                    products={allProducts}
                    stockProducts={allStockProducts}
                    onCreateStock={handleCreateStockProduct}
                    onUpdateStock={handleUpdateStock}
                    isCreating={isCreating}
                    isUpdating={isUpdating}
                />

            </div>
        </div>
    );
};

export default Home;