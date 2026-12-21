// import Posts from "../../data/PostsData";
import "./PostsSection.css";

//img
import calendar from "../../assets/image/calendar.svg";

//library
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function PostsSection() {
  const [state, setState] = useState([]);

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
        toast(error);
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
    <section className="posts-section container">
      <div className="filter-bar" role="tablist" aria-label="Post categories">
        <button
          type="button"
          role="tab"
          aria-selected="true"
          className="filter-btn is-active"
        >
          All
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          className="filter-btn"
        >
          Technology
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          className="filter-btn"
        >
          Productivity
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          className="filter-btn"
        >
          Design
        </button>
      </div>
      <div className="posts-scroll-area">
        <div className="posts-grid">
          {state &&
            state.map((item) => (
              <article key={item.id} className="post-card">
                <div className="post-img-box">
                  <img src={item.image} alt={item.title} />
                  <span className="post-badge">{item.category}</span>
                </div>
                <div className="post-body">
                  <div className="date">
                    <img
                      className="calendar-icon"
                      src={calendar}
                      alt="calendar icon"
                    />
                    <p className="post-date">{`${months[date.getMonth(item.createdAt.slice(0, 10))].slice(0, 3)} ${date.getDate(item.createdAt)}, ${date.getFullYear(item.createdAt)}`}</p>
                  </div>
                  <h3 className="post-title">{item.title}</h3>
                  <p className="post-desc">{item.excerpt}</p>
                  <Link to={`/postDetails/${item.id}`}>
                    <p className="post-link">{"Read more ->"}</p>
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}

export default PostsSection;
