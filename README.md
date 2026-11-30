# InstaGrid Cropper (S001)

인스타그램 피드 사진을 **3:4 · 4:5 · 1:1**로 크롭하고, **3열 프로필 그리드**에서 어떻게 보이는지 실시간으로 확인한 뒤 **1080px PNG/JPG**로 저장하는 브라우저 도구입니다.

- 서비스(canonical): https://tnals23000-ops.github.io/instagrid-cropper/
- 미러·상업용 호스팅 후보: https://instagrid-cropper.pages.dev/ — 두 호스트의 역할과 canonical 기준은 [docs/배포-호스팅.md](docs/배포-호스팅.md)
- 실험 기록: [S001-E001](https://github.com/tnals23000-ops/low-involvement-web-ops/blob/main/experiments/S001/S001-E001.md)
- 기획서: [docs/기획.md](docs/기획.md)
- 운영 저장소: [tnals23000-ops/low-involvement-web-ops](https://github.com/tnals23000-ops/low-involvement-web-ops)

## 무엇을 하는가

| 기능 | 내용 |
|---|---|
| 비율 | 3:4(프로필 그리드 기본, 1080×1440) · 4:5(1080×1350) · 1:1(1080×1080) |
| 채우기 방식 | 꽉 채우기(크롭) / 여백 맞춤(흰색·검정 배경) |
| 위치 조정 | 드래그, 줌 슬라이더(1~3배), 휠, 두 손가락 핀치 |
| 크롭 손실률 | 원본에서 잘려나가는 면적 비율을 % 로 실시간 표시 |
| 그리드 미리보기 | 3×3 프로필 그리드에 실시간 반영, 업로드 순서 번호 표시, 다른 칸에 내 사진·샘플 배치 |
| 칸별 독립 편집 | 내 사진이 든 칸을 누르면 그 사진이 위 편집기로 올라옴 — 칸마다 비율·여백·줌·위치를 따로 기억하고 각각 저장 |
| 저장 | `PNG 저장` · `JPG 저장`(품질 0.92), 폭 1080px 고정, 지금 편집 중인 칸의 결과물로 저장 · 아이폰·안드로이드는 공유 시트에서 `이미지 저장`을 고르면 사진첩(앨범)에 바로 저장(공유 시트를 못 쓰는 브라우저는 이미지를 띄워 길게 눌러 저장) |
| 언어 | KR / EN 토글(UI·가이드·FAQ·title·meta·OG 즉시 전환) |

## 처리 방식

- **서버 없음.** 파일은 브라우저 메모리에서만 다뤄지고 Canvas로 그려집니다. 업로드·계정·DB가 없고, **사진 파일은 외부로 전송되지 않습니다.**
- 방문·사용 집계는 Google Analytics 4(`G-CRRRHXYT9K`)로 이벤트 이름과 `format`·`ratio`·`method`·`count` 값만 보냅니다. 사진·파일명·픽셀 데이터는 담기지 않으며, `gtag.js`가 차단·오프라인이어도 저장 기능은 그대로 동작합니다.
- 정적 파일 3개(`index.html`, `style.css`, `app.js`)와 `favicon.svg`뿐이며, GitHub Pages(주 호스트)와 Cloudflare Pages(미러)에 같은 파일을 배포합니다. `canonical`은 주 호스트인 GitHub Pages를 가리킵니다.
- 라이트/다크 모드, 모바일 반응형. 작업 영역을 덮는 고정 배너·광고가 없습니다.

## 로컬에서 보기

```bash
cd instagrid-cropper
python3 -m http.server 8000
# http://localhost:8000
```

`file://`로 열어도 동작하지만, 로컬 서버가 배포 환경과 가장 비슷합니다.

## 구조

```
index.html   화면 구조 + SEO 메타(OG, JSON-LD) + 가이드·FAQ(KR/EN)
style.css    디자인 토큰, 반응형 레이아웃, 다크 모드
app.js       크롭 엔진(Canvas), 그리드 미리보기, 저장, KR/EN 전환
favicon.svg  파비콘
docs/기획.md  서비스 1장 기획서(운영 프레임워크 §10-B)
docs/배포-호스팅.md  두 호스트의 역할·canonical 기준·전환 절차
CHANGELOG.md 서비스 패치노트
```

## 검증 기록

- 대표 입력으로 직접 조작 검증: 가로 1600×1200(4:3), 정사각 1200×1200, 세로 1080×1920
- 확인 항목: 3:4/4:5/1:1 전환, 꽉 채우기↔여백(흰·검), 드래그·줌, 손실률 숫자, 그리드 실시간 반영, 순서 번호, 칸별 독립 편집 상태(1번 3:4 ↔ 2번 4:5 여백), 칸을 눌러 편집기 전환, `PNG 저장`·`JPG 저장` 규격, KR/EN 전환, 모바일 폭 레이아웃

자세한 검증 결과와 남은 항목은 `CHANGELOG.md`와 실험 기록에 있습니다.

## 범위 밖

여러 장 일괄 처리, 계정·예약·게시 연동, 템플릿·필터·색보정, 빈 칸까지 포함한 그리드 목업 저장.
