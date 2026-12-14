# Show GN (GeekNews) 런칭 초안 — https://news.hada.io/write

> **핵심 원칙:** GeekNews는 홍보·광고성 문구에 극도로 민감하고, **오픈소스·로컬 프라이버시·실제 문제를 푸는 유틸리티·데이터 공개**에 열광합니다. 아래 문안은 영리 영업 문구를 배제하고 기술 구조·프라이버시·오픈 데이터 중심으로 작성했습니다.

---

## 제목 (택 1)
- **추천 A:** `Show GN: 1클릭 로컬 SHA-256 증거채증·RDAP 호스팅 조회·DMCA/삭제요청서 크롬 확장 & 한국 44개 플랫폼 신고 창구 오픈 데이터셋`
- **추천 B:** `Show GN: 서버 전송 0건으로 문제 게시물 채증·RDAP 조회·임시조치 30일(.ics) 생성하는 오픈소스 크롬 확장프로그램`

## URL
`https://github.com/sinhokang123/kr-digital-reputation-checklist`
*(또는 GitHub Pages: `https://sinhokang123.github.io/kr-digital-reputation-checklist/`)*

## 본문
```markdown
안녕하세요. 온라인 권리침해·게시물 삭제 실무를 하면서 가장 답답했던 정보 비대칭을 줄이려고 **무료 오픈소스 Chrome 확장프로그램(MIT)**과 **국내·해외 44개 플랫폼 공식 신고 창구 오픈 데이터셋(CC-BY-4.0)**을 공개합니다.

### 왜 만들었나요?
- 디시·네이버·유튜브·X·인스타·틱톡·나무위키·해외 사이트마다 신고 창구 URL, 비회원/고정닉 자격, 필수 서류(주민번호 마스킹 등)가 다 달라서 피해 당사자가 직접 대응하기 어렵습니다.
- 특히 "임시조치 30일(정보통신망법 제44조의2)"이나 "유튜브 반론 10영업일(DMCA)" 기한을 놓쳐 게시물이 복원되거나, 해외 사이트 호스팅/CDN 파악을 못 해 막히는 경우가 많습니다.
- 반면 업계에는 국가자격증도 없는데 "100% 삭제 보장"을 내세우는 불투명한 영업이 많아, 누구나 **유료 의뢰 전에 직접 해볼 수 있는 100% 로컬 도구**를 오픈소스로 풀기로 했습니다.

### 기술·프라이버시 설계 (Zero-Server, MV3)
1. **서버 전송 0건:** URL, 화면 캡처, 삭제요청서 입력값 모두 브라우저 메모리에서만 처리되고 로컬 PC로만 다운로드됩니다.
2. **최소 권한(Manifest V3):** `activeTab`, `downloads`, 공개 ICANN RDAP 조회용 `https://rdap.org/*`만 사용합니다. 원격 스크립트·추적기·로그인 일체 없습니다.
3. **로컬 SHA-256 채증:** `chrome.tabs.captureVisibleTab`으로 현재 화면 PNG를 캡처하고 Web Crypto API(`crypto.subtle.digest("SHA-256")`)로 해시·UTC/KST 시각이 담긴 JSON 채증 영수증을 생성합니다.
4. **ICANN RDAP 실시간 파싱:** 해외·미러 도메인의 등록기관(Registrar), 네임서버, Cloudflare 등 CDN 여부, Abuse 이메일을 브라우저에서 직접 조회합니다.
5. **요청서 & RFC 5545 `.ics`:** 정보통신망법 제44조의2 국문 소명서 / 미국 DMCA(17 U.S.C. § 512) 영문 초안과 D-7/D-3/D-30 캘린더 일정을 바로 내보냅니다.

### 공개 자료 (모두 무료·로그인 없음)
- GitHub 저장소 (44개 창구 CSV/JSON + 34개 용어집 + 크롬 확장 소스·ZIP + CITATION.cff): https://github.com/sinhokang123/kr-digital-reputation-checklist
- 웹 인터랙티브 무료 도구 6종(삭제요청서·URL RDAP 5건 동시 진단·30일 계산기·사기업체 12항목 감별기·44개 창구): https://www.aboutusforyou.com/무료-삭제-도구

추가되었으면 하는 플랫폼 창구나 PR/이슈 피드백 환영합니다!
```
