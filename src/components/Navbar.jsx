import SiteLogo from "../assets/image/link.svg";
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
                <Link to="/home">Home</Link>
              </li>
              <li className="navbar-item">
                <Link to="/posts">Posts</Link>
              </li>
              <li className="navbar-item login">
                <Link to="/login">Login</Link>
              </li>
            </ul>
          </div>
        </nav>
      </section>
    </>
  );
}
export default Navbar;
