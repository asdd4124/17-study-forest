import axios from "axios";

// 기본 주소(.env의 VITE_API_URL)와 대기 시간을 미리 정해 둔 axios (모든 API 파일이 같이 사용)
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

export default instance;
