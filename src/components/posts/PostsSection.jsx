// import Posts from "../../data/PostsData";
import "./PostsSection.css";

//img
import calendar from "../../assets/image/calendar.svg";
import searchIcon from "../../assets/image/f9bb81e576c1a361c61a8c08945b2c48-search-icon.webp";

//library
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function PostsSection() {
  const [state, setState] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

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

  const filteredPosts =
    activeCategory === "All"
      ? state
      : state.filter((post) => post.category === activeCategory);

  const filterPosts = (category) => {
    setActiveCategory(category);
  };

  const [post, setPost] = useState("");

  const searchedPost = filteredPosts.filter((item) =>
    item.title.toLowerCase().includes(post.trim().toLowerCase()),
  );

  return (
    <>
      <section className="posts">
        <div className="posts-wrapper container">
          <h1 className="posts-title">Explore Our Posts</h1>
          <p className="posts-text">
            Discover amazing content from talented writers across various topics
          </p>
          <div className="search">
            <div className="sarch-icon-img">
              <img src={searchIcon} alt="search btn icon" />
            </div>
            <input
              type="search"
              name="post-search"
              id="post-search"
              placeholder="Search posts..."
              onChange={(e) => {
                setPost(e.target.value);
              }}
            />
          </div>
        </div>
      </section>
      <section className="posts-section container">
        <div className="filter-bar" role="tablist" aria-label="Post categories">
          {["All", "Technology", "Productivity", "Design"].map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-btn ${
                activeCategory === category ? "is-active" : ""
              }`}
              onClick={() => filterPosts(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="posts-scroll-area">
          <div className="posts-grid">
            {searchedPost.map((item) => {
              const createdAt = new Date(item.createdAt);

              return (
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
                      <p className="post-date">{`${months[
                        createdAt.getMonth()
                      ].slice(
                        0,
                        3,
                      )} ${createdAt.getDate()}, ${createdAt.getFullYear()}`}</p>
                    </div>
                    <h3 className="post-title">{item.title}</h3>
                    <p className="post-desc">{item.excerpt}</p>
                    <Link to={`/postDetails/${item.id}`}>
                      <p className="post-link">{"Read more ->"}</p>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default PostsSection;
