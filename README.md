# 4팀 · 공부의 숲

![공부의 숲 첫 화면 (소개)](./docs/images/00_intro.jpg)

코드잇 풀스택 17기 초급 프로젝트 (개인 프로젝트)

- 배포 사이트 : https://study-forest-ejin.onrender.com (첫 화면 `/` = 소개, `/studies` = 스터디 목록)
- 서버 (API) : https://study-forest-be-gbp9.onrender.com ([API 명세](./docs/03_API명세.md))
- 발표 자료 · 시연 영상 : [구글 드라이브 4팀 폴더](https://drive.google.com/drive/folders/1NUkgnfUudDpOaN5zJO3yFSxoi26GiX0w) (`4팀_공부의숲_발표자료.pdf` · `4팀_공부의숲_시연영상.mp4`)
- 협업 문서 : [노션 4팀 페이지](https://app.notion.com/p/codeit/4-a376fd228e8d8204a30581fb2c1f3b6c) · [개발 문서](./docs) · [이슈](https://github.com/asdd4124/17-study-forest/issues?q=is%3Aissue) · [PR](https://github.com/asdd4124/17-study-forest/pulls?q=is%3Apr)
  - 개발 문서 : [01 요구사항 · 기능 명세](./docs/01_요구사항_기능명세.md) · [02 ERD](./docs/02_ERD.md) · [03 API 명세](./docs/03_API명세.md) · [05 트러블슈팅](./docs/05_트러블슈팅.md) · [06 개발 리포트](./docs/06_개발리포트.md)
  - 번호 04(디자인 시스템)는 비어 있습니다 : 디자인은 피그마 시안을 따르고, 색 · 글꼴 · 간격은 `frontend/src/styles/tokens.css`에 정리했습니다.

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

| 구분 | 기술 · 버전 | 쓰는 곳 |
| --- | --- | --- |
| 프론트엔드 | React ^19.3.1 | 화면 |
| | Vite ^8.3.6 | 개발 서버 · 빌드 |
| | React Router ^8.5.1 | 페이지 이동 |
| | axios ^1.21.1 | API 요청 |
| | emoji-picker-react ^5.1.4 | 응원 이모지 선택 창 |
| | CSS (피그마 디자인 토큰) | 색 · 글꼴 · 간격 |
| 백엔드 | Node.js 22.18 이상 | 서버 실행 (`engines`) |
| | Express ^5.3.0 | API 서버 |
| | superstruct ^2.0.2 | 요청 값 검사 |
| | bcrypt ^6.0.0 | 비밀번호 해시 |
| 데이터베이스 | PostgreSQL | 데이터 저장 |
| | Prisma 7.10.1 · adapter-pg | DB 쿼리 |
| 코드 관리 | ESLint ^10 · Prettier ^3.10.1 | 코드 검사 · 정리 (프론트 · 백엔드 공통) |
| 배포 | Render | 프론트엔드 정적 사이트 · 백엔드 |
| | Neon | PostgreSQL |
| 협업 도구 | Git · GitHub, Figma, DataGrip, Notion, Discord | 코드 관리 · 디자인 · DB 확인 · 문서 · 소통 |

---

## 요구사항 체크리스트

필수 26개 · 선택 6개 모두 ✅ ([요구사항 · 기능 명세](./docs/01_요구사항_기능명세.md))

<details>
<summary>필수 · 공통 (4개)</summary>

| 번호 | 요구사항 | API · 위치 | 상태 |
| --- | --- | --- | --- |
| C-1 | 피그마의 폰트 · 컬러 시스템 적용 | `frontend/src/styles/tokens.css` | ✅ |
| C-2 | 반응형 (PC · 태블릿 · 모바일) | 페이지별 CSS 미디어 쿼리 | ✅ |
| C-3 | 프론트(React) · 백엔드(Express) 분리, 데이터는 PostgreSQL + Prisma | `frontend/` · `backend/` | ✅ |
| C-4 | 로고 클릭 → `/` | 공통 헤더 | ✅ |

</details>

<details>
<summary>필수 · 스터디 목록 (/studies) (7개)</summary>

| 번호 | 요구사항 | API · 위치 | 상태 |
| --- | --- | --- | --- |
| L-1 | 피그마 화면 구성 | - | ✅ |
| L-2 | 스터디 목록 조회 | `GET /studies` | ✅ |
| L-3 | 스터디 이름 검색 | `GET /studies?keyword=` | ✅ |
| L-4 | 최근 순 · 오래된 순 정렬 | `GET /studies?orderBy=` | ✅ |
| L-5 | 더보기 | `GET /studies?page=&pageSize=` | ✅ |
| L-6 | '스터디 만들기' → `/studies/new` | - | ✅ |
| L-7 | 스터디 카드 클릭 → `/studies/:id` | - | ✅ |

</details>

<details>
<summary>필수 · 스터디 만들기 (/studies/new) (4개)</summary>

| 번호 | 요구사항 | API · 위치 | 상태 |
| --- | --- | --- | --- |
| N-1 | 피그마 화면 구성 | - | ✅ |
| N-2 | 닉네임 · 스터디 이름 · 소개 · 배경 · 비밀번호 · 비밀번호 확인 입력 | - | ✅ |
| N-3 | 비밀번호 확인 불일치 시 에러 문구 | - | ✅ |
| N-4 | 만들기 완료 → `/studies/:id` | `POST /studies` | ✅ |

</details>

<details>
<summary>필수 · 스터디 상세 (/studies/:id) (5개)</summary>

| 번호 | 요구사항 | API · 위치 | 상태 |
| --- | --- | --- | --- |
| D-1 | 피그마 화면 구성 | - | ✅ |
| D-2 | 스터디 이름 · 만든 사람 닉네임 · 소개 | `GET /studies/:id` | ✅ |
| D-3 | 습관 기록표 (월~일, 날짜별 완료 표시) | `GET /studies/:id/habit-records` | ✅ |
| D-4 | 비밀번호가 맞으면 스터디 삭제 | `DELETE /studies/:id` | ✅ |
| D-5 | '오늘의 습관' → 비밀번호 확인 → `/studies/:id/habits` | `POST /studies/:id/verify` | ✅ |

</details>

<details>
<summary>필수 · 오늘의 습관 (/studies/:id/habits) (6개)</summary>

| 번호 | 요구사항 | API · 위치 | 상태 |
| --- | --- | --- | --- |
| H-1 | 피그마 화면 구성 | - | ✅ |
| H-2 | 현재 시간 · 오늘의 습관 목록 | `GET /studies/:id/habits` | ✅ |
| H-3 | 매일 반복할 습관 추가 · 삭제 | `PUT /studies/:id/habits` | ✅ |
| H-4 | 습관 체크 · 해제 (날짜별 저장, 다음 날은 미체크로 시작) | `PUT · DELETE /habits/:id/check` | ✅ |
| H-5 | 체크 결과가 상세 페이지 습관 기록표에 반영 | `GET /studies/:id/habit-records` | ✅ |
| H-6 | '홈' → `/studies/:id` (글자는 '스터디 홈' : 첫 화면인 소개와 헷갈리지 않게) | - | ✅ |

</details>

<details>
<summary>선택 요구사항 (6개)</summary>

| 번호 | 요구사항 | API · 위치 | 상태 |
| --- | --- | --- | --- |
| O-1 | 스터디 수정 (비밀번호가 맞을 때) | `PATCH /studies/:id` | ✅ |
| O-2 | 최근 조회한 스터디 (localStorage, 목록 위쪽) | - | ✅ |
| O-3 | 습관 이름 수정 (지난 기록의 이름도 함께 변경) | `PUT /studies/:id/habits` | ✅ |
| O-4 | 응원 이모지 추가 · 상위 3개와 개수 표시 | `POST /studies/:id/emojis` | ✅ |
| O-5 | 오늘의 집중 `/studies/:id/focus` (타이머, 기본 3P + 10분당 1P) | `POST /studies/:id/focus-sessions` · `PATCH /focus-sessions/:id/complete` | ✅ |
| O-6 | 포인트 순 정렬 | `GET /studies?orderBy=` | ✅ |

</details>

---

## 구현 기능 상세

### 공통 (헤더 · 페이지 이동)

- 첫 주소(`/`)는 소개 페이지, 스터디 목록은 `/studies` : 처음 온 사람에게 서비스가 무엇인지 먼저 보여 주려고 피그마의 홈(`/`) = 목록에서 바꿈
  - 예전 소개 주소 `/intro`는 `/`로 넘김
- 헤더 : 로고 → 소개 (`/`), 오른쪽 글자 링크는 소개에서 '스터디 둘러보기', 목록에서 '소개', 그 밖의 페이지에서 '스터디 목록'
  - 소개 · 목록 페이지에는 스터디 만들기 버튼
- 페이지를 옮기면 새 페이지는 맨 위에서 시작 (뒤로 가기는 보던 자리로), 소개에서 로고를 다시 누르면 맨 위로
- 없는 주소는 404 화면, 앱을 열면 서버를 미리 깨움 (`GET /health`)

### 소개 페이지 (`/`)

- 첫 주소 · 로고 · 목록 헤더의 '소개'로 들어옴 (예전 주소 `/intro`도 여기로)
- 처음 온 사람에게 서비스를 한 장으로 소개 : 첫 화면 (소개 글만, 헤더 아래 화면을 채움) · 세 걸음 · 습관 기록표 · 응원 이모지 · 마무리
- 카드 · 기록표는 예시 데이터라 서버 요청이 없고, 버튼은 스터디 만들기 · 목록으로 이동
- 기기에서 '동작 줄이기'를 켜면 움직임 없이 보임
- 푸터 : 한 줄 소개 · 바로 가기 (스터디 둘러보기 · 스터디 만들기 · GitHub)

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

### 백엔드

- API 14개 ([API 명세](./docs/03_API명세.md)), 테이블 5개 ([ERD](./docs/02_ERD.md))
- 동시 요청에도 값이 맞도록 DB가 보장 : 이모지 개수(upsert) · 하루 한 번 체크(UNIQUE) · 포인트 한 번만 적립(조건부 UPDATE) ([트러블슈팅](./docs/05_트러블슈팅.md))
- 비밀번호는 bcrypt 해시로 저장 (72바이트까지), 모든 에러 응답은 한국어 문구 `{ message }`
- 비밀번호를 확인하면 4시간짜리 입장 표를 받고, 습관 · 집중을 바꾸는 API 5개는 이 표를 확인 (없으면 401 · 다른 스터디 표면 403)
- 요청 횟수 제한 : 비밀번호 확인은 같은 접속 주소에서 한 스터디에 15분 10번, 응원 이모지는 1분 60번 (넘으면 429)

---

## API

기본 주소 : 로컬 `http://localhost:3100` · 배포 `https://study-forest-be-gbp9.onrender.com` ([API 명세](./docs/03_API명세.md))

| 메서드 | 주소 | 하는 일 | 입장 표 필요 | 성공 응답 |
| --- | --- | --- | --- | --- |
| GET | `/studies` | 스터디 목록 (이름 검색 · 정렬 · 페이지) | - | 200 |
| POST | `/studies` | 스터디 생성 | - | 201 |
| GET | `/studies/{studyId}` | 스터디 상세 (이모지 전체 포함) | - | 200 |
| PATCH | `/studies/{studyId}` | 스터디 수정 (비밀번호 확인) | - | 200 |
| DELETE | `/studies/{studyId}` | 스터디 삭제 (비밀번호 확인) | - | 204 |
| POST | `/studies/{studyId}/verify` | 비밀번호 확인 → 입장 표 | - | 200 |
| GET | `/studies/{studyId}/habits` | 오늘의 습관 (+ 오늘 체크 여부) | - | 200 |
| PUT | `/studies/{studyId}/habits` | 습관 목록 저장 (추가 · 이름 수정 · 삭제) | 필요 | 200 |
| GET | `/studies/{studyId}/habit-records` | 주간 습관 기록표 (월~일) | - | 200 |
| PUT | `/habits/{habitId}/check` | 오늘 체크 | 필요 | 200 |
| DELETE | `/habits/{habitId}/check` | 오늘 체크 해제 | 필요 | 200 |
| POST | `/studies/{studyId}/emojis` | 응원 이모지 +1 | - | 201 |
| POST | `/studies/{studyId}/focus-sessions` | 집중 시작 | 필요 | 201 |
| PATCH | `/focus-sessions/{sessionId}/complete` | 집중 완료 + 포인트 지급 | 필요 | 200 |

- 입장 표 : 비밀번호 확인(`POST /studies/{studyId}/verify`)에서 받아 `Authorization: Bearer <token>` 헤더에 담아 보냅니다 (그 스터디에만 쓸 수 있고 4시간 뒤 만료)

---

## 파일 구조

```
backend/
├─ app.js           # 서버 시작 · 미들웨어 · 라우터 연결
├─ routes/          # 주소 → 컨트롤러
├─ controllers/     # 요청 값 검사 · 응답
├─ services/        # 규칙 (포인트 · 비밀번호 · 입장 표 발급)
├─ repositories/    # DB 쿼리 (Prisma)
├─ structs/         # 요청 값 형식 (superstruct)
├─ exceptions/      # HTTP 에러 클래스
├─ middlewares/     # 입장 표 확인 · 에러 응답 (한국어 문구)
├─ utils/           # 한국 날짜 · 포인트 계산 · 입장 표 · 횟수 제한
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

준비물 : Node.js 22.18 이상 (`backend/package.json`의 `engines`) · PostgreSQL (로컬에 설치, `pg_trgm` · `pgcrypto` 확장을 쓰며 `npm run db:init`이 켭니다)

```bash
# 0. DB 만들기 (처음 한 번만) : 이름은 backend/.env의 DATABASE_URL 끝과 같게
createdb study_forest   # 또는 DataGrip · psql에서 CREATE DATABASE study_forest;

# 1. 백엔드 (터미널 1) : http://localhost:3100
cd backend
cp .env.example .env    # 열어서 DATABASE_URL을 내 DB에 맞게 고치기
npm install
npm run generate
npm run db:init
npm run dev

# 2. 프론트엔드 (터미널 2) : http://localhost:5173
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 환경 변수

| 파일 | 변수 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| `backend/.env` | `DATABASE_URL` | 필수 | PostgreSQL 접속 주소 | `postgresql://<사용자>:<비밀번호>@localhost:5432/study_forest` |
| | `CORS_ORIGIN` | 필수 | 요청을 허용할 프론트엔드 주소 (여러 개는 쉼표, 공백 없이) | `http://localhost:5173` |
| | `PORT` | 선택 | 서버 포트 (기본 3100, 배포 환경에서는 자동 지정) | `3100` |
| | `STUDY_TOKEN_SECRET` | 선택 | 입장 표 서명 키 (32자 이상, 비우면 `DATABASE_URL`로 만든 고정 키) | |
| `frontend/.env` | `VITE_API_URL` | 필수 | 백엔드 서버 주소 (끝에 `/` 없이, 빌드할 때 들어감) | `http://localhost:3100` |

- `DATABASE_URL` · `CORS_ORIGIN`이 없으면 서버가 켜지지 않습니다.

### 명령어

| 위치 | 명령 | 하는 일 |
| --- | --- | --- |
| `backend/` | `npm run generate` | Prisma 클라이언트를 `backend/generated/`에 만듭니다 (저장소에는 올리지 않음, `.env`를 먼저 만들어 두어야 실행됨) |
| | `npm run db:init` | 테이블을 만들고 예시 스터디 48개를 넣습니다 (로컬 DB에서만 실행, `DATABASE_URL`의 DB가 이미 만들어져 있어야 함) |
| | `npm run db:fill` | 시드를 넣은 지 며칠 지난 DB에서, 시드 스터디의 기록표를 오늘까지 채웁니다 (로컬 · 선택) |
| | `npm run demo:race` | 같은 요청을 동시에 보내 값이 맞는지 확인합니다 ([트러블슈팅](./docs/05_트러블슈팅.md) 1~3번) |
| | `npm run dev` · `npm start` | 서버 실행 (`dev`는 파일을 고치면 다시 시작) |
| `backend/` · `frontend/` | `npm run lint` · `npm run format` | ESLint 검사 · Prettier 정리 |
| `frontend/` | `npm run build` | 배포용 빌드 (`dist/`) |

- `npm run db:init`으로 넣은 예시 스터디의 비밀번호는 모두 `study1234`입니다 (로컬 확인용).

---

## 구현 홈페이지

https://study-forest-ejin.onrender.com

- 스터디 목록 : https://study-forest-ejin.onrender.com/studies
- 서버 (API) : https://study-forest-be-gbp9.onrender.com (동작 확인 `GET /health`)

(서버는 Render 무료 요금제라 15분 동안 요청이 없으면 잠듭니다. 처음 접속하면 깨어나는 데 20초 안팎, 길면 1분 가까이 걸릴 수 있고, 5초가 넘으면 화면에 안내가 나옵니다.)

---

## 프로젝트 회고록

- 잘한 점 : 동시 요청 · 한국 날짜 경계처럼 눈에 잘 안 보이는 문제를 먼저 재현하고, DB 제약과 서버 계산으로 고친 뒤 같은 방법으로 다시 확인했습니다.
- 아쉬운 점 : 점검 스크립트를 저장소의 테스트 코드 · CI로 넣지 못했고, 처음에는 비밀번호 확인을 화면에서만 했습니다 (뒤에 서버가 입장 표를 확인하도록 고침).
- 트러블슈팅 기록 : [docs/05_트러블슈팅.md](./docs/05_트러블슈팅.md) (재현 → 해결 → 같은 방법으로 다시 확인, 17건)
- 개발 리포트 : [docs/06_개발리포트.md](./docs/06_개발리포트.md) (프로젝트 개요 · 기술적 성과 · 문제 해결 · 향후 개선)
