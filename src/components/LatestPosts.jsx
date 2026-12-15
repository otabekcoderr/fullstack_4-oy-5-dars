import "../components/LatestPosts.css";
import calendar from "../assets/image/calendar.svg";
import latestPosts from "../data/LatestPostData";
import viewAll from "../assets/image/wiewall_strelka.svg";
function LatestPosts() {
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
                View All <img src={viewAll} alt="viewAll" />{" "}
              </button>
            </div>
          </div>

          <div className="ltsPost-items">
            {latestPosts.map((item) => (
              <div key={item.id} className="lts-item">
                <div className="lts-img">
                  <img src={item.image} alt={item.title} />
                  <span className="lts-category">{item.category}</span>
                </div>
                <div className="lts-about">
                  <p className="lts-date">
                    <img src={calendar} alt="calendar-svg" />
                    {item.date}
                  </p>
                  <h4 className="lts-title">{item.title}</h4>
                  <p className="lts-text">{item.description}</p>
                  <p className="lts_readmore">{item.linkText}</p>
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
