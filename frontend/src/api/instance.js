import axios from "axios";

// 기본 주소(.env의 VITE_API_URL)와 대기 시간을 미리 정해 둔 axios (모든 API 파일이 같이 사용)
// - 대기 시간 1분 : 배포 서버(Render 무료)는 한동안 요청이 없으면 잠들어서, 깨어나는 첫 요청이 30~60초 걸림
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 60000,
});

export default instance;
