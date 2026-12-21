# 어바웃어스 44개 플랫폼 공식 신고 창구 라이브 헬스체크 리포트 (2026-12-21 16:30:39 KST)

- **점검 기준 정본:** `https://www.aboutusforyou.com/geo-facts.json` (44개 플랫폼) + 위젯·요청서 생성기·Chrome 확장 창구 URL
- **고유 웹 창구 URL 점검:** 40건 · **이메일 창구 MX 점검:** 10건
- **판정 분포:** `BOT_OR_LOGIN_WALL` 12건 · `OK_REDIRECTED` 8건 · `OK` 20건

## 1. 즉시 조치 필요 (404 / Soft-404 / 5xx)
- **0건 (깨진 공식 창구 없음)**

## 2. 네트워크 지연 / 봇 차단 확인 필요
- ℹ️ **BOT/LOGIN WALL (HTTP 403)** · `https://abuse.cloudflare.com` · 플랫폼: Cloudflare
- ℹ️ **BOT/LOGIN WALL (HTTP 400)** · `https://help.instagram.com/contact/552695131608132` · 플랫폼: CrisisQuickWidget, ChromeExtension
- ℹ️ **BOT/LOGIN WALL (HTTP 400)** · `https://help.instagram.com/contact/636276399721841` · 플랫폼: CrisisQuickWidget
- ℹ️ **BOT/LOGIN WALL (HTTP 403)** · `https://help.x.com/ko` · 플랫폼: X, 옛 트위터
- ℹ️ **BOT/LOGIN WALL (HTTP 403)** · `https://help.x.com/ko/forms/safety-and-sensitive-content` · 플랫폼: CrisisQuickWidget
- ℹ️ **BOT/LOGIN WALL (HTTP 403)** · `https://help.x.com/ko/forms/safety-and-sensitive-content/private-information` · 플랫폼: CrisisQuickWidget, ChromeExtension
- ℹ️ **BOT/LOGIN WALL (HTTP 403)** · `https://namu.wiki/w/%EB%82%98%EB%AC%B4%EC%9C%84%ED%82%A4:%EA%B6%8C%EB%A6%AC%EC%B9%A8%ED%95%B4%20%EB%8F%84%EC%9B%80%EB%A7%90` · 플랫폼: CrisisQuickWidget, ChromeExtension
- ℹ️ **BOT/LOGIN WALL (HTTP 429)** · `https://support.google.com` · 플랫폼: 구글
- ℹ️ **BOT/LOGIN WALL (HTTP 429)** · `https://support.google.com/websearch/answer/9673730?hl=ko` · 플랫폼: TakedownLetter
- ℹ️ **BOT/LOGIN WALL (HTTP 429)** · `https://support.google.com/youtube/answer/7671399?hl=ko` · 플랫폼: CrisisQuickWidget, ChromeExtension
- ℹ️ **BOT/LOGIN WALL (HTTP 429)** · `https://support.google.com/youtube/contact/privacy_complaint?hl=ko` · 플랫폼: TakedownLetter
- ℹ️ **BOT/LOGIN WALL (HTTP 403)** · `https://www.jobplanet.co.kr` · 플랫폼: CrisisQuickWidget

## 3. 이메일 신고 창구 MX 점검
- ✅ `admin@theqoo.net` (더쿠) — MX_OK (aspmx.l.google.com)
- ✅ `catch@jinhak.com` (캐치) — MX_OK (jinhak-com.mail.protection.outlook.com)
- ✅ `eatspartners@coupang.com` (쿠팡이츠) — MX_OK (mxb-007ab803.gslb.pphosted.com)
- ✅ `help@fmkorea.com` (에펨코리아) — MX_OK (aspmx.l.google.com)
- ✅ `help@saramin.co.kr` (사람인) — MX_OK (saramin-tmse.dovpc.com)
- ✅ `info@archive.org` (인터넷 아카이브) — MX_OK (smtp.google.com)
- ✅ `privacy@duckduckgo.com` (덕덕고) — MX_OK (duckduckgo-com.mail.protection.outlook.com)
- ✅ `support@namu.wiki` (나무위키) — MX_OK (aspmx.l.google.com)
- ✅ `support@teamblind.com` (블라인드) — MX_OK (aspmx.l.google.com)
- ✅ `support@wesang.com` (요기요) — MX_OK (ASPMX.L.GOOGLE.com)

