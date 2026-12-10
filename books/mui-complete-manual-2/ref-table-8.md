---
title: "部品：Table（8/8）TablePagination API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは8章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [TablePagination API](https://mui.com/material-ui/api/table-pagination/)
- [TablePaginationActions API](https://mui.com/material-ui/api/table-pagination-actions/)
- [TableRow API](https://mui.com/material-ui/api/table-row/)
- [TableSortLabel API](https://mui.com/material-ui/api/table-sort-label/)
:::

## TablePagination API

ReactのTablePaginationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-navigation-3#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%EF%BC%88pagination%EF%BC%89)
- [Table](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TablePagination from '@mui/material/TablePagination';
// or
import { TablePagination } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`TableFooter`の中にページ送りのために置く、`TableCell`を元にしたコンポーネントです。

### Props
[TableCell](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table-7#tablecell-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | integer | \- | 行の総数です。項目の数が分からないサーバーサイドのページネーションを有効にするには、-1を渡します。 |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | integer | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | integer | \- | 1ページの行数です。-1にすると、すべての行を表示します。 |
| ActionsComponent | elementType | TablePaginationActions | アクションの表示に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| getItemAriaLabel | func\| function defaultGetAriaLabel(type) { return \`Go to ${type} page\`; }\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string) => stringtype The link or button type to format ('first' \| 'last' | 'next' | 'previous'). |
| labelDisplayedRows | func | function defaultLabelDisplayedRows({ from, to, count }) { return \`${formatNumber(from)}–${formatNumber(to)} of ${count !== -1 ? formatNumber(count) : \`more than ${formatNumber(to)}\`}\`; } | 表示している行のラベルをカスタマイズします。{ from, to, count, page }のオブジェクトを引数に呼ばれます。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| labelRowsPerPage | node | 'Rows per page:' | 1ページの行数のラベルをカスタマイズします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| onRowsPerPageChange | func | \- | 1ページの行数が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。 |
| rowsPerPageOptions | Array<number\| { label: string, value: number }> | \[10, 25, 50, 100\] | 1ページの行数を選ぶセレクトの選択肢をカスタマイズします。選択肢が2つより少ない場合、セレクトは表示されません。すべての行を表示する選択肢には、値に-1を使い、独自のラベルを付けます。 |
| showFirstButton | bool | false | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton | bool | false | trueの場合、最後のページへのボタンを表示します。 |
| slotProps | { actions?: { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object }, displayedRows?: func\| object, menuItem?: func\| object, root?: func\| object, select?: object, selectLabel?: func\| object, spacer?: func\| object, toolbar?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { actions?: { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType }, displayedRows?: elementType, menuItem?: elementType, root?: elementType, select?: elementType, selectLabel?: elementType, spacer?: elementType, toolbar?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TablePaginationでも[TableCell](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table-7#tablecell-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTablePagination`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTablePagination-root | TableCell | rootスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/table-cell/#props)を参照してください。 |
| toolbar | .MuiTablePagination-toolbar | Toolbar | toolbarスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/toolbar/#props)を参照してください。 |
| spacer | .MuiTablePagination-spacer | 'div' | spacerスロットを描画するタグです。 |
| selectLabel | .MuiTablePagination-selectLabel | 'p' | selectLabelスロットを描画するタグです。 |
| select | .MuiTablePagination-select | Select | selectスロットをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/api/select/#props)、このコンポーネントの要件を確かめてください。 |
| menuItem | .MuiTablePagination-menuItem | MenuItem | selectスロットをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/api/menu-item/#props)、このコンポーネントの要件を確かめてください。 |
| displayedRows | .MuiTablePagination-displayedRows | 'p' | displayedRowsスロットを描画するタグです。 |
| actions | .MuiTablePagination-actions |  | actionsスロットに渡すスロットです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePagination-input | input | Selectコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiTablePagination-selectIcon | selectIcon | Selectコンポーネントのiconのクラスに適用されるスタイルです。 |
| .MuiTablePagination-selectRoot | selectRoot | Selectコンポーネントのルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePagination/TablePagination.js)を見ることを検討してください。

## TablePaginationActions API

ReactのTablePaginationActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-navigation-3#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%EF%BC%88pagination%EF%BC%89)

### インポート（Import）
```jsx
import TablePaginationActions from '@mui/material/TablePaginationActions';
// or
import { TablePaginationActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | number | \- | 行の総数です。\-1は総数が分からないこと（サーバーサイドのページネーション）を表します。このとき、次のページへのボタンは有効のままで、最後のページへのボタンは無効になります。 |
| getItemAriaLabel\* | func\| \-\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string) => stringtype The link or button type to format ('first' \| 'last' | 'next' | 'previous'). |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | number | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | number | \- | 1ページの行数です。\-1は、すべての行を1ページに表示することを表します。 |
| showFirstButton\* | bool | \- | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton\* | bool | \- | trueの場合、最後のページへのボタンを表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| slotProps | { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTablePaginationActions`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| firstButton |  | IconButton | 最初のページへのボタンを描画するコンポーネントです。 |
| lastButton |  | IconButton | 最後のページへのボタンを描画するコンポーネントです。 |
| nextButton |  | IconButton | 次へのボタンを描画するコンポーネントです。 |
| previousButton |  | IconButton | 前へのボタンを描画するコンポーネントです。 |
| firstButtonIcon |  | FirstPageIcon | 最初のページへのボタンのアイコンを描画するコンポーネントです。 |
| lastButtonIcon |  | LastPageIcon | 最後のページへのボタンのアイコンを描画するコンポーネントです。 |
| nextButtonIcon |  | KeyboardArrowRight | 次へのボタンのアイコンを描画するコンポーネントです。 |
| previousButtonIcon |  | KeyboardArrowLeft | 前へのボタンのアイコンを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePaginationActions-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePaginationActions/TablePaginationActions.js)を見ることを検討してください。

## TableRow API

ReactのTableRowコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableRow from '@mui/material/TableRow';
// or
import { TableRow } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

親のmaterialの表の要素（head、bodyなど）に応じて、行の高さを自動で動的に設定します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | TableCellのような、<tr>の子要素として正しいものにしてください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| hover | bool | false | trueの場合、ホバーしたときに表の行に陰影を付けます。 |
| selected | bool | false | trueの場合、表の行に選ばれた状態の陰影を付けます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableRow`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableRow-footer | footer | テーブルがvariant="footer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableRow-head | head | テーブルがvariant="head"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableRow-hover | hover | hover={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableRow-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableRow/TableRow.js)を見ることを検討してください。

## TableSortLabel API

ReactのTableSortLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableSortLabel from '@mui/material/TableSortLabel';
// or
import { TableSortLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

列の並べ替えのために`TableCell`の中に置く、ボタンを元にしたラベルです。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | false | trueの場合、ラベルにアクティブのスタイルを当てます（並べ替えている列ではtrueにします）。 |
| children | node | \- | ラベルの内容です。矢印は自動で後ろに付きます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| direction | 'asc'\| 'desc' | 'asc' | 現在の並べ替えの向きです。 |
| hideSortIcon | bool | false | activeがfalseのときに並べ替えのアイコンを隠します。 |
| IconComponent | elementType | ArrowDownwardIcon | 使う並べ替えのアイコンです。 |
| slotProps | { icon?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { icon?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TableSortLabelでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTableSortLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTableSortLabel-root | span | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiTableSortLabel-icon | ArrowDownwardIcon | iconスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableSortLabel-directionAsc | directionAsc | direction="asc"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableSortLabel-directionDesc | directionDesc | direction="desc"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableSortLabel/TableSortLabel.js)を見ることを検討してください。
