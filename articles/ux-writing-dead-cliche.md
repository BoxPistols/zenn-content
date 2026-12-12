---
title: "AIが書いた日本語の定型句を検出して直させるOSSを作った — CLI・textlint・Claude Codeプラグイン"
emoji: "🖋️"
type: "tech"
topics: ["claudecode", "textlint", "ai", "uxwriting", "oss"]
published: true
---

## 何に困っている人向けか

AIに日本語の文書を書かせると、内容は正しいのに、文体でAIが書いたと分かることがあります。技術記事の最後が`いかがでしたか`で終わる。設計書で認証基盤が`システムの心臓部`と呼ばれる。社内文書やレビューコメントでこうした文が出ると、読み手は内容より先に書き手を疑います。

CLAUDE.mdに「定型句を使わない」と書いても、長い作業の後半では守られなくなります。そこで、定型句の検出は辞書を使って機械で行い、AIには書き直しだけを任せる道具を作りました。

https://github.com/BoxPistols/ux-writing-dead-cliche

ブラウザで試せます。入力した文章はどこにも送りません。

https://boxpistols.github.io/ux-writing-dead-cliche/

![左に貼った3行の文章から4件の定型句が検出され、右にそれぞれの直し方と書き換えの例が出ている画面](/images/ux-writing-dead-cliche/web-demo.png)

## 何をするか

文章を渡すと、辞書にある定型句を見つけ、それぞれに「なぜ避けるか」と「代わりに何を書くか」を返します。CLIでは次のように出ます。

```
sample.md:3:10 error metaphor/compass 「羅針盤」
  なぜ: 「指針」の比喩として頻出するが、誰がどの判断に使うのかが書かれない。
  直す: 誰が、どの判断を、何を基準に決めるのかを書く。
sample.md:4:10 error metaphor/heart 「の心臓部」
  なぜ: 中心的だと言うだけで、なぜ中心なのかが書かれない。
  直す: それが止まったとき、何が動かなくなるのかを書く。
sample.md:5:1 error closing/ikaga 「いかがでしたか」
  なぜ: 内容の要約を放棄した定型の結び。
  直す: 削るか、本文の要点を1文で再掲する。
```

「直す」の欄は、言い換えの候補ではなく、書き足すべき情報を問いの形で示しています。`羅針盤`を`指針`に置き換えても、誰が何を判断するのかは書かれないままです。問いに答えて書き直すと、欠けていた情報が文章に入ります。

辞書には140件のルールがあり、比喩・誇張・翻訳調・締めの定型句・UIの文言などに分けています。検出は辞書と正規表現で行い、LLMを呼びません。同じ文章には毎回同じ結果を返し、CIにもそのまま載ります。

## 使い方

### Claude Codeのプラグインとして

```
/plugin marketplace add BoxPistols/ux-writing-dead-cliche
/plugin install dead-cliche
```

入れると、ClaudeがMarkdownやテキストを書いた直後にフックが検査し、検出があればその場で書き直させます。gitで管理しているファイルでは、今回変えた行だけを検査します。元からある文章では止めません。あわせて、文章を検査して直すコマンド（`/dead-cliche:check`）や、PRの差分を検査するコマンド（`/dead-cliche:pr-review`）も入ります。

### CLIとして

```bash
npx textlint-rule-ux-writing-dead-cliche check draft.md
npx textlint-rule-ux-writing-dead-cliche fix draft.md --write
```

errorかwarnの検出があると、終了コードが1になります。`fix`は、意味を変えずに機械で置き換えられるもの（助詞のゆれ、冗長な形など）だけを直し、`--write`を付けたときだけ書き込みます。Markdownでは、コードブロックとインラインコードは検査しません。

文書の種類ごとにプリセットがあります。論文・技術文書向けの`paper`（既定）、ビジネス文書・PR向けの`business`、チャット向けの`chat`、画面の文言向けの`ux-microcopy`です。

### textlintとして

```bash
npm i -D textlint textlint-rule-ux-writing-dead-cliche
```

```json
{
  "rules": {
    "ux-writing-dead-cliche": { "preset": "paper", "minSeverity": "warn" }
  }
}
```

### GitHub Actionsで

PRで変えた文書だけを検査し、該当する行に注釈を出します。

```yaml
- uses: actions/checkout@v7
  with:
    fetch-depth: 0
- uses: BoxPistols/ux-writing-dead-cliche@v0.23.0
  with:
    fail-on: warn
```

## 判定しないこと

判定するのは、辞書にある表現が使われているかどうかだけです。読みやすいか、内容が正しいかは判定しません。検出が0件でも、分かるのは辞書にある表現が無いことだけです。

検出0件を目標にすると、かえって読みにくくなることがあります。ある社内Wikiに一括で適用したときは、134か所の修正のうち133か所が書式の修正で、文章は良くなりませんでした。この適用は取り消しました。いまは、自分が書いている途中の文書にだけ使い、ほかの人が書いた文書には一括で適用しないことにしています。

誤検出を抑えるために、次のことをテストで確かめています。

- 正しい日本語だけを集めた例文で、どのルールも1件も検出しない
- 各ルールの悪い例は検出され、良い例は検出されない

`心臓`は医学の文書で、`昇華`は化学の文書で正しい日本語なので、どちらもこの例文に入れています。

## Claude Codeのフックで使ったときの費用

検査そのものはAPIを呼ばないので、費用はかかりません。費用がかかるのは、検出があってClaudeが書き直すときです。書き直しの応答は、それまでの会話の全体を読み直すためです。

手元の14日ぶんのログ（110セッション）では、フックが書き直しを求めたのは156回でした。その直後の応答を公式の料金で換算すると、14日で約16〜19ドル、1回あたり約0.10〜0.13ドルでした。

この金額は、上の応答をまるごと数えています。フックが無くても発生した応答を含むので、フックによって増えた費用はこれより小さいはずです。また、会話が長いほど1回あたりの費用は大きくなります。

費用を抑えたいときは、検査しないパスを`.deadclicherc.json`の`ignore`に書きます。フックを使わずに、CLIとCIだけで検査することもできます。

## 似たツールとの違い

日本語のAIらしい文章を直すツールはほかにもあります。textlintのルール（[preset-ai-writing](https://github.com/textlint-ja/textlint-rule-preset-ai-writing)など）とは併用できます。LLMに書き直させるスキル（[yomiyasu](https://github.com/nanaism/yomiyasu)など）とは、検出にLLMを使わない点が違います。いちばん仕組みが近いのは[noslop](https://github.com/owayo/noslop)で、文の長さの統計や形態素解析を使う点はnoslopにしかありません。

このツールにしかないのは、指摘を「何を書き足すか」の問いで返すことと、Claude Codeのプラグインとして2つのコマンドで入ることです。詳しい比較は[類似ツールとの比較と使い分け](https://github.com/BoxPistols/ux-writing-dead-cliche/blob/main/docs/comparison.md)にあります。比較は2026年12月10日に、各ツールの公開ドキュメントを読んで行いました。

## 誤検出を見つけたら

誤検出の報告は、正しい日本語の例文に1行を足すPRで受け付けています。ルールの提案は、[提案フォーム](https://boxpistols.github.io/ux-writing-dead-cliche/proposal-form.html)からYAMLを書かずにissueにできます。

この記事はv0.23.0（2026-12-03）の内容に合わせています。公開する前に、このツールでも検査しました。
