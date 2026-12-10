import { useEffect } from "react";
import { useOutletContext } from "react-router";
import HabitRecordTable from "../components/HabitRecordTable";
import PointBadge from "../components/PointBadge";
import StudyTitle from "../components/StudyTitle";
import { saveRecentStudy } from "../utils/recentStudies";
import "./StudyDetailPage.css";

// 스터디 상세 페이지 (/studies/:studyId)
function StudyDetailPage() {
  const { study } = useOutletContext();

  // 최근 조회한 스터디 저장 (localStorage)
  useEffect(() => {
    saveRecentStudy(study.id);
  }, [study.id]);

  return (
    <main className="page">
      <article className="panel study-detail">
        <div className="study-detail-header">
          <StudyTitle study={study} as="h1" className="study-detail-title" />
        </div>

        <section className="study-detail-info" aria-labelledby="study-detail-intro">
          <h2 className="study-detail-label" id="study-detail-intro">
            소개
          </h2>
          <p className="study-detail-intro">{study.intro}</p>
        </section>

        <section className="study-detail-info" aria-labelledby="study-detail-points">
          <h2 className="study-detail-label" id="study-detail-points">
            현재까지 획득한 포인트
          </h2>
          <PointBadge points={study.points} />
        </section>

        <HabitRecordTable studyId={study.id} />
      </article>
    </main>
  );
}

export default StudyDetailPage;
