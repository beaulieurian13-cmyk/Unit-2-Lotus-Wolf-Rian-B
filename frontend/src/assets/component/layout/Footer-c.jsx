import { Link } from "react-router";
import "./Layout-c.css";

const Footer = () => {
  return (
    <footer>
      <div className="Footer">
        <div className="footer-contact">
          <h2>Contact Us</h2>
          <p>
            Phone: <a href="tel:6189201742">618-920-1742</a>
          </p>
          <p>
            Email:{" "}
            <a href="mailto:lotuswolffoundation@gmail.com">
              lotuswolffoundation@gmail.com
            </a>
          </p>
          <p className="copyright">
            &copy; {new Date().getFullYear()} Lotus Wolf Foundation. All rights
            reserved.
          </p>
        </div>

        <div className="footer-crisis">
          <h2>Need Support Now?</h2>
          <p className="crisis-number">
            Call or text <a href="tel:988">988</a>
          </p>
          <p>
            988 Suicide &amp; Crisis Lifeline: free, confidential, 24/7.
            <br />
            Chat at{" "}
            <a href="https://988lifeline.org" target="_blank" rel="noreferrer">
              988lifeline.org
            </a>
          </p>
          <p>In an emergency, call 911.</p>
        </div>

        <div className="footer-tagline">
          <p>
            From the Mud,
            <br />
            We Rise.
            <br />
            Together, We Walk.
          </p>
        </div>

        <div className="footer-logo">
          <Link to="/admin">
            <img
              src={`${import.meta.env.BASE_URL}LotusWolfFoundationIcon.png`}
              alt="Lotus Wolf Foundation logo"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
