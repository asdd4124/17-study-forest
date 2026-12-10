import { useState } from "react";
import { verifyPassword } from "../api/studies";
import { getVerifiedStudyIds, saveVerifiedStudy } from "../utils/studyAccess";

// 비밀번호를 확인한 스터디인지 (같은 탭에서는 다시 묻지 않음)
function useStudyAccess(studyId) {
  const [verifiedIds, setVerifiedIds] = useState(getVerifiedStudyIds);

  // 비밀번호 확인 → 맞으면 확인한 스터디로 저장 (틀리면 401 에러를 그대로 던짐)
  const verify = async (password) => {
    await verifyPassword(studyId, password);
    setVerifiedIds(saveVerifiedStudy(studyId));
  };

  return { isVerified: verifiedIds.includes(studyId), verify };
}

export default useStudyAccess;
