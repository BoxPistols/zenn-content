---
title: "部品：Alert・Snackbar（5/5）Snackbar API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Snackbar API](https://mui.com/material-ui/api/snackbar/)
- [SnackbarContent API](https://mui.com/material-ui/api/snackbar-content/)
:::

## Snackbar API

ReactのSnackbarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-alert-2#%E3%82%B9%E3%83%8A%E3%83%83%E3%82%AF%E3%83%90%E3%83%BC%EF%BC%88snackbar%EF%BC%89)

### インポート（Import）
```jsx
import Snackbar from '@mui/material/Snackbar';
// or
import { Snackbar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right', vertical: 'bottom'\| 'top' } | { vertical: 'bottom', horizontal: 'left' } | Snackbarの基準の位置です。小さい画面では、コンポーネントは使える幅いっぱいに広がり、横方向の配置は無視されます。 |
| autoHideDuration | number | null | onClose関数を自動で呼ぶまでに待つミリ秒数です。onCloseでは、open propの状態を変えてSnackbarを隠してください。この動作は、既定値のnullでは無効です。 |
| children | element | \- | SnackbarContentコンポーネントを置き換えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| disableWindowBlurListener | bool | false | trueの場合、ウィンドウにフォーカスが無くても、autoHideDurationのタイマーが切れます。 |
| key | any | \- | 親でレンダーする1つの<Snackbar/>で複数のスナックバーを続けて表示する場合は、key propを付けて、各メッセージが別々に扱われるようにしてください。たとえば<Snackbar key={message} />のように使います。そうしないと、メッセージがその場で更新され、autoHideDurationなどの機能に影響することがあります。 |
| message | node | \- | 表示するメッセージです。 |
| onClose | func\| \- | Callback fired when the component requests to be closed. Typically onClose is used to set state in the parent component, which is used to control the Snackbar open prop. The reason parameter can optionally be used to control the response to onClose, for example ignoring clickaway.Signature:function(event: React.SyntheticEvent<any> \| Event | null, reason: string) => void。eventはコールバックのイベントの発生元で、autoHideDurationが過ぎた場合はnullです。reasonは"timeout"（autoHideDurationが過ぎた）、"clickaway"、"escapeKeyDown"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| resumeHideDuration | number | \- | 利用者の操作のあと、閉じるまでに待つミリ秒数です。autoHideDuration propを指定していない場合は何もしません。autoHideDuration propを指定していてresumeHideDurationを指定していない場合は、autoHideDuration / 2ミリ秒を既定値にします。 |
| slotProps | { clickAwayListener?: func\| object, content?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { clickAwayListener?: elementType, content?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSnackbar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSnackbar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| content |  | SnackbarContent | contentスロットをレンダーするコンポーネントです。 |
| clickAwayListener |  | ClickAwayListener | clickAwayListenerスロットを描画するコンポーネントです。 |
| transition |  | Grow | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-4#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88transition-slots%EF%BC%89)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbar-anchorOriginBottomCenter | anchorOriginBottomCenter | anchorOrigin={{ 'bottom', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopCenter | anchorOriginTopCenter | anchorOrigin={{ 'top', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)を見ることを検討してください。

## SnackbarContent API

ReactのSnackbarContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-alert-2#%E3%82%B9%E3%83%8A%E3%83%83%E3%82%AF%E3%83%90%E3%83%BC%EF%BC%88snackbar%EF%BC%89)

### インポート（Import）
```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
// or
import { SnackbarContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Paper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-cards-3#paper-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| message | node | \- | 表示するメッセージです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SnackbarContentでも[Paper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-cards-3#paper-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiSnackbarContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbarContent-action | action | actionが渡された場合に、actionのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-message | message | メッセージのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SnackbarContent/SnackbarContent.js)を見ることを検討してください。
