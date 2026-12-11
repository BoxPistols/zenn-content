---
title: "MaxとUltraに付く月次のAPIクレジットを、GitHubのPRレビューに使う"
emoji: "🧾"
type: "tech"
topics: ["claude", "claudecode", "githubactions", "個人開発", "ai"]
published: false
---

## これは何か

ClaudeのMax・Ultra・Teamプランには、毎月のAPIクレジットが付きます。ふだんClaude Codeだけを使っていると、APIを呼ぶ用事がなく、受け取っても使わないまま月末に失効します。

私も同じ状態だったので、個人のリポジトリで、プルリクエストの自動レビューと、コメントからの修正の依頼にこのクレジットを使うことにしました。この記事では、クレジットの対象になる使い方、GitHub Actionsでの構成、実際に使ったトークン数と費用を書きます。

対象の読者は、MaxかUltraに加入していて、APIクレジットの使い道が決まっていない人です。数字と仕様は2026年12月11日に確かめたものです。

## 月次のAPIクレジットで使えるもの

公式の説明は[Monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)にあります。要点を表にします。

| 項目           | 内容                                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------- |
| 金額           | Maxは月100ドル、Ultraは月200ドル。Teamは席の種類ごとに決まり、1つの残高にまとまる               |
| 対象外のプラン | Free・Pro・Enterprise                                                                           |
| 受け取り方     | claude.aiのSettings > BillingにあるAPI creditsで、Consoleの組織を連携する                       |
| 受け取れる時期 | 対象のプランに入ってから7日たったあと                                                           |
| 支払い方法     | 登録しなくても受け取れて、使える                                                                |
| 繰り越し       | なし。使わなかったぶんは請求の周期の終わりに失効する                                            |
| 使い切ったとき | 購入したクレジットが無ければ、次の付与までAPIのリクエストが止まる。プランに請求が回ることはない |

使い道を決めるうえで効くのは、対象になる使い方の範囲です。

| 対象になる                                      | 対象にならない                                           |
| ----------------------------------------------- | -------------------------------------------------------- |
| Claude API（Messages API、Message Batches API） | ターミナル・IDE・デスクトップ・Webでの対話のClaude Code  |
| Claude Agent SDK                                | Claude Code GitHub Actionからの実行                      |
| Claude Managed Agents                           | Claude・Claude Code・Coworkの追加の利用                  |
| ConsoleのPlayground                             | Amazon Bedrock・Vertex AI・Microsoft Foundryの上のClaude |
| APIキーで実行する`claude -p`                    | プランでサインインして実行する`claude -p`                |

GitHubでClaudeにレビューさせる方法として最初に思いつくのは公式のGitHub Actionですが、表のとおり、これはClaude Codeの利用として数えられ、クレジットの対象になりません。私のリポジトリでは`Credit balance is too low`で止まりました。クレジットで動かすには、Messages APIかAgent SDKを自分のスクリプトから直接呼ぶ必要があります。

## 使い道1: プルリクエストの自動レビュー

プルリクエストを開くと、GitHub Actionsのワークフローが差分をMessages APIに送り、返ってきた指摘を行コメントとして投稿します。置くファイルは、いつ動かすかを決めるワークフローと、APIを呼ぶスクリプトの2つです。

### APIの呼び出し

送るのは、リポジトリの`CLAUDE.md`、プルリクエストの題と本文、行番号を付けた差分の3つです。応答は、指摘の一覧をJSONスキーマで受け取ります。応答の文章を解析する処理が要らなくなります。

```js
import Anthropic from "@anthropic-ai/sdk";
import { betaJSONSchemaOutputFormat } from "@anthropic-ai/sdk/helpers/beta/json-schema";

const REVIEW_SCHEMA = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description: "レビュー全体の所見を1〜2文で。指摘が無ければ空文字",
    },
    findings: {
      type: "array",
      items: {
        type: "object",
        properties: {
          path: { type: "string", description: "差分に出てくるファイルのパス" },
          line: {
            type: "integer",
            description: "差分の左端に書かれた変更後の行番号",
          },
          severity: { type: "string", enum: ["high", "medium", "low"] },
          body: { type: "string", description: "課題と直し方を短く" },
          suggestion: {
            type: "string",
            description:
              "その1行を置き換える正しいコード。数行で完結しないときは空文字",
          },
        },
        required: ["path", "line", "severity", "body", "suggestion"],
        additionalProperties: false,
      },
    },
  },
  required: ["summary", "findings"],
  additionalProperties: false,
};

const client = new Anthropic();
const response = await client.beta.messages.parse({
  model: MODEL,
  max_tokens: 16000,
  output_config: {
    effort: EFFORT,
    format: betaJSONSchemaOutputFormat(REVIEW_SCHEMA),
  },
  system: buildSystemPrompt(),
  messages: [{ role: "user", content: userContent }],
});
const { summary, findings } = response.parsed_output;
```

これは動かしているスクリプトからの抜粋で、SDKは`@anthropic-ai/sdk`の1.19.0です。差分の取得と、変数の読み込みは省いています。

