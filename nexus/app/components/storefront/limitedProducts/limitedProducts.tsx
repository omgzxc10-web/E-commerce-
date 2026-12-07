import "./limitedProducts.css";


const limitedProducts = [
  {
    id: 1,
    name: "Limited Gaming Mouse",
    price: 2490,
    image: "https://images.unsplash.com/photo-1708714290616-5e22a3a75ad3?auto=format&fit=crop&w=800&q=80",
    label: "LIMITED EDITION",
  },
  {
    id: 2,
    name: "Exclusive Mechanical Keyboard",
    price: 4590,
    image: "https://images.unsplash.com/photo-1743862558324-64de6d680fbb?auto=format&fit=crop&w=800&q=80",
    label: "LIMITED EDITION",
  },
  {
    id: 3,
    name: "Gaming Headset Special",
    price: 3290,
    image: "https://images.unsplash.com/photo-1673669231301-09baa4d7761b?auto=format&fit=crop&w=800&q=80",
    label: "LIMITED EDITION",
  },
  {
    id: 4,
    name: "Collector Gaming Controller",
    price: 1990,
    image: "https://images.unsplash.com/photo-1665041974623-d398d035023e?auto=format&fit=crop&w=800&q=80",
    label: "LIMITED EDITION",
  },
];


export default function LimitedProducts() {
  return (
    <section>
      <h2>LIMITED EDITION</h2>

      <div className="limited-grid">
        {limitedProducts.map((product) => (
          <div key={product.id} className="limited-card">

            <span>{product.label}</span>

            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>
              ฿{product.price.toLocaleString()}
            </p>

          </div>
        ))}
      </div>
    </section>
  );
}
