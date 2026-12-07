import "./navbar.css";

export default function Navbar() {
  return (
    <nav>
      <div className="logo">
        NEXUS
      </div>

      <div className="nav-links">
        <a href="/">Shop</a>
        <a href="/products">Products</a>
        <a href="/categories">Categories</a>
        <a href="/deals">Deals</a>
      </div>

      <div className="nav-actions">
        <button>Search</button>
        <button>Account</button>
        <button>Cart</button>
      </div>
    </nav>
  );
}