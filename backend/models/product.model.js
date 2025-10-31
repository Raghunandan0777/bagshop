import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },

    category: {
        type: String,
    },

    brand: {
        type: String,
        required: true,
    },
     Stock: {
        type: Number,
        required: true,
        default: 0,
    },

    images: [
      {
        public_id: { type: String },
        imageUrl: { type: String },
      },
    ],
}, {
    timestamps: true,
});

const Product = mongoose.model("Product", productSchema);

export default Product;
