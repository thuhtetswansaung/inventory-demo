import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler";
import { StockProductService } from "../service/stock-product.service";

const stockProductService = new StockProductService

export const createStockProduct = asyncHandler(async (req: Request, res: Response) => {
    const stockProduct = await stockProductService.create(req.body);

    res.status(201).json({
        success: true,
        data: stockProduct,
    });
}
);

export const updateStock = asyncHandler(async (req: Request, res: Response) => {
    const stockProduct = await stockProductService.updateStock(req.body);

    res.status(200).json({
        success: true,
        data: stockProduct,
    });
}
);

export const getLowStock = asyncHandler(async( req: Request, res: Response) =>{
    const lowStock = await stockProductService.getLowStock()

    res.status(200).json({
        success: true,
        data: lowStock,
    });
})

export const getProducts = asyncHandler( async (req: Request, res: Response) => {
        const products = await stockProductService.getStock();

        res.status(200).json({
            success: true,
            data: products,
        });
    }
);