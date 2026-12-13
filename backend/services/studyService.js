import bcrypt from "bcrypt";
import ForbiddenError from "../exceptions/ForbiddenError.js";
import NotFoundError from "../exceptions/NotFoundError.js";
import TooManyRequestsError from "../exceptions/TooManyRequestsError.js";
import UnauthorizedError from "../exceptions/UnauthorizedError.js";
import * as studyRepository from "../repositories/studyRepository.js";
import { clearPasswordAttempts, takePasswordAttempt } from "../utils/passwordAttempts.js";
import { createStudyToken } from "../utils/studyToken.js";

// 스터디 비즈니스 로직 (페이지 계산, 비밀번호 해시·확인, 없는 스터디 확인)

// 스터디가 없을 때 응답 메시지 (상세·수정·삭제·습관·이모지·집중 공통)
export const STUDY_NOT_FOUND_MESSAGE = "스터디를 찾을 수 없습니다.";
const WRONG_PASSWORD_MESSAGE = "비밀번호가 일치하지 않습니다.";
const TOO_MANY_ATTEMPTS_MESSAGE = "비밀번호를 여러 번 틀렸습니다. 15분 뒤에 다시 시도해 주세요.";
const OTHER_STUDY_MESSAGE = "이 스터디에 대한 권한이 없습니다.";
const SALT_ROUNDS = 10;

export async function getStudyList({ page, pageSize, orderBy, keyword }) {
  // 목록과 전체 개수를 동시에 조회
  const [list, totalCount] = await Promise.all([
    studyRepository.findList({
      keyword,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    studyRepository.count(keyword),
  ]);
  return { list, totalCount };
}

export async function getStudy(id) {
  const study = await studyRepository.findById(id);
  if (!study) {
    throw new NotFoundError(STUDY_NOT_FOUND_MESSAGE);
  }
  return study;
}

// 스터디가 있는지만 확인 (습관·이모지·집중 API에서 사용)
export async function checkStudyExists(id) {
  await getStudy(id);
}

// 입장 표의 스터디와 요청한 스터디가 같은지 (다른 스터디의 표로 습관 · 집중을 바꾸려 하면 403)
export function checkStudyAccess(studyId, accessStudyId) {
  if (studyId !== accessStudyId) {
    throw new ForbiddenError(OTHER_STUDY_MESSAGE);
  }
}

// 비밀번호 확인 (없는 스터디 404, 틀리면 401, 같은 주소에서 15분에 10번을 넘으면 429)
// - ip : 요청한 사람의 접속 주소 (횟수 제한을 주소 + 스터디로 셈)
export async function verifyPassword(id, password, ip) {
  const study = await studyRepository.findPasswordById(id);
  if (!study) {
    throw new NotFoundError(STUDY_NOT_FOUND_MESSAGE);
  }
  if (!takePasswordAttempt(ip, id)) {
    throw new TooManyRequestsError(TOO_MANY_ATTEMPTS_MESSAGE);
  }
  const isMatch = await bcrypt.compare(password, study.password);
  if (!isMatch) {
    throw new UnauthorizedError(WRONG_PASSWORD_MESSAGE);
  }
  clearPasswordAttempts(ip, id);
}

// 입장 확인 (오늘의 습관 · 집중 들어가기 전) : 비밀번호가 맞으면 입장 표 발급 → { token, expiresAt }
export async function enterStudy(id, password, ip) {
  await verifyPassword(id, password, ip);
  return createStudyToken(id);
}

export async function createStudy({ password, ...data }) {
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  return studyRepository.create({ ...data, password: hashedPassword });
}

// 수정 : 비밀번호 확인 후 보낸 필드만 (비밀번호 자체는 변경하지 않음)
export async function updateStudy(id, { password, ...data }, ip) {
  await verifyPassword(id, password, ip);
  return studyRepository.update(id, data);
}

// 삭제 : 비밀번호 확인 후 삭제 (습관·기록·이모지·집중 기록은 DB가 함께 삭제 : ON DELETE CASCADE)
export async function deleteStudy(id, password, ip) {
  await verifyPassword(id, password, ip);
  await studyRepository.remove(id);
}