## 4. 전체 웹 창구 점검 표
| 판정 | HTTP | 플랫폼/출처 | 점검 URL | 최종 URL |
|---|---|---|---|---|
| BOT_OR_LOGIN_WALL | 403 | Cloudflare | https://abuse.cloudflare.com | 동일 |
| OK_REDIRECTED | 200 | 구글 리뷰 | https://business.google.com | https://business.google.com/kr/business-profile/?ppsrc=GPDA2 |
| OK | 200 | CrisisQuickWidget | https://ceo.baemin.com | 동일 |
| OK | 200 | 배달의민족 | https://ceo.baemin.com/guide/11270 | 동일 |
| OK | 200 | Daum 카페·티스토리 | https://cs.daum.net/redbell | 동일 |
| OK_REDIRECTED | 200 | 디지털성범죄피해자지원센터 | https://d4u.stop.or.kr | https://d4u.stop.or.kr/ko/intro |
| OK_REDIRECTED | 200 | 경찰청 ECRM | https://ecrm.police.go.kr | https://ecrm.police.go.kr/minwon/main |
| OK | 200 | 에브리타임 | https://everytime.kr/support/report/right | 동일 |
| OK | 200 | 디시인사이드 | https://gall.dcinside.com/singo/ | 동일 |
| OK | 200 | CrisisQuickWidget, TakedownLetter, ChromeExtension | https://gall.dcinside.com/singo/?id=singo | 동일 |
| BOT_OR_LOGIN_WALL | 400 | CrisisQuickWidget, ChromeExtension | https://help.instagram.com/contact/552695131608132 | 동일 |
| BOT_OR_LOGIN_WALL | 400 | CrisisQuickWidget | https://help.instagram.com/contact/636276399721841 | 동일 |
| OK_REDIRECTED | 200 | 네이버, 네이버 블로그, 네이버 카페, 네이버 플레이스 | https://help.naver.com | https://help.naver.com/index.help?lang=ko |
| OK | 200 | CrisisQuickWidget, TakedownLetter, ChromeExtension | https://help.naver.com/service/30041/contents/22778?lang=ko | 동일 |
| BOT_OR_LOGIN_WALL | 403 | X, 옛 트위터 | https://help.x.com/ko | 동일 |
| BOT_OR_LOGIN_WALL | 403 | CrisisQuickWidget | https://help.x.com/ko/forms/safety-and-sensitive-content | 동일 |
| BOT_OR_LOGIN_WALL | 403 | CrisisQuickWidget, ChromeExtension | https://help.x.com/ko/forms/safety-and-sensitive-content/private-information | 동일 |
| OK | 200 | 네이트 판 | https://helpdesk.nate.com/web/mail/report | 동일 |
| OK | 200 | 도메인 등록기관, CrisisQuickWidget | https://lookup.icann.org | 동일 |
| OK_REDIRECTED | 200 | 빙 | https://microsoft.com/concern/bing | https://www.microsoft.com/digitalsafety/report-a-concern |
| BOT_OR_LOGIN_WALL | 403 | CrisisQuickWidget, ChromeExtension | https://namu.wiki/w/%EB%82%98%EB%AC%B4%EC%9C%84%ED%82%A4:%EA%B6%8C%EB%A6%AC%EC%B9%A8%ED%95%B4%20%EB%8F%84%EC%9B%80%EB%A7%90 | 동일 |
| OK | 200 | 퍼플렉시티 | https://perplexity.typeform.com/datarequest | 동일 |
| OK | 200 | 챗GPT | https://privacy.openai.com | 동일 |
| OK | 200 | 방송미디어통신심의위원회 | https://report.kocsc.or.kr | 동일 |
| OK_REDIRECTED | 200 | 구글 오래된 콘텐츠 삭제 도구, CrisisQuickWidget, ChromeExtension | https://search.google.com/search-console/remove-outdated-content | https://accounts.google.com/v3/signin/identifier?continue=https://search.google.com/search-console/remove-outdated-content&followup=https://search.google.com/search-console/remove-outdated-content&passive=1209600&flowName=GlifWebSignIn&flowEntry=ServiceLogin&dsh=S-217745809:1797838237809606 |
| OK | 200 | StopNCII | https://stopncii.org | 동일 |
| BOT_OR_LOGIN_WALL | 429 | 구글 | https://support.google.com | https://www.google.com/sorry/index?continue=https://support.google.com/&q=EgR2Ie7jGJ2ro9kGIjCSURf47QoNeTXgqeRX8CPxJ7AU4nfMnDYxYjcPnxIZ1Hb0LwcQy7gogtZqj3klLaEyAnJSWgFDYKHjnK7R_s6stgE |
| BOT_OR_LOGIN_WALL | 429 | TakedownLetter | https://support.google.com/websearch/answer/9673730?hl=ko | https://www.google.com/sorry/index?continue=https://support.google.com/websearch/answer/9673730%3Fhl%3Dko&hl=ko&q=EgR2Ie7jGJ2ro9kGIjC50jQq_WVTpetID5eXPD6haiHBhdq0cp3zKAq_4hvNdBa4e6KyF6AEudSDZjHVCmMyAnJSWgFDYMzspfzfqrC08wE |
| BOT_OR_LOGIN_WALL | 429 | CrisisQuickWidget, ChromeExtension | https://support.google.com/youtube/answer/7671399?hl=ko | https://www.google.com/sorry/index?continue=https://support.google.com/youtube/answer/7671399%3Fhl%3Dko&hl=ko&q=EgR2Ie7jGJ2ro9kGIjDtuVMwQAVitGJDvnb0oYgKrm6Hq4acgYYFgon-xVtIEjLbMXQtZGWEvvguPAFAnSQyAnJSWgFDYKqQ0sf42u2L2wE |
| BOT_OR_LOGIN_WALL | 429 | TakedownLetter | https://support.google.com/youtube/contact/privacy_complaint?hl=ko | https://www.google.com/sorry/index?continue=https://support.google.com/youtube/contact/privacy_complaint%3Fhl%3Dko&hl=ko&q=EgR2Ie7jGJ2ro9kGIjDcsZL-dt_S8u31f7W-GNEooO3mfJz1dkAMC0DqSNDl_g2SuEIegoA3WsPQVJzxh24yAnJSWgFDYPzM2u3Prqii-AE |
| OK_REDIRECTED | 200 | 틱톡 | https://tiktok.com/legal/report/feedback | https://www.tiktok.com/support?entrance=Webform_webapp_bot |
| OK | 200 | 잡코리아 | https://www.jobkorea.co.kr/help/inquiry | 동일 |
| BOT_OR_LOGIN_WALL | 403 | CrisisQuickWidget | https://www.jobplanet.co.kr | 동일 |
| OK | 200 | 카카오 서비스, ChromeExtension | https://www.kakao.com/policy/right | 동일 |
| OK | 200 | 한국인터넷진흥원 | https://www.kisa.or.kr | 동일 |
| OK | 200 | CrisisQuickWidget | https://www.pac.or.kr | 동일 |
| OK | 200 | CrisisQuickWidget | https://www.teamblind.com/kr/report-guide | 동일 |
| OK | 200 | CrisisQuickWidget, ChromeExtension | https://www.tiktok.com/legal/report/Copyright | 동일 |
| OK | 200 | CrisisQuickWidget | https://www.youtube.com/reporthistory | 동일 |
| OK_REDIRECTED | 200 | 유튜브 | https://youtube.com/reporthistory | https://www.youtube.com/reporthistory |
