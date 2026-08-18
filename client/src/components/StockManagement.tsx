import StockProductForm from "./StockProductForm";
import UpdateStockForm from "./UpdateStockForm";
import type { ICreateStockProduct, IUpdateStock } from "../interface/stock-product";

import type { IProduct } from "../interface/product";
import type { IStockProductWithProduct } from "../interface/stock-product";

interface StockManagementProps {
    products: IProduct[];
    stockProducts: IStockProductWithProduct[];

    onCreateStock: (data: ICreateStockProduct) => void;
    onUpdateStock: (data: IUpdateStock) => void;

    isCreating?: boolean;
    isUpdating?: boolean;
}

const StockManagement = ({
    products,
    stockProducts,
    onCreateStock,
    onUpdateStock,
    isCreating = false,
    isUpdating = false,
}: StockManagementProps) => {
    return (
        <div className="grid gap-6 lg:grid-cols-2">

            {/* Add Stock */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Add Stock Product
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Create a new SKU for an existing product.
                    </p>
                </div>

                <StockProductForm
                    products={products}
                    onSubmit={onCreateStock}
                    isLoading={isCreating}
                />
            </div>

            {/* Update Stock */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Update Stock
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Add or remove quantity from existing stock.
                    </p>
                </div>

                <UpdateStockForm
                    products={stockProducts}
                    onSubmit={onUpdateStock}
                    isLoading={isUpdating}
                />
            </div>

        </div>
    );
};

export default StockManagement;