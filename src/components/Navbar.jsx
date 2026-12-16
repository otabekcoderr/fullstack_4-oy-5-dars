import SiteLogo from "../assets/image/Link.svg";
import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <>
      <section>
        <nav className="navbar container">
          <div className="site-logo">
            <img src={SiteLogo} alt="Site logo" />
          </div>
          <div className="nav-item">
            <ul className="items">
              <li className="navbar-item">
                <Link to="/">Home</Link>
              </li>
              <li className="navbar-item">
                <Link to="/posts/:id">Posts</Link>
              </li>
              <li className="navbar-item login">
                <Link to="/auth">Login</Link>
              </li>
            </ul>
          </div>
        </nav>
      </section>
    </>
  );
}
export default Navbar;
