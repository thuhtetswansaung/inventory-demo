import prisma from " config/prisma_client";
import { CreateProductRequest } from "interface/product";
import { AppError } from "utils/app-error";

export class ProductService {
    async create(data: CreateProductRequest) {

        const existingProduct = await prisma.product.findFirst({
            where: {
                productName: data.productName
            }
        })

        if (existingProduct) {
            throw new AppError("Product already exists", 409);
        }

        const product = await prisma.product.create({
            data: {
                productName: data.productName,
                category: data.category,
            },
        })

        return product
    }

    async getAll() {
        const products = await prisma.product.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return products;
    }
}