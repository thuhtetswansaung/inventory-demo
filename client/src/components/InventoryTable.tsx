import type { IStockProductWithProduct } from "../interface/stock-product";

interface InventoryTableProps {
    products: IStockProductWithProduct[];
}

const InventoryTable = ({ products }: InventoryTableProps) => {
    return (
        <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                        All Inventory
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        All stock products in your inventory.
                    </p>
                </div>

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-600">
                    {products.length}{" "}
                    {products.length === 1 ? "Product" : "Products"}
                </span>
            </div>

            {products.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-gray-500">
                        No inventory products.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="px-4 py-3 text-sm font-semibold text-gray-600">
                                    Product
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-gray-600">
                                    Category
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-gray-600">
                                    SKU
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-gray-600">
                                    Price
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-gray-600">
                                    Quantity
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-gray-600">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((stock) => {
                                const isLowStock = stock.quantity < 5;

                                return (
                                    <tr
                                        key={stock.id}
                                        className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-4">
                                            <p className="font-medium text-gray-900">
                                                {stock.product.productName}
                                            </p>

                                            <p className="text-xs text-gray-400">
                                                {stock.product.id}
                                            </p>
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                                {stock.product.category}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {stock.SKU}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            ${stock.price}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={
                                                    isLowStock
                                                        ? "rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600"
                                                        : "rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-600"
                                                }
                                            >
                                                {stock.quantity}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={
                                                    isLowStock
                                                        ? "rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600"
                                                        : "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600"
                                                }
                                            >
                                                {isLowStock
                                                    ? "Low Stock"
                                                    : "In Stock"}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default InventoryTable;