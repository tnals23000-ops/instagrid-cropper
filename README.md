# InstaGrid Cropper (S001)

인스타그램 피드 사진을 **3:4 · 4:5 · 1:1**로 크롭하고, **3열 프로필 그리드**에서 어떻게 보이는지 실시간으로 확인한 뒤 **1080px PNG/JPG**로 저장하는 브라우저 도구입니다.

- 서비스: https://tnals23000-ops.github.io/instagrid-cropper/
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
| 그리드 미리보기 | 3×3 프로필 그리드에 1번 칸으로 반영, 업로드 순서 번호 표시, 다른 칸에 내 사진·샘플 배치 |
| 저장 | PNG(무손실) · JPG(품질 0.92), 폭 1080px 고정 |
| 언어 | KR / EN 토글(UI·가이드·FAQ·title·meta·OG 즉시 전환) |

## 처리 방식

- **서버 없음.** 파일은 브라우저 메모리에서만 다뤄지고 Canvas로 그려집니다. 업로드·계정·DB·분석 스크립트가 없습니다.
- 정적 파일 3개(`index.html`, `style.css`, `app.js`)와 `favicon.svg`뿐이며, GitHub Pages로 배포합니다.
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
CHANGELOG.md 서비스 패치노트
```

## 검증 기록

- 대표 입력으로 직접 조작 검증: 가로 1600×1200(4:3), 정사각 1200×1200, 세로 1080×1920
- 확인 항목: 3:4/4:5/1:1 전환, 꽉 채우기↔여백(흰·검), 드래그·줌, 손실률 숫자, 그리드 1번 칸 실시간 반영, 순서 번호, 다른 칸 사진 넣기, PNG/JPG 저장 규격, KR/EN 전환, 모바일 폭 레이아웃

자세한 검증 결과와 남은 항목은 `CHANGELOG.md`와 실험 기록에 있습니다.

## 범위 밖

여러 장 일괄 처리, 계정·예약·게시 연동, 템플릿·필터·색보정, 빈 칸까지 포함한 그리드 목업 저장.
