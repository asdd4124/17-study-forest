import { formatCurrentTime } from "../utils/date";
import "./CurrentTime.css";

// 현재 시간 ("2026-12-11 오후 3:06")
function CurrentTime({ now }) {
  return (
    <div className="current-time">
      <p className="current-time-label">현재 시간</p>
      <time className="current-time-value" dateTime={now.toISOString()}>
        {formatCurrentTime(now)}
      </time>
    </div>
  );
}

export default CurrentTime;
