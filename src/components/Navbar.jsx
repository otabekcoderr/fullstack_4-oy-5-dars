import SiteLogo from "../assets/image/Link.svg";
import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  let token = localStorage.getItem("token");
  return (
    <>
      <section>
        <nav className="navbar container">
          <div className="site-logo">
            <Link to="/">
              <img src={SiteLogo} alt="Site logo" />
            </Link>
          </div>
          <div className="nav-item">
            <ul className="items">
              <li className="navbar-item">
                <Link to="/">Home</Link>
              </li>
              <li className="navbar-item">
                <Link to="/posts">Posts</Link>
              </li>
              <li className="navbar-item login">
                {token == undefined ? (
                  <Link to="/auth">Login</Link>
                ) : (
                  <Link to="/admin">Dashboard</Link>
                )}
              </li>
            </ul>
          </div>
        </nav>
      </section>
    </>
  );
}
export default Navbar;
