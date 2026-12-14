import HomeContent from "../../components/HomeContent.jsx";
import HeaderContent from "../../components/HeaderContent.jsx";
import LatestPosts from "../../components/LatestPosts.jsx";
function Home() {
  return (
    <>
      <HeaderContent />
      <HomeContent></HomeContent>
      <LatestPosts />
    </>
  );
}
export default Home;
