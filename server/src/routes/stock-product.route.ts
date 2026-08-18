import { createStockProduct, getLowStock, getProducts, updateStock } from "../controller/stock-product.controller";
import { Router } from "express";

const route = Router()

route.post('/', createStockProduct)
route.patch('/adjust', updateStock)
route.get('', getProducts)
route.get('/products/low-stock', getLowStock)

export default route