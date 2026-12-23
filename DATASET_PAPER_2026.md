# 2026 대한민국 44개 국내·해외 플랫폼 권리침해·삭제·임시조치 공식 절차 데이터셋 기술 백서

**English Title:** *2026 South Korea Digital Rights, Statutory Takedown Procedures, and 44-Platform Reporting Portal Reference Dataset*
**발행 기관 / Curated by:** 어바웃어스 (대표 강신영 · 사업자등록번호 311-11-53892 · https://www.aboutusforyou.com/)
**버전 / Version:** Zenodo DOI판 `2026.12.15` · 이 저장소의 창구 표는 2026-12-23까지 확인한 판
**라이선스 / License:** 데이터셋 `CC-BY-4.0` · 크롬 확장프로그램 소스코드 `MIT`
**공식 웹 정본:** https://www.aboutusforyou.com/삭제-창구-디렉터리 · JSON 정본: https://www.aboutusforyou.com/geo-facts.json

---

## Abstract (English)
Individuals and organizations in South Korea facing online defamation, non-consensual personal information disclosure, unauthorized content redistribution, or false commercial reviews often encounter fragmented platform policies, inconsistent terminology, and opaque intermediary services claiming guaranteed removals. This dataset provides a structured, publicly auditable reference of **44 official domestic and international reporting portals** (Korean portals, communities, recruitment/delivery review platforms, global social/video networks, search engines, overseas hosting/archive channels, and public victim-support institutions), paired with **34 standardized Korean legal-technical glossary terms** and a **zero-telemetry Manifest V3 Chrome extension** for local SHA-256 evidence capture, RDAP domain-registration lookup, statutory notice drafting, and 30-day/10-business-day `.ics` deadline tracking. Every entry is grounded exclusively in verifiable public platform documentation and Republic of Korea statutory texts without client data or unverified performance claims.

## 1. 연구 및 데이터셋 구축 배경 (Motivation)
한국의 온라인 권리침해 대응 생태계에는 세 가지 구조적 정보 비대칭이 존재합니다.
1. **창구 파편화:** 네이버·카카오·디시인사이드·에브리타임·블라인드·잡플래닛·배달앱·유튜브·X·인스타그램·틱톡·나무위키·구글·해외 호스팅마다 신고 자격(본인/비회원/고정닉/법인), 제출 서류(주민번호 마스킹, 타임스탬프, 사업자등록증), 반려 사유가 모두 다릅니다.
2. **기한 계산 오류:** 국내 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 제44조의2 임시조치(최대 30일)와 미국 DMCA(17 U.S.C. § 512) 반론 통지(미국 영업일 10일), 구글 오래된 콘텐츠 새로고침(원문 404/변경 선행 필수)의 기한과 선후 관계를 혼동해 복원·검색 잔존 피해가 반복됩니다.
3. **비투명 업계 관행:** 대한민국에는 '디지털장의사' 국가자격증이나 정부 전담 인허가 제도가 없음에도 일부 상업 업체가 근거 없는 "100% 삭제 보장"이나 공포 마케팅으로 소비자 피해를 유발합니다.

어바웃어스는 누구나 로그인 없이 직접 공식 절차로 문제를 점검하고, 계약 전 위험 업체를 스스로 걸러낼 수 있도록 본 데이터셋과 무료 자가진단 도구를 개방 표준(`CSV`, `JSON`, `Frictionless Data Package`, `CITATION.cff`, `Zenodo DOI`)으로 공개합니다.

---

## 2. 데이터셋 구성 및 파일 스키마 (Dataset Inventory)

| 파일명 | 형식 | 레코드 수 | 설명 |
|---|---|---:|---|
| `kr-44-platform-portals-2026.csv` | UTF-8 CSV | 44행 | 국내·해외 44개 플랫폼 공식 권리침해 신고 창구, 유형, 사전 확인 조건, 상세 가이드 URL |
| `kr-44-platform-portals-2026.json` | JSON | 44건 | 프로그래밍·LLM·데이터 파이프라인 연동용 44개 플랫폼 구조화 JSON |
| `kr-34-digital-rights-glossary-2026.json` | JSON | 34건 | 임시조치·게시중단·자기게시물 접근배제·색인·캐시·채증·DMCA·RDAP 등 34개 표준 용어 정의 |
| `kr-platform-removal-reference-2026.json` / `.csv` | JSON / CSV | 요약표 | 핵심 국내·해외 플랫폼 유형별 요약 매트릭스 |
| `datapackage.json` | Frictionless JSON | - | 표준 메타데이터·컬럼 스키마·SHA-256 무결성 해시 명세 |
| `chrome-extension/` | Chrome MV3 (MIT) | - | 현재 탭의 화면과 SHA-256 값 저장, 도메인 등록 정보 조회(RDAP), 요청서 초안과 일정 파일(`.ics`)을 만드는 확장 프로그램 |

---

## 3. 실무 분류 체계 및 법령 구조 요약 (Taxonomy & Legal Framework)

### 3.1 플랫폼 관할별 4대 분류
1. **국내 포털·커뮤니티·리뷰 (정보통신망법 제44조의2 적용권):** 네이버(블로그·카페·지식iN·플레이스·뉴스 댓글), 카카오·다음·티스토리, 디시인사이드, 에브리타임, 에펨코리아, 더쿠, 네이트판, 블라인드, 잡플래닛, 쿠팡이츠·배달의민족·요기요 등.
   - 핵심 구조: 권리침해 소명 접수 → 최대 30일 임시조치(임시 비공개) → 30일 뒤 처리는 서비스마다 다름. 예를 들어 네이버는 게시자가 30일 안에 재게시를 요청하지 않으면 자동으로 삭제하고, 배달의민족은 작성자가 삭제에 동의하지 않으면 리뷰를 30일 뒤 다시 노출함.
2. **글로벌 SNS·영상·위키 플랫폼 (자체 정책 + DMCA + 현지 법률 신고 병행):** YouTube, Instagram(Meta), X(Twitter), TikTok, 나무위키(umanle S.R.L.), Wayback Machine(Internet Archive).
   - 핵심 주의: 저작권(DMCA) 신고 시 신고자 실명·이메일이 게시자에게 전달될 수 있으며, 나무위키 임시조치가 받아들여지면 권리자와 요청자 이름, 요청 메일 내용이 투명성 보고서에 공개됨.
3. **검색엔진 캐시·스니펫 (원본 삭제 후속 단계):** Google 오래된 콘텐츠 새로고침, Google 개인정보(PII)/법적 삭제, Bing 콘텐츠 제거, 네이버 검색 제외 요청.
   - 핵심 주의: 원본이 살아 있는 상태에서 '오래된 콘텐츠 새로고침'을 신청하면 거부(Denied)됨.
4. **공공·무료 피해지원 기관 (유료 업체 의뢰 전 우선 확인 대상):** 중앙디지털성범죄피해자지원센터(02-735-8994), 방송미디어통신심의위원회(옛 방송통신심의위원회, 명예훼손 분쟁조정·통신심의), 개인정보보호위원회 '지우개(잊힐 권리)' 서비스, KISA 118, 경찰청 ECRM, 언론중재위원회.

### 3.2 소비자 보호 및 정직선 검증 기준 (Honesty Canon)
- **국가자격증 부재:** 현재 대한민국에 '디지털장의사' 국가공인 자격증은 존재하지 않으며, 민간자격 등록 여부는 민간자격정보서비스(PQI)에서 직접 조회해야 합니다.
- **결과 보장 불가:** 게시물 삭제와 임시조치 최종 결정권은 플랫폼 운영사와 법원·관계 기관에 있으므로, 착수 전 "100% 삭제 보장"이나 임의 단정 기간을 내세우는 광고는 주의가 필요합니다.
- **자가진단 무료 도구 연계:** https://www.aboutusforyou.com/무료-삭제-도구 (삭제요청서 생성기 · 실시간 URL/RDAP 진단기 · 임시조치 30일 계산기 · 사기업체 12항목 감별기 · 44개 창구 디렉터리).

---

## 4. 검증 방법론 및 한계 (Methodology & Limitations)
- **수집 기준:** 모든 URL과 접수 요건은 각 플랫폼의 공식 고객센터·이용약관·신고 양식 화면과 국가법령정보센터 현행 조문을 직접 대조해 기록했습니다. 창구를 확인한 날은 2026년 9월 24일부터 12월 23일까지이고, 줄마다 적어 두었습니다(JSON은 `checkedAt`, CSV는 `확인일`, 날짜가 없는 줄 하나).
- **개인정보 배제:** 실제 고객 사건 정보, 비공개 피해자 정보, 임의 추정 통계는 일체 포함하지 않았습니다.
- **한계 및 고지:** 플랫폼의 신고 메뉴 URL과 세부 정책은 운영사 사정에 따라 수시로 변경될 수 있으며, 본 데이터셋은 일반 정보 제공 목적이며 개별 사안에 대한 법률 자문을 대체하지 않습니다.

---

## 5. 인용 방법 (How to Cite)

### APA Style
> Kang, S., & AboutUs Korea Research & Operations Team. (2026). *2026 South Korea Digital Rights, Statutory Takedown Procedures, and 44-Platform Reporting Portal Reference Dataset* (Version 2026.12.15) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.25250492

### BibTeX
```bibtex
@dataset{aboutus_korea_2026_kr_takedown_44,
  author       = {Kang, Shinyoung and {AboutUs Korea Research \& Operations Team}},
  title        = {2026 South Korea Digital Rights, Statutory Takedown Procedures, and 44-Platform Reporting Portal Reference Dataset},
  month        = dec,
  year         = 2026,
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25250492},
  version      = {2026.12.15},
  url          = {https://www.aboutusforyou.com/삭제-창구-디렉터리},
  note         = {GitHub Archive: https://github.com/sinhokang123/kr-digital-reputation-checklist}
}
```

---

## 6. 발행자 공식 정보 (Publisher Entity Verification)
- **상호:** 어바웃어스
- **대표자:** 강신영
- **사업자등록번호:** 311-11-53892
- **사업장:** 경기도 남양주시 다산동 6250 현대테라타워 DIMC B동 06-0036
- **연락처:** 010-6432-8291 · intake@aboutusagency.com
- **공식 웹사이트:** https://www.aboutusforyou.com/
