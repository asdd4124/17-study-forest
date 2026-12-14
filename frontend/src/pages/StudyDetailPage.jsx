import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import useStudyAccess from "../hooks/useStudyAccess";
import useToast from "../hooks/useToast";
import Button from "../components/Button";
import EmojiSection from "../components/EmojiSection";
import HabitRecordTable from "../components/HabitRecordTable";
import PasswordModal from "../components/PasswordModal";
import PointBadge from "../components/PointBadge";
import StudyHeader from "../components/StudyHeader";
import StudyInfo from "../components/StudyInfo";
import Toast from "../components/Toast";
import { addEmoji } from "../api/emojis";
import { deleteStudy } from "../api/studies";
import { updateEmojiCounts } from "../utils/emoji";
import { getErrorMessage } from "../utils/error";
import { removeRecentStudy, saveRecentStudy } from "../utils/recentStudies";
import { removeStudyToken } from "../utils/studyAccess";
import "./StudyDetailPage.css";

// 비밀번호를 확인한 뒤 들어가는 페이지 버튼 (주소 · 버튼 글자)
const ENTER_PAGES = [
  { path: "habits", label: "오늘의 습관" },
  { path: "focus", label: "오늘의 집중" },
];

// 비밀번호 모달 종류별 확인 버튼 글자 (Figma에는 "수정하러 가기"만 있어 나머지도 같은 꼴로)
// - habits · focus · edit 은 확인 뒤 이동할 주소와 같은 이름
const PASSWORD_SUBMIT_LABELS = {
  habits: "오늘의 습관으로 가기",
  focus: "오늘의 집중으로 가기",
  edit: "수정하러 가기",
  delete: "스터디 삭제하기",
};

// 스터디 삭제 확인 (DB에서 스터디를 지우면 습관 · 습관 기록 · 응원 이모지 · 집중 기록이 함께 지워짐, 포인트는 스터디에 있음)
const DELETE_WARNING = {
  title: "스터디를 삭제할까요?",
  message:
    "습관과 습관 기록, 응원 이모지, 집중 기록, 포인트가 모두 함께 사라지고 되돌릴 수 없어요.",
};

// 스터디 상세 페이지 (/studies/:studyId)
function StudyDetailPage() {
  const { study, setStudy, setEditAccess } = useOutletContext();
  const navigate = useNavigate();
  const { isVerified, verify } = useStudyAccess(study.id);
  const { toast, showToast } = useToast();
  const [passwordAction, setPasswordAction] = useState(null); // 열린 비밀번호 모달 (habits · focus · edit · delete)

  // 최근 조회한 스터디 저장 (localStorage)
  useEffect(() => {
    saveRecentStudy(study.id);
  }, [study.id]);

  // 공유하기 → 스터디 주소 복사
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("success", "스터디 링크를 복사했어요.");
    } catch {
      showToast("error", "링크를 복사하지 못했어요.");
    }
  };

  // 응원 이모지 보내기 → 받은 누적 개수로 목록 갱신
  const handleAddEmoji = async (emoji) => {
    try {
      const added = await addEmoji(study.id, emoji);
      setStudy((prev) => ({ ...prev, emojis: updateEmojiCounts(prev.emojis, added) }));
    } catch (err) {
      showToast("error", getErrorMessage(err, "응원 이모지를 보내지 못했어요."));
    }
  };

  // 오늘의 습관 · 오늘의 집중 : 이 탭에서 이미 비밀번호를 확인했으면 바로 이동, 아니면 비밀번호 모달
  const handleEnterClick = (path) => {
    if (isVerified) navigate(`/studies/${study.id}/${path}`);
    else setPasswordAction(path);
  };

  // 수정 · 삭제 : 요청에 비밀번호가 필요해서 항상 비밀번호 모달
  const handleEditClick = () => {
    setPasswordAction("edit");
  };

  const handleDeleteClick = () => {
    setPasswordAction("delete");
  };

  const handlePasswordClose = () => {
    setPasswordAction(null);
  };

  // 비밀번호가 맞으면 (틀리면 모달이 경고 토스트)
  // - 삭제 : 최근 조회 · 입장 표에서도 빼고 스터디 목록으로 (뒤로 가기로 돌아오지 않도록 replace)
  // - 수정 : 수정 요청에 쓸 비밀번호를 공통 틀에 맡기고 수정 페이지로 · 습관 · 집중 : 그 페이지로
  const handlePasswordSubmit = async (password) => {
    if (passwordAction === "delete") {
      await deleteStudy(study.id, password);
      removeRecentStudy(study.id);
      removeStudyToken(study.id);
      navigate("/studies", { replace: true });
      return;
    }

    await verify(password);
    if (passwordAction === "edit") setEditAccess({ studyId: study.id, password });
    navigate(`/studies/${study.id}/${passwordAction}`);
  };

  return (
    <main id="main" className="page page-study">
      <article className="panel study-detail">
        <div className="study-detail-top">
          <EmojiSection emojis={study.emojis} onAdd={handleAddEmoji} />
          <div className="study-detail-actions">
            <Button variant="link" onClick={handleShare}>
              공유하기
            </Button>
            <span className="study-detail-divider" aria-hidden="true">
              |
            </span>
            <Button variant="link" onClick={handleEditClick}>
              수정하기
            </Button>
            <span className="study-detail-divider study-detail-divider-gray" aria-hidden="true">
              |
            </span>
            <Button variant="text" onClick={handleDeleteClick}>
              스터디 삭제하기
            </Button>
          </div>
        </div>

        <StudyHeader study={study}>
          {ENTER_PAGES.map((page) => (
            <Button
              key={page.path}
              variant="secondary"
              size="md"
              hasArrow
              onClick={() => handleEnterClick(page.path)}
            >
              {page.label}
            </Button>
          ))}
        </StudyHeader>

        <div className="study-detail-info">
          <StudyInfo label="소개">
            <p className="study-detail-intro">{study.intro}</p>
          </StudyInfo>
          <StudyInfo label="현재까지 획득한 포인트">
            <PointBadge points={study.points} />
          </StudyInfo>
        </div>

        <HabitRecordTable studyId={study.id} />
      </article>

      {passwordAction && (
        <PasswordModal
          study={study}
          submitLabel={PASSWORD_SUBMIT_LABELS[passwordAction]}
          warning={passwordAction === "delete" ? DELETE_WARNING : null}
          onSubmit={handlePasswordSubmit}
          onClose={handlePasswordClose}
        />
      )}
      {toast && <Toast key={toast.id} type={toast.type} message={toast.message} />}
    </main>
  );
}

export default StudyDetailPage;
