import strelka from "../assets/image/strelka.svg";
import Hero_Image from "../assets/image/Hero illustration.png";

import { Link } from "react-router-dom";

function HeaderContent() {
  return (
    <>
      <section className="header-content">
        <div className="wrapper container">
          <div className="left-wrapper">
            <h1 className="title">
              Create, Read, <span>Inspire.</span>
            </h1>
            <p className="text">
              Discover stories written by amazing people. Share your knowledge
              and inspire others with your unique perspective.
            </p>

            <div className="btns">
              <button className="posts-btn">
                <Link className="flex gap-1" to="/posts">
                  Explore Posts <img src={strelka} alt="strelka" />
                </Link>
              </button>
              <button className="start-btn">
                {" "}
                <Link to="/auth">Get Started</Link>
              </button>
            </div>
          </div>
          <div className="right-wrapper">
            <img src={Hero_Image} alt="Hero image" />
          </div>
        </div>
      </section>
      ;
    </>
  );
}

export default HeaderContent;
