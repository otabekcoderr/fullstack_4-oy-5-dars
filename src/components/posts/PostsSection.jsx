import Posts from "../../data/PostsData";
import "./PostsSection.css";

function PostsSection() {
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
          {Posts.map((item) => (
            <article key={item.id} className="post-card">
              <div className="post-img-box">
                <img src={item.image} alt={item.title} />
                <span className="post-badge">{item.category}</span>
              </div>
              <div className="post-body">
                <p className="post-date">{item.date}</p>
                <h3 className="post-title">{item.title}</h3>
                <p className="post-desc">{item.description}</p>
                <a
                  href="/posts/future-of-web-development"
                  className="post-link"
                >
                  {item.linkText}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      ;
    </section>
  );
}

export default PostsSection;
