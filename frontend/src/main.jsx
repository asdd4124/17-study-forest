import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/backgrounds.css";
import "./index.css";
import App from "./App.jsx";
import { wakeServer } from "./api/health";

// 주소 관리 : 데이터 라우터 (집중 중에 페이지를 옮기면 묻는 useBlocker가 데이터 라우터에서만 동작)
// - 주소별 페이지 연결은 App.jsx의 <Routes> 그대로 (모든 주소를 App 한 곳으로 넘김)
const router = createBrowserRouter([{ path: "*", element: <App /> }]);

// 앱을 열면 잠든 배포 서버를 한 번 미리 깨우기 (화면 변화 없음 · 실패는 조용히)
wakeServer();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
