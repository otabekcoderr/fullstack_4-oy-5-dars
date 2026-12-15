import searchIcon from "../../assets/image/f9bb81e576c1a361c61a8c08945b2c48-search-icon.webp";

import "../posts/PoststTitle.css";

function PostsTitle() {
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
            />
          </div>
        </div>
      </section>
    </>
  );
}
export default PostsTitle;
