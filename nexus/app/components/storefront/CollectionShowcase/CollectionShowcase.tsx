
import Link from "next/link";
import "./CollectionShowcase.css";

const collections = [
  {
    id: 1,
    title: "NEW ARRIVALS",
    subtitle: "The latest gear",
    slug: "new-arrivals",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=900",
    size: "large",
  },
  {
    id: 2,
    title: "GAMING GEAR",
    subtitle: "Level up your setup",
    slug: "gaming-gear",
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=900",
    size: "small",
  },
  {
    id: 3,
    title: "KEYBOARD",
    subtitle: "Built for precision",
    slug: "keyboard",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900",
    size: "large",
  },
  {
    id: 4,
    title: "GAMING MOUSE",
    subtitle: "Every move matters",
    slug: "gaming-mouse",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=900",
    size: "small",
  },
  {
    id: 5,
    title: "LIMITED EDITION",
    subtitle: "Rare. Exclusive. Yours.",
    slug: "limited-edition",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900",
    size: "large",
  },
  {
    id: 6,
    title: "COLLABORATIONS",
    subtitle: "Beyond ordinary",
    slug: "collaborations",
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=900",
    size: "small",
  },
];

export default function CollectionShowcase() {
  return (
    <section className="collection-section" id="collections">

      <div className="collection-header">
        <div>
          <span className="collection-eyebrow">
            DISCOVER YOUR NEXT LEVEL
          </span>

          <h2>
            EXPLORE <span>COLLECTIONS</span>
          </h2>
        </div>

        <p>
          Find the gear that matches your game.
          Explore our curated collections.
        </p>
      </div>

      <div className="collection-grid">

        {collections.map((item) => (
          <Link
            href={`/products?collection=${item.slug}`}
            key={item.id}
            className={`collection-card ${item.size}`}
          >
            <div
              className="collection-image"
              style={{
                backgroundImage: `url(${item.image})`,
              }}
            />

            <div className="collection-overlay" />

            <div className="collection-content">
              <div>
                <span>{item.subtitle}</span>
                <h3>{item.title}</h3>
              </div>

              <div className="collection-arrow">
                ↗
              </div>
            </div>

          </Link>
        ))}

      </div>

    </section>
  );
}
