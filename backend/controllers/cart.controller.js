
import User from "../models/user.model.js";
import Product from "../models/product.model.js";

export const addToCart = async (req, res) => {
    try {
        const userId = req.params.userId;
        const { productId, quantity } = req.body;
        const user = await User.findById(userId);
        const product = await Product.findById(productId);

        if (!user || !product) {
            return res.status(404).json({ message: 'User or Product not found' });
        }
        const cartItemIndex = user.cart.findIndex(item => item.product.toString() === productId);
        if (cartItemIndex > -1) {
            user.cart[cartItemIndex].quantity += quantity;
        } else {
            user.cart.push({ product: productId, quantity });
        }
        await user.save();
        res.status(200).json({ message: 'Product added to cart', cart: user.cart });

        
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const getCart = async (req, res) => {
    try {
        const userId = req.params.userId;
        const user = await User.findById(userId).populate('cart.product');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ cart: user.cart });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
export const removeFromCart = async (req, res) => {
    try {
        const userId = req.params.userId;
        const { productId } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        user.cart = user.cart.filter(item => item.product.toString() !== productId);
        await user.save();
        res.status(200).json({ message: 'Product removed from cart', cart: user.cart });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


export const updateCartItem = async (req, res) => {
    try {
        const userId = req.params.userId;
        const { productId, quantity } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const cartItemIndex = user.cart.findIndex(item => item.product.toString() === productId);
        if (cartItemIndex > -1) {
            user.cart[cartItemIndex].quantity = quantity;
            await user.save();
            res.status(200).json({ message: 'Cart item updated', cart: user.cart });
        } else {
            res.status(404).json({ message: 'Product not found in cart' });
        }
        
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const clearCart = async (req, res) => {
    try {
        const userId = req.params.userId; 
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }   
        user.cart = [];
        await user.save();
        res.status(200).json({ message: 'Cart cleared', cart: user.cart });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }   
};
