import { useOutletContext } from "react-router";
import useNow from "../hooks/useNow";
import Button from "../components/Button";
import CurrentTime from "../components/CurrentTime";
import StudyHeader from "../components/StudyHeader";
import TodayHabits from "../components/TodayHabits";
import { formatDate } from "../utils/date";

// 오늘의 습관 페이지 (/studies/:studyId/habits)
function HabitsPage() {
  const { study } = useOutletContext();
  const now = useNow();

  return (
    <main className="page page-wide page-study">
      <article className="panel panel-tool">
        <div className="panel-tool-top">
          <StudyHeader study={study}>
            <Button to={`/studies/${study.id}/focus`} variant="secondary" size="md" hasArrow>
              오늘의 집중
            </Button>
            <Button to={`/studies/${study.id}`} variant="secondary" size="md" hasArrow>
              홈
            </Button>
          </StudyHeader>
          <CurrentTime now={now} />
        </div>

        {/* 날짜가 바뀌면 새로 불러오기 (다음 날은 체크하지 않은 상태로 시작) */}
        <TodayHabits key={formatDate(now)} studyId={study.id} />
      </article>
    </main>
  );
}

export default HabitsPage;
