
"use client";

import { useEffect, useRef, useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
  ReactNode,
  SVGProps,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./navbar.css";

type NavLink = {
  label: string;
  href: string;
};

type NavColumn = {
  title: string;
  links: NavLink[];
};

type NavFeature = {
  eyebrow: string;
  title: string;
  description: string;
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href: string;
  columns: NavColumn[];
  feature: NavFeature;
};

type IconName = "search" | "heart" | "user" | "bag" | "menu" | "close" | "arrow";

type IconProps = {
  name: IconName;
  size?: number;
};

const navItems: NavItem[] = [
  {
    label: "NEW ARRIVALS",
    href: "/new-arrivals",
    columns: [
      {
        title: "LATEST DROPS",
        links: [
          { label: "New Products", href: "/new-arrivals" },
          { label: "Recently Added", href: "/new-arrivals/recent" },
          { label: "Trending Now", href: "/trending" },
        ],
      },
      {
        title: "DISCOVER",
        links: [
          { label: "Featured Products", href: "/featured" },
          { label: "Limited Edition", href: "/limited" },
          { label: "All Products", href: "/products" },
        ],
      },
    ],
    feature: {
      eyebrow: "FRESH FROM NEXUS",
      title: "The Next Generation of Gear.",
      description: "Discover the latest additions to your setup.",
      label: "EXPLORE NEW ARRIVALS",
      href: "/new-arrivals",
    },
  },
  {
    label: "KEYBOARDS",
    href: "/category/keyboards",
    columns: [
      {
        title: "KEYBOARD TYPES",
        links: [
          { label: "Mechanical Keyboards", href: "/category/keyboards/mechanical" },
          { label: "Gaming Keyboards", href: "/category/keyboards/gaming" },
          { label: "Wireless Keyboards", href: "/category/keyboards/wireless" },
        ],
      },
      {
        title: "EXPLORE",
        links: [
          { label: "Custom Keyboards", href: "/custom-gear" },
          { label: "Keyboard Accessories", href: "/category/keyboard-accessories" },
          { label: "All Keyboards", href: "/category/keyboards" },
        ],
      },
    ],
    feature: {
      eyebrow: "MAKE IT YOURS",
      title: "Build Your Own Style.",
      description: "Explore custom keyboards and unique designs.",
      label: "EXPLORE CUSTOM",
      href: "/custom-gear",
    },
  },
  {
    label: "MOUSE",
    href: "/category/mouse",
    columns: [
      {
        title: "MOUSE",
        links: [
          { label: "Gaming Mouse", href: "/category/mouse/gaming" },
          { label: "Wireless Mouse", href: "/category/mouse/wireless" },
          { label: "All Mouse", href: "/category/mouse" },
        ],
      },
      {
        title: "ACCESSORIES",
        links: [
          { label: "Mouse Pads", href: "/category/mousepads" },
          { label: "Mouse Accessories", href: "/category/mouse-accessories" },
        ],
      },
    ],
    feature: {
      eyebrow: "PRECISION MATTERS",
      title: "Every Move Counts.",
      description: "Find the gear that matches your performance.",
      label: "EXPLORE MOUSE",
      href: "/category/mouse",
    },
  },
  {
    label: "AUDIO",
    href: "/category/audio",
    columns: [
      {
        title: "AUDIO GEAR",
        links: [
          { label: "Gaming Headsets", href: "/category/headsets" },
          { label: "Headphones", href: "/category/headphones" },
          { label: "Microphones", href: "/category/microphones" },
        ],
      },
      {
        title: "DISCOVER",
        links: [
          { label: "Audio Accessories", href: "/category/audio-accessories" },
          { label: "All Audio", href: "/category/audio" },
        ],
      },
    ],
    feature: {
      eyebrow: "HEAR EVERYTHING",
      title: "Immersive by Design.",
      description: "Discover audio built for your experience.",
      label: "EXPLORE AUDIO",
      href: "/category/audio",
    },
  },
  {
    label: "CUSTOM GEAR",
    href: "/custom-gear",
    columns: [
      {
        title: "CUSTOM COLLECTION",
        links: [
          { label: "Custom Keyboards", href: "/custom-gear/keyboards" },
          { label: "Custom Designs", href: "/custom-gear/designs" },
          { label: "Limited Customs", href: "/custom-gear/limited" },
        ],
      },
      {
        title: "YOUR EXPERIENCE",
        links: [
          { label: "Explore All Customs", href: "/custom-gear" },
          { label: "How It Works", href: "/custom-gear/how-it-works" },
        ],
      },
    ],
    feature: {
      eyebrow: "BE DIFFERENT",
      title: "Your Gear. Your Identity.",
      description: "Discover products that stand out from the ordinary.",
      label: "DISCOVER CUSTOM GEAR",
      href: "/custom-gear",
    },
  },
];

function Icon({ name, size = 21 }: IconProps) {
  const common: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths: Record<IconName, ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16 16 4 4" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m18 6-12 12" />
        <path d="m6 6 12 12" />
      </>
    ),
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function Navbar() {
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");

  const navbarRef = useRef<HTMLElement | null>(null);

  const toggleMenu = (label: NavItem["label"]): void => {
    setActiveMenu((prev: string | null) =>
      prev === label ? null : label
    );
  };

  const closeNavigation = (): void => {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const query = searchValue.trim();

    if (!query) return;

    router.push(`/search?q=${encodeURIComponent(query)}`);
    closeNavigation();
  };

  useEffect(() => {
    const handleOutsideClick = (e: globalThis.MouseEvent): void => {
      if (
        navbarRef.current &&
        e.target instanceof Node &&
        !navbarRef.current.contains(e.target)
      ) {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };

    const handleEscape = (e: globalThis.KeyboardEvent): void => {
      if (e.key === "Escape") {
        closeNavigation();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedMenu = navItems.find(
    (item) => item.label === activeMenu
  );

  return (
    <header className="nexus-navbar" ref={navbarRef}>

      {/* MAIN NAVBAR */}
      <div className="navbar-main">

        <Link
          href="/"
          className="navbar-logo"
          onClick={closeNavigation}
        >
          NEXUS<span>.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`navbar-link ${
                activeMenu === item.label ? "active" : ""
              }`}
              onClick={() => toggleMenu(item.label)}
              aria-expanded={activeMenu === item.label}
            >
              {item.label}

              <span
                className={`navbar-chevron ${
                  activeMenu === item.label ? "rotated" : ""
                }`}
              >
                ⌄
              </span>
            </button>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="navbar-actions">

          <button
            className="navbar-icon search-toggle"
            onClick={() => {
              setSearchOpen((prev: boolean) => !prev);
              setActiveMenu(null);
            }}
            aria-label="Search"
          >
            <Icon name="search" />
          </button>

          <Link
            href="/wishlist"
            className="navbar-icon"
            aria-label="Wishlist"
          >
            <Icon name="heart" />
          </Link>

          <Link
            href="/account"
            className="navbar-icon"
            aria-label="Account"
          >
            <Icon name="user" />
          </Link>

          <Link
            href="/cart"
            className="navbar-icon"
            aria-label="Shopping cart"
          >
            <Icon name="bag" />
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-toggle"
          onClick={() => {
            setMobileOpen((prev: boolean) => !prev);
            setActiveMenu(null);
            setSearchOpen(false);
          }}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <Icon name={mobileOpen ? "close" : "menu"} size={24} />
        </button>

      </div>

      {/* SEARCH PANEL */}
      {searchOpen && (
        <div className="navbar-search-panel">
          <form onSubmit={handleSearch}>
            <Icon name="search" size={20} />

            <input
              type="search"
              placeholder="Search products..."
              value={searchValue}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setSearchValue(e.target.value)
              }
              autoFocus
            />

            <button type="submit">SEARCH</button>
          </form>
        </div>
      )}

      {/* MEGA MENU */}
      {selectedMenu && (
        <div className="mega-menu">
          <div className="mega-menu-inner">

            <div className="mega-menu-columns">
              {selectedMenu.columns.map((column) => (
                <div
                  className="mega-menu-column"
                  key={column.title}
                >
                  <h3>{column.title}</h3>

                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeNavigation}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>

            <div className="mega-menu-feature">
              <span>{selectedMenu.feature.eyebrow}</span>

              <h2>{selectedMenu.feature.title}</h2>

              <p>{selectedMenu.feature.description}</p>

              <Link
                href={selectedMenu.feature.href}
                onClick={closeNavigation}
              >
                {selectedMenu.feature.label}
                <Icon name="arrow" size={16} />
              </Link>
            </div>

          </div>
        </div>
      )}

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="mobile-navigation">

          {navItems.map((item) => {
            const isOpen = activeMenu === item.label;

            return (
              <div
                className="mobile-nav-group"
                key={item.label}
              >
                <button
                  className="mobile-nav-link"
                  onClick={() => toggleMenu(item.label)}
                  aria-expanded={isOpen}
                >
                  {item.label}
                  <span>{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div className="mobile-submenu">
                    {item.columns.flatMap((column) =>
                      column.links
                    ).map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={closeNavigation}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="mobile-account-links">
            <Link href="/wishlist" onClick={closeNavigation}>
              Wishlist
            </Link>
            <Link href="/account" onClick={closeNavigation}>
              My Account
            </Link>
            <Link href="/cart" onClick={closeNavigation}>
              Shopping Cart
            </Link>
          </div>

        </div>
      )}

    </header>
  );
}
