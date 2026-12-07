---
title: "Laravel RustでHello Worldを表示するまでに詰まった4つのこと"
emoji: "🦀"
type: "tech"
topics: ["laravel", "rust", "sqlite", "claudecode"]
published: true
---

## これは何か

2026年12月1日に、Laravelの書き方をRustで使えるフレームワーク「Laravel Rust」の最初のベータが公開されました。ルーティング、ミドルウェア、セッション、認証、モデル、キューなどをそろえたフルスタックのフレームワークで、基盤はAxumとTokioです。PHPやComposerは使いません。

この記事は、macOSで新しいアプリを作り、`/hello`に`Hello, World!`を表示するまでの記録です。公式の手順に沿って進め、途中で詰まった4か所と、それぞれの直し方を書きます。

確認した環境は次のとおりです。

- macOS（Apple Silicon）
- Rust 1.100.1
- Laravel CLI 0.5.1
- laravel-rust 0.2.0（Cargoのクレート）
- Node.js 24.22.1

公式のドキュメントには、1.0より前は設定やAPIに互換性の無い変更が入りうると書かれています。導入するときは[公式のインストール手順](https://laravel.com/rust/docs/installation)もあわせて確認してください。

## 手順の全体

1. Rustを入れる
2. Laravel CLIを入れる
3. アプリを作る
4. DBをSQLiteに切り替える
5. ルートを足す
6. テーブルを作って起動する

詰まった箇所は、それぞれの手順の中で書きます。

## Rustを入れる

Laravel RustにはRust 1.99以降が要ります。公式の手順どおり、rustupで入れます。

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

導入方法を聞かれたら、既定の「1) Proceed with standard installation」のままEnterを押します。最後に「Rust is installed now. Great!」と出れば完了です。

入れた直後のシェルには、まだ`cargo`や`rustc`へのPATHが通っていません。新しいターミナルを開くか、次のコマンドで読み込みます。

```bash
. "$HOME/.cargo/env"
rustc --version
```

## Laravel CLIを入れる

```bash
curl -fsSL https://laravel.com/install.sh | sh
```

`laravel`コマンドは`~/.laravel/bin`に入ります。こちらも入れた直後のシェルでは読み込みが要ります。

```bash
source ~/.config/laravel-cli/env.sh
laravel --version
```

## アプリを作る

### 詰まった1: 言語を聞かれずにJSONのエラーが返る

公式の手順では、`laravel new example-app`を実行すると使う言語を聞かれ、そこでRustを選びます。ところが、Claude Codeのセッションから開いたターミナルで実行すると、質問は出ずに次のJSONが返りました。

```text
{"success":false,"error":"choose a language with `--php`, `--rust`, or `--go`","log":"...","tail":""}
```

Laravel CLIは、AIのコーディングエージェントの中で動いているかを判定し、そうであれば対話の代わりにJSONを返します。CLIの実行ファイルには、`CLAUDECODE`、`CODEX_THREAD_ID`、`CURSOR_AGENT`、`GEMINI_CLI`などの環境変数名が含まれていました。ただし手元では、`CLAUDE`で始まる環境変数をすべて外して実行しても出力は変わりませんでした。何を見て判定しているかは特定できていません。

対話ができなくても、アプリ名と`--rust`を渡せば先に進めます。公式の手順にも、スクリプトなどで質問を省くときは`--rust`を付けると書かれています。

### 詰まった2: 数字で始まる名前は使えない

段階ごとに番号順で並べるつもりで`01-hello-world`という名前にしたところ、次のエラーになりました。

```text
{"success":false,"name":"01-hello-world","error":"application names must start with a letter and contain only letters, digits, hyphens or underscores",...}
```

名前は英字で始め、英字・数字・ハイフン・アンダースコアだけで書きます。番号順に並べたいときは、`step-01-hello-world`のように前に英字を足します。

```bash
laravel new step-01-hello-world --rust
```

`{"success":true,...}`が返れば作成できています。この中で、`.env`の作成、フロントエンドの依存のインストール、Rustのコンパイルまでが進みます。作成直後のディレクトリは約460MBで、内訳は`node_modules`が約325MB、Rustのビルド結果の`target`が約133MBでした。どちらも`.gitignore`で除外されています。

