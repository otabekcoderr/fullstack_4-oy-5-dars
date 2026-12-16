import "../posts/PostBody.css";

//library
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

//img
import author from "../../assets/image/author.svg";
import calendar from "../../assets/image/calendar.svg";

function PostDetail() {
  let { id } = useParams();
  const [state, setState] = useState([]);

  //getData
  useEffect(() => {
    async function getData() {
      try {
        let res = await fetch(
          `https://blogify-oquvchi.vercel.app/api/posts/${id}`,
        );
        if (!res.ok) {
          throw new Error("Apida muammo!");
        }

        let data = await res.json();

        let data_arr = [data.post];
        // toast("Muvaffaqiyatli tugallandi!");
        setState(data_arr);
      } catch (error) {
        toast(error);
      }
    }
    getData();
  }, [id]);

  const [relatedate, setRelatedState] = useState([]);

  //getPost
  useEffect(() => {
    async function getPost() {
      try {
        let res = await fetch(`https://blogify-oquvchi.vercel.app/api/posts`);
        if (!res.ok) {
          throw new Error("Apida muammo!");
        }

        let data = await res.json();
        let new_arr = [];
        new_arr.push(...data.posts.slice(Number(id), Number(id) + 2));
        console.log(new_arr);

        setRelatedState(new_arr);
      } catch (error) {
        toast(error);
      }
    }
    getPost();
  }, [id]);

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
      <section className="postBody container">
        <Link to="/posts/:id">
          <p className="back-post">{"<- Back to Posts"}</p>
        </Link>

        {state &&
          state.map((item) => (
            <div className="postContent" key={item.id}>
              <div className="postAbout">
                <span className="post-category">{item.category}</span>
                <h1 className="post-title2">{item.title}</h1>

                <div className="author-date">
                  <div className="author">
                    <img src={author} alt="author icon" />
                    <p className="author-name">{item.author}</p>
                  </div>
                  <div className="date2">
                    <img src={calendar} alt="" />
                    <p className="post-date2">{`${months[date.getMonth(item.createdAt.slice(0, 10))].slice(0, 3)} ${date.getDate(item.createdAt)}, ${date.getFullYear(item.createdAt)}`}</p>
                  </div>
                </div>
                <img src={item.image} alt="" />
                <div className="post-description">
                  <h2 className="post-title2">{item.title}</h2>
                  <p className="post-content">{item.content}</p>
                </div>
              </div>
              <div className="relatedPosts-wrapper">
                <h1 className="relatedTitle">Related Posts</h1>
                <div className="relatedPosts rPost-items container">
                  {relatedate &&
                    relatedate.map((item) => (
                      <div key={item.id} className="rPost-item">
                        <div className="rPost-img">
                          <img src={item.image} alt={item.title} />
                          <span className="rPost-category">
                            {item.category}
                          </span>
                        </div>
                        <div className="rPost-about">
                          <div className="rPost-date">
                            <img src={calendar} alt="calendar-svg" />
                            <p className="post-date">{`${months[date.getMonth(item.createdAt.slice(0, 10))].slice(0, 3)} ${date.getDate(item.createdAt)}, ${date.getFullYear(item.createdAt)}`}</p>
                          </div>
                          <h4 className="rPost-title">{item.title}</h4>
                          <p className="rPost-text">{item.excerpt}</p>
                          <Link to={`/postDetails/${item.id}`}>
                            <p className="rPost_readmore">{"Read more ->"}</p>
                          </Link>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ))}
      </section>
    </>
  );
}
export default PostDetail;
