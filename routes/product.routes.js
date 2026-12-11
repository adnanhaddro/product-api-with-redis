import express from "express";

import {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct,
} from "../controllers/product.controller.js";

import cache from "../middleware/cache.middleware.js";

const router = express.Router();

router.post("/", createProduct);

router.get("/", cache(60), getProducts);

router.get("/:id", cache(120), getProduct);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

export default router;