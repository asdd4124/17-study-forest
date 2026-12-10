import { joinClassNames } from "../utils/className";
import "./StudyTitle.css";

// 스터디 제목 ("{닉네임}의 {스터디 이름}", 닉네임은 배경에 맞는 색)
// - as : 제목 태그 (페이지 제목 h1, 카드 제목 h3 등)
function StudyTitle({ study, as: Tag = "h2", className }) {
  return (
    <Tag className={joinClassNames("study-title", className)}>
      <span className="study-title-nickname">{study.nickname}</span>의 {study.name}
    </Tag>
  );
}

export default StudyTitle;
