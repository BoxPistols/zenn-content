---
title: "部品：Box・Container・Grid・Stack"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Box](https://mui.com/material-ui/react-box/)
- [Container](https://mui.com/material-ui/react-container/)
- [Grid](https://mui.com/material-ui/react-grid/)
- [Stack](https://mui.com/material-ui/react-stack/)
- [Box API](https://mui.com/material-ui/api/box/)
- [Container API](https://mui.com/material-ui/api/container/)
- [Grid API](https://mui.com/material-ui/api/grid/)
- [PigmentContainer API](https://mui.com/material-ui/api/pigment-container/)
- [PigmentGrid API](https://mui.com/material-ui/api/pigment-grid/)
- [PigmentStack API](https://mui.com/material-ui/api/pigment-stack/)
- [Stack API](https://mui.com/material-ui/api/stack/)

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

Boxコンポーネントは、`<div>`と同じように多目的で用途を限らずに使うためのもので、この点がMaterial UIのほかのコンテナーと違います。これに対して、[Container](#%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%83%BC%EF%BC%88container%EF%BC%89)、[Stack](#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)、[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#%E7%B4%99%E3%81%AE%E9%9D%A2%EF%BC%88paper%EF%BC%89)のようなコンポーネントには、用途に合わせたpropsがあり、特定の使い方に向いています。Containerは主なレイアウトの向きを決めるのに、Stackは1次元のレイアウトに、Paperは浮き上がった面に向いています。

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
- 既定のグリッドのブレークポイントは、xs、sm、md、lg、xlの5つです。独自のブレークポイントが必要なら、[独自のブレークポイントのグリッド](#%E7%8B%AC%E8%87%AA%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88custom-breakpoints%EF%BC%89)を参照してください。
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

## 操作できるデモ（Interactive）

次の操作できるデモでは、さまざまな設定で見た目がどう変わるかを試せます。

デモ「InteractiveGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#interactive)）

:::details InteractiveGrid.tsx（コード、193行）
```tsx:InteractiveGrid.tsx
import * as React from 'react';
import type { GridDirection } from '@mui/material/Grid';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Paper from '@mui/material/Paper';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

type GridItemsAlignment =
  'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';

type GridJustification =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';

export default function InteractiveGrid() {
  const [direction, setDirection] = React.useState<GridDirection>('row');
  const [justifyContent, setJustifyContent] =
    React.useState<GridJustification>('center');
  const [alignItems, setAlignItems] = React.useState<GridItemsAlignment>('center');

  const jsx = `
<Grid
  container
  direction="${direction}"
  sx={{
    justifyContent: "${justifyContent}",
    alignItems: "${alignItems}",
  }}
>
`;

  return (
    <Grid sx={{ flexGrow: 1 }} container>
      <Grid size={12}>
        <Grid
          container
          spacing={2}
          direction={direction}
          sx={{ alignItems, justifyContent, height: 300, pb: 2 }}
        >
          {[0, 1, 2].map((value) => (
            <Grid key={value}>
              <Paper
                sx={(theme) => ({
                  p: 2,
                  backgroundColor: '#fff',
                  height: '100%',
                  color: 'text.secondary',
                  pt: `${(value + 1) * 10}px`,
                  pb: `${(value + 1) * 10}px`,
                  ...theme.applyStyles('dark', {
                    backgroundColor: '#1A2027',
                  }),
                })}
              >
                {`Cell ${value + 1}`}
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Grid>
      <Grid size={12}>
        <Paper sx={{ p: 2 }}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">direction</FormLabel>
                <RadioGroup
                  row
                  name="direction"
                  aria-label="direction"
                  value={direction}
                  onChange={(event) => {
                    setDirection(
                      (event.target as HTMLInputElement).value as GridDirection,
                    );
                  }}
                >
                  <FormControlLabel value="row" control={<Radio />} label="row" />
                  <FormControlLabel
                    value="row-reverse"
                    control={<Radio />}
                    label="row-reverse"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            <Grid size={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">justifyContent</FormLabel>
                <RadioGroup
                  row
                  name="justifyContent"
                  aria-label="justifyContent"
                  value={justifyContent}
                  onChange={(event) => {
                    setJustifyContent(
                      (event.target as HTMLInputElement).value as GridJustification,
                    );
                  }}
                >
                  <FormControlLabel
                    value="flex-start"
                    control={<Radio />}
                    label="flex-start"
                  />
                  <FormControlLabel
                    value="center"
                    control={<Radio />}
                    label="center"
                  />
                  <FormControlLabel
                    value="flex-end"
                    control={<Radio />}
                    label="flex-end"
                  />
                  <FormControlLabel
                    value="space-between"
                    control={<Radio />}
                    label="space-between"
                  />
                  <FormControlLabel
                    value="space-around"
                    control={<Radio />}
                    label="space-around"
                  />
                  <FormControlLabel
                    value="space-evenly"
                    control={<Radio />}
                    label="space-evenly"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            <Grid size={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">alignItems</FormLabel>
                <RadioGroup
                  row
                  name="alignItems"
                  aria-label="align items"
                  value={alignItems}
                  onChange={(event) => {
                    setAlignItems(
                      (event.target as HTMLInputElement).value as GridItemsAlignment,
                    );
                  }}
                >
                  <FormControlLabel
                    value="flex-start"
                    control={<Radio />}
                    label="flex-start"
                  />
                  <FormControlLabel
                    value="center"
                    control={<Radio />}
                    label="center"
                  />
                  <FormControlLabel
                    value="flex-end"
                    control={<Radio />}
                    label="flex-end"
                  />
                  <FormControlLabel
                    value="stretch"
                    control={<Radio />}
                    label="stretch"
                  />
                  <FormControlLabel
                    value="baseline"
                    control={<Radio />}
                    label="baseline"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
      <Grid size={12}>
        <HighlightedCode code={jsx} language="jsx" />
      </Grid>
    </Grid>
  );
}
```
:::

## 自動のレイアウト（Auto-layout）

自動のレイアウトの機能は、すべてのアイテムに同じ幅を割り当てます。1つのアイテムの幅を設定すると、ほかのアイテムはそれに合わせて自動で大きさを変えます。

デモ「AutoGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#auto-layout)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-3 css-13a2sls"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=grow</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=6</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=grow</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-13a2sls{--Grid-columnSpacing:calc(3 * var(--mui-spacing));--Grid-rowSpacing:calc(3 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-13a2sls > *{--Grid-parent-columns:12}.css-13a2sls > *{--Grid-parent-columnSpacing:calc(3 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-1fzf7xv{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-14wd3ve{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}</style>
```

```tsx
<Grid container spacing={3}>
  <Grid size="grow">
    <Item>size=grow</Item>
  </Grid>
  <Grid size={6}>
    <Item>size=6</Item>
  </Grid>
  <Grid size="grow">
    <Item>size=grow</Item>
  </Grid>
</Grid>
```

:::details AutoGrid.tsx（コードの全体、33行）
```tsx:AutoGrid.tsx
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

export default function AutoGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid size="grow">
          <Item>size=grow</Item>
        </Grid>
        <Grid size={6}>
          <Item>size=6</Item>
        </Grid>
        <Grid size="grow">
          <Item>size=grow</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

### 内容に合わせた幅（Variable width content）

ブレークポイントの値に`"auto"`を渡すと、列の大きさは内容の幅に合わせて自動で変わります。次のデモはその動きを示しています。

デモ「VariableWidthGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#variable-width-content)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-3 css-13a2sls"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-auto css-1g084te"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=auto</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=6</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=grow</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-13a2sls{--Grid-columnSpacing:calc(3 * var(--mui-spacing));--Grid-rowSpacing:calc(3 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-13a2sls > *{--Grid-parent-columns:12}.css-13a2sls > *{--Grid-parent-columnSpacing:calc(3 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-1g084te{flex-basis:auto;flex-grow:0;flex-shrink:0;max-width:none;width:auto;min-width:0;box-sizing:border-box}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-14wd3ve{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-1fzf7xv{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}</style>
```

```tsx
<Grid container spacing={3}>
  <Grid size="auto">
    <Item>size=auto</Item>
  </Grid>
  <Grid size={6}>
    <Item>size=6</Item>
  </Grid>
  <Grid size="grow">
    <Item>size=grow</Item>
  </Grid>
</Grid>
```

:::details VariableWidthGrid.tsx（コードの全体、33行）
```tsx:VariableWidthGrid.tsx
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

export default function VariableWidthGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid size="auto">
          <Item>size=auto</Item>
        </Grid>
        <Grid size={6}>
          <Item>size=6</Item>
        </Grid>
        <Grid size="grow">
          <Item>size=grow</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## 入れ子のグリッド（Nested grid）

別のグリッドのコンテナーの中に、直接の子としてレンダーされるグリッドのコンテナーは、入れ子のグリッドです。入れ子のグリッドは、一番上の階層から[`columns`](#%E5%88%97%E3%81%AE%E6%95%B0%EF%BC%88columns%EF%BC%89)と[`spacing`](#%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0%EF%BC%88spacing%EF%BC%89)を引き継ぎます。また、一番上の階層のグリッドが受け取ったpropsも引き継ぎます。

:::message

入れ子のグリッドのコンテナーは、別のグリッドのコンテナーの直接の子にする必要があります。間にグリッドではない要素があると、そのグリッドのコンテナーは新しいルートのコンテナーとして始まります。

```js
<Grid container>
  <Grid container> // A nested grid container that inherits columns and spacing from above.
    <div>
      <Grid container> // A new root grid container with its own variables scope.
```

:::

### スペーシングの引き継ぎ（Inheriting spacing）

入れ子のグリッドのコンテナーは、そのインスタンスに`spacing` propを指定しない限り、親から行と列の間隔を引き継ぎます。

デモ「NestedGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#inheriting-spacing)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-1sumcx6"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-12 MuiGrid-grid-md-5 MuiGrid-grid-lg-4 css-1b7plnr"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Email subscribe section</div></div><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-grid-xs-12 MuiGrid-grid-md-7 MuiGrid-grid-lg-8 MuiGrid-spacing-xs-4 css-1719mgs"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-lg-3 css-1r1vyx0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiBox-root css-9flgt5" id="category-a">Category A</div><ul class="MuiBox-root css-1c76neq" aria-labelledby="category-a"><li>Link 1.1</li><li>Link 1.2</li><li>Link 1.3</li></ul></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-lg-3 css-1r1vyx0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiBox-root css-9flgt5" id="category-b">Category B</div><ul class="MuiBox-root css-1c76neq" aria-labelledby="category-b"><li>Link 2.1</li><li>Link 2.2</li><li>Link 2.3</li></ul></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-lg-3 css-1r1vyx0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiBox-root css-9flgt5" id="category-c">Category C</div><ul class="MuiBox-root css-1c76neq" aria-labelledby="category-c"><li>Link 3.1</li><li>Link 3.2</li><li>Link 3.3</li></ul></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-lg-3 css-1r1vyx0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiBox-root css-9flgt5" id="category-d">Category D</div><ul class="MuiBox-root css-1c76neq" aria-labelledby="category-d"><li>Link 4.1</li><li>Link 4.2</li><li>Link 4.3</li></ul></div></div></div><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-grid-xs-12 css-1r8e1wc"><div class="MuiGrid-root MuiGrid-direction-xs-row css-18bpmw8"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">© Copyright</div></div><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row css-1nqwq48"><div class="MuiGrid-root MuiGrid-direction-xs-row css-1n5khr6"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Link A</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row css-1n5khr6"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Link B</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row css-1n5khr6"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Link C</div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1sumcx6{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1sumcx6 > *{--Grid-parent-columns:12}.css-1sumcx6 > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.css-1719mgs{--Grid-columnSpacing:calc(4 * var(--mui-spacing));--Grid-rowSpacing:calc(4 * var(--mui-spacing));flex-grow:0;flex-basis:auto;width:calc(100% * 12 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 12) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1719mgs > *{--Grid-parent-columnSpacing:calc(4 * var(--mui-spacing))}.css-1r8e1wc{flex-grow:0;flex-basis:auto;width:calc(100% * 12 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 12) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:space-between;align-items:center;font-size:12px}.css-1nqwq48{--Grid-columnSpacing:var(--mui-spacing);flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1nqwq48 > *{--Grid-parent-columnSpacing:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-1b7plnr{flex-grow:0;flex-basis:auto;width:calc(100% * 12 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 12) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}@media (min-width:900px){.css-1b7plnr{flex-grow:0;flex-basis:auto;width:calc(100% * 5 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 5) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:1200px){.css-1b7plnr{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}@media (min-width:900px){.css-1719mgs{flex-grow:0;flex-basis:auto;width:calc(100% * 7 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 7) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:1200px){.css-1719mgs{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}.css-1r1vyx0{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}@media (min-width:1200px){.css-1r1vyx0{flex-grow:0;flex-basis:auto;width:calc(100% * 3 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 3) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}.css-9flgt5{font-size:12px;text-transform:uppercase}.css-1c76neq{padding-left:calc(2 * var(--mui-spacing))}@media (min-width:0px){.css-1r8e1wc{flex-direction:column}}@media (min-width:600px){.css-1r8e1wc{flex-direction:row}}.css-18bpmw8{min-width:0;box-sizing:border-box}@media (min-width:0px){.css-18bpmw8{order:2}}@media (min-width:600px){.css-18bpmw8{order:1}}@media (min-width:0px){.css-1nqwq48{order:1}}@media (min-width:600px){.css-1nqwq48{order:2}}.css-1n5khr6{min-width:0;box-sizing:border-box}</style>
```

:::details NestedGrid.tsx（コード、114行）
```tsx:NestedGrid.tsx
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

export default function NestedGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Item>Email subscribe section</Item>
        </Grid>
        <Grid container spacing={4} size={{ xs: 12, md: 7, lg: 8 }}>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-a"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category A
              </Box>
              <Box component="ul" aria-labelledby="category-a" sx={{ pl: 2 }}>
                <li>Link 1.1</li>
                <li>Link 1.2</li>
                <li>Link 1.3</li>
              </Box>
            </Item>
          </Grid>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-b"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category B
              </Box>
              <Box component="ul" aria-labelledby="category-b" sx={{ pl: 2 }}>
                <li>Link 2.1</li>
                <li>Link 2.2</li>
                <li>Link 2.3</li>
              </Box>
            </Item>
          </Grid>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-c"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category C
              </Box>
              <Box component="ul" aria-labelledby="category-c" sx={{ pl: 2 }}>
                <li>Link 3.1</li>
                <li>Link 3.2</li>
                <li>Link 3.3</li>
              </Box>
            </Item>
          </Grid>
          <Grid size={{ xs: 6, lg: 3 }}>
            <Item>
              <Box
                id="category-d"
                sx={{ fontSize: '12px', textTransform: 'uppercase' }}
              >
                Category D
              </Box>
              <Box component="ul" aria-labelledby="category-d" sx={{ pl: 2 }}>
                <li>Link 4.1</li>
                <li>Link 4.2</li>
                <li>Link 4.3</li>
              </Box>
            </Item>
          </Grid>
        </Grid>
        <Grid
          container
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: { xs: 'column', sm: 'row' },
            fontSize: '12px',
          }}
          size={12}
        >
          <Grid sx={{ order: { xs: 2, sm: 1 } }}>
            <Item>© Copyright</Item>
          </Grid>
          <Grid container columnSpacing={1} sx={{ order: { xs: 1, sm: 2 } }}>
            <Grid>
              <Item>Link A</Item>
            </Grid>
            <Grid>
              <Item>Link B</Item>
            </Grid>
            <Grid>
              <Item>Link C</Item>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

### 列の数の引き継ぎ（Inheriting columns）

入れ子のグリッドのコンテナーは、そのインスタンスに`columns` propを指定しない限り、親から列の数を引き継ぎます。

デモ「NestedGridColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#inheriting-columns)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-18ftdhv"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=8/24</div></div><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-grid-xs-16 css-u4zfma"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-12 css-j5005a"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">nested size=12/24</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-12 css-j5005a"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">nested size=12/24</div></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=8/24</div></div><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-grid-xs-16 css-1fhhyw2"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">nested size=6/12</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">nested size=6/12</div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-18ftdhv{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-18ftdhv > *{--Grid-parent-columns:24}.css-18ftdhv > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.css-u4zfma{flex-grow:0;flex-basis:auto;width:calc(100% * 16 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 16) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1fhhyw2{flex-grow:0;flex-basis:auto;width:calc(100% * 16 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 16) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1fhhyw2 > *{--Grid-parent-columns:12}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-21m6ca{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-j5005a{flex-grow:0;flex-basis:auto;width:calc(100% * 12 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 12) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-14wd3ve{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}</style>
```

```tsx:NestedGridColumns.tsx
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

export default function NestedGridColumns() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} columns={24}>
        <Grid size={8}>
          <Item>size=8/24</Item>
        </Grid>
        <Grid container size={16}>
          <Grid size={12}>
            <Item>nested size=12/24</Item>
          </Grid>
          <Grid size={12}>
            <Item>nested size=12/24</Item>
          </Grid>
        </Grid>
        <Grid size={8}>
          <Item>size=8/24</Item>
        </Grid>
        <Grid container columns={12} size={16}>
          <Grid size={6}>
            <Item>nested size=6/12</Item>
          </Grid>
          <Grid size={6}>
            <Item>nested size=6/12</Item>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
```

## 列の数（Columns）

次のように`columns` propを使うと、グリッドの既定の列の数（12）を変えられます。

デモ「ColumnsGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#columns)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-1put8qq"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=8</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">size=8</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1put8qq{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1put8qq > *{--Grid-parent-columns:16}.css-1put8qq > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-21m6ca{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}</style>
```

```tsx
<Grid container spacing={2} columns={16}>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
  <Grid size={8}>
    <Item>size=8</Item>
  </Grid>
</Grid>
```

:::details ColumnsGrid.tsx（コードの全体、30行）
```tsx:ColumnsGrid.tsx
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

export default function ColumnsGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} columns={16}>
        <Grid size={8}>
          <Item>size=8</Item>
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

## オフセット（Offset）

`offset` propは、アイテムをグリッドの右側へ押し出します。このpropには次の値を渡せます。

- 数値。たとえば`offset={{ md: 2 }}`は、ビューポートの大きさが`md`のブレークポイント以上のときに、アイテムを2列ぶん右へ押し出します。
- `"auto"`。アイテムをグリッドのコンテナーの右端まで押し出します。

次のデモはoffsetのpropsの使い方を示しています。

デモ「OffsetGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#offset)）

```html-embed
<div class="mui-demo"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-3 css-1xztqw8"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 MuiGrid-grid-md-2 css-1nx3mtc"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">1</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 MuiGrid-grid-md-2 css-1agndxy"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">2</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 MuiGrid-grid-md-2 css-15dh587"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">3</div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow MuiGrid-grid-md-6 css-1bmk91a"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">4</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1xztqw8{--Grid-columnSpacing:calc(3 * var(--mui-spacing));--Grid-rowSpacing:calc(3 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);flex-grow:1}.css-1xztqw8 > *{--Grid-parent-columns:12}.css-1xztqw8 > *{--Grid-parent-columnSpacing:calc(3 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1nx3mtc{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box;margin-left:calc(100% * 3 / var(--Grid-parent-columns) + var(--Grid-parent-columnSpacing) * 3 / var(--Grid-parent-columns))}@media (min-width:900px){.css-1nx3mtc{flex-grow:0;flex-basis:auto;width:calc(100% * 2 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 2) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:900px){.css-1nx3mtc{margin-left:0px}}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-1agndxy{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}@media (min-width:900px){.css-1agndxy{flex-grow:0;flex-basis:auto;width:calc(100% * 2 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 2) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:900px){.css-1agndxy{margin-left:auto}}.css-15dh587{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box;margin-left:calc(100% * 4 / var(--Grid-parent-columns) + var(--Grid-parent-columnSpacing) * 4 / var(--Grid-parent-columns))}@media (min-width:900px){.css-15dh587{flex-grow:0;flex-basis:auto;width:calc(100% * 2 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 2) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:900px){.css-15dh587{margin-left:0px}}.css-1bmk91a{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}@media (min-width:900px){.css-1bmk91a{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)))}}@media (min-width:900px){.css-1bmk91a{margin-left:calc(100% * 2 / var(--Grid-parent-columns) + var(--Grid-parent-columnSpacing) * 2 / var(--Grid-parent-columns))}}</style>
```

```tsx
<Grid container spacing={3} sx={{ flexGrow: 1 }}>
  <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
    <Item>1</Item>
  </Grid>
  <Grid size={{ xs: 4, md: 2 }} offset={{ md: 'auto' }}>
    <Item>2</Item>
  </Grid>
  <Grid size={{ xs: 4, md: 2 }} offset={{ xs: 4, md: 0 }}>
    <Item>3</Item>
  </Grid>
  <Grid size={{ xs: 'grow', md: 6 }} offset={{ md: 2 }}>
    <Item>4</Item>
  </Grid>
</Grid>
```

:::details OffsetGrid.tsx（コードの全体、33行）
```tsx:OffsetGrid.tsx
import { styled } from '@mui/material/styles';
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

export default function OffsetGrid() {
  return (
    <Grid container spacing={3} sx={{ flexGrow: 1 }}>
      <Grid size={{ xs: 6, md: 2 }} offset={{ xs: 3, md: 0 }}>
        <Item>1</Item>
      </Grid>
      <Grid size={{ xs: 4, md: 2 }} offset={{ md: 'auto' }}>
        <Item>2</Item>
      </Grid>
      <Grid size={{ xs: 4, md: 2 }} offset={{ xs: 4, md: 0 }}>
        <Item>3</Item>
      </Grid>
      <Grid size={{ xs: 'grow', md: 6 }} offset={{ md: 2 }}>
        <Item>4</Item>
      </Grid>
    </Grid>
  );
}
```
:::

## 独自のブレークポイント（Custom breakpoints）

テーマに独自のブレークポイントを指定すると、その名前をレスポンシブな値の中で、グリッドのアイテムのpropsとして使えます。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';

function Demo() {
  return (
    <ThemeProvider
      theme={createTheme({
        breakpoints: {
          values: {
            laptop: 1024,
            tablet: 640,
            mobile: 0,
            desktop: 1280,
          },
        },
      })}
    >
      <Grid container spacing={{ mobile: 1, tablet: 2, laptop: 3 }}>
        {Array.from(Array(4)).map((_, index) => (
          <Grid key={index} size={{ mobile: 6, tablet: 4, laptop: 3 }}>
            <div>{index + 1}</div>
          </Grid>
        ))}
      </Grid>
    </ThemeProvider>
  );
}
```

:::message
独自のブレークポイントは、すべての[レスポンシブな値](#%E3%83%AC%E3%82%B9%E3%83%9D%E3%83%B3%E3%82%B7%E3%83%96%E3%81%AA%E5%80%A4%EF%BC%88responsive-values%EF%BC%89)に影響します。
:::

### TypeScript

テーマのブレークポイントのインターフェースに、モジュールの拡張を設定する必要があります。

```ts
declare module '@mui/system' {
  interface BreakpointOverrides {
    // Your custom breakpoints
    laptop: true;
    tablet: true;
    mobile: true;
    desktop: true;
    // Remove default breakpoints
    xs: false;
    sm: false;
    md: false;
    lg: false;
    xl: false;
  }
}
```

## カスタマイズ（Customization）

### 中央に置いた要素（Centered elements）

グリッドのアイテムの内容を中央に置くには、そのアイテムに直接`display="flex"`を指定します。次に、下のように`justifyContent`と`alignItems`の片方または両方で、内容の位置を調整します。

デモ「CenteredElementGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#centered-elements)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-7xc0gd"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1f41b"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row css-1r019cs"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1f41b"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-7xc0gd{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);min-height:160px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-1f41b{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box;display:flex;justify-content:center;align-items:center}.css-1dqisx{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none}.css-45do71{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.css-1r019cs{min-width:0;box-sizing:border-box;display:flex;justify-content:center;align-items:center}</style>
```

```tsx:CenteredElementGrid.tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

export default function CenteredElementGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} sx={{ minHeight: 160 }}>
        <Grid
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          size="grow"
        >
          <Avatar src="/static/images/avatar/1.jpg" />
        </Grid>
        <Grid
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          <Avatar src="/static/images/avatar/2.jpg" />
        </Grid>
        <Grid
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          size="grow"
        >
          <Avatar src="/static/images/avatar/3.jpg" />
        </Grid>
      </Grid>
    </Box>
  );
}
```

:::message alert
この場合、`container` propを使ってもうまくいきません。グリッドのコンテナーは、グリッドのアイテムを包むためだけに作られているからです。ほかの要素は包めません。
:::

### すべての辺の枠線（Full border）

デモ「FullBorderedGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#full-border)）

```tsx:FullBorderedGrid.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

export default function FullBorderedGrid() {
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Grid
        container
        sx={{
          '--Grid-borderWidth': '1px',
          borderTop: 'var(--Grid-borderWidth) solid',
          borderLeft: 'var(--Grid-borderWidth) solid',
          borderColor: 'divider',
          '& > div': {
            borderRight: 'var(--Grid-borderWidth) solid',
            borderBottom: 'var(--Grid-borderWidth) solid',
            borderColor: 'divider',
          },
        }}
      >
        {[...Array(6)].map((_, index) => (
          <Grid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
            sx={{ minHeight: 160 }}
          />
        ))}
      </Grid>
    </Box>
  );
}
```

### 半分の枠線（Half border）

デモ「HalfBorderedGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#half-border)）

```tsx:HalfBorderedGrid.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

export default function HalfBorderedGrid() {
  const colWidth = { xs: 12, sm: 6, md: 4, lg: 3 } as const;
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Grid
        container
        sx={(theme) => ({
          '--Grid-borderWidth': '1px',
          borderTop: 'var(--Grid-borderWidth) solid',
          borderColor: 'divider',
          '& > div': {
            borderRight: 'var(--Grid-borderWidth) solid',
            borderBottom: 'var(--Grid-borderWidth) solid',
            borderColor: 'divider',
            ...(Object.keys(colWidth) as Array<keyof typeof colWidth>).reduce(
              (result, key) => ({
                ...result,
                [`&:nth-of-type(${12 / colWidth[key]}n)`]: {
                  [theme.breakpoints.only(key)]: {
                    borderRight: 'none',
                  },
                },
              }),
              {},
            ),
          },
        })}
      >
        {[...Array(6)].map((_, index) => (
          <Grid key={index} size={colWidth} sx={{ minHeight: 160 }} />
        ))}
      </Grid>
    </Box>
  );
}
```

## 制限（Limitations）

### 列の方向（Column direction）

`direction="column"`や`direction="column-reverse"`の使用には対応していません。Gridコンポーネントは、レイアウトを行ではなく列に分けるために作られています。レイアウトの要素を縦に積むために、Gridコンポーネントを単独で使わないでください。代わりに、下のようにGridの中で[Stackコンポーネント](#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)を使って縦のレイアウトを作ります。

デモ「ColumnLayoutInsideGrid」（[公式サイトで動きを見る](https://mui.com/material-ui/react-grid/#column-direction)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-1sumcx6"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><div class="MuiStack-root css-npyunk"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Column 1 - Row 1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Column 1 - Row 2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Column 1 - Row 3</div></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1p0yjhf" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Column 2</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1sumcx6{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.css-1sumcx6 > *{--Grid-parent-columns:12}.css-1sumcx6 > *{--Grid-parent-columnSpacing:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-fiq9q0{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-21m6ca{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-1p0yjhf{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary);height:100%;box-sizing:border-box}*:where([data-theme="dark"]) .css-1p0yjhf{background-color:#1A2027}</style>
```

```tsx
<Grid container spacing={2}>
  <Grid size={4}>
    <Stack spacing={2}>
      <Item>Column 1 - Row 1</Item>
      <Item>Column 1 - Row 2</Item>
      <Item>Column 1 - Row 3</Item>
    </Stack>
  </Grid>
  <Grid size={8}>
    <Item sx={{ height: '100%', boxSizing: 'border-box' }}>Column 2</Item>
  </Grid>
</Grid>
```

:::details ColumnLayoutInsideGrid.tsx（コードの全体、35行）
```tsx:ColumnLayoutInsideGrid.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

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

export default function ColumnLayoutInsideGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={4}>
          <Stack spacing={2}>
            <Item>Column 1 - Row 1</Item>
            <Item>Column 1 - Row 2</Item>
            <Item>Column 1 - Row 3</Item>
          </Stack>
        </Grid>
        <Grid size={8}>
          <Item sx={{ height: '100%', boxSizing: 'border-box' }}>Column 2</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

# スタック（Stack）

Stackは、要素を縦または横に並べるためのコンテナーのコンポーネントです。

## はじめに（Introduction）

Stackコンポーネントは、直接の子要素を縦または横の軸に沿って並べ、子要素の間には任意で間隔や区切り線を入れられます。

:::message
Stackは1次元のレイアウトに向いています。縦と横の両方に並べたいときは、Gridのほうが適しています。
:::

:::message
【この本の注釈】このページの要点
- Stackは子要素を1つの軸に沿って並べ、2次元のレイアウトにはGridを使います
- 間隔は`spacing`、並べる向きは`direction`、区切りは`divider`で決めます
- `direction`と`spacing`は、ブレークポイントごとに値を変えられます
- `useFlexGap`を有効にすると、間隔の実装がflexboxの`gap`になり、子要素のマージンの制約が無くなります
:::

## 基本（Basics）

```jsx
import Stack from '@mui/material/Stack';
```

Stackコンポーネントは汎用のコンテナーとして働き、並べたい要素を包みます。

子要素の間の間隔は、`spacing`のpropで決めます。間隔の値には、小数を含む任意の数か、文字列を使えます。（このpropは、[`theme.spacing()`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0%EF%BC%88spacing%EF%BC%89)のヘルパーでCSSのプロパティに変換されます。）

デモ「BasicStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#basics)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiStack-root css-npyunk"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 3</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}</style>
```

```tsx
<Stack spacing={2}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details BasicStack.tsx（コードの全体、27行）
```tsx:BasicStack.tsx
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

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

export default function BasicStack() {
  return (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={2}>
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </Box>
  );
}
```
:::

### StackとGrid（Stack vs. Grid）

`Stack`は1次元のレイアウトを扱い、[Grid](#%E3%82%B0%E3%83%AA%E3%83%83%E3%83%89%EF%BC%88grid%EF%BC%89)は2次元のレイアウトを扱います。既定の向きは`column`で、子要素を縦に積み重ねます。

## 向き（Direction）

既定では、Stackは項目を縦の列に並べます。項目を横の行に並べるには、`direction`のpropを使います。

デモ「DirectionStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#direction)）

```html-embed
<div class="mui-demo"><div><div class="MuiStack-root css-4rwrqm"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 3</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}</style>
```

```tsx
<Stack direction="row" spacing={2}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details DirectionStack.tsx（コードの全体、26行）
```tsx:DirectionStack.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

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

export default function DirectionStack() {
  return (
    <div>
      <Stack direction="row" spacing={2}>
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </div>
  );
}
```
:::

## 区切り線（Dividers）

各子要素の間に要素を入れるには、`divider`のpropを使います。次のように、[Divider](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-data-display#%E5%8C%BA%E5%88%87%E3%82%8A%E7%B7%9A%EF%BC%88divider%EF%BC%89)コンポーネントと組み合わせると特によく合います。

デモ「DividerStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#dividers)）

```html-embed
<div class="mui-demo"><div><div class="MuiStack-root css-4rwrqm"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 1</div><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-vertical MuiDivider-flexItem css-1gui2bd" role="separator" aria-orientation="vertical"></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 2</div><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-vertical MuiDivider-flexItem css-1gui2bd" role="separator" aria-orientation="vertical"></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 3</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}.css-1gui2bd{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}</style>
```

```tsx
<Stack
  direction="row"
  divider={<Divider orientation="vertical" flexItem />}
  spacing={2}
>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details DividerStack.tsx（コードの全体、31行）
```tsx:DividerStack.tsx
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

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

export default function DividerStack() {
  return (
    <div>
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem />}
        spacing={2}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </div>
  );
}
```
:::

## レスポンシブな値（Responsive values）

`direction`や`spacing`の値を、いまのブレークポイントに応じて切り替えられます。

デモ「ResponsiveStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#responsive-values)）

```html-embed
<div class="mui-demo"><div><div class="MuiStack-root css-2cf522"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-3x05j" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 3</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-2cf522{display:flex;flex-direction:column}@media (min-width:0px){.css-2cf522{flex-direction:column}.css-2cf522>:not(style):not(style){margin:0}.css-2cf522>:not(style)~:not(style){margin-top:var(--mui-spacing)}}@media (min-width:600px){.css-2cf522{flex-direction:row}.css-2cf522>:not(style):not(style){margin:0}.css-2cf522>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}}@media (min-width:900px){.css-2cf522>:not(style):not(style){margin:0}.css-2cf522>:not(style)~:not(style){margin-left:calc(4 * var(--mui-spacing))}}.css-3x05j{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary)}*:where([data-theme="dark"]) .css-3x05j{background-color:#1A2027}</style>
```

```tsx
<Stack
  direction={{ xs: 'column', sm: 'row' }}
  spacing={{ xs: 1, sm: 2, md: 4 }}
>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</Stack>
```

:::details ResponsiveStack.tsx（コードの全体、29行）
```tsx:ResponsiveStack.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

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

export default function ResponsiveStack() {
  return (
    <div>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1, sm: 2, md: 4 }}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
      </Stack>
    </div>
  );
}
```
:::

## flexboxのgap（Flexbox gap）

間隔の実装に[flexboxの`gap`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)を使うには、`useFlexGap`のpropをtrueにします。

これにより、CSSの入れ子のセレクターを使う既定の実装にある[既知の制約](#%E5%88%B6%E7%B4%84%EF%BC%88limitations%EF%BC%89)が無くなります。ただし、CSSのflexboxのgapは、一部のブラウザーでは十分に対応されていません。

使う前に、[対応している割合](https://caniuse.com/?search=flex%20gap)を確かめることを勧めます。

デモ「FlexboxGapStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#flexbox-gap)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1domaf0"><div class="MuiStack-root css-1qc60te"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1c929gq" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1c929gq" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Item 2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1c929gq" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Long content</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1domaf0{width:200px}.css-1qc60te{display:flex;flex-direction:row;flex-wrap:wrap}@media (min-width:0px){.css-1qc60te{gap:var(--mui-spacing)}}@media (min-width:600px){.css-1qc60te{gap:calc(2 * var(--mui-spacing))}}.css-1c929gq{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary);flex-grow:1}*:where([data-theme="dark"]) .css-1c929gq{background-color:#1A2027}</style>
```

```tsx
<Stack
  spacing={{ xs: 1, sm: 2 }}
  direction="row"
  useFlexGap
  sx={{ flexWrap: 'wrap' }}
>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Long content</Item>
</Stack>
```

:::details FlexboxGapStack.tsx（コードの全体、33行）
```tsx:FlexboxGapStack.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  flexGrow: 1,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FlexboxGapStack() {
  return (
    <Box sx={{ width: 200 }}>
      <Stack
        spacing={{ xs: 1, sm: 2 }}
        direction="row"
        useFlexGap
        sx={{ flexWrap: 'wrap' }}
      >
        <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Long content</Item>
      </Stack>
    </Box>
  );
}
```
:::

すべてのStackにこのpropを設定するには、既定のpropsを持つテーマを作ります。

```js
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';

const theme = createTheme({
  components: {
    MuiStack: {
      defaultProps: {
        useFlexGap: true,
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Stack>…</Stack> {/* uses flexbox gap by default */}
    </ThemeProvider>
  );
}
```

## 操作できるデモ（Interactive demo）

次のデモでは、設定を変えたときの見た目の違いを確かめられます。

デモ「InteractiveStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#interactive-demo)）

コードは202行あるので載せていません。[InteractiveStack.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/stack/InteractiveStack.tsx)

## カスタマイズ（Customization）

[`sx`のprop](https://mui.com/system/getting-started/the-sx-prop/)を使うと、どのStackでもすばやくカスタマイズできます。`sx`はCSSを拡張したもので、MUI Systemのパッケージが公開するすべてのスタイルの関数と、テーマを参照するプロパティを使えます。このpropで項目を中央に揃える例を次に示します。

```jsx
<Stack sx={{ alignItems: 'center' }} />
```

## 制約（Limitations）

### 子要素のマージン（Margin on the children）

既定では、子要素のマージンを変えることには対応していません。

たとえば、次の`Button`コンポーネントの上のマージンは無視されます。

```jsx
<Stack>
  <Button sx={{ marginTop: '30px' }}>...</Button>
</Stack>
```

:::message
この制約を避けるには、[`useFlexGap`](#flexbox%E3%81%AEgap%EF%BC%88flexbox-gap%EF%BC%89)のpropをtrueにして、CSSのflexboxのgapを使う実装に切り替えます。

この制約について詳しくは、この[RFC](https://github.com/mui/material-ui/issues/33754)を参照してください。
:::

### white-space: nowrap

flexの項目の初期値は`min-width: auto`です。このため、子要素が`white-space: nowrap;`を使うと、位置が食い違います。次のコードで問題を再現できます。

```jsx
<Stack direction="row">
  <Typography noWrap>
```

項目をコンテナーの中に収めるには、`min-width: 0`を設定します。

```jsx
<Stack direction="row" sx={{ minWidth: 0 }}>
  <Typography noWrap>
```

デモ「ZeroWidthStack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stack/#white-space-nowrap)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-lzb7ww"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1tlnjel" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiStack-root css-6nandl"><div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-nbjv8m">W</div><p class="MuiTypography-root MuiTypography-body1 MuiTypography-noWrap css-ky738l">Truncation should be conditionally applicable on this long line of text
 as this is a much longer line than what the container can support.</p></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1tlnjel" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiStack-root css-6nandl"><div class="MuiStack-root css-j7qwjs"><div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-nbjv8m">W</div></div><div class="MuiStack-root css-1wi9cm3"><p class="MuiTypography-root MuiTypography-body1 MuiTypography-noWrap css-ky738l">Truncation should be conditionally applicable on this long line of text
 as this is a much longer line than what the container can support.</p></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600, #757575);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-lzb7ww{flex-grow:1;overflow:hidden;padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}.css-1tlnjel{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:var(--mui-spacing);text-align:center;color:var(--mui-palette-text-secondary);max-width:400px;margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing);margin-left:auto;margin-right:auto;padding:calc(2 * var(--mui-spacing))}*:where([data-theme="dark"]) .css-1tlnjel{background-color:#1A2027}.css-6nandl{display:flex;flex-direction:row;align-items:center}.css-6nandl>:not(style):not(style){margin:0}.css-6nandl>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-nbjv8m{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}@media (forced-colors: active){.css-nbjv8m{box-sizing:border-box;border:1px solid ButtonBorder}}.css-ky738l{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.css-j7qwjs{display:flex;flex-direction:column}.css-1wi9cm3{display:flex;flex-direction:column;min-width:0}</style>
```

```tsx
<Item sx={{ my: 1, mx: 'auto', p: 2 }}>
  <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
    <Avatar>W</Avatar>
    <Typography noWrap>{message}</Typography>
  </Stack>
</Item>
<Item sx={{ my: 1, mx: 'auto', p: 2 }}>
  <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
    <Stack>
      <Avatar>W</Avatar>
    </Stack>
    <Stack sx={{ minWidth: 0 }}>
      <Typography noWrap>{message}</Typography>
    </Stack>
  </Stack>
</Item>
```

:::details ZeroWidthStack.tsx（コードの全体、44行）
```tsx:ZeroWidthStack.tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  maxWidth: 400,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

const message = `Truncation should be conditionally applicable on this long line of text
 as this is a much longer line than what the container can support.`;

export default function ZeroWidthStack() {
  return (
    <Box sx={{ flexGrow: 1, overflow: 'hidden', px: 3 }}>
      <Item sx={{ my: 1, mx: 'auto', p: 2 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Avatar>W</Avatar>
          <Typography noWrap>{message}</Typography>
        </Stack>
      </Item>
      <Item sx={{ my: 1, mx: 'auto', p: 2 }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
          <Stack>
            <Avatar>W</Avatar>
          </Stack>
          <Stack sx={{ minWidth: 0 }}>
            <Typography noWrap>{message}</Typography>
          </Stack>
        </Stack>
      </Item>
    </Box>
  );
}
```
:::

## 構造（Anatomy）

Stackコンポーネントは、ルートの`<div>`要素1つでできています。

```html
<div class="MuiStack-root">
  <!-- Stack contents -->
</div>
```

# APIリファレンス

## Box API

ReactのBoxコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Box](#%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88box%EF%BC%89)
- [Menubar](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-menus#%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%90%E3%83%BC%EF%BC%88menubar%EF%BC%89)

### インポート（Import）
```jsx
import Box from '@mui/material/Box';
// or
import { Box } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBox-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Box/Box.js)を見ることを検討してください。

## Container API

ReactのContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Container](#%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%83%BC%EF%BC%88container%EF%BC%89)

### インポート（Import）
```jsx
import Container from '@mui/material/Container';
// or
import { Container } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| fixed | bool | false | 最大幅を、現在のブレークポイントの最小幅に合わせます。完全に流動的なビューポートに合わせるのではなく、決まったサイズの組み合わせに向けてデザインしたい場合に役立ちます。既定では流動的です。 |
| maxWidth | 'xs'\| 'sm'\| 'md'\| 'lg'\| 'xl'\| false\| string | 'lg' | コンテナの最大幅（max-width）を決めます。コンテナの幅は画面のサイズに応じて広がります。maxWidthを無効にするにはfalseにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiContainer`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiContainer-disableGutters | disableGutters | disableGutters={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-fixed | fixed | fixed={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthLg | maxWidthLg | maxWidth="lg"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthMd | maxWidthMd | maxWidth="md"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthSm | maxWidthSm | maxWidth="sm"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthXl | maxWidthXl | maxWidth="xl"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-maxWidthXs | maxWidthXs | maxWidth="xs"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiContainer-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Container/Container.js)を見ることを検討してください。

## Grid API

ReactのGridコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Grid](#%E3%82%B0%E3%83%AA%E3%83%83%E3%83%89%EF%BC%88grid%EF%BC%89)

### インポート（Import）
```jsx
import Grid from '@mui/material/Grid';
// or
import { Grid } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| columns | Array<number>\| number\| object | 12 | 列の数です。 |
| columnSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の水平方向の間隔を定めます。spacing propの値を上書きします。 |
| container | bool | false | trueの場合、コンポーネントはflexの「container」として振る舞います。「item」は「container」で囲んでください。 |
| direction | 'row-reverse'\| 'row'\| Array<'row-reverse'\| 'row'>\| object | 'row' | コンテナのflex-directionのスタイルのプロパティを定めます。⚠️ 使えるのはrowとrow-reverseだけです。columnとcolumn-reverseは使えません。Gridコンポーネントは、レイアウトを行ではなく「列」に分割するためのものだからです。縦のレイアウトにはStackを使ってください。 |
| offset | string\| number\| Array<string\| number>\| object | \- | itemタイプのコンポーネントのオフセットの値を定めます。 |
| rowSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の垂直方向の間隔を定めます。spacing propの値を上書きします。 |
| size | string\| bool\| number\| Array<string\| bool\| number>\| object | \- | itemタイプのコンポーネントの大きさを定めます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | itemタイプのコンポーネントの間の間隔を定めます。containerタイプのコンポーネントでのみ使えます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| wrap | 'nowrap'\| 'wrap-reverse'\| 'wrap' | 'wrap' | flex-wrapのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiGrid`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiGrid-container | container | container={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiGrid-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Grid/Grid.tsx)を見ることを検討してください。

## PigmentContainer API

ReactのPigmentContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Container](#%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%83%BC%EF%BC%88container%EF%BC%89)

### インポート（Import）
```jsx
import PigmentContainer from '@mui/material/PigmentContainer';
// or
import { PigmentContainer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#pigmentcontainer-api)を参照してください。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| fixed | bool | false | 最大幅を、現在のブレークポイントの最小幅に合わせます。完全に流動的なビューポートに合わせるのではなく、決まったサイズの組み合わせに向けてデザインしたい場合に役立ちます。既定では流動的です。 |
| maxWidth | 'lg'\| 'md'\| 'sm'\| 'xl'\| 'xs'\| false | 'lg' | コンテナの最大幅（max-width）を決めます。コンテナの幅は画面のサイズに応じて広がります。maxWidthを無効にするにはfalseにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentContainer/PigmentContainer.tsx)を見ることを検討してください。

## PigmentGrid API

ReactのPigmentGridコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Grid](#%E3%82%B0%E3%83%AA%E3%83%83%E3%83%89%EF%BC%88grid%EF%BC%89)

### インポート（Import）
```jsx
import PigmentGrid from '@mui/material/PigmentGrid';
// or
import { PigmentGrid } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| columns | Array<number>\| number\| object | 12 | 列の数です。 |
| columnSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の水平方向の間隔を定めます。spacing propの値を上書きします。 |
| container | bool | false | trueの場合、コンポーネントはflexの「container」として振る舞います。「item」は「container」で囲んでください。 |
| direction | 'row'\| 'row-reverse'\| Array<'row'\| 'row-reverse'>\| object | 'row' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| offset | Array<number>\| number\| object | \- | グリッドのオフセットを定めます。 |
| rowSpacing | Array<number\| string>\| number\| object\| string | \- | itemタイプのコンポーネントの間の垂直方向の間隔を定めます。spacing propの値を上書きします。 |
| size | Array<number>\| number\| object | \- | グリッドの列の数を定めます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | itemタイプのコンポーネントの間の間隔を定めます。containerタイプのコンポーネントでのみ使えます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| wrap | 'nowrap'\| 'wrap-reverse'\| 'wrap' | 'wrap' | flex-wrapのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentGrid/PigmentGrid.tsx)を見ることを検討してください。

## PigmentStack API

ReactのPigmentStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)

### インポート（Import）
```jsx
import PigmentStack from '@mui/material/PigmentStack';
// or
import { PigmentStack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| { lg?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', md?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', sm?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xl?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row', xs?: 'column-reverse'\| 'column'\| 'row-reverse'\| 'row' } | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| { lg?: number\| string, md?: number\| string, sm?: number\| string, xl?: number\| string, xs?: number\| string }\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PigmentStack/PigmentStack.tsx)を見ることを検討してください。

## Stack API

ReactのStackコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stack](#%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF%EF%BC%88stack%EF%BC%89)

### インポート（Import）
```jsx
import Stack from '@mui/material/Stack';
// or
import { Stack } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| direction | 'column-reverse'\| 'column'\| 'row-reverse'\| 'row'\| Array<'column-reverse'\| 'column'\| 'row-reverse'\| 'row'>\| object | 'column' | flex-directionのスタイルのプロパティを定めます。すべての画面サイズに適用されます。 |
| divider | node | \- | 各子の間に要素を挟みます。 |
| spacing | Array<number\| string>\| number\| object\| string | 0 | 直下の子の間の間隔を定めます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| useFlexGap | bool | false | trueの場合、子要素にmarginを当てる代わりに、CSSのflexboxのgapを使います。CSSのgapを使うと既知の制限は無くなりますが、一部のブラウザでは完全には対応していません。このフラグを使う前に<https://caniuse.com/?search=flex%20gap>を確かめることをおすすめします。このフラグをアプリ全体で有効にするには、テーマの既定のpropsの設定に従ってください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStack`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stack/Stack.js)を見ることを検討してください。
