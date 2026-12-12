
import "./Sportlight.css";

export default function Spotlight() {
  return (
    <section className="spotlight">
      <div className="spotlight-image">
        <div className="spotlight-overlay">

          <span className="spotlight-label">
            NEXUS / FEATURED SETUP 01
          </span>

          <h2>
            BUILT FOR
            <br />
            YOUR NEXT
            <br />
            LEVEL.
          </h2>

          <p>
            Elevate your gaming experience.
            Discover gear designed for performance
            and individuality.
          </p>

          <button className="spotlight-button">
            EXPLORE THE SETUP
            <span>↗</span>
          </button>

        </div>
      </div>
    </section>
  );
}
