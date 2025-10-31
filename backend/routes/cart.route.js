import { addToCart, getCart, removeFromCart, updateCartItem, clearCart } from "../controllers/cart.controller.js";

import express from 'express';
const router = express.Router();

router.post('/:userId/add', addToCart);
router.get('/:userId', getCart);
router.delete('/:userId/remove', removeFromCart);
router.put('/:userId/update', updateCartItem);
router.delete('/:userId/clear', clearCart);

export default router;