import instance from "./instance";

// 1. 서버 깨우기 (GET /health, DB는 부르지 않음)
// - 배포 서버(Render 무료)는 15분 동안 요청이 없으면 잠들어서, 앱을 열자마자 먼저 깨워 둠 (목록 · 상세의 첫 요청이 덜 기다리게)
// - 결과는 쓰지 않고 실패해도 화면에 알리지 않음 (실제 요청이 실패하면 그 화면에서 안내)
export async function wakeServer() {
  try {
    await instance.get("/health");
  } catch {
    // 깨우기만 하는 요청이라 실패는 그대로 넘김
  }
}
