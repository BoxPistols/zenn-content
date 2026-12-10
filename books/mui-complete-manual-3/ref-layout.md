---
title: "部品：Box・Container・Grid・Stack（1/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Box](https://mui.com/material-ui/react-box/)
- [Container](https://mui.com/material-ui/react-container/)
- [Grid](https://mui.com/material-ui/react-grid/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ボックス（Box）

Boxコンポーネントは、テーマを参照でき、MUI SystemのCSSユーティリティを使える汎用のコンテナーです。

:::message
【この本の注釈】このページの要点
- Boxは、テーマと`sx` propを使える`<div>`として使う汎用のコンテナーです
- 既定では`<div>`をレンダーし、`component` propでほかのタグやコンポーネントに替えられます
- 用途が決まっているレイアウトには、Container・Stack・Paperを使います
:::

## はじめに（Introduction）

Boxコンポーネントは、ほかのコンポーネントをまとめるための汎用のコンテナーです。Material UIで作るときの基本の部品で、アプリのテーマや[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)を使えるといった機能を組み込んだ`<div>`と考えられます。

### 使い方（Usage）

Boxコンポーネントは、`<div>`と同じように多目的で用途を限らずに使うためのもので、この点がMaterial UIのほかのコンテナーと違います。これに対して、[Container](#%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%83%BC%EF%BC%88container%EF%BC%89)、[Stack](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-layout-3#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)、[Paper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-cards-2#%E7%B4%99%E3%81%AE%E9%9D%A2%EF%BC%88paper%EF%BC%89)のようなコンポーネントには、用途に合わせたpropsがあり、特定の使い方に向いています。Containerは主なレイアウトの向きを決めるのに、Stackは1次元のレイアウトに、Paperは浮き上がった面に向いています。

## 基本（Basics）

```jsx
import Box from '@mui/material/Box';
```

Boxコンポーネントは既定では`<div>`としてレンダーされますが、`component` propを使うと、ほかの正しいHTMLのタグやReactコンポーネントに替えられます。次のデモでは、`<div>`を`<section>`要素に替えています。

デモ「BoxBasic」（[公式サイトで動きを見る](https://mui.com/material-ui/react-box/#basics)）

```html-embed
<div class="mui-demo"><section class="MuiBox-root css-1a34dxp">This Box renders as an HTML section element.</section></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1a34dxp{padding:calc(2 * var(--mui-spacing));border:1px dashed grey}</style>
```

```tsx

  This Box renders as an HTML section element.
```

:::details BoxBasic.tsx（コードの全体、9行）
```tsx:BoxBasic.tsx
import Box from '@mui/material/Box';

export default function BoxBasic() {
  return (
    <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
      This Box renders as an HTML section element.
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)を使うと、どのBoxもすばやくカスタマイズできます。`sx`はCSSを拡張したもので、MUI Systemのパッケージが公開しているすべてのスタイルの関数と、テーマを参照するプロパティを使えます。次のデモでは、このpropを使ってテーマの色を当てる方法を示します。

デモ「BoxSx」（[公式サイトで動きを見る](https://mui.com/material-ui/react-box/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1jkpx7x"></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1jkpx7x{width:100px;height:100px;border-radius:4px;background-color:#007FFF}.css-1jkpx7x:hover{background-color:#0066CC}</style>
```

```tsx:BoxSx.tsx
import Box from '@mui/material/Box';
import { ThemeProvider } from '@mui/material/styles';

export default function BoxSx() {
  return (
    <ThemeProvider
      theme={{
        palette: {
          primary: {
            main: '#007FFF',
            dark: '#0066CC',
          },
        },
      }}
    >
      <Box
        sx={{
          width: 100,
          height: 100,
          borderRadius: 1,
          bgcolor: 'primary.main',
          '&:hover': {
            bgcolor: 'primary.dark',
          },
        }}
      />
    </ThemeProvider>
  );
}
```

## 構造（Anatomy）

Boxコンポーネントは、ルートの`<div>`要素1つでできています。

```html
<div className="MuiBox-root">
  <!-- contents of the Box -->
</div>
```

# コンテナー（Container）

コンテナーは、内容を横方向の中央に置きます。最も基本的なレイアウトの要素です。

コンテナーは入れ子にできますが、ほとんどのレイアウトでは入れ子のコンテナーは要りません。

:::message
【この本の注釈】このページの要点
- Containerは、内容を横方向の中央に置くレイアウトの要素です
- 既定では幅が画面に合わせて変わり、最大幅を`maxWidth`で決めます
- `fixed`を設定すると、最大幅がいまのブレークポイントの最小幅に合わせて段階的に変わります
:::

## 流動的な幅（Fluid）

流動的な幅のコンテナーの幅は、`maxWidth` propの値で上限が決まります。

デモ「SimpleContainer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-container/#fluid)）

```html-embed
<div class="mui-demo"><div class="MuiContainer-root MuiContainer-maxWidthSm css-1vhztcx"><div class="MuiBox-root css-12zvdn5"></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vhztcx{width:100%;margin-left:auto;box-sizing:border-box;margin-right:auto;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}@media (min-width:600px){.css-1vhztcx{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:600px){.css-1vhztcx{max-width:600px}}.css-12zvdn5{background-color:#cfe8fc;height:100vh}</style>
```

```tsx
<React.Fragment>
  <CssBaseline />
  <Container maxWidth="sm">
    <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
  </Container>
</React.Fragment>
```

:::details SimpleContainer.tsx（コードの全体、15行）
```tsx:SimpleContainer.tsx
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

export default function SimpleContainer() {
  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="sm">
        <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
      </Container>
    </React.Fragment>
  );
}
```
:::

```jsx
<Container maxWidth="sm">
```

:::message
【この本の注釈】補足：`maxWidth`の既定値は`'lg'`です。`false`を渡すと最大幅を設定しません（根拠：MUI v9.6.0のContainerの型）。
:::

## 固定の幅（Fixed）

画面の幅に完全に合わせるのではなく、決まった大きさの組に合わせてデザインしたい場合は、`fixed` propを設定できます。最大幅は、いまのブレークポイントの最小幅と同じになります。

デモ「FixedContainer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-container/#fixed)）

```html-embed
<div class="mui-demo"><div class="MuiContainer-root MuiContainer-maxWidthLg MuiContainer-fixed css-10jadtx"><div class="MuiBox-root css-12zvdn5"></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-10jadtx{width:100%;margin-left:auto;box-sizing:border-box;margin-right:auto;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}@media (min-width:600px){.css-10jadtx{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:600px){.css-10jadtx{max-width:600px}}@media (min-width:900px){.css-10jadtx{max-width:900px}}@media (min-width:1200px){.css-10jadtx{max-width:1200px}}@media (min-width:1536px){.css-10jadtx{max-width:1536px}}@media (min-width:1200px){.css-10jadtx{max-width:1200px}}.css-12zvdn5{background-color:#cfe8fc;height:100vh}</style>
```

```tsx
<React.Fragment>
  <CssBaseline />
  <Container fixed>
    <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
  </Container>
</React.Fragment>
```

:::details FixedContainer.tsx（コードの全体、15行）
```tsx:FixedContainer.tsx
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

export default function FixedContainer() {
  return (
    <React.Fragment>
      <CssBaseline />
      <Container fixed>
        <Box sx={{ bgcolor: '#cfe8fc', height: '100vh' }} />
      </Container>
    </React.Fragment>
  );
}
```
:::

```jsx
<Container fixed>
```

# グリッド（Grid）

レスポンシブなレイアウトのグリッドは、画面の大きさと向きに合わせて形を変え、レイアウト全体の一貫性を保ちます。

`Grid`コンポーネントは、列の数が決まっているレイアウトに向いています。列は複数のブレークポイントごとに設定でき、それぞれの子が何列ぶんを占めるかを指定できます。

:::message
【この本の注釈】このページの要点
- `container` propを付けたGridがflexコンテナーになり、子のGridを包みます
- 子のGridは`size`で12列のうち何列を占めるかを指定し、ブレークポイントごとに値を変えられます
- 子どうしの間隔は`spacing`、`rowSpacing`、`columnSpacing`で決め、CSSの`gap`で付きます
- 入れ子のグリッドは、親の`columns`と`spacing`を引き継ぎます
- `direction="column"`は使えません。縦に並べるにはGridの中でStackを使います
:::

## 仕組み（How it works）

グリッドのシステムは、`Grid`コンポーネントで実装されています。

- 柔軟性を高めるため、CSS Gridではなく[CSS Flexbox](https://www.w3.org/TR/css-flexbox-1/)を使います。
- グリッドは常にflexアイテムです。flexコンテナーにするには`container` propを付けます。
- アイテムの幅はパーセントで設定されます。そのため幅は常に伸び縮みし、親要素に対する割合で決まります。
- 既定のグリッドのブレークポイントは、xs、sm、md、lg、xlの5つです。独自のブレークポイントが必要なら、[独自のブレークポイントのグリッド](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-layout-3#%E7%8B%AC%E8%87%AA%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88custom-breakpoints%EF%BC%89)を参照してください。
- ブレークポイントごとに整数の値を渡せます。この値は、ビューポートの幅が[ブレークポイントの条件](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E6%97%A2%E5%AE%9A%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88default-breakpoints%EF%BC%89)を満たすときに、使える12列のうち何列をコンポーネントが占めるかを表します。
- アイテムの間隔には[CSSの`gap`プロパティ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使います。
- 行をまたぐ指定には対応していません。子要素は複数の行にまたがれません。この機能が必要なら、[CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout)を使うことをおすすめします。
- 子を自動では配置しません。子を1つずつ収めようとし、場所が足りなくなると、残りの子は次の行から並びます。以降も同じです。自動の配置が必要なら、代わりに[CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Auto-placement)を使うことをおすすめします。

:::message alert
`Grid`コンポーネントはレイアウトのためのグリッドであり、データのためのグリッドではありません。データのグリッドが必要なら、[MUI Xの`DataGrid`コンポーネント](https://mui.com/x/react-data-grid/)を参照してください。
:::

## 伸縮するグリッド（Fluid grids）

伸縮するグリッドは、内容に合わせて大きさを変える列を使います。伸縮するグリッドのレイアウトでは、ブレークポイントを使って、レイアウトを大きく変える必要があるかを判断できます。

### 基本のグリッド（Basic grid）

グリッドのレイアウトを作るには、コンテナーが必要です。`container` propを使って、グリッドのアイテムを包むグリッドのコンテナーを作ります（`Grid`は常にアイテムです）。

列の幅は1から12までの整数で指定します。たとえば`size={6}`のアイテムは、グリッドのコンテナーの幅の半分を占めます。

デモ「BasicGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#basic-grid)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-1sumcx6"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=8</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=4</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=4</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=8</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1sumcx6{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1sumcx6 > *{--Grid-parent-columns:12}.css-1sumcx6 > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-21m6ca{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-fiq9q0{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}</style>
```

```tsx
<Grid container spacing={2}>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
  <Grid size={4}>
    <Item>size=4</Item>
  </Grid>
  <Grid size={4}>
    <Item>size=4</Item>
  </Grid>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
</Grid>
```

:::details BasicGrid.tsx（コードの全体、36行）
```tsx:BasicGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function BasicGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>
        <Grid size={4}>
          <Item>size=4</Item>
        </Grid>
        <Grid size={4}>
          <Item>size=4</Item>
        </Grid>
        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

### 複数のブレークポイント（Multiple breakpoints）

アイテムには複数の幅を定義でき、定義したブレークポイントでレイアウトが変わります。幅の値はそれより広いすべてのブレークポイントにも当てはまり、大きいブレークポイントの値は小さいブレークポイントの値を上書きします。

たとえば`size={{ xs: 12, sm: 6 }}`のコンポーネントは、ビューポートの幅が[600ピクセル未満](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E6%97%A2%E5%AE%9A%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88default-breakpoints%EF%BC%89)のときはビューポートの幅全体を占めます。ビューポートがこれより広くなると、全体の幅の半分、つまり12列ではなく6列を占めます。

デモ「FullWidthGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#multiple-breakpoints)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-1sumcx6"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-md-8 css-19yeoq2"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">xs=6 md=8</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-md-4 css-1k08zew"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">xs=6 md=4</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-md-4 css-1k08zew"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">xs=6 md=4</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-md-8 css-19yeoq2"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">xs=6 md=8</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1sumcx6{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1sumcx6 > *{--Grid-parent-columns:12}.css-1sumcx6 > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-19yeoq2{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}@media (min-width:900px){.css-19yeoq2{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-1k08zew{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}@media (min-width:900px){.css-1k08zew{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}</style>
```

```tsx
<Grid container spacing={2}>
  <Grid size={{ xs: 6, md: 8 }}>
    <Item>xs=6 md=8</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 4 }}>
    <Item>xs=6 md=4</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 4 }}>
    <Item>xs=6 md=4</Item>
  </Grid>
  <Grid size={{ xs: 6, md: 8 }}>
    <Item>xs=6 md=8</Item>
  </Grid>
</Grid>
```

:::details FullWidthGrid.tsx（コードの全体、36行）
```tsx:FullWidthGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FullWidthGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 8 }}>
          <Item>xs=6 md=8</Item>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <Item>xs=6 md=4</Item>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <Item>xs=6 md=4</Item>
        </Grid>
        <Grid size={{ xs: 6, md: 8 }}>
          <Item>xs=6 md=8</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## スペーシング（Spacing）

子どうしの間隔は`spacing` propで調整します。スペーシングの値には、正の数（小数を含む）か文字列を渡せます。このpropは、[`theme.spacing()`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0%EF%BC%88spacing%EF%BC%89)ヘルパーを使ってCSSのプロパティに変換されます。

次のデモは`spacing` propの使い方を示しています。

デモ「SpacingGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#spacing)）

:::details SpacingGrid.tsx（コード、74行）
```tsx:SpacingGrid.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Paper from '@mui/material/Paper';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

export default function SpacingGrid() {
  const [spacing, setSpacing] = React.useState(2);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSpacing(Number((event.target as HTMLInputElement).value));
  };

  const jsx = `
<Grid container spacing={${spacing}}>
`;

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        pt: 2,
        '&& pre': { margin: 0 },
      }}
    >
      <Grid container sx={{ justifyContent: 'center' }} spacing={spacing}>
        {[0, 1, 2].map((value) => (
          <Grid key={value}>
            <Paper
              sx={(theme) => ({
                height: 140,
                width: 100,
                backgroundColor: '#fff',
                ...theme.applyStyles('dark', {
                  backgroundColor: '#1A2027',
                }),
              })}
            />
          </Grid>
        ))}
      </Grid>
      <Paper sx={{ p: 2 }}>
        <FormControl component="fieldset">
          <FormLabel component="legend">spacing</FormLabel>
          <RadioGroup
            name="spacing"
            aria-label="spacing"
            value={spacing.toString()}
            onChange={handleChange}
            row
          >
            {[0, 0.5, 1, 2, 3, 4, 8, 12].map((value) => (
              <FormControlLabel
                key={value}
                value={value.toString()}
                control={<Radio />}
                label={value.toString()}
              />
            ))}
          </RadioGroup>
        </FormControl>
      </Paper>
      <HighlightedCode code={jsx} language="jsx" />
    </Box>
  );
}
```
:::

### 行と列の間隔（Row and column spacing）

`rowSpacing`と`columnSpacing`のpropsを使うと、行の間隔と列の間隔を別々に指定できます。どちらも、[CSS Grid](https://mui.com/system/grid/#row-gap-column-gap)の`row-gap`と`column-gap`のプロパティと同じように働きます。

デモ「RowAndColumnSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#row-and-column-spacing)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row css-1ae76an"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">1</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">2</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">3</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">4</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1ae76an{--Grid-columnSpacing:var(--mui-spacing);--Grid-rowSpacing:var(--mui-spacing);flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1ae76an > *{--Grid-parent-columns:12}.css-1ae76an > *{--Grid-parent-columnSpacing:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}@media (min-width:600px){.css-1ae76an{--Grid-columnSpacing:calc(2 * var(--mui-spacing))}.css-1ae76an >*{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}}@media (min-width:900px){.css-1ae76an{--Grid-columnSpacing:calc(3 * var(--mui-spacing))}.css-1ae76an >*{--Grid-parent-columnSpacing:calc(3 * var(--mui-spacing))}}.css-14wd3ve{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}</style>
```

```tsx
<Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
  <Grid size={6}>
    <Item>1</Item>
  </Grid>
  <Grid size={6}>
    <Item>2</Item>
  </Grid>
  <Grid size={6}>
    <Item>3</Item>
  </Grid>
  <Grid size={6}>
    <Item>4</Item>
  </Grid>
</Grid>
```

:::details RowAndColumnSpacing.tsx（コードの全体、36行）
```tsx:RowAndColumnSpacing.tsx
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function RowAndColumnSpacing() {
  return (
    <Box sx={{ width: '100%' }}>
      <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid size={6}>
          <Item>1</Item>
        </Grid>
        <Grid size={6}>
          <Item>2</Item>
        </Grid>
        <Grid size={6}>
          <Item>3</Item>
        </Grid>
        <Grid size={6}>
          <Item>4</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## レスポンシブな値（Responsive values）

propの値を、有効なブレークポイントに応じて変わるように設定できます。たとえば次のデモのように、Material Designが[推奨する](https://m2.material.io/design/layout/responsive-layout-grid.html)レスポンシブなレイアウトのグリッドを実装できます。

デモ「ResponsiveGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#responsive-values)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 MuiGrid-spacing-md-3 css-jumgwy"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-2 MuiGrid-grid-sm-4 MuiGrid-grid-md-4 css-1yphaqv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-5a0s6t" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">1</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-2 MuiGrid-grid-sm-4 MuiGrid-grid-md-4 css-1yphaqv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-5a0s6t" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">2</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-2 MuiGrid-grid-sm-4 MuiGrid-grid-md-4 css-1yphaqv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-5a0s6t" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">3</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-2 MuiGrid-grid-sm-4 MuiGrid-grid-md-4 css-1yphaqv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-5a0s6t" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">4</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-2 MuiGrid-grid-sm-4 MuiGrid-grid-md-4 css-1yphaqv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-5a0s6t" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">5</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-2 MuiGrid-grid-sm-4 MuiGrid-grid-md-4 css-1yphaqv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-5a0s6t" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">6</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-jumgwy{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-jumgwy > *{--Grid-parent-columns:4}.css-jumgwy > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}@media (min-width:600px){.css-jumgwy{--Grid-columns:8}.css-jumgwy >*{--Grid-parent-columns:8}}@media (min-width:900px){.css-jumgwy{--Grid-columns:12}.css-jumgwy >*{--Grid-parent-columns:12}}@media (min-width:900px){.css-jumgwy{--Grid-columnSpacing:calc(3 * var(--mui-spacing))}.css-jumgwy >*{--Grid-parent-columnSpacing:calc(3 * var(--mui-spacing))}}@media (min-width:900px){.css-jumgwy{--Grid-rowSpacing:calc(3 * var(--mui-spacing))}.css-jumgwy >*{--Grid-parent-rowSpacing:calc(3 * var(--mui-spacing))}}.css-1yphaqv{flex-grow:0;flex-basis:auto;width:calc(100% * 2 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 2) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}@media (min-width:600px){.css-1yphaqv{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:900px){.css-1yphaqv{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}.css-5a0s6t{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-5a0s6t{background-color:#1A2027}</style>
```

```tsx
<Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
  {Array.from(Array(6)).map((_, index) => (
    <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
      <Item>{index + 1}</Item>
    </Grid>
  ))}
</Grid>
```

:::details ResponsiveGrid.tsx（コードの全体、29行）
```tsx:ResponsiveGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
        {Array.from(Array(6)).map((_, index) => (
          <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
            <Item>{index + 1}</Item>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
```
:::

レスポンシブな値に対応しているpropsは次のとおりです。

- `size`
- `columns`
- `columnSpacing`
- `direction`
- `rowSpacing`
- `spacing`
- `offset`
