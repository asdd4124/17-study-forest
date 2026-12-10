import useRecentStudies from "../hooks/useRecentStudies";
import StudyCard from "./StudyCard";
import "./RecentStudies.css";

// 최근 조회한 스터디 (목록 페이지 상단, localStorage)
function RecentStudies() {
  const { studies, isLoading } = useRecentStudies();

  const isEmpty = !isLoading && studies.length === 0;

  return (
    <section className="panel recent-studies" aria-labelledby="recent-studies-title">
      <h2 className="section-title" id="recent-studies-title">
        최근 조회한 스터디
      </h2>

      {studies.length > 0 && (
        <ul className="recent-studies-list">
          {studies.map((study) => (
            <li key={study.id}>
              <StudyCard study={study} />
            </li>
          ))}
        </ul>
      )}

      {isEmpty && <p className="status-text recent-studies-empty">아직 조회한 스터디가 없어요</p>}
    </section>
  );
}

export default RecentStudies;
