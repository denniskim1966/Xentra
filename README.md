# 젠트라비즈니스파트너스 — xentra.co.kr

정적 HTML 사이트입니다. 빌드 도구가 필요 없고, 폴더를 그대로 올리면 동작합니다.

## 구조

```
sites/xentra/
├── index.html          본사 허브 (회사 소개 · 4개 사업축 · 대표 소개 · R-Watch · 문의)
├── ai/                 AI 경영혁신 · 실무 강의 전용 페이지 (외부 광고·제안서용 단독 링크)
├── consulting/         기업컨설팅 (삼성생명 GFC · CEO 플랜 · 가업승계 · M&A)
├── realty/             부동산 · 자산 자문 (브라더스 부동산중개법인 협력)
├── homemaker/          홈메이커 (별도 작업 — 이 폴더는 손대지 않음)
├── web/                이전 작업 폴더 (링크하지 않음)
├── 404.html            GitHub Pages 커스텀 404
├── robots.txt · sitemap.xml
├── CNAME               GitHub Pages 커스텀 도메인 (xentra.co.kr)
└── assets/
    ├── xentra.css      공통 디자인 시스템 (딥 포레스트 + 골드, Noto Serif KR)
    ├── xentra.js       헤더 · 모바일 메뉴 · 스크롤 등장 · 문의 폼(mailto)
    ├── hero-hq.jpg     메인 히어로 (연출 이미지)
    ├── ai-lecture.jpg  AI 강의 (연출 이미지)
    ├── consulting-table.jpg  컨설팅 히어로 (연출 이미지)
    ├── realty-skyline.jpg    부동산 히어로 (연출 이미지)
    └── rwatch-preview.jpg    R-Watch 실제 사이트 화면 캡처
```

## 확인 방법

```bash
cd sites/xentra
python3 -m http.server 8080
# http://localhost:8080/
```

`tools/verify_xentra.py`가 로컬 서버를 띄우고 데스크톱(1280×800)·모바일(390×844)에서
콘솔 오류 · 깨진 이미지 · 내부 링크 · 가로 넘침을 검사하고 스크린샷을 저장합니다.

## 문의 폼

서버 전송이 아니라 **mailto** 방식입니다. `문의 보내기`를 누르면 메일 앱이 열리고
받는 사람(`dennis.kim@xentra.co.kr`)·제목·본문이 자동으로 채워집니다. 메일 앱이 없는
환경에서는 화면에 정리된 내용을 복사해 보낼 수 있습니다. 서버 접수가 필요해지면
폼 전송 부분만 교체하면 됩니다.

## 배포 (아직 하지 않음 — 대표 확인 후)

1. GitHub에 저장소를 만들고 이 폴더를 그대로 올립니다(`CNAME` 포함).
2. 저장소 Settings → Pages → Branch `main` / root 로 게시.
3. DNS(호스팅케이알)에서 `xentra.co.kr` A 레코드를 GitHub Pages IP로,
   `www`는 `denniskim1966.github.io` CNAME으로 지정하고 HTTPS를 켭니다.
4. `rotcwatch.com`과 같은 방식입니다.

## 참고

- 사진은 분위기 연출용 생성 이미지이며, 푸터에 그 사실을 표기했습니다.
  R-Watch 이미지는 실제 사이트 화면 캡처입니다.
- 보험·부동산 관련 문구는 자격·중개 구조와 한계를 각 페이지에 명시했습니다.