指示文では、指摘してよい範囲を絞っています。絞らないと、好みの違いや、差分の外にある既存の問題まで指摘が出ます。

```js
function buildSystemPrompt() {
  return [
    "あなたはGitHubのPRをレビューする。差分と、リポジトリのCLAUDE.md（あれば）を読み、問題を指摘する。",
    `- 指摘する重要度は ${LEVEL_TEXT[SEVERITY]}`,
    "- 確信の持てないもの、差分の外にある既存の問題、linterやformatterが拾うものは指摘しない",
    `- 指摘は最大${MAX_COMMENTS}件。重要度の高い順に選ぶ`,
    "- lineには、差分の左端に書かれた変更後の行番号を入れる。番号の無い行（削除された行）には付けない",
    "- suggestionは、その1行を置き換えれば直るときだけ、置き換え後の1行を入れる。それ以外は空文字",
    "- 指摘が無ければfindingsを空にする",
  ].join("\n");
}
```

エージェントとしてリポジトリの中を読み回ることはせず、1回のリクエストで終わります。そのぶん費用は読みやすく、差分の外にある原因は見つけられません。

### レビューの投稿

返ってきた指摘は、GitHubのAPIで1つのレビューとして投稿します。差分に含まれない行を指した指摘は行コメントにできないので、レビューの本文に回します。

```js
const inline = selected.filter((f) => commentable.get(f.path)?.has(f.line));
const outside = selected.filter((f) => !inline.includes(f));

const review = {
  commit_id: pr.head.sha,
  event: "COMMENT",
  body: bodyLines.join("\n\n"),
  comments: inline.map((f) => ({
    path: f.path,
    line: f.line,
    side: "RIGHT",
    body: formatComment(f),
  })),
};
await github(`/repos/${REPO}/pulls/${PR}/reviews`, {
  method: "POST",
  body: JSON.stringify(review),
});
```

行の指定をGitHubが受け付けないとき（状態コード422）は、指摘をすべて本文に書いて投稿し直します。行番号のずれでレビュー全体が消えるのを避けるためです。

### ワークフローの側

ワークフローは、リポジトリの依存を入れずに、SDKだけを別の場所に入れてスクリプトを実行します。

```yaml
- name: Run Claude review (Messages API)
  env:
    ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
    MODEL: ${{ vars.CLAUDE_REVIEW_MODEL || 'claude-opus-5-5' }}
    EFFORT: ${{ vars.CLAUDE_REVIEW_EFFORT || 'medium' }}
    SEVERITY: ${{ vars.CLAUDE_REVIEW_SEVERITY || 'high' }}
  run: |
    set -euo pipefail
    WORK="$RUNNER_TEMP/claude-review"
    mkdir -p "$WORK"
    cp .github/scripts/claude-pr-review.mjs "$WORK/"
    cd "$WORK"
    echo '{"private":true,"type":"module"}' > package.json
    npm install --no-audit --no-fund --silent @anthropic-ai/sdk@1.19.0
    node claude-pr-review.mjs
```

モデル、effort、指摘する重要度のしきい値は、ファイルを書き換えずにリポジトリの変数で変えます。

```bash
gh variable set CLAUDE_REVIEW_MODEL --body "claude-opus-5-5"
gh variable set CLAUDE_REVIEW_EFFORT --body "medium"
gh variable set CLAUDE_REVIEW_SEVERITY --body "high"
```

### 9回ぶんのトークン数と費用

スクリプトは、実行のたびに入力と出力のトークン数をログに出します。公開しているリポジトリの1つで、2026年12月11日までに動いた9回の値です。モデルはClaude Opus 5.5、effortはmediumです。

| 回   | 入力トークン | 出力トークン |
| ---- | ------------ | ------------ |
| 1    | 45,341       | 1,558        |
| 2    | 45,341       | 1,636        |
| 3    | 18,072       | 255          |
| 4    | 19,127       | 513          |
| 5    | 53,584       | 305          |
| 6    | 55,897       | 1,140        |
| 7    | 10,748       | 202          |
| 8    | 54,087       | 481          |
| 9    | 11,729       | 309          |
| 合計 | 313,926      | 6,399        |

