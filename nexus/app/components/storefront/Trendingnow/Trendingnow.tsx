import "./Trendingnow.css";

const trendingProducts = [
  {
    id: 1,
    name: "Phantom Gaming Keyboard",
    price: 2590,
    image:
      "https://images.unsplash.com/photo-1743862558324-64de6d680fbb?auto=format&fit=crop&w=800&q=80",
    label: "BEST SELLER",
  },
  {
    id: 2,
    name: "RGB Gaming Mouse",
    price: 1490,
    image:
      "https://images.unsplash.com/photo-1708714290616-5e22a3a75ad3?auto=format&fit=crop&w=800&q=80",
    label: "TRENDING",
  },
  {
    id: 3,
    name: "Wireless Gaming Headset",
    price: 3290,
    image:
      "https://images.unsplash.com/photo-1673669231301-09baa4d7761b?auto=format&fit=crop&w=800&q=80",
    label: "POPULAR",
  },
  {
    id: 4,
    name: "Mechanical Keycap Set",
    price: 890,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=900",
    label: "TRENDING",
  },
];

export default function TrendingNow() {
  return (
    <section className="trending-section">
      <div className="trending-header">
        <h2>TRENDING NOW</h2>
      </div>

      <div className="trending-products">
        {trendingProducts.map((product) => (
          <div className="trending-card" key={product.id}>
            <div className="trending-image">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                decoding="async"
              />
              <span className="trending-label">
                {product.label}
              </span>
            </div>

            <div className="trending-info">
              <h3>{product.name}</h3>
              <p>
                ฿{product.price.toLocaleString("th-TH")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
