
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = ({ setSearch }) => {
  const { totalItems = 0 } = useContext(CartContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    setSearch?.(e.target.value);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">

      <nav className="site-nav">

        {/* Logo */}
        <a href="#" className="brand-link">
          <div className="brand-mark">
            R
          </div>

          <div>
            <h1 className="brand-name">
              RANJO <span>MEDIX</span>
            </h1>
            <p className="brand-caption">
              LABORATORY LIMITED
            </p>
          </div>
        </a>

        {/* Desktop Search */}
        <div className="desktop-search">
          <div className="search-field">
            <input
              type="search"
              placeholder="Search chemicals, reagents, products..."
              onChange={handleSearch}
              className="desktop-search-input"
            />

            <span className="search-icon">
              🔍
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="desktop-links">
          <a href="#">
            Home
          </a>

          <a href="#products">
            Products
          </a>

          <a href="#about">
            About Us
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>

        {/* Cart */}
        <a
          href="#cart"
          aria-label={`Shopping cart with ${totalItems} items`}
          className="cart-link"
        >
          🛒

          {totalItems > 0 && (
            <span className="cart-count">
              {totalItems}
            </span>
          )}
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mobile-navigation">

          <input
            type="search"
            placeholder="Search chemicals..."
            onChange={handleSearch}
            className="mobile-search-input"
          />

          <div className="mobile-links">
            <a href="#" onClick={closeMenu}>Home</a>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
