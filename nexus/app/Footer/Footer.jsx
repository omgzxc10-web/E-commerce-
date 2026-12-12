import "./Footer.css";

const footerGroups = [
  {
    title: "EXPLORE",
    links: [
      { label: "Keyboards", href: "/category/keyboards" },
      { label: "Mouse", href: "/category/mouse" },
      { label: "Headsets", href: "/category/headsets" },
      { label: "Custom Gear", href: "/custom-gear" },
      { label: "Collections", href: "/collections" },
    ],
  },
  {
    title: "CUSTOMER CARE",
    links: [
      { label: "Shipping Information", href: "/shipping" },
      { label: "Warranty", href: "/warranty" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    title: "MY ACCOUNT",
    links: [
      { label: "My Account", href: "/account" },
      { label: "My Orders", href: "/orders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
    ],
  },
  {
    title: "ABOUT NEXUS",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="nexus-footer">

      {/* Custom CTA */}
      <div className="footer-cta">
        <div>
          <span className="footer-eyebrow">
            YOUR STYLE. YOUR SETUP.
          </span>

          <h2>
            Make It <span>Yours.</span>
          </h2>

          <p>
            Explore custom gear and build a setup
            that represents your identity.
          </p>
        </div>

        <a href="/custom-gear" className="footer-cta-btn">
          EXPLORE CUSTOM GEAR
          <span>↗</span>
        </a>
      </div>

      {/* Navigation */}
      <div className="footer-main">

        <div className="footer-brand">
          <h2>NEXUS<span>.</span></h2>

          <p>
            Gear beyond ordinary.
            Designed for your own identity.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Discord">DC</a>
          </div>
        </div>

        <div className="footer-navigation">
          {footerGroups.map((group) => (
            <div className="footer-group" key={group.title}>
              <h3>{group.title}</h3>

              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NEXUS.
          All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </div>

    </footer>
  );
}
