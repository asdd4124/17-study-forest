import { Link } from "react-router";
import StudyTitle from "./StudyTitle";
import PointBadge from "./PointBadge";
import EmojiCounts from "./EmojiCounts";
import { isImageBackground } from "../constants/backgrounds";
import { TOP_EMOJI_COUNT } from "../constants/emoji";
import { joinClassNames } from "../utils/className";
import { getProgressDays } from "../utils/date";
import "./StudyCard.css";

// 스터디 카드 (누르면 스터디 상세 페이지로)
function StudyCard({ study }) {
  const { id, background, points, intro, createdAt, emojis } = study;

  return (
    <Link
      to={`/studies/${id}`}
      className={joinClassNames(
        "study-card",
        `background-${background}`,
        isImageBackground(background) && "study-card-image",
      )}
    >
      <div className="study-card-header">
        <StudyTitle study={study} as="h3" className="study-card-title" />
        <PointBadge points={points} />
      </div>
      <p className="study-card-days">{getProgressDays(createdAt)}일째 진행 중</p>
      <p className="study-card-intro">{intro}</p>
      {emojis.length > 0 && (
        <EmojiCounts emojis={emojis.slice(0, TOP_EMOJI_COUNT)} className="study-card-emojis" />
      )}
    </Link>
  );
}

export default StudyCard;
