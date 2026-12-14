import { useOutletContext } from "react-router";
import Button from "../components/Button";
import FocusTimer from "../components/FocusTimer";
import PointBadge from "../components/PointBadge";
import StudyHeader from "../components/StudyHeader";
import StudyInfo from "../components/StudyInfo";
import "./FocusPage.css";

// 오늘의 집중 페이지 (/studies/:studyId/focus)
function FocusPage() {
  const { study, setStudy } = useOutletContext();

  // 포인트를 받으면 스터디 전체 포인트 갱신 (상세 페이지에도 그대로)
  const handleComplete = (totalPoints) => {
    setStudy((prev) => ({ ...prev, points: totalPoints }));
  };

  return (
    <main id="main" className="page page-wide page-study">
      <article className="panel panel-tool focus-page">
        <div className="panel-tool-top">
          <StudyHeader study={study}>
            <Button to={`/studies/${study.id}/habits`} variant="secondary" size="md" hasArrow>
              오늘의 습관
            </Button>
            <Button to={`/studies/${study.id}`} variant="secondary" size="md" hasArrow>
              스터디 홈
            </Button>
          </StudyHeader>
          <StudyInfo label="현재까지 획득한 포인트">
            <PointBadge points={study.points} />
          </StudyInfo>
        </div>

        <FocusTimer studyId={study.id} onComplete={handleComplete} />
      </article>
    </main>
  );
}

export default FocusPage;
