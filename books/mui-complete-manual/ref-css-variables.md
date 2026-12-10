---
title: "カスタマイズ：CSSテーマ変数"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables](https://mui.com/material-ui/customization/css-theme-variables/overview/)
- [CSS theme variables - Usage](https://mui.com/material-ui/customization/css-theme-variables/usage/)
- [CSS theme variables - Configuration](https://mui.com/material-ui/customization/css-theme-variables/configuration/)
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# CSSのテーマ変数（CSS theme variables）

Material UIでCSSのテーマ変数を採用することについての概要です。

[CSS変数](https://www.w3.org/TR/css-variables-1/)は、主要なブラウザで使える新しい機能で、CSSで変数を宣言し、ほかのプロパティで使い回せます。CSS変数を取り入れると、Material UIでテーマを当てたりカスタマイズしたりする作業がしやすくなります。

:::message
【この本の注釈】このページの要点
- CSSのテーマ変数を使うと、開発者ツールで値の代わりにどのテーマのトークンが使われているかが見えます
- ダークモードでのサーバーサイドレンダリングのちらつきを防げ、`light`と`dark`以外の配色もいくつでも作れます
- サーバーサイドのアプリケーションでは、HTMLが大きくなり、FCPが少し遅くなる一方、ダークモードではTTIが短くなります
- 始め方は「基本の使い方」のページ、設定は「設定」のページにあります
:::

:::message
CSS変数に初めて触れる場合は、先に進む前に、[CSSのカスタムプロパティについてのMDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)を読んでください。
:::

:::message
[Material UIのテーマのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-theming)を使うと、AIのコーディングアシスタントに、CSSのテーマ変数、`theme.vars`、SSRのちらつきの防ぎ方についての情報を一通り渡せます。
:::

## はじめに（Introduction）

CSSのテーマ変数は、Material UIのコンポーネントの中の生の値を置き換えます。ブラウザの開発者ツールで、どのテーマのトークンが値として使われているかが見えるので、開発がしやすくなります。

さらに、これらの変数を使うと、ビルドのときにアプリのスタイルシートにテーマを入れておけるので、アプリ全体がレンダーされる前に、利用者が選んだ設定を当てられます。

## 利点（Advantages）

- [ダークモードでのSSRのちらつき](https://github.com/mui/material-ui/issues/27651)を防げます。
- `light`と`dark`のほかにも、配色をいくつでも作れます。
- 開発者だけでなく、チームのデザイナーにとってもデバッグがしやすくなります。
- Webサイトの配色が、ブラウザのタブの間で自動的にそろいます。
- CSSのテーマ変数はグローバルに使えるので、外部のツールとの統合が簡単になります。
- アプリケーションの特定の部分にダークのスタイルを当てたいときに、テーマを入れ子にする必要が減ります。

## トレードオフ（Trade-offs）

サーバーサイドのアプリケーションでは、考えておくべきトレードオフがいくつかあります。

|                                                              | 既定の方法と比べて | 理由 |
| :----------------------------------------------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------------- |
| HTMLの大きさ | 大きい | ビルドのときに、ライトとダークの両方のモードのCSS変数を生成するためです。 |
| [First Contentful Paint (FCP)](https://web.dev/articles/fcp) | 長い | HTMLが大きくなるので、内容を表示する前にHTMLをダウンロードする時間が少し長くなります。 |
| [Time to Interactive (TTI)](https://web.dev/articles/tti) | 短い（ダークモードの場合） | ライトとダークのモードの間でスタイルシートを生成し直さないので、JavaScriptのコードを実行する時間がずっと短くなります。 |

:::message alert
性能の指標に影響する要因はとても多いため、上の表の比較は、大きく複雑なアプリケーションには当てはまらないことがあります。
:::

## 次に読むもの（What's next）

- CSSのテーマ変数で新しいプロジェクトを始めるには、[基本の使い方のガイド](#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%AE%E4%BD%BF%E3%81%84%E6%96%B9%EF%BC%88css-theme-variables---usage%EF%BC%89)を見てください。
- テーマを当てたりカスタマイズしたりするには、[手順のガイド](#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%AE%E8%A8%AD%E5%AE%9A%EF%BC%88css-theme-variables---configuration%EF%BC%89)を見てください。

# CSSのテーマ変数の使い方（CSS theme variables - Usage）

CSSのテーマ変数を取り入れる方法を説明します。

:::message
【この本の注釈】このページの要点
- `createTheme`に`cssVariables: true`を渡し、`ThemeProvider`で包むと、`:root`に`--mui`で始まるCSS変数が出力されます
- ダークのスタイルは`theme.palette.mode`で切り替えず、`theme.applyStyles()`で書きます
- スタイルの中では`theme.vars`で変数を参照し、テーマの外のCSSからは`var()`で参照します
- 半透明の色は`Channel`の付いたトークンと`/`の区切りで作ります
- TypeScriptで`theme.vars`の型を使うには、`@mui/material/themeCssVarsAugmentation`を読み込みます
:::

## はじめに（Getting started）

CSSのテーマ変数を使うには、`cssVariables: true`を指定してテーマを作り、アプリを`ThemeProvider`で包みます。

レンダーのあと、HTML文書の`:root`のスタイルシートにCSS変数が現れます。既定では、これらの変数は平坦にされ、`--mui`の接頭辞が付きます。

```jsx:JSX
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({ cssVariables: true });

function App() {
  return <ThemeProvider theme={theme}>{/* ...your app */}</ThemeProvider>;
}
```

```css:CSS
:root {
  --mui-palette-primary-main: #1976d2;
  --mui-palette-primary-light: #42a5f5;
  --mui-palette-primary-dark: #1565c0;
  --mui-palette-primary-contrastText: #fff;
  /* ...other variables */
}
```

:::message
実験的な`CssVarsProvider`のAPIを使っている場合は、`ThemeProvider`に置き換えてください。以前`CssVarsProvider`で使えた機能は、すべて`ThemeProvider`で使えるようになりました。
:::

## ライトとダークのモード（Light and dark modes）

[組み込みのダークの配色](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dark-mode#%E7%B5%84%E3%81%BF%E8%BE%BC%E3%81%BF%E3%81%AE%E5%AF%BE%E5%BF%9C%EF%BC%88built-in-support%EF%BC%89)と`cssVariables`を有効にすると、既定のCSSのメディアの`prefers-color-scheme`の方法で、ライトとダークの両方のCSS変数が生成されます。

この方法は、追加の設定なしでサーバーサイドレンダリングで動きます。ただし、スタイルがブラウザのメディアに基づくため、利用者はモードを切り替えられません。

モードを手動で切り替えられるようにしたい場合は、[ダークモードを手動で切り替える](#%E3%83%80%E3%83%BC%E3%82%AF%E3%83%A2%E3%83%BC%E3%83%89%E3%82%92%E6%89%8B%E3%81%A7%E5%88%87%E3%82%8A%E6%9B%BF%E3%81%88%E3%82%8B%EF%BC%88toggling-dark-mode-manually%EF%BC%89)ガイドを見てください。

## ダークのスタイルを当てる（Applying dark styles）

ダークモードのスタイルをカスタマイズするには、[`theme.applyStyles()`関数](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dark-mode#%E3%83%80%E3%83%BC%E3%82%AF%E3%83%A2%E3%83%BC%E3%83%89%E3%81%A7%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%82%92%E5%BD%93%E3%81%A6%E3%82%8B%EF%BC%88styling-in-dark-mode%EF%BC%89)を使います。

次の例は、ダークモードでのCardコンポーネントのスタイルをカスタマイズする方法を示します。

```js
import Card from '@mui/material/Card';

<Card
  sx={[
    (theme) => ({
      backgroundColor: theme.vars.palette.background.default,
    }),
    (theme) =>
      theme.applyStyles('dark', {
        backgroundColor: theme.vars.palette.grey[900],
      }),
  ]}
/>;
```

:::message alert
ライトとダークのスタイルを切り替えるのに`theme.palette.mode`を使わないでください。[意図しないちらつき](#%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E3%82%B5%E3%82%A4%E3%83%89%E3%83%AC%E3%83%B3%E3%83%80%E3%83%AA%E3%83%B3%E3%82%B0%E3%81%A7%E3%81%AE%E3%81%A1%E3%82%89%E3%81%A4%E3%81%8D%E3%82%92%E9%98%B2%E3%81%90%EF%BC%88preventing-ssr-flickering%EF%BC%89)が起きます。
:::

## テーマ変数を使う（Using theme variables）

CSS変数の機能を有効にすると、テーマに`vars`のノードが加わります。この`vars`のオブジェクトは、シリアライズできるテーマと同じ構造を持ち、それぞれの値がCSS変数に対応します。

- `theme.vars`（推奨）：CSSのテーマ変数を参照するオブジェクトです。

  ```js
  const Button = styled('button')(({ theme }) => ({
    backgroundColor: theme.vars.palette.primary.main, // var(--mui-palette-primary-main)
    color: theme.vars.palette.primary.contrastText, // var(--mui-palette-primary-contrastText)
  }));
  ```

  TypeScriptでは、型は既定では有効になっていません。型を有効にするには、[TypeScriptの設定](#typescript)に従ってください。

  :::message
  コンポーネントを`CssVarsProvider`の外でレンダーする必要がある場合は、テーマのオブジェクトへの代わりの参照を加えてください。

  ```js
  backgroundColor: (theme.vars || theme).palette.primary.main;
  ```

  :::

- ネイティブのCSS：テーマのオブジェクトを参照できない場合、たとえば純粋なCSSファイルでは、[`var()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/var)を直接使えます。

  ```css
  /* external-scope.css */
  .external-section {
    background-color: var(--mui-palette-grey-50);
  }
  ```

## 色のチャンネルのトークン（Color channel tokens）

`cssVariables`を有効にすると、半透明の色を作るためのチャンネルのトークンが自動で生成されます。これらのトークンは、アルファの成分を除いた色空間のチャンネルを、空白で区切って並べたものです。

これらの色には、末尾に`Channel`が付きます。たとえば次のとおりです。

```js
const theme = createTheme({ cssVariables: true });

console.log(theme.palette.primary.mainChannel); // '25 118 210'
// This token is generated from `theme.colorSchemes.light.palette.primary.main`.
```

チャンネルのトークンを使うと、次のように半透明の色を作れます。

```js
const theme = createTheme({
  cssVariables: true,
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'outlined', color: 'primary' },
              style: {
                backgroundColor: `rgba(${theme.vars.palette.primary.mainChannel} / 0.12)`,
              },
            },
          ],
        }),
      },
    },
  },
});
```

:::message alert
区切りにコンマ（`,`）を使わないでください。チャンネルの色は、[透明度](https://www.w3.org/TR/css-color-4/#transparency)を表すのに空白を使うためです。

```js
`rgba(${theme.vars.palette.primary.mainChannel}, 0.12)`, // 🚫 this does not work
`rgba(${theme.vars.palette.primary.mainChannel} / 0.12)`, // ✅ always use `/`
```

:::

## 新しいテーマのトークンを足す（Adding new theme tokens）

テーマの入力にほかのキーと値の組を足すと、それらもCSSのテーマ変数の一部として生成されます。

```js
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        // The best part is that you can refer to the variables wherever you like 🤩
        gradient:
          'linear-gradient(to left, var(--mui-palette-primary-main), var(--mui-palette-primary-dark))',
        border: {
          subtle: 'var(--mui-palette-neutral-200)',
        },
      },
    },
    dark: {
      palette: {
        gradient:
          'linear-gradient(to left, var(--mui-palette-primary-light), var(--mui-palette-primary-main))',
        border: {
          subtle: 'var(--mui-palette-neutral-600)',
        },
      },
    },
  },
});

function App() {
  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
```

そのあと、`theme.vars`のオブジェクトからこれらの変数を参照できます。

```js
const Divider = styled('hr')(({ theme }) => ({
  height: 1,
  border: '1px solid',
  borderColor: theme.vars.palette.border.subtle,
  backgroundColor: theme.vars.palette.gradient,
}));
```

または、`var()`を使ってCSS変数を直接参照します。

```css
/* global.css */
.external-section {
  background-color: var(--mui-palette-gradient);
}
```

:::message alert
[独自の接頭辞](#%E5%A4%89%E6%95%B0%E3%81%AE%E6%8E%A5%E9%A0%AD%E8%BE%9E%E3%82%92%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%99%E3%82%8B%EF%BC%88customizing-variable-prefix%EF%BC%89)を使っている場合は、既定の`--mui`を置き換えてください。
:::

TypeScriptでは、[パレットのインターフェース](#%E3%83%91%E3%83%AC%E3%83%83%E3%83%88%E3%81%AE%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%95%E3%82%A7%E3%83%BC%E3%82%B9%EF%BC%88palette-interfaces%EF%BC%89)を拡張する必要があります。

## TypeScript

テーマ変数の型は、既定では有効になっていません。型を有効にするには、モジュールの拡張を読み込みます。

```ts
// The import can be in any file that is included in your `tsconfig.json`
import type {} from '@mui/material/themeCssVarsAugmentation';
import { styled } from '@mui/material/styles';

const StyledComponent = styled('button')(({ theme }) => ({
  // ✅ typed-safe
  color: theme.vars.palette.primary.main,
}));
```

### パレットのインターフェース（Palette interfaces）

テーマのパレットに新しいトークンを足すには、`PaletteOptions`と`Palette`のインターフェースを拡張する必要があります。

```ts
declare module '@mui/material/styles' {
  interface PaletteOptions {
    gradient: string;
    border: {
      subtle: string;
    };
  }
  interface Palette {
    gradient: string;
    border: {
      subtle: string;
    };
  }
}
```

## 次のステップ（Next steps）

システムの設定と手動の選択の両方に対応する必要がある場合は、[高度な設定](#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%AE%E8%A8%AD%E5%AE%9A%EF%BC%88css-theme-variables---configuration%EF%BC%89)を見てください。

# CSSのテーマ変数の設定（CSS theme variables - Configuration）

Material UIでCSSのテーマ変数を設定するためのガイドです。

:::message
【この本の注釈】このページの要点
- `cssVariables.cssVarPrefix`で変数の接頭辞（既定は`--mui`）を変えたり、無くしたりできます
- ライトとダークを手で切り替えるには、`colorSchemeSelector`に`class`・`data`・独自のセレクターのどれかを指定し、`useColorScheme`フックの`setMode`で切り替えます
- サーバーサイドレンダリングでの画面のちらつきを防ぐには、`theme.palette.mode === 'dark'`の条件を`theme.applyStyles()`に置き換え、`InitColorSchemeScript`を置きます
- `disableCssColorScheme`、`disableTransitionOnChange`、`forceThemeRerender`で、`color-scheme`の出力、切り替え時のトランジション、再レンダーの有無を変えられます
:::

## 変数の接頭辞をカスタマイズする（Customizing variable prefix）

変数の既定の接頭辞（`--mui`）を変えるには、次のように`cssVarPrefix`プロパティに文字列を渡します。

```js
createTheme({ cssVariables: { cssVarPrefix: 'any' } });

// generated stylesheet:
// --any-palette-primary-main: ...;
```

接頭辞を無くすには、値に空の文字列を使います。

```js
createTheme({ cssVariables: { cssVarPrefix: '' } });

// generated stylesheet:
// --palette-primary-main: ...;
```

## ダークモードを手で切り替える（Toggling dark mode manually）

モードを手で切り替えるには、`colorSchemeSelector`に次のセレクターのどれかを設定します。

- `class`：`<html>`要素にクラスを足します。

  ```js:class
  createTheme({
    colorSchemes: { light: true, dark: true },
    cssVariables: {
      colorSchemeSelector: 'class'
    }
  });

  // CSS Result
  .light { ... }
  .dark { ... }
  ```

- `data`：`<html>`要素にdata属性を足します。

  ```js:data
  createTheme({
    colorSchemes: { light: true, dark: true },
    cssVariables: {
      colorSchemeSelector: 'data'
    }
  });

  // CSS Result
  [data-light] { ... }
  [data-dark] { ... }
  ```

- `string`：`<html>`要素に独自のセレクターを足します。

  ```js:string
  // The value must start with dot (.) for class or square brackets ([]) for data
  createTheme({
    colorSchemes: { light: true, dark: true },
    cssVariables: {
      colorSchemeSelector: '.theme-%s'
    }
  });

  // CSS Result
  .theme-light { ... }
  .theme-dark { ... }
  ```

次に、`useColorScheme`フックを使ってモードを切り替えます。

```jsx
import { useColorScheme } from '@mui/material/styles';

function ModeSwitcher() {
  const { mode, setMode } = useColorScheme();

  if (!mode) {
    return null;
  }

  return (
    <select
      value={mode}
      onChange={(event) => {
        setMode(event.target.value);
        // For TypeScript, cast `event.target.value as 'light' | 'dark' | 'system'`:
      }}
    >
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
```

:::message
Reactがツリーをハイドレーションしたあと、利用者の設定に従うように、モードは`system`に設定されます。
:::

### システムのモードを調べる（Determining the system mode）

システムのモードが`light`か`dark`かを調べるには、`systemMode`プロパティを使います。

```js
const { mode, systemMode } = useColorScheme();

console.log(mode); // 'system'
console.log(systemMode); // 'light' | 'dark'
```

ただし、モードが`system`でない場合、`systemMode`は`undefined`になります。

```js
const { mode, systemMode } = useColorScheme();

console.log(mode); // 'light' | 'dark'
console.log(systemMode); // undefined
```

### サーバーサイドレンダリングでのちらつきを防ぐ（Preventing SSR flickering）

SSR（サーバーサイドレンダリング）のアプリケーションでは、Material UIは利用者が選んだモードをサーバー側で知ることができません。そのため、クライアント側のハイドレーションの段階で、画面がライトからダークへちらつきます。

この問題を防ぐには、コードベースのどこでも`theme.palette.mode === 'dark'`を使っていないようにする必要があります。

そのような条件がある場合は、[`theme.applyStyles()`関数](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dark-mode#%E3%83%80%E3%83%BC%E3%82%AF%E3%83%A2%E3%83%BC%E3%83%89%E3%81%A7%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%82%92%E5%BD%93%E3%81%A6%E3%82%8B%EF%BC%88styling-in-dark-mode%EF%BC%89)に置き換えます。

```diff
 import Card from '@mui/material/Card';

 function App() {
   return (
     <Card
-      sx={(theme) => ({
-        backgroundColor: theme.palette.mode === 'dark' ? '#000' : '#fff',
-        '&:hover': {
-          backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#f5f5f5',
-        },
-      })}
+      sx={[
+        {
+          backgroundColor: '#fff',
+          '&:hover': {
+            backgroundColor: '#f5f5f5',
+          },
+        },
+        (theme) =>
+          theme.applyStyles('dark', {
+            backgroundColor: '#000',
+            '&:hover': {
+              backgroundColor: '#333',
+            },
+          }),
+      ]}
     />
   );
 }
```

次に、`media`ではない独自のセレクターを使っている場合は、使っているフレームワークに合わせて[`InitColorSchemeScript`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-baseline#initcolorschemescript)コンポーネントを足します。

:::message
`attribute`は、`colorSchemeSelector`プロパティに設定したものと同じにする必要があります。

```js
createTheme({
  cssVariables: {
    colorSchemeSelector: 'class'
  }
})

<InitColorSchemeScript attribute="class" />
```

:::

### Next.jsのApp Router（Next.js App Router）

[ルートのレイアウト](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts)のファイルに、次のコードを足します。

```jsx:app/layout.js
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default function RootLayout(props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* must come before the <main> element */}
        <InitColorSchemeScript attribute="class" />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

:::message alert
`<html>`タグに`suppressHydrationWarning`を足さないと、`InitColorSchemeScript`がその要素を書き換えるため、`"Extra attributes from the server"`という警告が出ます。
:::

### Next.jsのPages Router（Next.js Pages Router）

独自の[`pages/_document.js`](https://nextjs.org/docs/pages/building-your-application/routing/custom-document)ファイルに、次のコードを足します。

```jsx:pages/_document.js
import Document, { Html, Head, Main, NextScript } from 'next/document';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export default class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>...</Head>
        <body>
          {/* must come before the <Main> element */}
          <InitColorSchemeScript attribute="class" />
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
```

### Gatsby

[`gatsby-ssr.js`](https://www.gatsbyjs.com/docs/reference/config-files/gatsby-ssr/)ファイルにスクリプトを置きます。

```jsx
import * as React from 'react';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

export function onRenderBody({ setPreBodyComponents }) {
  setPreBodyComponents([<InitColorSchemeScript attribute="class" />]);
}
```

## 特定の配色を強制する（Forcing a specific color scheme）

アプリケーションの一部で特定の配色を強制するには、コンポーネントやHTMLの要素に直接セレクターを設定します。

次の例では、`div`の中のすべてのコンポーネントが常にダークになります。

```js:class
// if the selector is '.mode-%s'
<div className=".mode-dark">
  <Paper sx={{ p: 2 }}>
    <TextField label="Email" type="email" margin="normal" />
    <TextField label="Password" type="password" margin="normal" />
    <Button>Sign in</Button>
  </Paper>
  {/* other components */}
</div>
```

```js:data-attribute
// if the selector is '[data-mode-%s]'
<div data-mode-dark>
  <Paper sx={{ p: 2 }}>
    <TextField label="Email" type="email" margin="normal" />
    <TextField label="Password" type="password" margin="normal" />
    <Button>Sign in</Button>
  </Paper>
  {/* other components */}
</div>
```

## CSSのcolor-schemeを無効にする（Disabling CSS color scheme）

既定では、`createTheme()`はパレットのモードに応じて[CSSの`color-scheme`プロパティ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme)を付けます。`disableCssColorScheme`を`true`にすると、これを無効にできます。

```js
createTheme({
  cssVariables: { disableCssColorScheme: true },
});
```

生成されるCSSには、`color-scheme`プロパティが入りません。

```diff
 @media (prefers-color-scheme: dark) {
   :root {
-    color-scheme: dark;
     --mui-palette-primary-main: #90caf9;
     ...
   }
 }
```

## 配色を切り替えるときにトランジションを省く（Instant transition between color schemes）

モードを切り替えるときのCSSのトランジションを無効にするには、`disableTransitionOnChange` propを当てます。

```js
<ThemeProvider disableTransitionOnChange />
```

デモ「DisableTransitionOnChange」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/configuration/#instant-transition-between-color-schemes)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-hzpedv"><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiSelect-root css-uoexah"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-qs63gj">System</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Disable transition</span></label></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, .demo-disable-transition-light{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}.demo-disable-transition-dark{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.MuiInputBase-root:has(> .css-qs63gj){--_endAdornment:0px}.MuiInputBase-root:has(> .css-qs63gj){--_caret:32px}.MuiInputBase-root:has(> .css-qs63gj ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-hzpedv{display:flex;flex-direction:column;width:100%;border-radius:4px;padding:calc(2 * var(--mui-spacing));gap:calc(2 * var(--mui-spacing));display:flex;justify-content:center;align-items:center;background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary);transition:1s}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-uoexah{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius);min-width:120px}.css-uoexah.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-uoexah:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-uoexah:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-uoexah.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-uoexah.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-uoexah.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-uoexah.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-qs63gj{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-qs63gj:focus{border-radius:0}.css-qs63gj.Mui-disabled{cursor:default}.css-qs63gj[multiple]{height:auto}.css-qs63gj:not([multiple]) option,.css-qs63gj:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-qs63gj~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-qs63gj:focus{border-radius:var(--mui-shape-borderRadius)}.css-qs63gj.css-qs63gj.css-qs63gj{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-qs63gj.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-qs63gj::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qs63gj:focus{outline:0}.css-qs63gj:invalid{box-shadow:none}.css-qs63gj::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-qs63gj::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-qs63gj:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-qs63gj.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-qs63gj:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-qs63gj:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where(.demo-disable-transition-dark) .css-qs63gj:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-r2tnc2{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0;transition:width 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details DisableTransitionOnChange.tsx（コード、71行）
```tsx:DisableTransitionOnChange.tsx
import * as React from 'react';
import { createTheme, ThemeProvider, useColorScheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import Select from '@mui/material/Select';
import FormControlLabel from '@mui/material/FormControlLabel';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: '.demo-disable-transition-%s',
  },
  colorSchemes: { dark: true },
});

function ModeSwitcher() {
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <Select
      value={mode}
      onChange={(event) =>
        setMode(event.target.value as 'system' | 'light' | 'dark')
      }
      sx={{ minWidth: 120 }}
    >
      <MenuItem value="system">System</MenuItem>
      <MenuItem value="light">Light</MenuItem>
      <MenuItem value="dark">Dark</MenuItem>
    </Select>
  );
}

export default function DisableTransitionOnChange() {
  const [disableTransition, setDisableTransition] = React.useState(false);
  return (
    <ThemeProvider
      theme={theme}
      disableNestedContext
      disableTransitionOnChange={disableTransition}
    >
      <Stack
        sx={{
          width: '100%',
          borderRadius: '4px',
          p: 2,
          gap: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: 'background.default',
          color: 'text.primary',
          transition: '1s',
        }}
      >
        <ModeSwitcher />
        <FormControlLabel
          control={
            <Switch
              checked={disableTransition}
              onChange={(event) => setDisableTransition(event.target.checked)}
            />
          }
          label="Disable transition"
        />
      </Stack>
    </ThemeProvider>
  );
}
```
:::

## モードの切り替えでテーマを計算し直させる（Force theme recalculation between modes）

既定では、テーマに`cssVariables: true`を設定していると、ライトとダークのモードを切り替えても`ThemeProvider`は再レンダーしません。

この動きをやめたい場合は、ThemeProviderに`forceThemeRerender` propを使います。

```js
<ThemeProvider forceThemeRerender />
```

# CSSのテーマ変数とネイティブの色（CSS theme variables - Native color）

CSSのテーマ変数でネイティブの色を使う方法を説明します。

:::message
【この本の注釈】このページの要点
- `cssVariables`に`nativeColor: true`を設定すると、色の計算をJavaScriptではなくCSSの`color-mix()`と相対カラー構文で行います
- パレットに`oklch`・`oklab`・`display-p3`の色や、`var(--colors-brand-primary)`のようなCSS変数をそのまま渡せます
- `theme.alpha()`・`theme.lighten()`・`theme.darken()`と`theme.palette.getContrastText()`も、CSSの色の関数を使うようになります
- 新しいブラウザでしか動かず、JavaScriptで計算した色と完全には一致しないことがあります
:::

:::message alert
この機能は新しいブラウザでしか動きません。使う前に[ブラウザの対応状況](https://caniuse.com/css-relative-colors)を確かめてください。
:::

## 利点（Benefits）

- 色を操作するのにJavaScriptを使う必要がありません。
- `oklch`、`oklab`、`display-p3`のような新しい色空間に対応しています。
- 外部のCSS変数を色の別名として使えます。
- mainの色から、コントラストのとれた文字の色を自動で計算します。

## 使い方（Usage）

テーマのオプションで、`cssVariables`に`nativeColor: true`を設定します。Material UIは、JavaScriptで色を操作する代わりに、CSSのcolor-mixと相対カラー構文を使うようになります。

:::message
下のデモを開発者ツールで調べて、色のトークンの計算された値を確かめてみてください。
:::

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
});
```

デモ「NativeCssColors」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#usage)）

```tsx:NativeCssColors.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'nativeColor', // This is for the demo only, you don't need to set this to use the feature
    colorSchemeSelector: 'data-mui-color-scheme',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});

export default function NativeCssColors() {
  return (
    <ThemeProvider theme={theme}>
      <Card>
        <CardContent>
          <Alert severity="info">
            This theme uses the <code>oklch</code> color space.
          </Alert>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant="contained" color="primary">
            Submit
          </Button>
          <Button variant="outlined" color="primary">
            Cancel
          </Button>
        </CardActions>
      </Card>
    </ThemeProvider>
  );
}
```

## 新しい色空間（Modern color spaces）

テーマのパレットは、`oklch`、`oklab`、`display-p3`を含む、すべての新しい色空間に対応しています。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
  palette: {
    primary: {
      main: 'color(display-p3 0.5 0.8 0.2)',
    },
  },
});
```

デモ「ModernColorSpaces」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#modern-color-spaces)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-aunjs"><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary css-13w9xl0">Main color</label><div class="MuiFormGroup-root MuiRadioGroup-root css-1ytbthu" role="radiogroup"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary Mui-checked MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" checked="" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-nfs0xh" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">color(display-p3 0.7 0.5 0)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">oklch(0.62 0.25 29)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">oklab(0.59 0.1 -0.14)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">hsl(141, 70%, 48%)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">rgb(25, 118, 210)</span></label></div></div><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeLarge MuiButton-colorPrimary css-4uf47t" role="button" style="text-align: center;">Button</span></div></div><style>:root{--modern-color-spaces-shape-borderRadius:4px;--modern-color-spaces-shadows-0:none;--modern-color-spaces-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--modern-color-spaces-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--modern-color-spaces-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--modern-color-spaces-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root{--modern-color-spaces-palette-primary-main:color(display-p3 0.7 0.5 0);--modern-color-spaces-palette-primary-dark:color-mix(in oklch, color(display-p3 0.7 0.5 0), #000 30%);--modern-color-spaces-palette-primary-contrastText:oklch(from color(display-p3 0.7 0.5 0) var(--__l) 0 h / var(--__a));--modern-color-spaces-palette-action-hoverOpacity:0.04;--modern-color-spaces-palette-action-disabled:rgba(0, 0, 0, 0.26);--modern-color-spaces-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-4uf47t{--variant-containedColor:var(--modern-color-spaces-palette-primary-contrastText);--variant-containedBg:var(--modern-color-spaces-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--modern-color-spaces-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--modern-color-spaces-shadows-2);padding:8px 22px;font-size:0.9375rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-aunjs{display:flex;gap:calc(3 * var(--mui-spacing));align-items:center;flex-wrap:wrap}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-13w9xl0{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.css-13w9xl0.Mui-focused{color:var(--mui-palette-primary-main)}.css-13w9xl0.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-13w9xl0.Mui-error{color:var(--mui-palette-error-main)}.css-1ytbthu{display:flex;flex-direction:column;flex-wrap:wrap}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-x3g7qp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-x3g7qp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-x3g7qp{color-adjust:exact}}.css-x3g7qp.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-x3g7qp:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-x3g7qp.Mui-checked{color:var(--mui-palette-primary-main)}@media (hover: none){.css-x3g7qp:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-1qiat4j{position:relative;display:flex}.css-1nyspg7{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;transform:scale(1)}.css-nfs0xh{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms;transform:scale(1);transition:transform 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1hq0fuf{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms}.css-4uf47t.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-4uf47t{color-adjust:exact}}.css-4uf47t:hover{text-decoration:none}.css-4uf47t.Mui-disabled{color:var(--modern-color-spaces-palette-action-disabled)}.css-4uf47t:hover{box-shadow:var(--modern-color-spaces-shadows-4)}@media (hover: none){.css-4uf47t:hover{box-shadow:var(--modern-color-spaces-shadows-2)}}.css-4uf47t:active{box-shadow:var(--modern-color-spaces-shadows-8)}.css-4uf47t.Mui-focusVisible{box-shadow:var(--modern-color-spaces-shadows-6)}.css-4uf47t.Mui-disabled{color:var(--modern-color-spaces-palette-action-disabled);box-shadow:var(--modern-color-spaces-shadows-0);background-color:var(--modern-color-spaces-palette-action-disabledBackground)}@media (hover: hover){.css-4uf47t:hover{--variant-containedBg:var(--modern-color-spaces-palette-primary-dark);--variant-textBg:oklch(from var(--modern-color-spaces-palette-primary-main) l c h / calc(var(--modern-color-spaces-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--modern-color-spaces-palette-primary-main);--variant-outlinedBg:oklch(from var(--modern-color-spaces-palette-primary-main) l c h / calc(var(--modern-color-spaces-palette-action-hoverOpacity)))}}</style>
```

:::details ModernColorSpaces.tsx（コード、64行）
```tsx:ModernColorSpaces.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

export default function ModernColorSpaces() {
  const colorSpaces = [
    'color(display-p3 0.7 0.5 0)', // Mud
    'oklch(0.62 0.25 29)', // Orange
    'oklab(0.59 0.1 -0.14)', // Purple
    'hsl(141, 70%, 48%)', // Green
    'rgb(25, 118, 210)', // Blue
  ];

  const [selectedColor, setSelectedColor] = React.useState(colorSpaces[0]);

  const theme = React.useMemo(
    () =>
      createTheme({
        cssVariables: {
          nativeColor: true,
          cssVarPrefix: 'modern-color-spaces',
        },
        palette: {
          primary: {
            main: selectedColor,
          },
        },
      }),
    [selectedColor],
  );

  return (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
      <FormControl>
        <FormLabel>Main color</FormLabel>
        <RadioGroup
          value={selectedColor}
          onChange={(event) => setSelectedColor(event.target.value)}
        >
          {colorSpaces.map((value) => (
            <FormControlLabel
              key={value}
              value={value}
              control={<Radio />}
              label={value}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <ThemeProvider theme={theme}>
        <Button variant="contained" size="large">
          Button
        </Button>
      </ThemeProvider>
    </Box>
  );
}
```
:::

## 色の変数に別名を付ける（Aliasing color variables）

CSS変数で色を定義している場合は、その値をテーマのパレットのオプションに渡せます。

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});
```

デモ「AliasColorVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#aliasing-color-variables)）

```html-embed
<div class="mui-demo"><div><div class="MuiBox-root css-jh6fte"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1p6ffbr" role="button" style="text-align: center;">Branded Button</span></div></div></div><style>:root{--colors-brand-primary:oklch(0.85 0.2 83.89)}:root{--alias-spacing:8px;--alias-shape-borderRadius:4px;--alias-shadows-0:none;--alias-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--alias-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--alias-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--alias-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root{--alias-palette-primary-main:var(--colors-brand-primary);--alias-palette-primary-dark:color-mix(in oklch, var(--colors-brand-primary), #000 30%);--alias-palette-primary-contrastText:oklch(from var(--colors-brand-primary) var(--__l) 0 h / var(--__a));--alias-palette-action-hoverOpacity:0.04;--alias-palette-action-disabled:rgba(0, 0, 0, 0.26);--alias-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1p6ffbr{--variant-containedColor:var(--alias-palette-primary-contrastText);--variant-containedBg:var(--alias-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--alias-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--alias-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jh6fte{padding:calc(2 * var(--alias-spacing))}.css-1p6ffbr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1p6ffbr{color-adjust:exact}}.css-1p6ffbr:hover{text-decoration:none}.css-1p6ffbr.Mui-disabled{color:var(--alias-palette-action-disabled)}.css-1p6ffbr:hover{box-shadow:var(--alias-shadows-4)}@media (hover: none){.css-1p6ffbr:hover{box-shadow:var(--alias-shadows-2)}}.css-1p6ffbr:active{box-shadow:var(--alias-shadows-8)}.css-1p6ffbr.Mui-focusVisible{box-shadow:var(--alias-shadows-6)}.css-1p6ffbr.Mui-disabled{color:var(--alias-palette-action-disabled);box-shadow:var(--alias-shadows-0);background-color:var(--alias-palette-action-disabledBackground)}@media (hover: hover){.css-1p6ffbr:hover{--variant-containedBg:var(--alias-palette-primary-dark);--variant-textBg:oklch(from var(--alias-palette-primary-main) l c h / calc(var(--alias-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--alias-palette-primary-main);--variant-outlinedBg:oklch(from var(--alias-palette-primary-main) l c h / calc(var(--alias-palette-action-hoverOpacity)))}}</style>
```

```tsx
{/* This is just a demo to replicate the global CSS file */}
<GlobalStyles
  styles={{
    ':root': {
      '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
    },
  }}
/>

{/* Your App */}
<ThemeProvider theme={theme}>
  <Box sx={{ p: 2 }}>
    <Button variant="contained">Branded Button</Button>
  </Box>
</ThemeProvider>
```

:::details AliasColorVariables.tsx（コードの全体、38行）
```tsx:AliasColorVariables.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'alias', // This is for the demo only, you don't need to set this to use the feature
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});

export default function AliasColorVariables() {
  return (
    <div>
      {/* This is just a demo to replicate the global CSS file */}
      <GlobalStyles
        styles={{
          ':root': {
            '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
          },
        }}
      />

      {/* Your App */}
      <ThemeProvider theme={theme}>
        <Box sx={{ p: 2 }}>
          <Button variant="contained">Branded Button</Button>
        </Box>
      </ThemeProvider>
    </div>
  );
}
```
:::

## テーマの色の関数（Theme color functions）

テーマのオブジェクトには、`alpha()`、`lighten()`、`darken()`という色のユーティリティがあります。

ネイティブの色を有効にすると、これらの関数は、JavaScriptで色を操作する代わりに、CSSの`color-mix()`と相対カラー構文を使います。

デモ「ThemeColorFunctions」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#theme-color-functions)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-je9he8"><div class="MuiBox-root css-1pq7iod"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1v42smq" role="button" style="text-align: center;">#2196f3</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-3rnsvn" role="button" style="text-align: center;">#9c27b0</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-169lprq" role="button" style="text-align: center;">#f44336</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1k8hfkd" role="button" style="text-align: center;">#6d4c41</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1gp2p1n" role="button" style="text-align: center;">#43a047</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1mf1qxw" role="button" style="text-align: center;">#ff9800</span></div><div class="MuiBox-root css-e5ut9o"><div><h6 class="MuiTypography-root MuiTypography-subtitle2 MuiTypography-gutterBottom css-1pkrcsi">theme.alpha(color, 0.5)</h6><div class="MuiBox-root css-t6pj9s"><div class="MuiBox-root css-kyrt7"></div><span class="MuiTypography-root MuiTypography-caption css-1jcjmfv">oklch(from #2196f3 l c h / 0.5)</span></div></div><div><h6 class="MuiTypography-root MuiTypography-subtitle2 MuiTypography-gutterBottom css-1pkrcsi">theme.lighten(color, 0.5)</h6><div class="MuiBox-root css-t6pj9s"><div class="MuiBox-root css-1bptczz"></div><span class="MuiTypography-root MuiTypography-caption css-1jcjmfv">color-mix(in oklch, #2196f3, #fff 50%)</span></div></div><div><h6 class="MuiTypography-root MuiTypography-subtitle2 MuiTypography-gutterBottom css-1pkrcsi">theme.darken(color, 0.5)</h6><div class="MuiBox-root css-t6pj9s"><div class="MuiBox-root css-14tuisl"></div><span class="MuiTypography-root MuiTypography-caption css-1jcjmfv">color-mix(in oklch, #2196f3, #000 50%)</span></div></div></div></div></div><style>:root{--demo-spacing:8px;--demo-shape-borderRadius:4px;--demo-shadows-0:none;--demo-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--demo-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--demo-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--demo-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-light]{--demo-palette-primary-main:#1976d2;--demo-palette-primary-dark:#1565c0;--demo-palette-text-secondary:rgba(0, 0, 0, 0.6);--demo-palette-divider:rgba(0, 0, 0, 0.12);--demo-palette-action-hoverOpacity:0.04;--demo-palette-action-disabled:rgba(0, 0, 0, 0.26);--demo-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-dark]{--demo-palette-primary-main:#90caf9;--demo-palette-primary-dark:#42a5f5;--demo-palette-text-secondary:rgba(255, 255, 255, 0.7);--demo-palette-divider:rgba(255, 255, 255, 0.12);--demo-palette-action-hoverOpacity:0.08;--demo-palette-action-disabled:rgba(255, 255, 255, 0.3);--demo-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1v42smq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border:0px transparent;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);box-shadow:var(--demo-shadows-2);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:rgb(33,150,243);color:oklch(from #2196f3 var(--__l) 0 h / var(--__a))}.css-3rnsvn{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(156,39,176);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(156,39,176)}.css-169lprq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(244,67,54);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(244,67,54)}.css-1k8hfkd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(109,76,65);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(109,76,65)}.css-1gp2p1n{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(67,160,71);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(67,160,71)}.css-1mf1qxw{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(255,152,0);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(255,152,0)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-je9he8{padding:calc(2 * var(--demo-spacing))}.css-1pq7iod{display:flex;gap:var(--demo-spacing);margin-bottom:calc(3 * var(--demo-spacing));flex-wrap:wrap}.css-1v42smq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1v42smq{color-adjust:exact}}.css-1v42smq:hover{text-decoration:none}.css-1v42smq.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1v42smq:hover{box-shadow:var(--demo-shadows-4)}@media (hover: none){.css-1v42smq:hover{box-shadow:var(--demo-shadows-2)}}.css-1v42smq:active{box-shadow:var(--demo-shadows-8)}.css-1v42smq.Mui-focusVisible{box-shadow:var(--demo-shadows-6)}.css-1v42smq.Mui-disabled{color:var(--demo-palette-action-disabled);box-shadow:var(--demo-shadows-0);background-color:var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1v42smq:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-3rnsvn.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-3rnsvn{color-adjust:exact}}.css-3rnsvn:hover{text-decoration:none}.css-3rnsvn.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-3rnsvn.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-3rnsvn:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-169lprq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-169lprq{color-adjust:exact}}.css-169lprq:hover{text-decoration:none}.css-169lprq.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-169lprq.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-169lprq:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-1k8hfkd.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k8hfkd{color-adjust:exact}}.css-1k8hfkd:hover{text-decoration:none}.css-1k8hfkd.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1k8hfkd.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1k8hfkd:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-1gp2p1n.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1gp2p1n{color-adjust:exact}}.css-1gp2p1n:hover{text-decoration:none}.css-1gp2p1n.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1gp2p1n.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1gp2p1n:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-1mf1qxw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1mf1qxw{color-adjust:exact}}.css-1mf1qxw:hover{text-decoration:none}.css-1mf1qxw.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1mf1qxw.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1mf1qxw:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-e5ut9o{display:grid;gap:calc(2 * var(--demo-spacing));grid-template-columns:repeat(auto-fit, minmax(280px, 1fr))}.css-1pkrcsi{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;margin-bottom:0.35em;font-weight:500}.css-t6pj9s{display:flex;align-items:center;gap:calc(2 * var(--demo-spacing))}.css-kyrt7{width:48px;height:48px;background-color:oklch(from #2196f3 l c h / 0.5);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}.css-1jcjmfv{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--demo-palette-text-secondary);font-family:monospace;word-break:break-all}.css-1bptczz{width:48px;height:48px;background-color:color-mix(in oklch, #2196f3, #fff 50%);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}.css-14tuisl{width:48px;height:48px;background-color:color-mix(in oklch, #2196f3, #000 50%);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}</style>
```

:::details ThemeColorFunctions.tsx（コード、137行）
```tsx:ThemeColorFunctions.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { blue, purple, red, green, orange, brown } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    // This is for the demo only, you don't need to set this to use the feature
    cssVarPrefix: 'demo',
    colorSchemeSelector: 'data',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});

const colorSwatches = [
  { color: blue[500] },
  { color: purple[500] },
  { color: red[500] },
  { color: brown[600] },
  { color: green[600] },
  { color: orange[500] },
];

function ColorDisplay({ color }: { color: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          width: 48,
          height: 48,
          bgcolor: color,
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
        }}
      />
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          fontFamily: 'monospace',
          wordBreak: 'break-all',
        }}
      >
        {color}
      </Typography>
    </Box>
  );
}

export default function ThemeColorFunctions() {
  const [selectedColor, setSelectedColor] = React.useState(colorSwatches[0]);

  const colorValues = {
    alpha: theme.alpha(selectedColor.color, 0.5),
    lighten: theme.lighten(selectedColor.color, 0.5),
    darken: theme.darken(selectedColor.color, 0.5),
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          {colorSwatches.map((swatch) => {
            const isSelected = selectedColor.color === swatch.color;
            return (
              <Button
                key={swatch.color}
                variant={isSelected ? 'contained' : 'outlined'}
                onClick={() => setSelectedColor(swatch)}
                sx={(t) => ({
                  width: 56,
                  height: 56,
                  minWidth: 56,
                  p: 0,
                  fontSize: '0.625rem',
                  fontFamily: 'monospace',
                  borderColor: isSelected ? 'transparent' : swatch.color,
                  bgcolor: isSelected ? swatch.color : 'transparent',
                  color: isSelected
                    ? t.palette.getContrastText(swatch.color)
                    : swatch.color,
                })}
              >
                {swatch.color}
              </Button>
            );
          })}
        </Box>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.alpha(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.alpha} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.lighten(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.lighten} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.darken(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.darken} />
          </div>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
テーマの色の関数には後方互換性があります。ネイティブの色を有効にしていない場合は、JavaScriptで色を操作する方法に戻ります。
:::

## コントラストの色の関数（Contrast color function）

`theme.palette.getContrastText()`関数は、コントラストのとれた色を返します。下のデモは、`theme.palette.getContrastText()`関数の結果を示しています。この関数は、選んだ背景をもとに文字の色を返します。

デモ「ContrastTextDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#contrast-color-function)）

:::details ContrastTextDemo.tsx（コード、122行）
```tsx:ContrastTextDemo.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'contrast', // This is for the demo only, you don't need to set this to use the feature
  },
});

export default function ContrastTextDemo() {
  const [lightness, setLightness] = React.useState(0.65);
  const [chroma, setChroma] = React.useState(0.3);
  const [hue, setHue] = React.useState(29);

  // Create OKLCH color from slider values
  const backgroundColor = `oklch(${lightness} ${chroma} ${hue})`;

  // Get contrast text using theme function
  const contrastText = theme.palette.getContrastText(backgroundColor);

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          p: 2,
          display: 'flex',
          gap: 5,
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        {/* Live Preview Square */}
        <Box
          sx={{
            mt: 2,
            width: 200,
            height: 200,
            bgcolor: backgroundColor,
            color: contrastText,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'divider',
            flexShrink: 0,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            {backgroundColor}
          </Typography>
        </Box>
        {/* Sliders */}
        <Box sx={{ flex: '1 1 300px', maxWidth: 400 }}>
          <Typography variant="h6" gutterBottom>
            OKLCH
          </Typography>
          <div>
            <Typography variant="body2" gutterBottom>
              Lightness: {lightness}
            </Typography>
            <Slider
              value={lightness}
              onChange={(_, value) => setLightness(value)}
              min={0}
              max={1}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Chroma: {chroma}
            </Typography>
            <Slider
              value={chroma}
              onChange={(_, value) => setChroma(value)}
              min={0}
              max={0.4}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Hue: {hue}°
            </Typography>
            <Slider
              value={hue}
              onChange={(_, value) => setHue(value)}
              min={0}
              max={360}
              step={1}
              valueLabelDisplay="auto"
            />
          </div>
        </Box>
        <Box
          sx={{
            p: 2,
            display: 'flex',
            gap: 3,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            <b>Text color:</b> {contrastText}
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
CSS変数の`--__l`と`--__a`は、Material UIがグローバルに設定する内部の変数です。

使っている計算式について詳しくは、[Lea Verouによる色のコントラストについての記事](https://lea.verou.me/blog/2024/contrast-color/)を見てください。
:::

## 注意点（Caveats）

- CSSとJavaScriptではコントラストの計算方法が違うため、CSSで得られる色が、置き換え前のJavaScriptで得られる色と完全には一致しないことがあります。
- 将来、ブラウザの対応が進んだら、相対カラー構文によるコントラストの計算は、ネイティブの[CSSの`contrast-color()`関数](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color)に置き換わる予定です。
- 相対カラー構文によるコントラストの計算では、内部で色空間が自動的に`oklch`に設定されます。いまはこれを変えられませんが、変える必要がある用途があれば[issueを作成](https://github.com/mui/material-ui/issues/new/)してください。
