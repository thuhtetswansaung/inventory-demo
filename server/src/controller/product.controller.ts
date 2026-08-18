import { Request, Response } from "express";
import { ProductService } from "../service/product.service";
import { asyncHandler } from "../utils/async-handler";

const productService = new ProductService()

export const createProduct = asyncHandler(async(req: Request, res: Response)=>{
    const product = await productService.create(req.body)

    res.status(201).json({
        success: true,
        data: product
    })
})

export const getProducts = asyncHandler( async (req: Request, res: Response) => {
        const products = await productService.getAll();

        res.status(200).json({
            success: true,
            data: products,
        });
    }
);