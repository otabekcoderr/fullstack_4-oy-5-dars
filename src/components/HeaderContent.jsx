import strelka from "../assets/image/strelka.svg";
import Hero_Image from "../assets/image/Hero illustration.png";

import { Link } from "react-router-dom";
import "../components/HomeContent.css";

function HeaderContent() {
  return (
    <>
      <section className="header-content">
        <div className="wrapper container">
          <div className="left-wrapper">
            <h1 className="title">
              <div className="title-div">
                Create, Read, <span>Inspire.</span>
              </div>
            </h1>
            <p className="text">
              Discover stories written by amazing people. Share your knowledge
              and inspire others with your unique perspective.
            </p>

            <div className="btns">
              <Link className="posts-btn" to="/posts">
                Explore Posts <img src={strelka} alt="strelka" />
              </Link>
              <Link className="start-btn" to="/auth">
                Get Started
              </Link>
            </div>
          </div>
          <div className="right-wrapper">
            <img src={Hero_Image} alt="Hero image" />
          </div>
        </div>
      </section>
    </>
  );
}

export default HeaderContent;
