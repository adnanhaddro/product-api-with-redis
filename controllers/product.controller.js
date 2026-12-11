import Product from "../models/product.model.js";
import redisClient from "../config/redis.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        await redisClient.del("products:/api/products");

        res.status(201).json({
        success: true,
        data: product,
        });
    } catch (error) {
        res.status(500).json({
        success: false,
        message: error.message,
        });
    }
};

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
        success: true,
        results: products.length,
        data: products,
        });
    } catch (error) {
        res.status(500).json({
        success: false,
        message: error.message,
        });
    }
};

// GET SINGLE PRODUCT
export const getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found",
        });
        }

        res.status(200).json({
        success: true,
        data: product,
        });
    } catch (error) {
        res.status(500).json({
        success: false,
        message: error.message,
        });
    }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
        );

        if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found",
        });
        }

        await redisClient.del("products:/api/products");

        res.status(200).json({
        success: true,
        data: product,
        });
    } catch (error) {
        res.status(500).json({
        success: false,
        message: error.message,
        });
    }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found",
        });
        }

        await redisClient.del("products:/api/products");

        res.status(200).json({
        success: true,
        message: "Product deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
        success: false,
        message: error.message,
        });
    }
};