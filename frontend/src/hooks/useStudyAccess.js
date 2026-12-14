import { useEffect, useRef, useState } from "react";
import { setPasswordPrompt } from "../api/instance";
import { verifyPassword } from "../api/studies";
import { getStudyToken, saveStudyToken } from "../utils/studyAccess";

// 비밀번호를 확인한 스터디인지 (입장 표가 있으면 같은 탭에서 4시간 동안 다시 묻지 않음)
// - isAsking : 쓰는 중에 표가 만료돼 API가 401 → 비밀번호 창을 다시 띄우는 중 (api/instance.js가 요청)
function useStudyAccess(studyId) {
  const [isVerified, setIsVerified] = useState(() => Boolean(getStudyToken(studyId)));
  const [isAsking, setIsAsking] = useState(false);
  const askingRef = useRef(null); // 다시 묻는 중인 약속 (401이 동시에 여러 번 와도 창은 하나)

  // 다시 묻기 끝 : 맞히면 true (실패한 요청을 다시 보냄) · 창을 닫으면 false (실패 그대로)
  const finishAsking = (isDone) => {
    askingRef.current?.resolve(isDone);
    askingRef.current = null;
    setIsAsking(false);
  };

  // 비밀번호 확인 → 맞으면 입장 표 저장 (틀리면 401 에러를 그대로 던짐)
  const verify = async (password) => {
    saveStudyToken(studyId, await verifyPassword(studyId, password));
    setIsVerified(true);
    finishAsking(true);
  };

  useEffect(() => {
    const prompt = (requestStudyId) => {
      if (requestStudyId !== studyId) return Promise.resolve(false);
      if (!askingRef.current) {
        let resolve;
        const promise = new Promise((done) => (resolve = done));
        askingRef.current = { promise, resolve };
        setIsAsking(true);
      }
      return askingRef.current.promise;
    };
    setPasswordPrompt(prompt);
    return () => setPasswordPrompt(null);
  }, [studyId]);

  return { isVerified, isAsking, verify, cancelAsking: () => finishAsking(false) };
}

export default useStudyAccess;
