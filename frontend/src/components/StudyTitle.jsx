import { joinClassNames } from "../utils/className";
import "./StudyTitle.css";

// 스터디 제목 ("{닉네임}의 {스터디 이름}", 카드에서는 닉네임만 배경에 맞는 색)
// - as : 제목 태그 (페이지 제목 h1, 카드 제목 h3 등), 나머지 속성(id 등)은 제목 태그에
function StudyTitle({ study, as: Tag = "h2", className, ...props }) {
  return (
    <Tag className={joinClassNames("study-title", className)} {...props}>
      <span className="study-title-nickname">{study.nickname}</span>의 {study.name}
    </Tag>
  );
}

export default StudyTitle;
