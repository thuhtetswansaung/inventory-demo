import { Link, NavLink } from "react-router-dom";

function Header() {
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? "text-indigo-600 font-semibold"
            : "text-gray-700 hover:text-indigo-600 transition";

    return (
        <header className="bg-white shadow-md">
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                <Link to="/">
                    <h1 className="text-2xl font-bold text-indigo-600">
                        Inventory Management
                    </h1>
                </Link>

                <div className="flex items-center gap-8">
                    <NavLink to="/add-product" className={navLinkClass}>
                        Product
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Header;