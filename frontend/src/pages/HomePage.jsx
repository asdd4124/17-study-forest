import StudyBrowse from "../components/StudyBrowse";

// 스터디 목록 페이지 (/)
function HomePage() {
  return (
    <main className="page home">
      <h1 className="visually-hidden">공부의 숲 스터디 목록</h1>
      <StudyBrowse />
    </main>
  );
}

export default HomePage;
