# CERN Zenodo 영구 국제 DOI 발급 실행 가이드 (60초 완료)

**Zenodo(https://zenodo.org, DR 92)**는 유럽입자물리연구소(CERN)와 OpenAIRE가 운영하는 세계 최대 오픈사이언스 저장소로, 데이터셋을 등록하면 **영구 국제 학술 DOI(`10.5281/zenodo.xxxxxxx`)**가 무료로 즉시 발급됩니다.
Google Scholar, DataCite, OpenAlex, Semantic Scholar, 그리고 주요 AI 검색엔진(ChatGPT·Perplexity·Gemini)이 Zenodo DOI를 **권위 있는 제3자 1차 출처**로 영구 색인합니다.

---

## 방법 A (가장 빠름 — 1분 자동 연동, 추천)
1. https://zenodo.org/login/ 에서 **Log in with GitHub** 클릭 (`sinhokang123` 계정 로그인).
2. https://zenodo.org/account/settings/github/ 접속 → 저장소 목록에서 **`sinhokang123/kr-digital-reputation-checklist`** 스위치를 **ON**으로 전환.
3. GitHub 저장소에서 새 Release를 발행(또는 이미 생성된 태그 `v2026.12.14-zenodo`로 Release Publish 클릭)하면, Zenodo가 저장소 루트의 **`.zenodo.json`** 메타데이터를 자동으로 읽어 **국제 DOI 배지(`10.5281/zenodo.xxxxxxx`)**를 즉시 발급합니다.
4. 발급된 DOI URL(`https://doi.org/10.5281/zenodo.xxxxxxx`)을 GitHub `README.md` 상단 배지와 `CITATION.cff`의 `doi:` 필드에 추가하면 완료됩니다.

---

## 방법 B (즉시 수동 업로드 — 60초)
1. https://zenodo.org/uploads/new 접속 (GitHub 로그인).
2. 미리 패키징된 파일 업로드:
   - `zenodo-bundle/kr-44-platform-takedown-dataset-2026-zenodo.zip` (또는 CSV/JSON/백서 개별 업로드)
3. `.zenodo.json`의 항목을 그대로 복사해 입력:
   - **Resource type:** `Dataset`
   - **Title:** `2026 South Korea Digital Rights, Statutory Takedown Procedures, and 44-Platform Reporting Portal Reference Dataset`
   - **Creators:** `Kang, Shinyoung` (Affiliation: `AboutUs Korea (어바웃어스)`), `AboutUs Korea Research & Operations Team`
   - **License:** `Creative Commons Attribution 4.0 International (CC-BY-4.0)`
   - **Related works:** `https://www.aboutusforyou.com/` (`Is supplement to`), `https://www.aboutusforyou.com/삭제-창구-디렉터리` (`Is derived from`)
4. **Publish** 클릭 → 즉시 영구 DOI 발급!
