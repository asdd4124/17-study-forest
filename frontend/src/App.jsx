import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import StudyLayout from "./components/StudyLayout";
import HabitsPage from "./pages/HabitsPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import StudyCreatePage from "./pages/StudyCreatePage";
import StudyDetailPage from "./pages/StudyDetailPage";

// 주소별 페이지 연결
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/studies/new" element={<StudyCreatePage />} />
        <Route path="/studies/:studyId" element={<StudyLayout />}>
          <Route index element={<StudyDetailPage />} />
          <Route path="habits" element={<HabitsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
