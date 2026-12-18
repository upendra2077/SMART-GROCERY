
import { ShoppingBasket, Leaf } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-brand">
                <div className="brand-icon">
                    <ShoppingBasket size={25} />
                </div>

                <div>
                    <h2>Smart Grocery</h2>
                    <span>Shopping Management</span>
                </div>
            </div>

            <div className="nav-status">
                <span className="status-dot"></span>
                <span>System Online</span>
                <Leaf size={18} />
            </div>
        </nav>
    );
}

export default Navbar;
