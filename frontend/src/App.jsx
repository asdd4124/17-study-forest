import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import StudyAccessGate from "./components/StudyAccessGate";
import StudyLayout from "./components/StudyLayout";
import FocusPage from "./pages/FocusPage";
import HabitsPage from "./pages/HabitsPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import StudyCreatePage from "./pages/StudyCreatePage";
import StudyDetailPage from "./pages/StudyDetailPage";
import StudyEditPage from "./pages/StudyEditPage";

// 소개 페이지는 따로 불러오기 : 목록 · 상세로 바로 들어온 사람은 소개 코드를 받지 않음
// - 첫 주소가 소개(/ · 예전 /intro)면 앱이 시작될 때 바로 받기 시작 (소개 첫 화면이 늦게 뜨지 않게)
// - 받는 동안은 헤더와 함께 한 번에 그림 (Suspense 대기 화면 없이 : 빈 화면 깜빡임 · 밀림 없음)
// - 다른 페이지에서 소개로 갈 때는 받는 동안 보던 페이지를 그대로 둠 (React Router가 화면 바꾸기를 transition으로)
const loadIntroPage = () => import("./pages/IntroPage");
if (["/", "/intro"].includes(window.location.pathname)) loadIntroPage();
const IntroPage = lazy(loadIntroPage);

// 주소별 페이지 연결
// - 첫 주소(/)는 소개 : 처음 온 사람에게 서비스가 무엇인지 먼저 보여 주고, 스터디 목록은 /studies
// - 예전 소개 주소(/intro)는 소개(/)로 넘김 (README · 제출 문서 · QR에 적힌 주소가 끊기지 않게)
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<IntroPage />} />
        <Route path="/intro" element={<Navigate to="/" replace />} />
        <Route path="/studies" element={<HomePage />} />
        <Route path="/studies/new" element={<StudyCreatePage />} />
        <Route path="/studies/:studyId" element={<StudyLayout />}>
          <Route index element={<StudyDetailPage />} />
          <Route path="edit" element={<StudyEditPage />} />
          <Route
            path="habits"
            element={
              <StudyAccessGate submitLabel="오늘의 습관으로 가기">
                <HabitsPage />
              </StudyAccessGate>
            }
          />
          <Route
            path="focus"
            element={
              <StudyAccessGate submitLabel="오늘의 집중으로 가기">
                <FocusPage />
              </StudyAccessGate>
            }
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
