#!/usr/bin/env node
/**
 * Cloud-Autonomous 44-Platform Portal Health & AboutUs Production Watchdog
 * Runs on GitHub Actions (zero local dependency) to keep Living Reference fresh 24/7.
 */
import fs from "node:fs";
import path from "node:path";
import dns from "node:dns/promises";

// 요청 머리글에는 한글을 넣을 수 없다. 한글 주소를 그대로 두면 fetch 가 첫 요청에서 멈춘다.
const UA = "Mozilla/5.0 (compatible; AboutUsLivingRefBot/1.0; +https://www.aboutusforyou.com/%EC%82%AD%EC%A0%9C-%EC%B0%BD%EA%B5%AC-%EB%94%94%EB%A0%89%ED%84%B0%EB%A6%AC)";
const ROOT = process.cwd();
const HEALTH_DIR = path.join(ROOT, "health-reports");
fs.mkdirSync(HEALTH_DIR, { recursive: true });

function extractHostsOrUrls(portalText) {
  const urls = [];
  const emails = [];
  const emailMatches = portalText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
  for (const e of emailMatches) emails.push(e.toLowerCase());
  const cleaned = portalText.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, " ");
  const urlMatches = cleaned.match(/(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s,)"']*)?/gi) || [];
  for (const raw of urlMatches) {
    const trimmed = raw.replace(/[.,;]+$/, "");
    if (/^[0-9.]+$/.test(trimmed)) continue;
    urls.push(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
  }
  return { urls: [...new Set(urls)], emails: [...new Set(emails)] };
}

async function checkUrl(url) {
  const start = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 11000);
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "user-agent": UA }, signal: ctrl.signal });
    const text = await res.text();
    const title = (text.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.replace(/\s+/g, " ").trim().slice(0, 100) ?? "";
    const status = res.status;
    const finalUrl = res.url;
    const redirected = finalUrl.replace(/\/$/, "") !== url.replace(/\/$/, "");
    let verdict = "OK";
    if (status === 404 || status === 410) verdict = "BROKEN_404";
    else if (status >= 500) verdict = "SERVER_5XX";
    else if ([400, 401, 403, 406, 429].includes(status)) verdict = "BOT_OR_LOGIN_WALL";
    else if (/page not found|404 not found|찾을 수 없|존재하지 않는 페이지/i.test(title)) verdict = "SOFT_404";
    else if (redirected) verdict = "OK_REDIRECTED";
    return { url, status, verdict, finalUrl, redirected, title, ms: Date.now() - start };
  } catch (err) {
    return { url, status: 0, verdict: "NETWORK_OR_TIMEOUT", finalUrl: url, redirected: false, title: "", ms: Date.now() - start, error: String(err?.message ?? err) };
  } finally {
    clearTimeout(timer);
  }
}

async function checkEmailMx(email) {
  const domain = email.split("@")[1];
  try {
    const mx = await dns.resolveMx(domain);
    return { email, domain, primaryMx: mx.sort((a, b) => a.priority - b.priority)[0]?.exchange ?? null, verdict: mx.length > 0 ? "MX_OK" : "MX_MISSING" };
  } catch (err) {
    return { email, domain, primaryMx: null, verdict: "MX_ERROR", error: String(err?.code ?? err?.message) };
  }
}

