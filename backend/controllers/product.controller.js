
import Product from "../models/product.model.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

export const addProduct = async (req, res) => {
  try {
    const { name, price, description, category, brand, stock } = req.body;

    // Validate file(s)
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Please upload at least one image" });
    }

    const uploadedImages = [];

    for (const file of req.files) {
      // Upload each file to Cloudinary
      const result = await cloudinary.uploader.upload(file.path, {
        folder: "products",
      });

      uploadedImages.push({
        public_id: result.public_id,
        imageUrl: result.secure_url,
      });

      // Delete local file after upload
      fs.unlinkSync(file.path);
    }

    // Create product in MongoDB
    const newProduct = new Product({
      name,
      price,
      description,
      category,
      brand,
      stock,
      images: uploadedImages,
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({
      message: "Error adding product",
      error: error.message,
    });
  }
};


export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
};


export const deleteProduct = async (req, res) => {

  try {
    const {id} = req.params;
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error: error.message });
  }
}

 // get single product 
  export const getSingleProduct = async (req, res) => {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.status(200).json({ product });
    } catch (error) {
      res.status(500).json({ message: "Error fetching product", error: error.message });
    }
  };