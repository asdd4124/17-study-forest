import useRestoreScrollOnBack from "../hooks/useRestoreScrollOnBack";
import HomeIntro from "../components/HomeIntro";
import RecentStudies from "../components/RecentStudies";
import StudyBrowse from "../components/StudyBrowse";
import "./HomePage.css";

// 스터디 목록 페이지 (/)
function HomePage() {
  useRestoreScrollOnBack(); // 상세에서 뒤로 가기로 돌아오면 카드를 불러온 뒤 보던 자리로

  return (
    <main id="main" className="page home">
      <h1 className="visually-hidden">공부의 숲 스터디 목록</h1>
      <HomeIntro />
      <RecentStudies />
      <StudyBrowse />
    </main>
  );
}

export default HomePage;
