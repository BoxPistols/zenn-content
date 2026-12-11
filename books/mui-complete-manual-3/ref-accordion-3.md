---
title: "部品：Accordion・App Bar（3/3）Toolbar API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Toolbar API](https://mui.com/material-ui/api/toolbar/)
:::

## Toolbar API

ReactのToolbarコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [App Bar](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-accordion#%E3%82%A2%E3%83%97%E3%83%AA%E3%83%90%E3%83%BC%EF%BC%88app-bar%EF%BC%89)

### インポート（Import）
```jsx
import Toolbar from '@mui/material/Toolbar';
// or
import { Toolbar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | Toolbarのchildrenで、ふつうはIconButton、Button、Typographyを組み合わせたものです。Toolbarはflexコンテナーなので、flexアイテムのプロパティでchildrenを配置できます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disableGutters | bool | false | trueの場合、gutterのpaddingを無効にします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'dense'\| 'regular'\| string | 'regular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiToolbar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiToolbar-dense | dense | variant="dense"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToolbar-gutters | gutters | disableGutters={true}でない場合に、ルート要素に適用されるスタイルです。 |
| .MuiToolbar-regular | regular | variant="regular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiToolbar-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Toolbar/Toolbar.js)を見ることを検討してください。
