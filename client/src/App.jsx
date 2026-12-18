
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import GroceryForm from "./components/GroceryForm";
import GroceryList from "./components/GroceryList";

import {
    getGroceries,
    getSummary,
    addGrocery,
    updateGrocery,
    deleteGrocery
} from "./services/api";

import "./App.css";

function App() {
    const [groceries, setGroceries] = useState([]);

    const [summary, setSummary] = useState({
        totalItems: 0,
        totalQuantity: 0,
        totalAmount: 0
    });

    const [editingGrocery, setEditingGrocery] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch all groceries and dashboard summary
    const fetchData = async () => {
        try {
            const [groceryResponse, summaryResponse] =
                await Promise.all([
                    getGroceries(),
                    getSummary()
                ]);

            // Backend GET response contains records in "data"
            setGroceries(groceryResponse.data.data ?? []);

            setSummary({
                totalItems: summaryResponse.data.totalItems ?? 0,
                totalQuantity: summaryResponse.data.totalQuantity ?? 0,
                totalAmount: summaryResponse.data.totalAmount ?? 0
            });

        } catch (error) {
            console.error("Fetch error:", error);
            toast.error("Unable to load grocery data.");
        } finally {
            setLoading(false);
        }
    };

    // Load data when application starts
    useEffect(() => {
        fetchData();
    }, []);

    // Add or update grocery
    const handleSubmit = async (data) => {
        try {
            if (editingGrocery) {
                await updateGrocery(editingGrocery._id, data);

                toast.success("Grocery updated successfully!");

                setEditingGrocery(null);
            } else {
                await addGrocery(data);

                toast.success("Grocery added successfully!");
            }

            await fetchData();

        } catch (error) {
            console.error("Save error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to save grocery."
            );
        }
    };

    // Delete grocery
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this grocery?"
        );

        if (!confirmed) return;

        try {
            await deleteGrocery(id);

            toast.success("Grocery deleted successfully!");

            if (editingGrocery?._id === id) {
                setEditingGrocery(null);
            }

            await fetchData();

        } catch (error) {
            console.error("Delete error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to delete grocery."
            );
        }
    };

    return (
        <div className="app-container">

            <Toaster position="top-right" />

            <Navbar />

            <main className="main-content">

                {/* Welcome Section */}
                <div className="welcome-section">
                    <div>
                        <span className="welcome-label">
                            GROCERY MANAGEMENT SYSTEM
                        </span>

                        <h1>
                            Manage Your <span>Groceries</span>
                        </h1>

                        <p>
                            Organize your shopping list and track
                            your grocery expenses in one place.
                        </p>
                    </div>
                </div>

                {/* Dashboard */}
                <Dashboard summary={summary} />

                {/* Grocery Form and Inventory */}
                <div className="content-grid">

                    <GroceryForm
                        onSubmit={handleSubmit}
                        editingGrocery={editingGrocery}
                        onCancel={() => setEditingGrocery(null)}
                    />

                    <section className="inventory-section">

                        {loading ? (
                            <div className="loading-state">
                                Loading groceries...
                            </div>
                        ) : (
                            <GroceryList
                                groceries={groceries}
                                onEdit={setEditingGrocery}
                                onDelete={handleDelete}
                            />
                        )}

                    </section>

                </div>

            </main>

            {/* Footer */}
            <footer className="footer">
                <p>
                    © 2026 Smart Grocery. Built with MERN Stack.
                </p>
            </footer>

        </div>
    );
}

export default App;
