import axios from "axios";
import { getStudyToken } from "../utils/studyAccess";

// 기본 주소(.env의 VITE_API_URL)와 대기 시간을 미리 정해 둔 axios (모든 API 파일이 같이 사용)
// - 대기 시간 1분 : 배포 서버(Render 무료)는 한동안 요청이 없으면 잠들어서, 깨어나는 첫 요청이 30~60초 걸림
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 60000,
});

// 입장 표가 필요한 요청 (습관 저장 · 체크 · 집중) : 요청 설정의 studyId → 그 스터디의 표를 헤더에
instance.interceptors.request.use((config) => {
  const token = config.studyId && getStudyToken(config.studyId);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 표가 없거나 만료돼 401이면 비밀번호 창을 다시 띄우고, 맞히면 그 요청을 한 번만 다시 보냄
// - askPassword : 비밀번호 창을 띄우는 함수 (hooks/useStudyAccess.js가 등록, 맞히면 true · 닫으면 false)
let askPassword = null;

export function setPasswordPrompt(prompt) {
  askPassword = prompt;
}

instance.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;
  const canRetry = response?.status === 401 && config?.studyId && !config.isRetry && askPassword;
  if (!canRetry || !(await askPassword(config.studyId))) {
    throw error;
  }
  return instance({ ...config, isRetry: true });
});

export default instance;
