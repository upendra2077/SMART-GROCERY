
import {
    ShoppingCart,
    Package,
    IndianRupee,
    TrendingUp
} from "lucide-react";

function Dashboard({ summary }) {
    const cards = [
        {
            title: "Total Products",
            value: summary?.totalItems ?? 0,
            icon: Package,
            color: "green"
        },
        {
            title: "Total Quantity",
            value: summary?.totalQuantity ?? 0,
            icon: ShoppingCart,
            color: "blue"
        },
        {
            title: "Total Amount",
            value: `₹${Number(summary?.totalAmount ?? 0).toFixed(2)}`,
            icon: IndianRupee,
            color: "orange"
        }
    ];

    return (
        <section className="dashboard-section">
            <div className="section-heading">
                <div>
                    <h2>Dashboard Overview</h2>
                    <p>Track your grocery inventory at a glance.</p>
                </div>
                <TrendingUp size={24} />
            </div>

            <div className="stats-grid">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div className="stat-card" key={card.title}>
                            <div className={`stat-icon ${card.color}`}>
                                <Icon size={24} />
                            </div>

                            <div>
                                <p>{card.title}</p>
                                <h3>{card.value}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Dashboard;
