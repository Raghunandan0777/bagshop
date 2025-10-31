import orderModel from "../models/order.model.js";
import userModel from "../models/user.model.js";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

//   placing order using
export const placingOrder = async (req, res) => {

     try {
        const userId = req.user._id;
        const {products, totalAmount, address} = req.body;
        
        const newOrder = new orderModel({
            userId,
            products,
            totalAmount,
            address,
            paymentMethod: "COD",
            payment: true,
            date: new Date()
        })
        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, {$push: {orders: newOrder._id}})
        res.status(201).json({message: "Order placed successfully", order: newOrder});
     } catch (error) {
        res.status(500).json({message: "Error placing order", error: error.message});
     }
};

// placing order using stripe
export const placeOrderStripe = async (req, res) => {
    try {
        const userId = req.user._id;
        const { products, totalAmount, address } = req.body;
        const origin = req.headers.origin || "http://localhost:5000";

        // build line items for Stripe Checkout
        const line_items = products.map((product) => ({
            price_data: {
                currency: "usd",
                product_data: {
                    name: product.name,
                },
                unit_amount: Math.round(product.price * 100),
            },
            quantity: product.quantity,
        }));

        // create a checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items,
            mode: "payment",
            success_url: `${origin}/verify?success=true`,
            cancel_url: `${origin}/verify?success=false`,
        });

        // create order record (payment will be verified via webhook or on success callback)
        const newOrder = new orderModel({
            userId,
            products,
            totalAmount,
            address,
            paymentMethod: "Stripe",
            payment: false,
            date: new Date(),
            stripeSessionId: session.id
        });

        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, { $push: { orders: newOrder._id } });

        // return checkout url and order info
        res.status(201).json({ success: true, checkoutUrl: session.url, order: newOrder });
    } catch (error) {
        res.status(500).json({ message: "Error placing order", error: error.message });
    }
};
