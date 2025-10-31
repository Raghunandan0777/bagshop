import { addProduct } from "../controllers/product.controller.js";
import express from "express";
import multer from "multer";
import { getProducts } from "../controllers/product.controller.js";
import { deleteProduct } from "../controllers/product.controller.js";
import { getSingleProduct } from "../controllers/product.controller.js";
import adminAuth from "../middleware/admin.auth.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();



router.post("/add", adminAuth, upload.array("images", 5), addProduct);
router.get("/get", getProducts);
router.delete("/remove/:id", adminAuth, deleteProduct);
router.get("/singleproduct/:id", getSingleProduct);

export default router;
