import { createProduct, getProducts } from "../controller/product.controller";
import { Router } from "express";

const route = Router()

route.post('/', createProduct)
route.get('/', getProducts)

export default route