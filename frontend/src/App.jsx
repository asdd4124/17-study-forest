import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import StudyAccessGate from "./components/StudyAccessGate";
import StudyLayout from "./components/StudyLayout";
import FocusPage from "./pages/FocusPage";
import HabitsPage from "./pages/HabitsPage";
import HomePage from "./pages/HomePage";
import IntroPage from "./pages/IntroPage";
import NotFoundPage from "./pages/NotFoundPage";
import StudyCreatePage from "./pages/StudyCreatePage";
import StudyDetailPage from "./pages/StudyDetailPage";
import StudyEditPage from "./pages/StudyEditPage";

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