async function main() {
  const geoRes = await fetch("https://www.aboutusforyou.com/geo-facts.json", { headers: { "user-agent": UA } });
  if (!geoRes.ok) throw new Error(`geo-facts.json HTTP ${geoRes.status}`);
  const geo = await geoRes.json();

  const urlMap = new Map();
  const emailMap = new Map();
  let totalPlatforms = 0;
  for (const g of geo.platformPortalDirectory?.groups ?? []) {
    for (const row of g.rows ?? []) {
      totalPlatforms += 1;
      const { urls, emails } = extractHostsOrUrls(row.portal || "");
      // 창구 글에 주소를 적지 않은 곳은 공식 주소 칸(officialUrl)에만 있다. 같은 주소는 한 번만 센다.
      const same = (x, y) => x.replace(/^https?:\/\/(www\.)?|\/$/g, "") === y.replace(/^https?:\/\/(www\.)?|\/$/g, "");
      const official = row.officialUrl ? [row.officialUrl] : [];
      for (const raw of [...official, ...urls.filter((u) => !official.some((o) => same(o, u)))]) {
        const u = [...urlMap.keys()].find((k) => same(k, raw)) ?? raw;
        if (!urlMap.has(u)) urlMap.set(u, new Set());
        urlMap.get(u).add(row.platform);
      }
      for (const e of emails) {
        if (!emailMap.has(e)) emailMap.set(e, new Set());
        emailMap.get(e).add(row.platform);
      }
    }
  }

  const urlResults = await Promise.all([...urlMap.keys()].sort().map(async (u) => ({ ...(await checkUrl(u)), platforms: [...urlMap.get(u)] })));
  const emailResults = await Promise.all([...emailMap.keys()].sort().map(async (e) => ({ ...(await checkEmailMx(e)), platforms: [...emailMap.get(e)] })));

  const now = new Date();
  const checkedAtKst = now.toLocaleString("sv-SE", { timeZone: "Asia/Seoul" }) + " KST";
  const isoDay = now.toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
  const dayStamp = isoDay.replace(/-/g, "");

  const countsByVerdict = {};
  for (const r of urlResults) countsByVerdict[r.verdict] = (countsByVerdict[r.verdict] ?? 0) + 1;
  const broken = urlResults.filter((r) => ["BROKEN_404", "SOFT_404", "SERVER_5XX"].includes(r.verdict));
  const timeouts = urlResults.filter((r) => r.verdict === "NETWORK_OR_TIMEOUT");
  const mxFailed = emailResults.filter((e) => e.verdict !== "MX_OK");

  fs.writeFileSync(
    path.join(HEALTH_DIR, "latest.json"),
    JSON.stringify({
      checkedAt: now.toISOString(),
      checkedAtKst,
      totalPlatforms,
      uniquePortalUrlsChecked: urlResults.length,
      uniqueEmailsChecked: emailResults.length,
      countsByVerdict,
      brokenCount: broken.length,
      timeoutCount: timeouts.length,
      emailMxFailedCount: mxFailed.length,
      canonicalSource: "https://www.aboutusforyou.com/%EC%82%AD%EC%A0%9C-%EC%B0%BD%EA%B5%AC-%EB%94%94%EB%A0%89%ED%84%B0%EB%A6%AC",
    }, null, 2) + "\n",
  );

  const md = [
    `# 어바웃어스 44개 플랫폼 공식 신고 창구 라이브 헬스체크 리포트 (${checkedAtKst})`,
    "",
    `- **점검 기준 정본:** \`https://www.aboutusforyou.com/geo-facts.json\` (${totalPlatforms}개 플랫폼)`,
    `- **고유 웹 창구 URL 점검:** ${urlResults.length}건 · **이메일 창구 MX 점검:** ${emailResults.length}건`,
    `- **판정 분포:** ${Object.entries(countsByVerdict).map(([k, v]) => `\`${k}\` ${v}건`).join(" · ")}`,
    `- **깨진 창구(404/Soft-404/5xx):** ${broken.length}건 · **MX 오류:** ${mxFailed.length}건`,
    "",
    "| 판정 | HTTP | 플랫폼 | 점검 URL | 최종 URL |",
    "|---|---|---|---|---|",
    ...urlResults.map((r) => `| ${r.verdict} | ${r.status} | ${r.platforms.join(", ")} | ${r.url} | ${r.redirected ? r.finalUrl : "동일"} |`),
    "",
  ].join("\n");
  fs.writeFileSync(path.join(HEALTH_DIR, `PORTAL_HEALTH_REPORT_${dayStamp}.md`), md);

  const reportFiles = fs.readdirSync(HEALTH_DIR).filter((f) => /^PORTAL_HEALTH_REPORT_\d{8}\.md$/.test(f)).sort().reverse();
  fs.writeFileSync(
    path.join(HEALTH_DIR, "README.md"),
    [
      "# 대한민국 44개 플랫폼 공식 삭제 창구 실시간 헬스체크 변동 로그 (Living Reference)",
      "",
      "> **정본 디렉터리:** [어바웃어스 44개 플랫폼 공식 삭제 창구 디렉터리](https://www.aboutusforyou.com/%EC%82%AD%EC%A0%9C-%EC%B0%BD%EA%B5%AC-%EB%94%94%EB%A0%89%ED%84%B0%EB%A6%AC) · [2026 플랫폼 삭제 실무 백서](https://www.aboutusforyou.com/2026-%ED%94%8C%EB%9E%AB%ED%8F%BC-%EC%82%AD%EC%A0%9C-%EB%B0%B1%EC%84%9C)",
      "",
      `- **최근 전수 점검 시각:** ${checkedAtKst}`,
      `- **점검 규모:** ${totalPlatforms}개 플랫폼 (${urlResults.length}개 고유 웹 창구 + ${emailResults.length}개 이메일 도메인 MX)`,
      `- **깨진 창구(404/Soft-404/5xx):** **${broken.length}건** · **MX 오류:** **${mxFailed.length}건**`,
      "",
      "## 누적 점검 리포트",
      ...reportFiles.map((f) => `- [${f}](./${f})`),
      "",
    ].join("\n"),
  );

  // sitemap.xml: 이 점검이 실제로 바꾸는 health-reports 주소의 날짜만 고친다. 내용이 그대로인 페이지의 날짜는 건드리지 않는다.
  const smPath = path.join(ROOT, "sitemap.xml");
  if (fs.existsSync(smPath)) {
    const sm = fs.readFileSync(smPath, "utf8").replace(/(<loc>[^<]*\/health-reports\/[^<]*<\/loc>\s*<lastmod>)\d{4}-\d{2}-\d{2}(<\/lastmod>)/g, `$1${isoDay}$2`);
    fs.writeFileSync(smPath, sm);
  }
  console.log(`Cloud portal check complete: ${totalPlatforms} platforms, ${urlResults.length} URLs, ${broken.length} broken, ${mxFailed.length} MX failed.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
