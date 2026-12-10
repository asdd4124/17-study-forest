import { joinClassNames } from "../utils/className";
import "./PointBadge.css";

// 포인트 배지 ("310P 획득")
function PointBadge({ points, className }) {
  return (
    <span className={joinClassNames("point-badge", className)}>
      <span aria-hidden="true">🌱</span>
      {points}P 획득
    </span>
  );
}

export default PointBadge;
