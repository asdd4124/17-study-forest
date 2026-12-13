import { Route, Routes } from "react-router";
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
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/intro" element={<IntroPage />} />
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