[料金の表](https://platform.claude.com/docs/en/about-claude/pricing)では、Claude Opus 5.5は入力100万トークンあたり4ドル、出力100万トークンあたり20ドルです。この単価で計算すると、9回の合計は約1.4ドル、1回あたり約0.15ドルになります。これはログのトークン数からの計算で、Consoleの請求の画面の値とは突き合わせていません。

Ultraの月200ドルに対して、個人のリポジトリのレビューだけでは使い切れない量です。モデルを下げて節約する理由が薄いので、いちばん上のモデルのまま動かしています。

## 使い道2: コメントから`@claude`に依頼する

issueやプルリクエストのコメントに`@claude`と書くと、Agent SDK（`@anthropic-ai/claude-agent-sdk`）で動くエージェントがリポジトリを読み、質問に答えたり、修正をコミットしたりします。

レビューと違い、こちらはファイルを読んで編集し、コマンドを実行します。1回の依頼で使う金額が読めないので、上限を付けています。

```js
for await (const message of query({
  prompt,
  options: {
    model: MODEL,
    maxTurns: MAX_TURNS,
    maxBudgetUsd: MAX_BUDGET_USD,
    permissionMode: "dontAsk",
    sandbox: {
      enabled: true,
      allowUnsandboxedCommands: false,
      network: { allowedDomains: ALLOWED_DOMAINS },
    },
    allowedTools: ["Read", "Grep", "Glob", "Edit(/**)", "Write(/**)"],
  },
})) {
  if (message.type === "result") result = message;
}
```

これは要点だけを抜いた形です。実際のスクリプトでは、GitHubのトークンをエージェントの環境から除く設定と、`.git`の中を書かせない設定も付けています。

上限の既定は3ドルにしています。実績は、差分を確かめて1行で答える依頼が約0.20ドル、ファイルを1つ作ってコミットする依頼が約0.23ドルでした。どちらもAgent SDKが結果と一緒に返す金額です。

## 入れる手順

1. claude.aiのSettings > Billingで、API creditsの欄からConsoleの組織を連携する
2. その組織でAPIキーを作る
3. リポジトリのSecretに`ANTHROPIC_API_KEY`として登録する
4. ワークフローとスクリプトを置く

Secretの登録は、値をコマンドの引数に書かずに済む形で行います。次のコマンドは値の入力を求めてくるので、そこに貼り付けます。

```bash
gh secret set ANTHROPIC_API_KEY
```

## 守りの設定

APIキーを使うワークフローを公開のリポジトリで動かすので、次の条件を付けています。

- フォークからのプルリクエストでは動かさない。外から来た差分を、Secretのある実行で扱わないため
- コメントでの依頼は、リポジトリに書き込める人（`OWNER`・`MEMBER`・`COLLABORATOR`）のものだけを受ける
- Botが開いたプルリクエストと、Draftのプルリクエストは飛ばす
- 差分が3,000行を超えるときは飛ばし、その理由をコメントで返す
- 各ジョブに`timeout-minutes: 10`を付ける
- 使うActionは、タグではなくコミットのIDで固定する
- `@claude`の側では、チェックアウトに`persist-credentials: false`を付け、エージェントが実行するコマンドをサンドボックスの中で動かし、通信できる先を一覧で絞る

書き込める人だけに絞る条件は、ワークフローの`if`に書きます。

```yaml
if: >-
  github.event_name == 'issue_comment'
  && contains(github.event.comment.body, '@claude')
  && contains(fromJSON('["OWNER","MEMBER","COLLABORATOR"]'), github.event.comment.author_association)
```

エージェントにコマンドを実行させる`@claude`の側は、守りの設定が動作の邪魔になる場面がありました。GitHubのUbuntu 24.04のランナーでは、サンドボックスが使う名前空間をAppArmorが止めていて、そのままではコマンドが1つも実行できません。失敗にはならず、エージェントがコードを読むだけで答えるので、気づきにくい状態です。このときにサンドボックスを外すのではなく、ランナーの側の設定を直して通しています。

```yaml
- name: Prepare command sandbox
  run: |
    set -euo pipefail
    sudo apt-get install -y --no-install-recommends socat bubblewrap >/dev/null
    sudo sysctl -qw kernel.apparmor_restrict_unprivileged_userns=0 || true
    nested() { bwrap --unshare-user --unshare-pid --ro-bind / / --proc /proc unshare --user --map-root-user true; }
    if ! nested 2>/dev/null; then
      for profile in /etc/apparmor.d/bwrap-userns-restrict; do
        [ -f "$profile" ] && sudo apparmor_parser -R "$profile"
      done
    fi
    nested && echo "sandbox: ok"
```

## 使ってみて分かったこと

9回のレビューは、すべて「指摘はありません」でした。重要度のしきい値を`high`（動かない、壊れる、セキュリティの穴、データを失う）にしているためです。同じプルリクエストに対して、別のレビューのサービスは軽い指摘を何件か出しており、その中には直す価値のあるものもありました。

つまり、いまの設定は「致命的な問題があれば止める」ための検査として動いていて、説明の抜けや細かな食い違いを拾う役には立っていません。しきい値を`medium`に下げ、見てほしい観点を指示文に足すのが次の調整になります。費用の面では、下げても困らない余裕があります。

失効の扱いも使い道に影響します。クレジットは繰り越せないので、月に1回まとめて使う用途より、プルリクエストのたびに少しずつ使う用途のほうが、使い忘れが起きません。

## まとめ

- 月次のAPIクレジットは、Messages API・Agent SDK・APIキーでの`claude -p`が対象で、対話のClaude Codeと公式のGitHub Actionは対象外
- Messages APIを直接呼ぶレビューは、Claude Opus 5.5で1回あたり約0.15ドルだった
- `@claude`のようにエージェントを動かす使い方は、金額の上限とサンドボックスを付けて動かす
- 繰り越せないので、プルリクエストのたびに使う用途と相性がよい
