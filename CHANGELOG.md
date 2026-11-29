# CHANGELOG · InstaGrid Cropper (S001)

서비스 기능·수정·배포 이력. 운영 기준 변경은 공통 운영 저장소
([low-involvement-web-ops](https://github.com/tnals23000-ops/low-involvement-web-ops))의 패치노트에 기록한다.

## v0.1.1 — 2026-11-29 (iOS Safari 파일 선택 · 다크 모드 대비 수정)

실험: **S001-E001**

### 수정

- **iOS Safari에서 "사진 선택"·드롭존 터치 시 파일 선택기가 열리지 않던 문제**
  - 드롭존 전체를 덮는 투명 `<input type="file" id="file">` 오버레이(`position:absolute; inset:-2px; opacity:0; z-index:2`)로 바꿔, 터치가 네이티브 input에 직접 닿게 했다. 버튼은 시각용 `span`(`pointer-events:none`)으로 내렸다.
  - JS에서 `e.preventDefault()` 후 `fileEl.click()`을 호출하던 드롭존·버튼 핸들러를 제거했다(중복 호출이자 iOS 차단 원인).
  - "사진 바꾸기" → `<label for="changeFile">`, "다른 칸에 내 사진 넣기" → `<label for="extraFiles">`로 네이티브 label 트리거를 쓴다.
  - 그리드 빈 칸은 매번 `createElement('input')`로 만들던 방식을 없애고 DOM에 있는 `#cellFile`(1px 고정·`opacity:0`)을 재사용한다.
  - 파일 입력은 `display:none`이 아니라 1px 렌더 상태(`.hidden-file`)로 두어 iOS Safari의 label·`click()` 트리거 조건을 만족시킨다.
  - 드롭존 자체는 더 이상 JS 클릭 대상이 아니므로 `role="button"`·`tabindex`를 걷어내고, 오버레이 input이 접근성 포커스를 받으면(`:focus-within`) 드롭존 테두리가 강조된다.
- **다크 모드에서 상단 활성 언어 버튼(`KR`)이 흰 배경에 흰 글자로 보이지 않던 문제** — `.lang-btn.on` 글자색 `#fff` → `var(--accent-ink)`(다크 `#141419` / 라이트 `#fff`). 실측 대비: 다크 16.4:1, 라이트 18.4:1.

### 검증 (2026-11-29, 로컬 정적 서버 + Chromium 159 headless — iPhone UA·390×844·터치 / 데스크톱 1280×940)

- **자동 검증 21개 항목 전부 통과**
  - `#file` 오버레이가 드롭존과 정확히 같은 사각형(332×300)을 덮고 `opacity:0`·`display:block`
  - 드롭존 터치 → 파일 선택기 열림 → 업로드 후 작업영역 표시·드롭존 숨김, 그리드 1번 칸 배지 `1`
  - `#changeBtn`은 `label[for=changeFile]`(`label.control` 연결), `#changeFile`은 1px 렌더(display:none 아님) — 클릭 시 선택기 열리고 새 사진 반영(1080×1440)
  - `#addOthers`는 `label[for=extraFiles]` — 사진 2장 추가 시 순서 배지 `1,2,3`
  - 빈 칸 터치 → `#cellFile`로 선택기 열리고 해당 칸에 사진 배치
  - 3:4·4:5·1:1 전환, **PNG 저장 실제 파일 규격 1080×1350** 확인
  - 다크 모드 `KR` 활성 버튼 대비 16.4:1, 라이트 18.4:1, KR/EN 전환 정상
  - 모바일 390px 가로 스크롤 0, 콘솔·페이지 오류 0
- 실제 iOS Safari 실기기 재확인은 사용자 확인 대기.

### 배포

- 커밋 `3f0ada3` → `main` 푸시. GitHub Pages 워크플로(`pages build and deployment`, 실행 ID `46251957097`) **completed / success** (2026-11-29 19:22 KST).
- **공개 URL: https://tnals23000-ops.github.io/instagrid-cropper/ — HTTP 200 확인(2026-11-29 19:23 KST)**
- 배포본 재검증 11개 항목 통과(iPhone UA·390×844·터치·다크 모드 에뮬레이션, 캐시 없는 새 브라우저):
  - 배포된 `style.css`에 `.lang-btn.on{background:var(--ink);color:var(--accent-ink)}`·`.drop-file{` 규칙 존재, `index.html`에 `#file.drop-file`·`label[for=changeFile]` 존재
  - 다크 모드에서 `KR` 활성 버튼 = 글자 `rgb(20,20,25)` / 배경 `rgb(242,242,245)` (가시 확인, 스크린샷 `work/igc_test/live-dark-kr-top.png`)
  - `#file` 오버레이가 드롭존과 동일 사각형(332×300)을 덮음
  - 드롭존 터치 → 선택기 → 3:4 1080×1440 / 사진 바꾸기(label) → 선택기 / PNG 저장 실제 1080×1440 / 콘솔·페이지 오류 0
- 라이트 모드(원격 Windows Chrome)에서도 `KR` 글자 흰색·배경 #141419, 오버레이 크기 일치 — 회귀 없음.

## v0.1.0 — 2026-11-29 (MVP 초기 출시)

실험: **S001-E001** · 기획서: [docs/기획.md](docs/기획.md)

### 추가

- **첫 화면 즉시 업로드** — 드래그&드롭 / 파일 선택. 소개문·모달 없이 바로 시작.
- **비율 전환** — 3:4(프로필 그리드 기본, 1080×1440), 4:5(1080×1350), 1:1(1080×1080) 원클릭.
- **채우기 방식** — 꽉 채우기(크롭) ↔ 여백 맞춤(흰색·검정 배경). 여백 모드에서 사진 전체를 살린다.
- **위치 조정** — 드래그, 줌 슬라이더(1~3배), 마우스 휠, 두 손가락 핀치. 프레임 밖으로 나가지 않게 자동 제한.
- **크롭 손실률(%)** — 원본에서 잘려나가는 면적 비율을 실시간 표시. 20%·40% 이상에서 색으로 경고.
- **3열 그리드 미리보기** — 3×3 프로필 그리드에 새 사진이 1번 칸으로 실시간 반영. 업로드 순서 숫자 배지(1, 2, 3…).
  - 다른 칸에 내 사진 넣기(빈 칸 우선, 없으면 샘플 자리를 대체)
  - 샘플로 채우기 / 칸 비우기 / 칸별 삭제
- **저장** — 선택한 비율·여백 그대로 PNG(무손실) / JPG(품질 0.92), 폭 1080px 고정. 파일명 `instagrid-3x4-1080x1440.png` 형식.
- **KR/EN 전환** — UI·가이드·FAQ·`<title>`·`meta description`·Open Graph 즉시 교체. 선택은 `localStorage`에만 저장.
- **가이드·FAQ** — 비율 표(3:4·4:5·1:1·여백), 3단계 사용법, 개인정보 안내, FAQ 6문항(KR/EN). 작업 영역을 가리는 고정 요소 없음.
- **반응형·다크 모드** — 390px 폭에서 가로 스크롤 없음, 시스템 다크 모드 대응.
- SEO: `canonical`, Open Graph, Twitter 카드, JSON-LD(`WebApplication`), 파비콘.

### 처리 방식

- 서버·DB·로그인·유료 API 없음. 사진은 브라우저 메모리에서 Canvas로만 처리되고 외부로 전송되지 않는다. 외부 스크립트·폰트 CDN·분석 코드 없음(오프라인 동작).
- 파일 구성: `index.html`, `style.css`, `app.js`, `favicon.svg`.

### 검증 (2026-11-29)

- **자동 검증 34개 항목 전부 통과** (로컬 정적 서버 + Chromium headless, 데스크톱 1280×940 / 모바일 390×844)
  - 첫 화면 업로드 노출·작업 영역 숨김, 그리드 1번 칸 배지 `1`, 샘플 8칸
  - 4:3(1600×1200) → 3:4 손실률 **43.8%**, 4:5 → 1080×1350, 1:1 → 1080×1080
  - 여백 맞춤 흰색·검정 배경 렌더(픽셀 확인: 255,255,255 / 0,0,0), 손실률 0%
  - 드래그·줌 반영, 위치 초기화, 그리드 1번 칸 실시간 렌더
  - 다른 칸에 사진 2장 추가 시 순서 배지 `1,2,3`
  - **저장 파일 실제 규격 확인: PNG 1080×1440, JPG 1080×1350** (파일 헤더 파싱)
  - KR/EN 전환(`title`, `html lang`, 가이드 블록, 버튼 라벨), 콘솔 오류 0
  - 모바일 390px 가로 스크롤 0, 작업 영역 표시
- 남은 수동 확인: 실제 iOS Safari 핀치 감도(자동 검증은 데스크톱 포인터 기준)

### 배포

- 호스팅: GitHub Pages(`main` / root), `.nojekyll` 포함.
- 저장소: https://github.com/tnals23000-ops/instagrid-cropper (public — GitHub Pages 무료 조건)
- **공개 URL: https://tnals23000-ops.github.io/instagrid-cropper/ — HTTP 200 확인(2026-11-29 19:06 KST, `pages-build-deployment` 결과 `built`).**
- 공개 사이트에서 재검증 18개 항목 전부 통과(2026-11-29): 업로드 → 3:4 크롭(손실률 50.0%) → 4:5·1:1 전환 → 여백 흰색/검정 렌더 → 그리드 1번 칸 실시간 렌더·배지 1 → **PNG 저장 실제 파일 1080×1440** → KR/EN 전환 → 모바일 390px 가로 스크롤 없음 → 콘솔·페이지 오류 0
- 배포 전 조정 3건: ① 도구 카드 `align-self:start`(그리드 패널이 길 때 카드 아래 빈 공간 제거) ② 파일 입력을 `hidden` → visually-hidden(1px clip)로 바꿔 보조기기·자동화에서 인식되게 함 ③ 페이지 제목을 `h1`로 구조화

### 알려진 제한

- 한 장씩 저장한다(그리드 목업 이미지 저장 없음 — 경쟁 도구의 빈 칸 포함 목업이 불편이라는 조사 결과에 따른 의도적 제외).
- HEIC 등 브라우저가 디코딩하지 못하는 형식은 열리지 않으며, 안내 문구를 표시한다(Safari는 일부 지원).
- 인스타그램 앱 자체의 업로드 전 미리보기 지원 여부는 미확인(사용자 확인 대기, 2026-11-30).

### 검색 준비

- `sitemap.xml`(단일 URL, hreflang ko/en), `robots.txt`(Sitemap 지정) 추가 — 검색 등록은 아직 하지 않았다.

### 미착수 (출시 후 단계)

- 검색 등록(서치콘솔)·사이트맵 제출, 색인 확인
- 애드센스 신청·심사·광고 노출
- 커뮤니티 첫 유입 공유(셀러 카페·MD/마케터 오픈채팅·스레드)
- 사용 시작·저장 완료 측정 수단(현재 미설치 — 주 지표 측정 불가 상태)
