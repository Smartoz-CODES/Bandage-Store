import { useState } from "react";
import { InstagramIcon, FacebookIcon, TwitterIcon } from "../common/icons";

const FOOTER_COLUMNS = [
  {
    title: "Company Info",
    links: ["About Us", "Careers", "We Are Hiring", "Blog"],
  },
  { title: "Legal", links: ["About Us", "Careers", "We Are Hiring", "Blog"] },
  {
    title: "Features",
    links: [
      "Business Marketing",
      "User Analytics",
      "Live Chat",
      "Unlimited Support",
    ],
  },
  {
    title: "Resources",
    links: ["iOS & Android", "Watch a Demo", "Customers", "API"],
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    setEmail("");
  };

  return (
    <footer className="site-footer">
      {/* Light grey band */}
      <div className="site-footer-top">
        <div className="container site-footer-brand">
          <a href="#" className="site-logo site-logo-light">
            Bandage
          </a>
          <div className="site-footer-social">
            <a href="#" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="#" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="Twitter">
              <TwitterIcon />
            </a>
          </div>
        </div>
      </div>

      {/* White band */}
      <div className="site-footer-columns-wrap">
        <div className="container site-footer-columns">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="site-footer-column">
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer-column site-footer-newsletter">
            <h3>Get In Touch</h3>
            <form onSubmit={handleSubscribe}>
              <label htmlFor="newsletter-email" className="visually-hidden">
                Email address
              </label>
              <div className="newsletter-input-group">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </div>
              <p className="newsletter-hint">Lore imp sum dolor Amit</p>
            </form>
          </div>
        </div>
      </div>

      <div className="container site-footer-bottom">
        <p>Made With Love By Finland All Right Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
