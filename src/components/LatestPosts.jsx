import "../components/LatestPosts.css";
import calendar from "../assets/image/calendar.svg";
import viewAll from "../assets/image/wiewall_strelka.svg";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function LatestPosts() {
  let [state, setState] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        let res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");
        if (!res.ok) {
          throw new Error("Apida muammo!");
        }

        let data = await res.json();

        setState(data.posts);
      } catch (error) {
        console.log(error);
      }
    }
    getData();
  }, []);

  let date = new Date();
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <>
      <section>
        <div className="latestPosts container">
          <div className="ltsPs-header">
            <div className="ltsPs-left">
              <h2 className="ltsPs-title">Latest Posts</h2>
              <p className="ltsPs-text">Check out our most recent articles</p>
            </div>

            <div className="ltsPs-right">
              <button className="PostsAll_btn">
                <Link to="\posts" className="flex gap-1">
                  View All <img src={viewAll} alt="viewAll" />{" "}
                </Link>
              </button>
            </div>
          </div>

          <div className="ltsPost-items">
            {state.slice(-3).map((item) => (
              <div key={item.id} className="lts-item">
                <div className="lts-img">
                  <img src={item.image} alt={item.title} />
                  <span className="lts-category">{item.category}</span>
                </div>
                <div className="lts-about">
                  <p className="lts-date flex gap-2">
                    <img src={calendar} alt="calendar-svg" />
                    {`${months[date.getMonth(item.createdAt.slice(0, 10))].slice(0, 3)} ${date.getDate(item.createdAt)}, ${date.getFullYear(item.createdAt)}`}
                  </p>
                  <h4 className="lts-title">{item.title}</h4>
                  <p className="lts-text">{item.excerpt}</p>
                  <p className="lts_readmore">
                    <Link to={`/postDetails/${item.id}`}>{"Read more ->"}</Link>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default LatestPosts;
