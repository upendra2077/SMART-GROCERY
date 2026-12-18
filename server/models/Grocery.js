
import mongoose from "mongoose";

const grocerySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Fruits",
                "Vegetables",
                "Dairy",
                "Bakery",
                "Beverages",
                "Snacks",
                "Other"
            ]
        }
    },
    {
        timestamps: true
    }
);

const Grocery = mongoose.model("Grocery", grocerySchema);

export default Grocery;
