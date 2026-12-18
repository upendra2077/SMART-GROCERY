
import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";

const initialForm = {
    name: "",
    quantity: 1,
    price: "",
    category: "Fruits"
};

const categories = [
    "Fruits",
    "Vegetables",
    "Dairy",
    "Bakery",
    "Beverages",
    "Snacks",
    "Other"
];

function GroceryForm({ onSubmit, editingGrocery, onCancel }) {
    const [formData, setFormData] = useState(initialForm);

    const isEditing = Boolean(editingGrocery);

    useEffect(() => {
        if (editingGrocery) {
            setFormData({
                name: editingGrocery.name,
                quantity: editingGrocery.quantity,
                price: editingGrocery.price,
                category: editingGrocery.category
            });
        } else {
            setFormData(initialForm);
        }
    }, [editingGrocery]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            return;
        }

        const quantity = Number(formData.quantity);
        const price = Number(formData.price);

        if (!Number.isInteger(quantity) || quantity < 1 || !Number.isFinite(price) || price < 0 || formData.price === "") {
            return;
        }

        onSubmit({
            name: formData.name.trim(),
            quantity,
            price,
            category: formData.category
        });

        if (!isEditing) {
            setFormData(initialForm);
        }
    };

    return (
        <section className="form-card">
            <div className="form-heading">
                <div>
                    <h2>{isEditing ? "Update Grocery" : "Add New Grocery"}</h2>
                    <p>
                        {isEditing
                            ? "Modify your grocery details."
                            : "Enter the details of your grocery item."}
                    </p>
                </div>

                <div className="form-heading-icon">
                    {isEditing ? <Save size={22} /> : <Plus size={22} />}
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Grocery Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Example: Apple"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="quantity">Quantity</label>
                        <input
                            id="quantity"
                            type="number"
                            name="quantity"
                            min="1"
                            step="1"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price per unit (₹)</label>
                        <input
                            id="price"
                            type="number"
                            name="price"
                            min="0"
                            step="0.01"
                            placeholder="120"
                            value={formData.price}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-actions">
                    <button type="submit" className="primary-btn">
                        {isEditing ? (
                            <>
                                <Save size={18} /> Update Grocery
                            </>
                        ) : (
                            <>
                                <Plus size={18} /> Add Grocery
                            </>
                        )}
                    </button>

                    {isEditing && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancel}
                        >
                            <X size={18} /> Cancel
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

export default GroceryForm;
