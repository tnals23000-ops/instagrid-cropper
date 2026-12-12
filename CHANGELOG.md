# CHANGELOG · InstaGrid Cropper (S001)

서비스 기능·수정·배포 이력. 운영 기준 변경은 공통 운영 저장소
([low-involvement-web-ops](https://github.com/tnals23000-ops/low-involvement-web-ops))의 패치노트에 기록한다.

## 공유 미리보기 이미지 — og:image 1200×630 · 2026-12-12

운영 `HUB-08`(저관여웹 SEO 보강) 중 S001 몫. 그동안 `og:title`/`og:description`은 있었지만 이미지가 없어 X·레딧·슬랙에서 링크를 붙이면 텍스트 카드만 떴다.

- `og:image` = `https://handyfultools.com/assets/og-instagrid.jpg`(1200×630) + `og:image:width`/`height`/`alt`, `twitter:image` 같은 주소.
- 이미지는 허브 저장소 `assets/`에 함께 넣었다(`work/og-images/make_og.py`로 생성). 허브 사본은 `scripts/patch-tool-page.py`가 canonical·og:url만 바꾸므로 이 값은 그대로 유지된다.
- 제목·설명·JSON-LD·동작은 손대지 않았다.

## 애드센스 준비 문구 정비 — GA·무료 운영 광고 · 2026-12-11

이슈 [#13](https://github.com/tnals23000-ops/instagrid-cropper/issues/13) / 운영 `HUB-04`. 화면·기능·저장 동작은 바뀌지 않는다.

### 바뀐 것

- **개인정보 문단(한/영)**: "Google Analytics로 익명 방문 통계(…)만 수집"에서 "만"을 뺐다. 이제 "익명 방문 통계를 수집하고, 도구를 무료로 운영하기 위한 호스팅 비용을 충당하려고 Google 광고를 게재할 수 있으며, 사진·파일명·이미지 내용은 광고를 포함해 어디에도 전달하지 않는다"고 적는다.
- **푸터 `footNote`(한/영)**: `익명 방문 통계(Google Analytics)만 사용합니다` → `익명 통계(GA)와 무료 운영을 위한 광고를 사용합니다`.
- **CSP는 그대로 없다.** 이 페이지는 인라인 gtag 스니펫을 쓰고 있어 지금 CSP를 넣으면 `script-src 'unsafe-inline'`이 필요해져 오히려 약해진다. CSP가 없으므로 애드센스 스크립트는 처음부터 막히지 않는다(허브 사본도 같다).
- 애드센스 코드(`pub-...`)·`ads.txt`는 아직 없어 광고는 실제로 붙지 않는다.

## 호스팅 이중 배포 — Cloudflare Pages 연동 · 2026-11-30 (기능 변경 없음)

실험: **S001-E001**

같은 파일을 GitHub Pages와 Cloudflare Pages 두 곳에서 서빙하게 됐다. 화면·기능·저장 동작은 바뀌지 않는다.

### 추가·변경

- Cloudflare Pages 무료 계정(`tnals23000@gmail.com`)을 GitHub App `Cloudflare Workers and Pages`로 이 저장소 `main`에 연결 — `main` push 시 자동 배포, 빌드 단계 없이 정적 파일을 그대로 올린다.
- 미러 URL **https://instagrid-cropper.pages.dev/** — `/`, `app.js`, `style.css`, `favicon.svg`, `robots.txt`, `sitemap.xml` 모두 HTTP 200.
- `docs/배포-호스팅.md` 신설 — 두 호스트의 역할, canonical 기준(주 호스트 = GitHub Pages), Search Console 접두어 속성과의 관계, 주소를 옮길 때의 전환 절차.
- `index.html` canonical 위에 기준 호스트 주석 1줄. **`canonical`·`og:url`·JSON-LD `url`·`sitemap.xml`·`robots.txt` 값은 그대로** 둔다.
- `README.md`·`AGENTS.md`의 배포 항목에 두 호스트와 canonical 규칙 1줄씩.

### canonical·sitemap을 바꾸지 않은 이유

- Google Search Console 속성이 `https://tnals23000-ops.github.io/instagrid-cropper/` URL **접두어 속성**이고, 소유 확인·`sitemap.xml` 제출·대표 URL 색인 확인이 그 속성에서 이뤄졌다.
- pages.dev는 같은 파일을 서빙하는 미러라, canonical을 GitHub Pages에 두면 중복 색인이 생기지 않는다. 주 호스트를 옮기는 시점(개인 도메인 연결 또는 pages.dev 상업 전환)에 새 속성 등록과 canonical·sitemap 교체를 함께 한다.

### 검증 (2026-11-30)

- 두 호스트 HTTP 200. `index.html`(md5 `59cd0f5f…`)·`app.js`(`00fe6e0a…`)·`style.css`(`9e8f8082…`)·`favicon.svg`·`robots.txt`·`sitemap.xml` 해시가 서로 같다 → 같은 `main` 커밋을 서빙.
- `https://instagrid-cropper.pages.dev/index.html` → `/` 308, `http://instagrid-cropper.pages.dev/` → `https://` 301.
- PR 미리보기 배포 확인 — PR #11에서 `Cloudflare Pages` 체크 런이 `Deployed successfully`(커밋 `7dafab4`)로 생성됐고, 커밋별 `https://8e9fbab7.instagrid-cropper.pages.dev`·브랜치별 `https://pickle-s001-cloudflare-pages.instagrid-cropper.pages.dev` 모두 HTTP 200으로 이 브랜치 내용(주석·canonical 값)을 서빙했다.
- 미확인: Cloudflare 대시보드의 배포 이력·빌드 설정 화면은 이 저장소 밖에서 확인해야 한다.

### 배포 확인 (2026-11-30, PR #11 → `main` `30828fd`)

- GitHub Pages `pages build and deployment` run `46423173818` completed / success.
- `https://tnals23000-ops.github.io/instagrid-cropper/` 와 `https://instagrid-cropper.pages.dev/` 모두 HTTP 200, `index.html` md5 `53b29867` 동일 → 같은 커밋이 두 호스트에 반영됨(Cloudflare Pages `main` 자동 배포 실동작 확인).
- `rel="canonical"` 값은 두 호스트 모두 `https://tnals23000-ops.github.io/instagrid-cropper/` 그대로. `sitemap.xml`·`robots.txt` 변경 없음.
- 실제 브라우저로 `instagrid-cropper.pages.dev` 렌더링 확인 — 제목·KR 화면·가이드·FAQ·개인정보 안내 정상, 새 주석이 화면에 영향 없음.

## v0.1.6 — 2026-11-30 (하단·개인정보 안내에 GA4 익명 통계 고지 추가)

실험: **S001-E001**

- 하단 문구(KR/EN)를 "사진은 서버로 보내지 않습니다 · 익명 방문 통계(Google Analytics)만 사용합니다"로 변경 — v0.1.5 GA4 적용 후 기존 "계정·서버 없음" 문구가 사실과 어긋나지 않도록 정정.
- 가이드 "개인정보 / Privacy" 단락(KR/EN)에 GA4로 수집하는 범위(방문 수, 업로드·비율 변경·저장 사용 횟수)와 수집하지 않는 것(사진·파일명·이미지 내용) 1문장 추가. 애드센스 신청 전 개인정보 안내 준비.
- 기능·이벤트 변경 없음.

## v0.1.5 — 2026-11-30 (Google Analytics 4 측정 적용 — 저장·업로드·비율 전환 이벤트)

실험: **S001-E001**

주 지표 "저장(다운로드) 완료 수"를 실측할 수단이 없던 상태(측정 도구 미설치)를 해소한다. 사용자가 GA4 속성을 새로 만들고 측정 ID를 지정했다.

- 계정 `tnals23000@gmail.com` · 속성 `InstaGrid Cropper` · 웹 스트림 ID `16442291703` · 측정 ID `G-CRRRHXYT9K`

### 변경

- `index.html` `<head>`에 GA4 `gtag.js` 스니펫(`G-CRRRHXYT9K`) 추가. `async` 로드라 렌더를 막지 않고, 스크립트가 로드되지 않아도(광고 차단·오프라인) 서비스는 그대로 동작한다.
- `app.js`에 계측 헬퍼 `ratioKey()`·`track()`·`trackSave()` 추가. `typeof window.gtag === 'function'`일 때만 보내고, 보내기 실패는 조용히 무시한다. **저장 경로의 동기 실행(user activation) 흐름에는 비동기 코드를 넣지 않았다** — `navigator.share()` 호출 위치·순서는 v0.1.4와 동일하다.
- 이벤트 3종
  - `save_image` — 저장이 실제로 이뤄진 시점에 1회. `format`(`png`·`jpg`), `ratio`(`3:4`·`4:5`·`1:1`), `method`(`share` 공유 시트 완료 · `download` 즉시 다운로드 · `preview_modal` 폴백 미리보기 모달). 공유 시트를 사용자가 취소(`AbortError`)하면 저장이 아니므로 보내지 않는다.
  - `upload_image` — `count`(장수). 첫 사진·사진 바꾸기·칸 선택은 1, 여러 장 한 번에 선택하면 실제로 칸에 들어간 장수를 합산해 1회.
  - `change_ratio` — `ratio`. 실제로 비율이 바뀔 때만 보낸다(같은 비율 재클릭·기본 3:4 유지 시 없음).
- `AGENTS.md` 서비스 원칙에 예외 1줄 명시 — 집계 도구는 GA4 하나, 호출은 `window.gtag` 가드 필수. README "처리 방식"의 "분석 스크립트가 없습니다" 문구를 사실에 맞게 정정(사진 미전송 + 방문·이벤트만 집계).
- 사진 파일·파일명·픽셀 데이터는 어느 이벤트에도 담기지 않는다(파라미터는 `format`·`ratio`·`method`·`count`뿐).

### 검증 (2026-11-30, 로컬 정적 서버 + Chromium headless / Playwright · iPhone 13 에뮬레이션)

- **로컬 자동 검증 36/36 통과** (`work/igc_ga4/test_local.py`, 결과 `work/igc_ga4/results.json`)
  - 스니펫: `</head>` 안에 `G-CRRRHXYT9K` gtag.js·`config` 호출, 로드 직후 `config` 1회·커스텀 이벤트 0건.
  - `upload_image`: 첫 사진 1 → 4:5 전환 `change_ratio{ratio:'4:5'}` → 같은 비율 재클릭 시 이벤트 없음 → 1:1 `{ratio:'1:1'}` → 여러 장 2장 선택 `{count:2}`(합계 3장) → 칸 선택 업로드 `{count:1}`.
  - `save_image`: PC `PNG` `{png,1:1,download}` · PC `JPG` `{jpg,3:4,download}` → 저장당 정확히 1건. iPhone 공유 완료 `{png,3:4,share}`(공유 완료 전에는 이벤트 없음). iPhone 공유 거부 `{jpg,3:4,preview_modal}`. iPhone 공유 취소 시 0건·다운로드 0·모달 없음.
  - 회귀: PC PNG `instagrid-1x1-1080x1080.png` 실제 1080×1080, PC JPG 1080×1440, 안내 문구 동일, 데스크톱 `share` 0회, 모바일 390px 가로 스크롤 0, KR/EN 전환 정상, iPhone 공유 호출 동기(클릭 디스패치 중) 유지, 콘솔·페이지 오류 0.
  - `window.gtag`를 지운 상태에서도 저장·다운로드 정상(1080×1440)·오류 0 → 가드 동작 확인.
- **실제 gtag.js 경유 8/8 통과** (`work/igc_ga4/test_ga_live.py`, 결과 `work/igc_ga4/results_ga_live.json`) — `googletagmanager.com/gtag/js?id=G-CRRRHXYT9K` **HTTP 200**, `window.gtag` 함수, `dataLayer`에 `js`·`config` 기록, 실제 스니펫을 지나 `upload_image`→`change_ratio`→`save_image` 3건 전달. 테스트 방문이 지표에 섞이지 않도록 수집 요청은 204로 응답해 차단했다.
- **GA4 콘솔의 실시간 보고서 수신은 아직 미확인** — 배포본을 실제 방문했을 때 GA4 화면에 잡히는지는 콘솔 로그인 후 확인해야 한다(다음 확인 항목).

## 2026-11-29 — Google Search Console 소유권 확인 파일·메타태그 배포 (기능 변경 없음)

실험: **S001-E001**

- `index.html` `<head>`에 소유권 확인 메타태그 추가: `<meta name="google-site-verification" content="uBuxA47pCy4m3LTHYAw90sO_sWFZNZLGT3GfBYeM9TI" />`
- 저장소 루트에 Google이 내려준 확인 파일 `google89d32df8461724a7.html` 추가(내용 1줄, 53바이트, 원본과 동일).
- 소유권 확인(Search Console 인증) 자체의 결과는 이 저장소 밖에서 이뤄지므로 **미확인** — 확인 파일 HTTP 200과 라이브 HTML 내 메타태그 존재까지만 검증했다.

## v0.1.4 — 2026-11-29 (아이폰 Safari 저장 무반응 수정 = 동기 인코딩)

실험: **S001-E001**

아이폰 Safari 실기기(v0.1.3)에서 `PNG 저장`·`JPG 저장`을 눌러도 아무 반응 없이 저장되지 않던 문제.

### 원인 — iOS Safari user activation 만료

- iOS Safari는 `click` 핸들러 안에서 비동기 콜백으로 넘어가는 순간 user activation(사용자 제스처)을 만료시킨다.
- v0.1.3은 `canvas.toBlob(callback)` 안에서 `File`을 만들고 `navigator.share()`를 호출해 `NotAllowedError`로 거부됐고, `.catch()` 폴백의 `<a download>.click()`도 차단되어 결국 아무 일도 일어나지 않았다.

### 변경 — `toDataURL` 동기 인코딩 → 같은 call stack에서 공유 시트

- `exportImage()`: `toBlob(...)` 제거 → 동기 `toDataURL(mime, 0.92)` → 동기 `dataUrlToBlob()`(`atob` + `Uint8Array` → `Blob`) → `File([blob], filename, { type: mime })` → **같은 동기 call stack 안에서 `navigator.share({ files: [file], title: filename })` 호출**. 1080×1440 인코딩·디코딩은 수십 ms로, 클릭 제스처가 끊기지 않는다.
- 공유 시트를 쓸 수 없거나(canShare false·`navigator.share` 미지원) `AbortError` 외 오류로 실패하면: 기존 `<a download>` 다운로드에 **저장 미리보기 모달**을 더한다. 모달은 결과 이미지(data URL)를 크게 띄우고 "길게 눌러 사진에 저장"을 안내하며 `공유 시트 열기`·`파일로 다운로드`·`닫기` 버튼을 둔다. 모달 이미지는 실제 출력 파일과 같은 data URL이라 어떤 iOS 버전에서도 길게 눌러 사진첩에 저장할 수 있어, 저장이 100% 막히는 상태가 없어진다.
- 모달의 `공유 시트 열기`는 새 사용자 제스처로 `navigator.share()`를 다시 호출한다(실패해도 모달 유지). `닫기`·배경 탭·`Escape`로 닫히고 스크롤 잠금(`html.modal-open`)이 풀린다.
- `AbortError`(사용자가 공유 시트를 닫음)는 v0.1.3과 같이 오류·폴백 없이 조용히 끝낸다.
- PC·데스크톱(비모바일 환경)은 기존 그대로 `<a download>` 즉시 다운로드. 공유 시트를 모킹해도 호출하지 않는다.
- 저장 결과 문구·파일명 규칙(1080×1440 PNG 등)은 그대로. 안내용 `notice.info`(파랑) 스타일 추가.
- FAQ("휴대폰에서도 되나요?") KR/EN에 공유 시트가 뜨지 않을 때 길게 눌러 저장하는 방법 1줄 추가, README 저장 항목 갱신, 모달 UI 문구 KR/EN 추가.

### 검증 (2026-11-29, 로컬 정적 서버 + Chromium headless / Playwright — 데스크톱 1280×940, iPhone 13 에뮬레이션 390×844·터치, 360×780·터치)

- **자동 검증 55개 항목 전부 통과** (`work/igc_v014/test_local.py`, 결과 `work/igc_v014/results.json`)
  - **동기 경로 증명**: 클릭 디스패치가 끝나기 전에 `navigator.share`가 호출됐는지 계측(`__shareSyncFlags=[true]`), `toDataURL` 1회 · `toBlob` 0회(데스크톱·iPhone 모두).
  - **PC 회귀**: `PNG 저장` → `instagrid-3x4-1080x1440.png` 실제 **1080×1440**, `JPG 저장` → **1080×1440**, 안내 문구 동일, 모달 없음, share 호출 0회. 1:1(`instagrid-1x1-1080x1080.png` 1080×1080)·4:5 JPG(`instagrid-4x5-1080x1350.jpg` 1080×1350) 유지.
  - **iPhone(터치)**: `PNG 저장` → share 1회(동기), 전달 `File` 인스턴스 `instagrid-3x4-1080x1440.png`·`image/png`·36,243 bytes, 브라우저 다운로드 0회, 공유 전 안내 → 공유 후 `저장했습니다` 문구. `JPG` → `image/jpeg`·`.jpg`.
  - **공유 시트 닫음(AbortError)**: share 1회, 다운로드·모달 0, 안내 문구 비움, 오류 0.
  - **NotAllowedError**: 다운로드 폴백(`instagrid-3x4-1080x1440.png` 1080×1440) + 모달 표시, 모달 `src`가 `data:image/png;base64`(48,350자), 자연 크기 **1080×1440**, 문구·다운로드 파일명·공유 버튼 표시, 모달 공유 버튼으로 share 재호출(1→2)·실패 시 모달 유지, 닫기 시 모달 숨김·스크롤 잠금 해제, 오류 0.
  - **canShare false / Escape / iPad 데스크톱 모드(coarse)**: share 미호출·다운로드+모달(공유 버튼 숨김), ESC 닫힘, 데스크톱 UA·coarse에서 share 동기 호출.
  - **모바일 360px**: 가로 스크롤 0, 모달 카드 뷰포트 안(16~344px), 모달 버튼 높이 40px↑, 저장 영역 뷰포트 안, 오류 0. 스크린샷 `work/igc_v014/mobile360-modal.png`, `iphone-fallback-modal.png`.
  - FAQ KR/EN 새 문구, EN 전환 시 모달 문구(`Press and hold the image to save`·`Close`) 확인.
- 한계: 헤드리스 Chromium에서 `navigator.share`는 모킹으로 검증했고, 실제 iOS Safari 공유 시트(사진첩 저장)는 여전히 **실기기 확인 필요**.

### 배포 확인 (2026-11-29, PR #2 → main `462e38a`, GitHub Pages `pages build and deployment` **success**)

- 배포본 https://tnals23000-ops.github.io/instagrid-cropper/ 재검증 — **15/15 통과** (`work/igc_v014/test_live.py`, 결과 `work/igc_v014/results_live.json`)
  - 라이브 `app.js`가 로컬과 바이트 동일(40,834 bytes), `dataUrl = c.toDataURL(mime, 0.92)` · `dataUrlToBlob(dataUrl)` 포함, `c.toBlob(` 없음, 헤더 `v0.1.4`.
  - **PC 회귀**: 라이브에서 사진 업로드 → `PNG 저장` → `instagrid-3x4-1080x1440.png` 다운로드, 실제 **1080×1440**, `저장했습니다 · 1번 칸 · 1080 × 1440 PNG`, share 0회·toDataURL 1회, 콘솔·페이지 오류 0.
  - **iPhone 모킹**: `PNG 저장` → share 1회, `__shareSyncFlags=[true]`(click 디스패치 안 동기 호출), 전달 `File` `image/png`·36,243 bytes, 다운로드 0회, 공유 전 안내 → 공유 후 저장 안내, 오류 0.
  - **NotAllowedError**: 다운로드 폴백 1080×1440 + 미리보기 모달(`data:image/png`, 길게 눌러 안내) 표시, 닫기 동작, 오류 0.
- 남은 확인(미확인): 실제 iPhone Safari에서 공유 시트가 뜨고 `이미지 저장`으로 사진첩에 들어가는지 — 실기기 테스트 필요(이번 수정의 핵심 대상).

## v0.1.3 — 2026-11-29 (아이폰·모바일 저장 = 공유 시트 → 사진첩)

실험: **S001-E001**

아이폰(v0.1.2)에서 `PNG 저장`·`JPG 저장`이 파일 앱의 다운로드 폴더로 떨어져 사진첩에 바로 들어가지 않던 문제.

### 변경 — 모바일은 네이티브 공유 시트로 저장

- `exportImage()`가 캔버스 결과를 `File([blob], 'instagrid-3x4-1080x1440.png', { type })`로 만들어, **터치 환경(`(pointer: coarse)`)이거나 모바일 UA(`iPhone|iPad|iPod|Android`)** 이면서 `navigator.canShare({ files: [file] })`가 true면 `navigator.share({ files: [file], title: filename })`를 호출한다. iOS·안드로이드 공유 시트가 바로 뜨고, 거기서 `이미지 저장`을 누르면 파일 앱이 아니라 **사진첩(앨범)** 에 저장된다.
- 공유 시트를 닫아 `AbortError`가 나면 오류로 처리하지 않고 안내 문구를 지운 채 조용히 끝낸다(다운로드 폴백 없음).
- `AbortError` 외의 예외(권한 거부 등)에서만 기존 `<a download>` 다운로드로 폴백한다.
- PC·데스크톱, 또는 `navigator.share`/`canShare` 미지원 환경은 기존과 동일하게 `<a download>` 즉시 다운로드(v0.1.2 동작 그대로).
- 공유 시트를 열기 전 안내 `공유 시트에서 ‘이미지 저장’을 누르면 사진첩에 바로 저장됩니다.`(EN `Tap “Save Image” in the share sheet to save straight to Photos.`)를 표시하고, 공유가 끝나면 기존 `저장했습니다 · 1번 칸 · 1080 × 1440 PNG` 문구로 바뀐다.
- FAQ(휴대폰에서도 되나요?)에 공유 시트 → `이미지 저장` → 사진첩 안내 1줄 추가(KR/EN).

### 검증 (2026-11-29, 로컬 정적 서버 + Chromium headless / Playwright — 데스크톱 1280×940, iPhone 13 에뮬레이션 390×844·터치, iPad 데스크톱 모드 상당)

- **자동 검증 36개 항목 전부 통과** (`work/igc_v013/test_local.py`, 결과 `work/igc_v013/results.json`)
  - **PC 회귀**: `PNG 저장` → `instagrid-3x4-1080x1440.png` 다운로드, 실제 **1080×1440**; `JPG 저장` → `.jpg` **1080×1440**; 안내 문구 기존과 동일. 데스크톱에 `navigator.share`/`canShare`를 모킹해 두어도 **share 호출 0회**·다운로드 유지.
  - **iPhone(터치·coarse)**: `PNG 저장` → `navigator.share` 1회, 전달된 `File` 인스턴스 이름 `instagrid-3x4-1080x1440.png`·타입 `image/png`·36,243 bytes, 브라우저 다운로드 0회, 공유 전 안내 → 공유 후 `저장했습니다` 문구. `JPG 저장` → `image/jpeg`·`.jpg`.
  - **공유 시트 닫음(AbortError)**: share 1회, 다운로드 0회, 안내 문구 비움, 콘솔·페이지 오류 0.
  - **그 외 오류(NotAllowedError)**: `instagrid-3x4-1080x1440.png` 다운로드 폴백, 실제 1080×1440, 저장 안내 표시.
  - **`canShare` false**: share 미호출·다운로드.
  - **iPad 데스크톱 모드 상당(데스크톱 UA + coarse 포인터)**: UA가 모바일이 아니어도 share 호출(coarse 조건 동작).
  - FAQ KR/EN 문구 삽입·EN 전환(`Save PNG`) 확인, 모바일 390px 가로 스크롤 0·저장 영역 뷰포트 안, 오류 0.
- 한계: 헤드리스 Chromium에서 `navigator.share`는 모킹으로 검증했고, 실제 iOS Safari 공유 시트(사진첩 저장)는 **실기기 확인 전까지 미확인**이다.

### 배포 확인 (2026-11-29, PR #1 → main `6603864`, GitHub Pages `pages build and deployment` **success**)

- 배포본 https://tnals23000-ops.github.io/instagrid-cropper/ 재검증 — **10/10 통과**
  - **PC 회귀**: 데스크톱 Chrome에서 사진 업로드 → `PNG 저장` → `downloads/instagrid-3x4-1080x1440.png`(36,347 bytes) 다운로드, 실제 픽셀 **1080×1440**, 모서리 픽셀 `(20,40,90)` = 사진. 안내 문구 `저장했습니다 · 1번 칸 · 1080 × 1440 PNG`.
  - **모바일 모킹**(`matchMedia('(pointer: coarse)')` → true, `navigator.canShare`/`navigator.share` 모킹): `PNG 저장` → `navigator.share` 1회, 전달 `File` 인스턴스 `instagrid-3x4-1080x1440.png`·`image/png`·**36,347 bytes**(PC 다운로드와 동일 바이트), 브라우저 다운로드 0회; `JPG 저장` → `instagrid-3x4-1080x1440.jpg`·`image/jpeg`·12,938 bytes. 공유 전 신규 안내 문구 → 공유 후 `저장했습니다` 문구.
  - **공유 시트 닫음(AbortError 모킹)**: share 1회, 다운로드 0회, 안내 문구 비움, `window` 오류·unhandled rejection 0.
  - FAQ(KR) 라이브 반영 확인: `휴대폰에서도 되나요?` 펼침 시 "아이폰·안드로이드에서는 PNG 저장·JPG 저장을 누르면 공유 시트가 열리고, 거기서 이미지 저장을 고르면 파일 앱이 아니라 사진첩(앨범)에 바로 저장됩니다." 표시.
- 남은 확인(미확인): 실제 iPhone Safari에서 공유 시트가 뜨고 `이미지 저장`이 사진첩에 들어가는지는 실기기 테스트 필요.

## v0.1.2 — 2026-11-29 (저장 버튼 문구 · 그리드 칸별 독립 편집·저장)

실험: **S001-E001**

사용자가 실기기(v0.1.1) 사용 후 요청한 두 가지 UX 개선.

### 개선 1 — 저장 버튼이 "변환해서 저장"임을 한눈에

- 버튼 문구: `PNG` / `JPG` → **`PNG 저장` / `JPG 저장`** (EN **`Save PNG` / `Save JPG`**). `data-i18n`으로 KR/EN 함께 전환된다.
- `.savebar` 왼쪽에 **`변환 · 저장`** 제목과 `1번 칸 · 1080 × 1440`처럼 **지금 저장할 칸과 출력 해상도**를 함께 표시(EN `Convert & save` / `Cell 1 · 1080 × 1440`). 390px 폭에서도 한 줄에 넘치지 않고 버튼 3개가 같은 줄에 들어간다.

### 개선 2 — 그리드 칸마다 독립된 편집·저장

- **칸마다 독립된 편집 상태**: 사진이 든 칸은 각자 `edit: { ratio, fit, bg, zoom, off }`를 따로 가진다. 객체를 공유하지 않고 복사해 두므로, 1번 칸이 3:4·꽉 채우기이고 2번 칸이 4:5·여백 맞춤(검정)이어도 서로 영향을 주지 않는다. 칸을 옮겨도 각 칸의 설정이 그대로 남는다.
- **칸 탭 = 편집기 전환**: 내 사진이 든 칸을 누르면 파일 선택기 대신 그 사진과 그 칸의 설정이 위 편집기로 올라온다(모바일 920px 이하면 편집기로 스크롤). 위에서 위치·줌·비율·여백을 바꾸면 그 칸에 실시간 반영되고, `PNG 저장`·`JPG 저장`은 **그 칸의 사진과 설정**으로 출력된다.
- **빈 칸·샘플 칸 탭 = 사진 추가**: 기존처럼 그 자리에 사진을 넣는 파일 선택기가 열리고, 넣은 사진은 바로 편집 대상이 된다(안내 문구 표시). 새 칸의 기본값은 현재 선택된 비율·꽉 채우기·흰색·줌 1.
- **현재 편집 중인 칸 표시**: 그리드에서 활성 칸에 `.cell.main` 테두리, 상단 편집기와 그리드 패널에 **`2번 칸 편집 중`**(EN `Editing cell 2`) 배지.
- **칸 썸네일도 칸별 상태로 렌더**: 각 칸 자신의 비율·여백·줌·위치로 그린 결과를 인스타 프로필 그리드처럼 가운데 정사각으로 잘라 보여준다(4:5 + 검정 여백이면 썸네일에 검정 띠가 보인다).
- `사진 바꾸기`는 **편집 중인 칸의 사진만** 교체하고, 그 칸의 비율·여백은 유지한 채 위치·줌만 초기화한다.
- 활성 칸을 삭제하면 남은 사진 칸으로 자동 이동하고, 남은 사진이 없으면 업로드 화면으로 돌아간다.
- 안내 문구(KR/EN) 갱신: 그리드 제목 아래·`gridNote`·가이드 3단계·FAQ("여러 장을 한 번에")를 새 흐름(칸을 눌러 각각 변환·저장)에 맞게 고쳤다.

### 검증 (2026-11-29, 로컬 정적 서버 + Chromium headless — 데스크톱 1280×940 / iPhone UA·390×844·터치)

- **자동 검증 51개 항목 전부 통과** (`work/igc_v012/test_local.py`, 결과 `work/igc_v012/results.json`)
  - 업로드 직후: `PNG 저장`·`JPG 저장`·`변환 · 저장` 표시, `1번 칸 편집 중`(상단·그리드), `1번 칸 · 1080 × 1440`, 활성 칸 `.cell.main` 1개
  - 2번 칸에 세로 1080×1920 추가 → 4:5·여백 맞춤·검정·줌 1.4·드래그 → 썸네일에 검정 띠(0,0,0)와 갱신 반영
  - 1번 칸 복귀 시 3:4·꽉 채우기·줌 1·1440 유지, 1번 칸 썸네일 픽셀 단위 동일(다른 칸 편집의 영향 없음)
  - **저장 실제 파일**: 1번 칸 `instagrid-3x4-1080x1440.png` = **1080×1440**(모서리 (20,40,90) = 사진), 2번 칸 `instagrid-4x5-1080x1350.png` = **1080×1350**(모서리 (0,0,0) = 검정 여백), `instagrid-4x5-1080x1350.jpg` = **1080×1350**, 두 PNG 바이트 서로 다름
  - 2번 칸을 1:1로 바꿔도 1번 칸 3:4 유지, 2번 칸 재방문 시 1:1 기억
  - 칸 삭제 → 활성 칸 자동 이동(2번→1번), 빈 칸 복원 / 샘플 칸·빈 칸 탭 → 파일 선택기 → 그 칸 활성화 / 새 칸 기본값 3:4·꽉 채우기·줌 1
  - EN 전환: `Save PNG`·`Save JPG`·`Convert & save`·`Editing cell 5`·그리드 안내 교체
  - 모바일 390px: 가로 스크롤 0(`scrollWidth` 390), 저장 영역 넘침 0(332/332), 칸 탭 → 편집기 활성화
  - 콘솔·페이지 오류 0 (데스크톱·모바일)
- 다크 모드: `2번 칸 편집 중` 배지 대비 15.99:1, `PNG 저장` 버튼 16.43:1. 스크린샷 `work/igc_v012/dark-mobile-stage.png`, `desk-cell2-fit.png`, `savebar-cell2.png`.
- 실제 iOS Safari 실기기 확인은 사용자 확인 대기(자동 검증은 Chromium 터치 에뮬레이션).

### 배포

- 커밋 `63277dc` → `main` 푸시. GitHub Pages 워크플로(`pages build and deployment`, 실행 ID `46255833620`) **completed / success** (2026-11-29 20:09:58 KST).
- **공개 URL: https://tnals23000-ops.github.io/instagrid-cropper/ — HTTP 200 확인(2026-11-29 20:10 KST)**
- 배포본 재검증 **15개 항목 전부 통과** (`work/igc_v012/test_live.py`, 결과 `results-live.json` — iPhone UA·390×844·터치, 캐시 없는 새 브라우저, 실제 다운로드 파일 확인):
  - 배포된 `app.js`에 칸별 편집 코드 반영(`len=30576`), `style.css`에 `.edit-now` 규칙 존재
  - `PNG 저장`/`JPG 저장`, `1번 칸 편집 중`, `변환 · 저장` 표시
  - 2번 칸 추가 → 4:5·여백(검정) → **PNG 실제 파일 1080×1350, 모서리 (0,0,0)**, 2번 칸 썸네일에 검정 띠
  - 1번 칸 복귀 → 3:4·1080×1440 유지, **PNG 1080×1440**, 두 파일 바이트 다름, 2번 칸 편집이 1번 칸에 영향 없음
  - EN `Save PNG`/`Save JPG`/`Editing cell 1`, 모바일 390px 가로 스크롤 0, 콘솔·페이지 오류 0
- 스크린샷: `work/igc_v012/live-mobile-stage.png`, `live-desktop.png`.

### 남은 확인

- 실제 iOS Safari 실기기에서 터치로 칸 전환·저장이 되는지 — 사용자 확인 대기.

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
