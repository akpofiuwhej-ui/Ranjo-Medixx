
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "Sulfuric Acid",
    cas: "7664-93-9",
    price: 4500,
    purity: "Specification on request",
    grade: "Laboratory Grade",
    packaging: "Available in different sizes",
    image: "/images/sulfuric-acid.jpg",
    description: "A laboratory chemical used in various analytical and industrial applications.",
    category: "Acids",
  },
  {
    id: 2,
    name: "Ethanol",
    cas: "64-17-5",
    price: 3000,
    purity: "Specification on request",
    grade: "Laboratory Grade",
    packaging: "Available in different sizes",
    image: "/images/ethanol.jpg",
    description: "A versatile solvent used in laboratory and industrial applications.",
    category: "Solvents",
  },
  {
    id: 3,
    name: "Sodium Hydroxide",
    cas: "1310-73-2",
    price: 2500,
    purity: "Specification on request",
    grade: "Laboratory Grade",
    packaging: "Available in different sizes",
    image: "/images/sodium-hydroxide.jpg",
    description: "An important chemical used in laboratory preparations and industrial processes.",
    category: "Bases",
  },
  {
    id: 4,
    name: "Acetone",
    cas: "67-64-1",
    price: 2000,
    purity: "Specification on request",
    grade: "Laboratory Grade",
    packaging: "Available in different sizes",
    image: "/images/acetone.jpg",
    description: "A commonly used solvent for laboratory and industrial applications.",
    category: "Solvents",
  },
];

const Product = ({ search = "" }) => {
  const { addToCart } = useContext(CartContext);

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.cas} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <section id="products" className="products-section">
      <div className="products-container">

        {/* Section Heading */}
        <div className="products-heading">
          <p className="products-eyebrow">
            Our Product Collection
          </p>

          <h2 className="products-title">
            Laboratory Chemicals & Reagents
          </h2>

          <p className="products-description">
            Explore our range of laboratory chemicals and reagents
            for scientific research, testing, and industrial applications.
          </p>
        </div>

        {/* Product Count */}
        <div className="products-toolbar">
          <h3>
            Available Products
          </h3>

          <span className="product-count">
            {filteredProducts.length} products
          </span>
        </div>

        {/* Products Grid */}
        <div className="products-grid">

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card"
            >

              {/* Product Image */}
              <div className="product-image-wrap">

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="product-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextElementSibling.style.display = "flex";
                  }}
                />

                {/* Fallback if image is missing */}
                <div className="product-image-fallback">
                  Product image coming soon
                </div>

                <span className="product-category">
                  {product.category}
                </span>
              </div>

              {/* Product Information */}
              <div className="product-details">

                <h3 className="product-name">
                  {product.name}
                </h3>

                <p className="product-cas">
                  CAS Number: {product.cas}
                </p>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-facts">
                  <div>
                    <span>Grade</span>
                    <span className="product-fact-value">
                      {product.grade}
                    </span>
                  </div>

                  <div>
                    <span>Purity</span>
                    <span className="product-fact-value">
                      {product.purity}
                    </span>
                  </div>

                  <div>
                    <span>Packaging</span>
                    <span className="product-fact-value">
                      {product.packaging}
                    </span>
                  </div>
                </div>

                <div className="product-purchase-row">
                  <span className="product-price">
                    {formatPrice(product.price)}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="product-add-button"
                  >
                    + Add
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Empty Search Result */}
        {filteredProducts.length === 0 && (
          <div className="products-empty">
            <h3>
              No products found
            </h3>
            <p>
              Try searching with another chemical name or CAS number.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Product;
