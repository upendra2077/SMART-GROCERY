
import express from "express";
import mongoose from "mongoose";
import Grocery from "../models/Grocery.js";

const router = express.Router();

// 1. CREATE - Add a grocery item
router.post("/", async (req, res) => {
    try {
        const { name, quantity, price, category } = req.body;

        if (!name || !category || quantity == null || price == null) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const grocery = await Grocery.create({
            name,
            quantity,
            price,
            category
        });

        res.status(201).json({
            success: true,
            message: "Grocery item added successfully",
            data: grocery
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


// 2. READ - Get all grocery items
router.get("/", async (req, res) => {
    try {
        const groceries = await Grocery.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: groceries.length,
            data: groceries
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// 3. SUMMARY - Calculate shopping amount
router.get("/summary", async (req, res) => {
    try {
        const groceries = await Grocery.find();

        const totalItems = groceries.length;

        const totalQuantity = groceries.reduce(
            (sum, item) => sum + item.quantity, 0
        );

        const totalAmount = groceries.reduce(
            (sum, item) => sum + (item.quantity * item.price), 0
        );

        res.status(200).json({
            success: true,
            totalItems,
            totalQuantity,
            totalAmount
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// 4. UPDATE - Update a grocery item
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid grocery ID"
            });
        }

        const updatedGrocery = await Grocery.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedGrocery) {
            return res.status(404).json({
                success: false,
                message: "Grocery item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Grocery item updated successfully",
            data: updatedGrocery
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


// 5. DELETE - Delete a grocery item
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid grocery ID"
            });
        }

        const deletedGrocery = await Grocery.findByIdAndDelete(id);

        if (!deletedGrocery) {
            return res.status(404).json({
                success: false,
                message: "Grocery item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Grocery item deleted successfully",
            data: deletedGrocery
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
