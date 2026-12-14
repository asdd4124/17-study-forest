# 4팀 · 공부의 숲

![공부의 숲 첫 화면 (소개)](./docs/images/00_intro.jpg)

코드잇 풀스택 17기 초급 프로젝트 (개인 프로젝트)

- 배포 사이트 : https://study-forest-ejin.onrender.com
- 발표 자료 · 시연 영상 : [구글 드라이브 4팀 폴더](https://drive.google.com/drive/folders/1NUkgnfUudDpOaN5zJO3yFSxoi26GiX0w) (`4팀_공부의숲_발표자료.pdf` · `4팀_공부의숲_시연영상.mp4`)
- 협업 문서 : [노션 4팀 페이지](https://app.notion.com/p/codeit/4-a376fd228e8d8204a30581fb2c1f3b6c) · [개발 문서](./docs) · [이슈](https://github.com/asdd4124/17-study-forest/issues?q=is%3Aissue) · [PR](https://github.com/asdd4124/17-study-forest/pulls?q=is%3Apr)
  - 개발 문서 번호 04(디자인 시스템)는 비어 있습니다 : 디자인은 피그마 시안을 따르고, 색 · 글꼴 · 간격은 `frontend/src/styles/tokens.css`에 정리했습니다.

## 팀원 구성

| 이름 | GitHub | 맡은 일 |
| --- | --- | --- |
| 장은진 | [asdd4124](https://github.com/asdd4124) | 기획 정리 · DB 설계 · 백엔드 · 프론트엔드 · 배포 (개인 프로젝트) |

---

## 프로젝트 소개

- **공부의 숲** : 스터디를 만들고, 매일의 습관과 집중 시간을 기록하는 웹 서비스
- 프로젝트 기간 : 2026.11.27 ~ 2026.12.16
- 구현 범위 : 필수 요구사항 26개 · 선택 요구사항 6개 모두 ([요구사항 · 기능 명세](./docs/01_요구사항_기능명세.md))

---

## 기술 스택

- Backend : Express 5, Prisma 7 (adapter-pg), PostgreSQL, superstruct, bcrypt
- Frontend : React 19, Vite 8, React Router, axios, emoji-picker-react, CSS (피그마 디자인 토큰)
- 배포 : Render (프론트엔드 정적 사이트 · 백엔드) · Neon (PostgreSQL)
- 기타 Tool : Git & GitHub, ESLint · Prettier, Figma, DataGrip, Notion, Discord

---

## 구현 기능 상세

### 공통 (헤더 · 페이지 이동)

- 첫 주소(`/`)는 소개 페이지, 스터디 목록은 `/studies` : 처음 온 사람에게 서비스가 무엇인지 먼저 보여 주려고 피그마의 홈(`/`) = 목록에서 바꿈 (예전 소개 주소 `/intro`는 `/`로 넘김)
- 헤더 : 로고 → 소개 (`/`), 오른쪽 글자 링크 (소개 : 스터디 둘러보기 · 목록 : 소개 · 그 밖의 페이지 : 스터디 목록), 소개 · 목록 페이지에는 스터디 만들기 버튼
- 페이지를 옮기면 새 페이지는 맨 위에서 시작 (뒤로 가기는 보던 자리로), 소개에서 로고를 다시 누르면 맨 위로

### 스터디 목록 (`/studies`)

- 최근 조회한 스터디 : 상세 페이지를 연 스터디 최대 3개 (localStorage, 최근에 본 순서)
- 스터디 둘러보기 : 이름 검색 · 정렬 4가지 (최근 순 · 오래된 순 · 많은 포인트 순 · 적은 포인트 순) · 더보기 (6개씩)
- 카드 : 배경 8종 (색 4 · 무늬 4), 진행 일수, 포인트, 많이 받은 응원 이모지 3개

![스터디 목록](./docs/images/01_home.jpg)

### 스터디 만들기 · 수정 (`/studies/new` · `/studies/:id/edit`)

- 닉네임 · 스터디 이름 · 소개 · 배경 · 비밀번호 · 비밀번호 확인
- 칸을 벗어나면 바로 검사 : 빈칸 · 비밀번호 4자 미만 · 비밀번호 확인 불일치 (글자 수는 닉네임 10 · 이름 30 · 소개 200 · 비밀번호 30자 · 72바이트(한글 24자)까지, 서버도 같은 규칙)
- 만들면 그 스터디의 상세 페이지로 이동, 수정은 비밀번호 확인 뒤에만 (비밀번호는 바꾸지 않음)

<img src="./docs/images/02_create_error.jpg" alt="스터디 만들기 에러 문구" width="600" />

### 스터디 상세 (`/studies/:id`)

- 응원 이모지 : 선택 창에서 골라 보내기, 많이 받은 3개 + 나머지 펼쳐 보기
- 습관 기록표 : 이번 주 월~일, 체크한 날은 스티커
- 공유하기 (링크 복사) · 수정하기 · 스터디 삭제하기 (비밀번호 확인)
- 오늘의 습관 · 오늘의 집중으로 이동 (비밀번호 확인, 확인한 스터디는 탭을 닫을 때까지 다시 묻지 않음)

| 응원 이모지 · 습관 기록표 | 비밀번호 확인 모달 |
| --- | --- |
| ![스터디 상세](./docs/images/03_detail_emoji.jpg) | ![비밀번호 확인](./docs/images/04_password_modal.jpg) |

### 오늘의 습관 (`/studies/:id/habits`)

- 현재 시간, 오늘의 습관 목록 : 누르면 체크 · 다시 누르면 해제 (한국 날짜로 저장, 다음 날은 체크 안 된 상태로 시작)
- 목록 수정 모달 : 습관 추가 · 이름 수정 · 삭제를 모아서 한 번에 저장 (이름을 바꾸면 지난 기록의 이름도 함께)

| 오늘의 습관 | 목록 수정 모달 |
| --- | --- |
| ![오늘의 습관](./docs/images/05_habits.jpg) | ![목록 수정](./docs/images/06_habit_edit.jpg) |

### 오늘의 집중 (`/studies/:id/focus`)

- 집중 시간 설정 (기본 25분, 1~180분) · Start! · 일시정지 · 처음부터
- 시간이 지나면 넘친 시간을 `-00:01`부터 이어서 표시, Stop!을 누르면 포인트 획득
- 포인트 : 기본 3P + 설정한 시간 10분마다 1P (서버가 시작 시각으로 경과 시간을 다시 확인한 뒤 지급)

| 진행 중 | 완료 → 포인트 |
| --- | --- |
| ![집중 진행](./docs/images/07_focus_running.jpg) | ![집중 완료](./docs/images/08_focus_done.jpg) |

### 반응형 (PC 1200px 이상 · 태블릿 744~1199px · 모바일 743px 이하)

| 목록 | 상세 | 오늘의 습관 | 오늘의 집중 |
| --- | --- | --- | --- |
| ![모바일 목록](./docs/images/09_mobile_home.jpg) | ![모바일 상세](./docs/images/09_mobile_detail.jpg) | ![모바일 습관](./docs/images/09_mobile_habits.jpg) | ![모바일 집중](./docs/images/09_mobile_focus.jpg) |

### 소개 페이지 (`/`)

- 첫 주소 · 로고 · 목록 헤더의 '소개'로 들어옴 (예전 주소 `/intro`도 여기로)
- 처음 온 사람에게 서비스를 한 장으로 소개 : 첫 화면 (소개 글만, 헤더 아래 화면을 채움) · 세 걸음 · 습관 기록표 · 응원 이모지 · 마무리
- 버튼은 스터디 만들기 · 목록으로 이동 (새 기능 · 새 API 없음), 기기에서 '동작 줄이기'를 켜면 움직임 없이
- 푸터 : 한 줄 소개 · 바로 가기 (스터디 둘러보기 · 스터디 만들기 · GitHub)

### 백엔드

- API 14개 ([API 명세](./docs/03_API명세.md)), 테이블 5개 ([ERD](./docs/02_ERD.md))
- 동시 요청에도 값이 맞도록 DB가 보장 : 이모지 개수(upsert) · 하루 한 번 체크(UNIQUE) · 포인트 한 번만 적립(조건부 UPDATE) ([트러블슈팅](./docs/05_트러블슈팅.md))
- 비밀번호는 bcrypt 해시로 저장 (72바이트까지), 모든 에러 응답은 한국어 문구 `{ message }`

---

## 파일 구조

```
backend/
├─ app.js           # 서버 시작 · 미들웨어 · 라우터 연결
├─ routes/          # 주소 → 컨트롤러
├─ controllers/     # 요청 값 검사 · 응답
├─ services/        # 규칙 (포인트 · 한국 날짜 · 비밀번호)
├─ repositories/    # DB 쿼리 (Prisma)
├─ structs/         # 요청 값 형식 (superstruct)
├─ exceptions/      # HTTP 에러 클래스
├─ middlewares/     # 에러 응답 (한국어 문구)
├─ utils/           # 한국 날짜 · 포인트 계산
├─ config/          # Prisma 클라이언트
├─ prisma/          # schema.prisma (DB에서 가져온 모델)
├─ sql/             # 01 DDL (테이블 · 제약 조건) · 02 DML (예시 데이터)
└─ scripts/         # SQL 실행 · 동시 요청 시연
frontend/
├─ public/          # 파비콘 · 공유 미리보기 그림 · 아이콘 · 로고 · 스티커
└─ src/
   ├─ App.jsx       # 라우터 (목록 · 만들기 · 상세 · 수정 · 습관 · 집중 · 소개)
   ├─ api/          # axios 인스턴스 · API 함수
   ├─ pages/        # 페이지
   ├─ components/   # 카드 · 폼 · 모달 · 타이머 · 토스트 …
   ├─ hooks/        # 데이터 불러오기 · 폼 검사 · 타이머 · 팝오버
   ├─ constants/    # 배경 · 정렬 · 글자 수 · 집중 시간
   ├─ utils/        # 저장소 (최근 조회 · 비밀번호 확인) · 날짜
   └─ styles/       # 디자인 토큰 (피그마 색 · 글자) · 배경 (색 · 무늬)
docs/               # 요구사항 · ERD · API 명세 · 트러블슈팅 · 개발 리포트 · README 사진
```

---

## 실행 방법

준비물 : Node.js 22.18 이상 (`backend/package.json`의 `engines`) · PostgreSQL (로컬에 설치)

```bash
# 0. DB 만들기 (처음 한 번만) : 이름은 backend/.env의 DATABASE_URL 끝과 같게
createdb study_forest   # 또는 DataGrip · psql에서 CREATE DATABASE study_forest;

# 백엔드 (backend/.env.example을 복사해 backend/.env : DATABASE_URL · CORS_ORIGIN · PORT · (선택) STUDY_TOKEN_SECRET)
cd backend && npm install && npm run generate && npm run db:init && npm run dev

# 프론트엔드 (frontend/.env.example을 복사해 frontend/.env : VITE_API_URL)
cd frontend && npm install && npm run dev
```

- `npm run generate` : Prisma 클라이언트를 `backend/generated/`에 만듭니다 (저장소에는 올리지 않음, `.env`를 먼저 만들어 두어야 실행됨)
- `npm run db:init` : 테이블을 만들고 예시 스터디 48개를 넣습니다 (로컬 DB에서만 실행, `DATABASE_URL`의 DB가 이미 만들어져 있어야 합니다)
- `npm run db:fill` : 시드를 넣은 지 며칠 지난 DB에서, 시드 스터디의 기록표를 오늘까지 채웁니다 (로컬 · 선택)

---

## 구현 홈페이지

https://study-forest-ejin.onrender.com

- 스터디 목록 : https://study-forest-ejin.onrender.com/studies

(백엔드는 Render 무료 서버라 15분 동안 요청이 없으면 잠듭니다. 처음 접속하면 깨어나는 데 1분 가까이 걸릴 수 있고, 5초가 넘으면 화면에 안내가 나옵니다.)

---

## 프로젝트 회고록

- 트러블슈팅 기록 : [docs/05_트러블슈팅.md](./docs/05_트러블슈팅.md) (재현 → 해결 → 같은 방법으로 다시 확인, 17건)
- 개발 리포트 : [docs/06_개발리포트.md](./docs/06_개발리포트.md) (프로젝트 개요 · 기술적 성과 · 문제 해결 · 향후 개선)
