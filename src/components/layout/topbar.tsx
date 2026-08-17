import {
  PhoneIcon,
  MailIcon,
  InstagramIcon,
  YoutubeIcon,
  FacebookIcon,
  TwitterIcon,
} from "../common/icons";

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-contact">
          <a href="tel:+2255550118" className="topbar-contact-item">
            <PhoneIcon />
            <span>(225) 555-0118</span>
          </a>
          <a
            href="mailto:michelle.rivera@example.com"
            className="topbar-contact-item"
          >
            <MailIcon />
            <span>michelle.rivera@example.com</span>
          </a>
        </div>

        <p className="topbar-promo">
          Follow Us and get a chance to win 80% off
        </p>

        <div className="topbar-social">
          <span>Follow Us:</span>
          <a href="#" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href="#" aria-label="YouTube">
            <YoutubeIcon />
          </a>
          <a href="#" aria-label="Facebook">
            <FacebookIcon />
          </a>
          <a href="#" aria-label="Twitter">
            <TwitterIcon />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
