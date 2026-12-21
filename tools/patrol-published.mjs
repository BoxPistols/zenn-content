#!/usr/bin/env node
// repo の published フラグと Zenn 上の公開状態を突き合わせる。
// Zenn の Web UI で手動公開/非公開にすると repo とずれ、次の push で
// 連携が repo 側の値に戻してしまうため、ずれを定期的に検出する。
// repoからファイルを消してもZennの記事は消えないので、Zennにだけ残った記事も検出する。
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join, basename, extname } from "node:path";

const USER = process.env.ZENN_USER || "ait";
const files = readdirSync("articles").filter((f) => extname(f) === ".md");

async function liveState(slug) {
  const url = `https://zenn.dev/${USER}/articles/${slug}`;
  for (let i = 0; i < 2; i++) {
    try {
      const res = await fetch(url, {
        method: "GET", redirect: "follow",
        headers: { "user-agent": "Mozilla/5.0 (patrol-published)" },
        signal: AbortSignal.timeout(20000),
      });
      if (res.status === 200) return "live";
      if (res.status === 403 || res.status === 404) return "draft";
      return `unknown:${res.status}`;
    } catch { /* retry */ }
  }
  return "unreachable";
}

const rows = [];
for (const f of files) {
  const slug = basename(f, ".md");
  const text = readFileSync(join("articles", f), "utf8");
  const m = text.match(/^published:\s*(true|false)\s*$/m);
  rows.push({ slug, repo: m ? m[1] : "不明", live: await liveState(slug) });
}

const repoSlugs = new Set(rows.map((r) => r.slug));

async function fetchZenn(url) {
  for (let i = 0; ; i++) {
    try {
      return await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (patrol-published)" },
        signal: AbortSignal.timeout(20000),
      });
    } catch (e) {
      if (i === 1) throw e;
    }
  }
}

// mainの履歴に残っていないが、Zennには下書きとして残っている記事
const DELETED_OUTSIDE_HISTORY = ["dev-album-intro"];

// 公開済みの記事はAPIの一覧から分かる
async function publishedArticles() {
  const articles = [];
  for (let page = 1; page; ) {
    const res = await fetchZenn(`https://zenn.dev/api/articles?username=${USER}&order=latest&page=${page}`);
    if (res.status !== 200) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    articles.push(...body.articles);
    page = body.next_page;
  }
  return articles;
}

// 下書きは一覧に出ないため、過去にrepoから消したslugをgit履歴から集めてURLを確かめる
function deletedSlugs() {
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    throw new Error("履歴が浅いcloneです (fetch-depth: 0 が必要)");
  }
  const out = git("log", "--no-renames", "--diff-filter=D", "--name-only", "--format=", "--", "articles/*.md");
  const slugs = out.split("\n").filter(Boolean).map((f) => basename(f, ".md"));
  return [...new Set([...slugs, ...DELETED_OUTSIDE_HISTORY])].filter((s) => !repoSlugs.has(s));
}

const orphanLive = [];
const webOnly = [];
const orphanDraft = [];
const orphanErrors = [];
try {
  for (const a of await publishedArticles()) {
    if (repoSlugs.has(a.slug)) continue;
    // GitHub連携の日時が無い記事は、ZennのWebで書いたものでrepoの管理外
    (a.source_repo_updated_at ? orphanLive : webOnly).push(a.slug);
  }
} catch (e) {
  orphanErrors.push(`公開記事の一覧: ${e.message}`);
}
try {
  for (const slug of deletedSlugs()) {
    // 403は「存在するが非公開」、404は「存在しない」
    const { status } = await fetchZenn(`https://zenn.dev/${USER}/articles/${slug}`);
    if (status === 403) orphanDraft.push(slug);
    else if (status !== 200 && status !== 404) orphanErrors.push(`${slug}: HTTP ${status}`);
  }
} catch (e) {
  orphanErrors.push(`repoから消した記事: ${e.message}`);
}

const mismatches = rows.filter(
  (r) => (r.repo === "true" && r.live === "draft") || (r.repo === "false" && r.live === "live")
);
const unreachable = rows.filter((r) => r.live === "unreachable" || r.live.startsWith("unknown"));

for (const r of rows) {
  const mark = mismatches.includes(r) ? "  <= 不整合" : "";
  console.log(`${r.slug.padEnd(36)} repo=${r.repo.padEnd(5)} zenn=${r.live}${mark}`);
}
for (const r of unreachable) console.log(`警告 状態を取得できません: ${r.slug} (${r.live})`);

for (const s of orphanLive) console.log(`エラー repoに無い公開記事: ${s}`);
for (const s of orphanDraft) console.log(`警告 repoに無い下書き: ${s} (Zennのダッシュボードで削除してください)`);
for (const m of orphanErrors) console.log(`警告 Zennにだけある記事を確かめられません: ${m}`);

if (webOnly.length > 0) console.log(`ZennのWebで書いた記事 (repoの管理外): ${webOnly.length}`);
console.log(
  `結果: ${rows.length} 記事 / 不整合 ${mismatches.length} / 取得不可 ${unreachable.length}` +
    ` / repoに無い公開記事 ${orphanLive.length} / repoに無い下書き ${orphanDraft.length}`
);
if (mismatches.length > 0) {
  console.error(
    "repo と Zenn の公開状態がずれています。" +
      "Zenn 側で手動公開したなら repo のフラグを合わせてください (放置すると次の push で戻ります)"
  );
}
if (orphanLive.length > 0) {
  console.error("repoに無い記事がZennで公開されています。repoにファイルを戻すか、Zennで非公開にしてください");
}
process.exit(mismatches.length > 0 || orphanLive.length > 0 ? 1 : 0);
