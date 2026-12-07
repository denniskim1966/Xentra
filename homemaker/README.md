# 홈메이커 (HOMEMAKER) — 웹사이트 제작 서비스 랜딩

젠트라비즈니스파트너스(XENTRA) **AI 경영혁신파트**가 운영하는 홈페이지 제작 서비스 사이트입니다.
공개 주소는 `xentra.co.kr/homemaker` 를 기준으로 만들었습니다(배포는 아직 하지 않음).

## 구성

```
homemaker/
├── index.html                  메인 랜딩 (1분 진단 · 가격표 · 포트폴리오 · FAQ · 무료 진단 폼)
├── server.html                 서버구축 전용 페이지 (업종별 기능 · 절감 계산기 · 구축 5단계)
├── samples/
│   ├── brothers-realty.html    브라더스 부동산중개법인 (시안)
│   ├── consulting.html         젠트라 기업컨설팅 · GFC 법인자문 (시안)
│   ├── b2b-global.html         한빛정밀 국·영문 B2B (시안, KR/EN 토글 작동)
│   └── youngil-m.html          영일엠 척추 전문 메디컬 기업 (시안, 데모·카탈로그 신청 작동)
└── assets/                     이미지 · Pretendard 웹폰트
```

- 가격: 라이트 25만 원 / 스탠다드 50만 원 / 프리미엄 100만 원 (부가세 별도)
- 호스팅: 정적 사이트 기준 월 0원, 도메인 실비(연 2만 원대) 별도, 소유권 100% 고객
- 문의: dennis.kim@xentra.co.kr · 010-8528-2436

## 로컬 확인

```bash
cd sites/xentra/homemaker
python3 -m http.server 8765
# http://127.0.0.1:8765/index.html
```

모든 경로는 상대 경로라 `homemaker/` 폴더를 그대로 올리면 `xentra.co.kr/homemaker/`에서 동작합니다.
`samples/`의 페이지는 상단의 `← 홈메이커 포트폴리오로 돌아가기`로 `../index.html#portfolio`에 연결됩니다.

## 표기 원칙

- `rotcwatch.com`만 **실제 운영 중**, 나머지 4개는 **포트폴리오 시안**으로 명시했습니다.
- 영일엠 페이지의 기업·제품 정보는 공개 자료를 참고했고, 사진은 연출 컷임을 푸터에 적었습니다.
- 한빛정밀은 **가상 기업 예시**입니다.
- 신청 폼은 서버가 없어 `mailto:`로 메일 앱을 여는 방식입니다(정적 호스팅 유지).
