import { joinClassNames } from "../utils/className";
import "./PointBadge.css";

// 포인트 배지 ("310P 획득")
// - size : md (상세 · 오늘의 집중 116 × 35) · sm (스터디 카드 86 × 22)
function PointBadge({ points, size = "md", className }) {
  return (
    <span className={joinClassNames("point-badge", `point-badge-${size}`, className)}>
      <img className="point-badge-icon" src="/images/icons/ic_point.svg" alt="" />
      {points}P 획득
    </span>
  );
}

export default PointBadge;
