import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";

// 주소별 페이지 연결
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}

export default App;
