import whyChooseData from "../data/WhyChooseData";
import "../components/HomeContent.css";

// import whyChooseData from "../data/WhyChooseData";
function HomeContent() {
  return (
    <>
      <section>
        <div className="whyChoose container">
          {/* //top */}
          <div className="top-wrapper">
            <h2 className="whyChoose_title">Why Choose Blogify?</h2>
            <p className="whyChoose_text">
              Built with modern technologies and best practices to provide the
              best blogging experience.
            </p>
          </div>
          {/* //bottom */}
          <div className="bottom-wrapper">
            <div className="why-choose-item">
              {whyChooseData.map((item) => (
                <div key={item.id} className="item">
                  <img className="item-icon" src={item.icon} alt={item.title} />
                  <h4 className="item-title">{item.title}</h4>
                  <p className="item-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default HomeContent;
