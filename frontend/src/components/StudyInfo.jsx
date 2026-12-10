import { useId } from "react";
import "./StudyInfo.css";

// 스터디 정보 한 칸 (회색 제목 + 내용 : 소개 · 현재까지 획득한 포인트)
function StudyInfo({ label, children }) {
  const labelId = useId();

  return (
    <section className="study-info" aria-labelledby={labelId}>
      <h2 className="study-info-label" id={labelId}>
        {label}
      </h2>
      {children}
    </section>
  );
}

export default StudyInfo;
