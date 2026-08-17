import { useState } from "react";
import { useAppSelector } from "../../app/hooks";
import { selectCartItemCount } from "../../features/cart/cartSelectors";
import CartDrawer from "../../features/cart/cartDrawer";
import {
  SearchIcon,
  CartIcon,
  HeartIcon,
  MenuIcon,
  CloseIcon,
  ChevronDownIcon,
} from "../common/icons";

const DESKTOP_NAV_LINKS = ["Home", "Shop", "About", "Blog", "Contact", "Pages"];

const MOBILE_NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Product", href: "#products" },
  { label: "Pricing", href: "#" },
  { label: "Contact", href: "#" },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartItemCount = useAppSelector(selectCartItemCount);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a href="#" className="site-logo">
          Bandage
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul>
            {DESKTOP_NAV_LINKS.map((label) => (
              <li key={label}>
                <a href="#" className={label === "Home" ? "active" : ""}>
                  {label}
                  {label === "Shop" && <ChevronDownIcon />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header-actions">
          <a href="#" className="site-header-account">
            <img
              src="/assets/icons/header-user.svg"
              alt=""
              className="header-account-icon"
            />
            <span>Login / Register</span>
          </a>

          <button type="button" className="icon-btn" aria-label="Search">
            <SearchIcon />
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label={`Open cart, ${cartItemCount} item${cartItemCount === 1 ? "" : "s"}`}
            onClick={() => setIsCartOpen(true)}
          >
            <CartIcon />
            {cartItemCount > 0 && (
              <span className="icon-badge">{cartItemCount}</span>
            )}
          </button>

          <button
            type="button"
            className="icon-btn wishlist-btn"
            aria-label="Wishlist"
          >
            <HeartIcon />
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile primary">
          <ul>
            {MOBILE_NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className={label === "Home" ? "active" : ""}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
};

export default Header;
