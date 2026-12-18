
import { useMemo, useState } from "react";
import {
    Search,
    Pencil,
    Trash2,
    ShoppingBag
} from "lucide-react";

const categories = [
    "All",
    "Fruits",
    "Vegetables",
    "Dairy",
    "Bakery",
    "Beverages",
    "Snacks",
    "Other"
];

function GroceryList({ groceries, onEdit, onDelete }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredGroceries = useMemo(() => {
        return groceries.filter((item) => {
            const matchesSearch = item.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || item.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [groceries, search, category]);

    const formatPrice = (amount) =>
        `₹${Number(amount).toFixed(2)}`;

    return (
        <section className="list-card">
            <div className="list-heading">
                <div>
                    <h2>Grocery Inventory</h2>
                    <p>Manage all your grocery items.</p>
                </div>

                <span className="item-count">
                    {filteredGroceries.length} Items
                </span>
            </div>

            <div className="list-controls">
                <div className="search-box">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search groceries..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    aria-label="Filter by category"
                >
                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item === "All" ? "All Categories" : item}
                        </option>
                    ))}
                </select>
            </div>

            <div className="table-wrapper">
                <table className="grocery-table">
                    <thead>
                        <tr>
                            <th>Grocery</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Total Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredGroceries.length > 0 ? (
                            filteredGroceries.map((item) => (
                                <tr key={item._id}>
                                    <td className="grocery-name">
                                        <ShoppingBag size={18} />
                                        {item.name}
                                    </td>

                                    <td>
                                        <span className="category-badge">
                                            {item.category}
                                        </span>
                                    </td>

                                    <td>{item.quantity}</td>

                                    <td>{formatPrice(item.price)}</td>

                                    <td className="total-price">
                                        {formatPrice(
                                            item.quantity * item.price
                                        )}
                                    </td>

                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="edit-btn"
                                                onClick={() => onEdit(item)}
                                                aria-label={`Edit ${item.name}`}
                                                title="Edit grocery"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => onDelete(item._id)}
                                                aria-label={`Delete ${item.name}`}
                                                title="Delete grocery"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="empty-state">
                                    <ShoppingBag size={35} />
                                    <p>No groceries found.</p>
                                    <span>
                                        Add a grocery or change your search.
                                    </span>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default GroceryList;
