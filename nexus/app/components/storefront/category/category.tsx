
import "./category.css";

const categories = [
  {
    id: 1,
    name: "Gaming Gear",
    description: "Keyboards, mice & controllers",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900",
  },
  {
    id: 2,
    name: "Audio Gear",
    description: "Headsets, microphones & earbuds",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=900",
  },
  {
    id: 3,
    name: "Desk Setup",
    description: "Upgrade your ultimate gaming space",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900",
  },
  {
    id: 4,
    name: "Collaboration",
    description: "Exclusive drops & limited collections",
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=900",
  },
];



export default function Category() {
  return (
    <section className="category-section">
      <div className="category-container">

        <div className="category-header">
          <div>
            <span className="category-label">
              EXPLORE COLLECTIONS
            </span>

            <h2>
              Shop by <span>Category.</span>
            </h2>

            <p>
              Discover products curated for your lifestyle.
            </p>
          </div>

          <a href="/shop" className="category-view-all">
            View all collections <span>↗</span>
          </a>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href={`/shop?category=${category.id}`}
              className="category-card"
              key={category.id}
            >
              <img
                src={category.image}
                alt={category.name}
              />

              <div className="category-overlay">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>

                <span className="category-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
