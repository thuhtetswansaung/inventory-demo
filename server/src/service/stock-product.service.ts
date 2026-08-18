import prisma from " config/prisma_client";
import { CreateStockProductRequest, UpdateStockRequest } from "interface/stock_product";
import { AppError } from "utils/app-error";

export class StockProductService {
    async create(data: CreateStockProductRequest) {
        const product = await prisma.product.findUnique({
            where: {
                id: data.productId,
            },
        });

        if (!product) {
            throw new AppError("Product not found", 404);
        }

        const existingStock = await prisma.stock_Product.findUnique({
            where: {
                SKU: data.SKU,
            },
        });

        if (existingStock) {
            throw new AppError("SKU already exists", 409);
        }

        const stockProduct = await prisma.stock_Product.create({
            data: {
                productId: data.productId,
                SKU: data.SKU,
                price: data.price,
                quantity: data.quantity,
            },
        });

        return stockProduct;
    }

    async updateStock(data: UpdateStockRequest) {
        const stockProduct = await prisma.stock_Product.findUnique({
            where: {
                id: data.id,
            },
        });

        if (!stockProduct) {
            throw new AppError("Stock product not found", 404);
        }

        const newQuantity = stockProduct.quantity + data.quantity;

        if (newQuantity < 0) {
            throw new AppError("Stock quantity cannot be below 0", 400);
        }

        const updatedStock = await prisma.stock_Product.update({
            where: {
                id: data.id,
            },
            data: {
                quantity: newQuantity,
            },
        });

        return updatedStock;
    }

    async getStock(){
         const products = await prisma.stock_Product.findMany({
            orderBy: {
                createdAt: "desc",
            },
            include: {
                product: true,
            },
        });

        return products;
    }

    async getLowStock() {
        const products = await prisma.stock_Product.findMany({
            where: {
                quantity: {
                    lt: 5,
                },
            },
            include: {
                product: true,
            },
        });

        return products;
    }


}