## DBをSQLiteに切り替える

新しいアプリの既定のDBはPostgreSQLで、`.env`は次のようになっています。

```text
DB_CONNECTION=postgres
DATABASE_URL=postgres://postgres@127.0.0.1/laravel
```

PostgreSQLが入っていない環境でHello Worldまでを試すなら、SQLiteに切り替えるのが手早い方法です。公式の手順では、`Cargo.toml`のfeatureと`.env`の2か所を書き換えます。アプリのディレクトリで次を実行します。

```bash
sed -i '' 's/"database-postgres"/"database-sqlite"/' Cargo.toml
sed -i '' -e 's|^DB_CONNECTION=.*|DB_CONNECTION=sqlite|' -e 's|^DATABASE_URL=.*|DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc|' .env
```

SQLiteのパスは、アプリのルートからの相対パスです。`?mode=rwc`を付けると、最初に接続したときにファイルが作られます。置き場所の`storage/app`は、新しいアプリに最初からあります。

### 詰まった3: .envがPostgreSQLのままだと500エラーになる

`Cargo.toml`だけを書き換え、`.env`がPostgreSQLのままの状態で起動すると、ページを開いたときに500エラーになります。

```text
database connection `postgres` uses an unsupported or disabled driver
```

PostgreSQLのドライバを外したのに、既定の接続がまだPostgreSQLのURLを指している、という意味です。`.env`の2行が書き換わっているかを確かめます。

```bash
grep -E '^(DB_CONNECTION|DATABASE_URL)=' .env
```

次の2行が出れば正しい状態です。

```text
DB_CONNECTION=sqlite
DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc
```

`src/config/database.rs`には`postgres`という名前の接続の登録が残りますが、書き換える必要はありません。接続は使うときに名前で作られ、使われるのは`DB_CONNECTION`で指定した接続だけです。手元でも、この登録を残したまま`/hello`と`/`の両方が表示されることを確かめました。`/`はセッションの保存にDBを使うので、SQLiteへの接続も動いています。

## ルートを足す

`src/routes/web.rs`の`routes`関数に、`/hello`の1行を足します。

```rust
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/hello", async || "Hello, World!");

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
```

## テーブルを作って起動する

```bash
laravel migrate
laravel dev
```

`laravel migrate`で、`users`・`sessions`・キュー用のテーブルが作られます。`Cargo.toml`のfeatureを変えたあとは再コンパイルが走るので、数分かかることがあります。

`laravel dev`は、アプリ、キューのワーカー、Vite Plusを一度に起動します。

### 詰まった4: 5173番を開くとViteの案内画面が出る

`laravel dev`のあとに`http://localhost:5173`を開くと、Viteの開発サーバーの案内画面が出ます。画面には「Artisan Serve」や「Laravel Sail」の説明が並びますが、これはPHPのLaravel向けの説明で、Laravel Rustでは使いません。

アプリ本体は8000番で動いています。案内画面の下にも、`APP_URL`として`http://localhost:8000`が表示されています。

`http://127.0.0.1:8000/hello`を開くと、`Hello, World!`が表示されます。`http://127.0.0.1:8000/`を開くと、新しいアプリのウェルカムページが表示されます。

## まとめ

| 詰まったこと | 直し方 |
| --- | --- |
| AIエージェントのターミナルで`laravel new`がJSONのエラーを返す | アプリ名と`--rust`を渡す |
| `01-hello-world`のような数字で始まる名前が使えない | 英字で始める（`step-01-hello-world`など） |
| PostgreSQLが無い環境で500エラーになる | `Cargo.toml`と`.env`の両方をSQLiteに書き換える |
| `localhost:5173`でViteの案内画面が出る | `http://127.0.0.1:8000`を開く |

## 参考

- [Introducing Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust)
- [Laravel for Rust: Installation](https://laravel.com/rust/docs/installation)
- [Laravel for Rust: Routing](https://laravel.com/rust/docs/routing)
- [Laravel for Rust: Database](https://laravel.com/rust/docs/database)
