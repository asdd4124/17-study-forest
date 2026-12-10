import StudyTitle from "./StudyTitle";
import "./StudyHeader.css";

// 스터디 페이지 윗부분 (페이지 제목 + 오른쪽 이동 버튼들)
function StudyHeader({ study, children }) {
  return (
    <div className="study-header">
      <StudyTitle study={study} as="h1" className="study-header-title" />
      <div className="study-header-actions">{children}</div>
    </div>
  );
}

export default StudyHeader;
