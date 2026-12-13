import { useState } from "react";
import useRecentStudies from "../hooks/useRecentStudies";
import { canAnimate } from "../hooks/useReveal";
import LoadErrorText from "./LoadErrorText";
import LoadingText from "./LoadingText";
import StudyCard from "./StudyCard";
import "./RecentStudies.css";

// 최근 조회한 스터디 (목록 페이지 상단, localStorage)
function RecentStudies() {
  const { studies, isLoading, error, reload } = useRecentStudies();
  const [isEntering] = useState(canAnimate); // 카드 나타나기 : 처음 그릴 때 보이는 탭이면만 (스터디 둘러보기와 같음)

  const isEmpty = !isLoading && !error && studies.length === 0;

  return (
    <section className="panel recent-studies" aria-labelledby="recent-studies-title">
      <h2 className="section-title" id="recent-studies-title">
        최근 조회한 스터디
      </h2>

      {studies.length > 0 && (
        <ul className="recent-studies-list">
          {studies.map((study, index) => (
            <li
              key={study.id}
              className={isEntering ? "card-enter" : undefined}
              style={{ "--stagger": index }}
            >
              <StudyCard study={study} />
            </li>
          ))}
        </ul>
      )}

      {isLoading && (
        <p className="status-text recent-studies-empty">
          <LoadingText />
        </p>
      )}
      {error && (
        <p className="status-text recent-studies-empty">
          <LoadErrorText message="최근 조회한 스터디를 불러오지 못했어요." onRetry={reload} />
        </p>
      )}
      {isEmpty && (
        <p className="status-text recent-studies-empty status-empty">아직 조회한 스터디가 없어요</p>
      )}
    </section>
  );
}

export default RecentStudies;
