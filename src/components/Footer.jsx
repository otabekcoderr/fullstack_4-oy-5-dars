import site_logo from "../assets/image/Link.svg";
import twitter from "../assets/image/twittr.svg";
import github from "../assets/image/github.svg";
import linkedin from "../assets/image/linkedin.svg";

import "../components/Footer.css";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <hr />
      <section>
        <div className="footer container">
          <div className="footer-top">
            {/* site-logo-text  */}
            <div className="site-logo-about">
              <img src={site_logo} alt="" />
              <p className="site-text">
                Create, read, and inspire. Discover amazing stories written by
                talented creators from around the world.
              </p>
            </div>

            {/* <footer-link></footer-link> */}
            <div className="footer-links">
              <h2 className="links-title">Quick Links</h2>
              <ul className="link-items">
                <li className="link-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="link-item">
                  <Link to="/posts/:id">Posts</Link>
                </li>
                <li className="link-item">
                  <Link to="/login">Login</Link>
                </li>
              </ul>
            </div>

            {/* footer-social */}
            <div className="footer-social">
              <h2 className="social-title">Connect</h2>
              <div className="links">
                <a href="https://x.com/">
                  <img src={twitter} alt="twitter" />
                </a>
                <a href="https://github.com/">
                  <img src={github} alt="github" />
                </a>
                <a href="https://www.linkedin.com/">
                  <img src={linkedin} alt="linkedin" />
                </a>
              </div>
            </div>
          </div>
          <hr />
          <div className="footer-bottom">
            <p className="footer-copy">© 2025 Blogify. All rights reserved.</p>
          </div>
        </div>
      </section>
    </>
  );
}
export default Footer;
