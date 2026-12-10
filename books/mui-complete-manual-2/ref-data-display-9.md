---
title: "部品：Avatar・Badge・Chip・Divider（9/9）APIリファレンス"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので9章に分けています（これは9章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Avatar API](https://mui.com/material-ui/api/avatar/)
- [AvatarGroup API](https://mui.com/material-ui/api/avatar-group/)
- [Badge API](https://mui.com/material-ui/api/badge/)
- [Chip API](https://mui.com/material-ui/api/chip/)
- [Divider API](https://mui.com/material-ui/api/divider/)
:::

# APIリファレンス

## Avatar API

ReactのAvatarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)

### インポート（Import）
```jsx
import Avatar from '@mui/material/Avatar';
// or
import { Avatar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alt | string | \- | srcまたはsrcSetと組み合わせて、描画するimg要素にalt属性を与えるのに使います。 |
| children | node | \- | srcが設定されていない場合に、Avatarの中にアイコンや文字の要素を描画するのに使います。要素か、単なる文字列を渡せます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sizes | string | \- | img要素のsizes属性です。 |
| slotProps | { fallback?: func\| object, img?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fallback?: elementType, img?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| src | string | \- | img要素のsrc属性です。 |
| srcSet | string | \- | img要素のsrcSet属性です。レスポンシブな画像の表示にはこの属性を使います。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | アバターの形です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAvatar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| img | .MuiAvatar-img | 'img' | imgスロットを描画するコンポーネントです。 |
| fallback | .MuiAvatar-fallback | Person icon | fallbackスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatar-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-colorDefault | colorDefault | srcもsrcSetも無い場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-square | square | variant="square"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Avatar/Avatar.js)を見ることを検討してください。

## AvatarGroup API

ReactのAvatarGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)

### インポート（Import）
```jsx
import AvatarGroup from '@mui/material/AvatarGroup';
// or
import { AvatarGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 重ねて並べるアバターです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| max | number | 5 | +xの前に表示するアバターの最大数です。 |
| renderSurplus | func | \- | extraAvatarsを独自に描画する関数です。シグネチャ:function(surplus: number) => React.ReactNode。surplusは追加のアバターの数です。 |
| slotProps | { surplus?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { surplus?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| spacing | 'medium'\| 'small'\| number | 'medium' | アバターの間隔です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| total | number | children.length | アバターの総数です。追加のアバターの数を計算するのに使われます。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatarGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| surplus |  | Avatar | 表示しきれないアバターの数を示すアバターを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatarGroup-avatar | avatar | アバターの各要素に適用されるスタイルです。 |
| .MuiAvatarGroup-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AvatarGroup/AvatarGroup.js)を見ることを検討してください。

## Badge API

ReactのBadgeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)
- [Badge](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display-2#%E3%83%90%E3%83%83%E3%82%B8%EF%BC%88badge%EF%BC%89)

### インポート（Import）
```jsx
import Badge from '@mui/material/Badge';
// or
import { Badge } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| anchorOrigin | { horizontal?: 'left'\| 'right', vertical?: 'bottom'\| 'top' } | { vertical: 'top', horizontal: 'right', } | バッジの位置の基準です。 |
| badgeContent | node | \- | バッジの中に描画する内容です。 |
| children | node | \- | バッジは、このノードを基準にして付けられます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| invisible | bool | false | trueの場合、バッジを見えなくします。 |
| max | number | 99 | 表示する数の最大値です。 |
| overlap | 'circular'\| 'rectangular' | 'rectangular' | バッジが重なる、包まれた要素の形です。 |
| showZero | bool | false | badgeContentが0のときにバッジを隠すかどうかを決めます。 |
| slotProps | { badge?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { badge?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'dot'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiBadge`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiBadge-root | span | ルートをレンダーするコンポーネントです。 |
| badge | .MuiBadge-badge | span | バッジを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBadge-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomLeftCircular | anchorOriginBottomLeftCircular | anchorOrigin={{ 'bottom', 'left' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomLeftRectangular | anchorOriginBottomLeftRectangular | anchorOrigin={{ 'bottom', 'left' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRightCircular | anchorOriginBottomRightCircular | anchorOrigin={{ 'bottom', 'right' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRightRectangular | anchorOriginBottomRightRectangular | anchorOrigin={{ 'bottom', 'right' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeftCircular | anchorOriginTopLeftCircular | anchorOrigin={{ 'top', 'left' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeftRectangular | anchorOriginTopLeftRectangular | anchorOrigin={{ 'top', 'left' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRightCircular | anchorOriginTopRightCircular | anchorOrigin={{ 'top', 'right' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRightRectangular | anchorOriginTopRightRectangular | anchorOrigin={{ 'top', 'right' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorError | colorError | color="error"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorInfo | colorInfo | color="info"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorPrimary | colorPrimary | color="primary"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorSecondary | colorSecondary | color="secondary"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorSuccess | colorSuccess | color="success"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorWarning | colorWarning | color="warning"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-dot | dot | variant="dot"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-invisible | invisible | invisible={true}の場合に、バッジのspan要素に適用される状態のクラスです。 |
| .MuiBadge-overlapCircular | overlapCircular | overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-overlapRectangular | overlapRectangular | overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-standard | standard | variant="standard"の場合に、バッジのspan要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Badge/Badge.js)を見ることを検討してください。

## Chip API

ReactのChipコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Chip](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display-4#%E3%83%81%E3%83%83%E3%83%97%EF%BC%88chip%EF%BC%89)

### インポート（Import）
```jsx
import Chip from '@mui/material/Chip';
// or
import { Chip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

Chipは、連絡先のような複合的なものを小さなブロックで表します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| avatar | element | \- | 表示するAvatar要素です。 |
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| clickable | bool | \- | trueの場合、onClick propを指定していなくても、チップがクリックできる見た目になり、押すと浮き上がります。falseの場合、onClick propを指定していても、チップはクリックできる見た目になりません。たとえば、component propと組み合わせて、リンクのChipがクリックできることを示すのに使えます。注意: これは見た目を決めるだけで、onClickのイベントには影響しません。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| deleteIcon | element | \- | 既定の削除アイコンの要素を上書きします。onDeleteを指定しているときだけ表示されます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| icon | element | \- | アイコンの要素です。 |
| label | node | \- | コンポーネントの中身です。 |
| nativeButton | bool | \- | trueの場合、コンポーネントがネイティブの<button>要素になることを前提にします。省くと、独自のコンポーネントは、いまのラッパーが持つ既定のボタンの意味づけを引き継ぎます。独自のコンポーネントがネイティブの<button>になるときはtrue、ボタン以外の要素になるときはfalseにしてください。 |
| onDelete | func | \- | 削除アイコンがクリックされたときに呼ばれるコールバックです。指定すると削除アイコンが表示されます。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| skipFocusWhenDisabled | bool | false | trueの場合、無効になっているチップからフォーカスが外れるようにします。falseの場合、無効になっているチップがフォーカスを受け取れるようにします。 |
| slotProps | { label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiChip`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiChip-root | div | ルートをレンダーするコンポーネントです。 |
| label | .MuiChip-label | span | ラベルをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .MuiChip-avatar | avatar | アバターの要素に適用されるスタイルです。 |
| .MuiChip-clickable | clickable | onClickが定義されているか、clickable={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorDefault | colorDefault | color="default"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deletable | deletable | onDeleteが定義されている場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deleteIcon | deleteIcon | deleteIcon要素に適用されるスタイルです。 |
| .MuiChip-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-icon | icon | アイコンの要素に適用されるスタイルです。 |
| .MuiChip-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Chip/Chip.js)を見ることを検討してください。

## Divider API

ReactのDividerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Divider](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display-7#%E5%8C%BA%E5%88%87%E3%82%8A%E7%B7%9A%EF%BC%88divider%EF%BC%89)
- [Lists](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-lists#%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88lists%EF%BC%89)
- [Menubar](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-menus-3#%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%90%E3%83%BC%EF%BC%88menubar%EF%BC%89)

### インポート（Import）
```jsx
import Divider from '@mui/material/Divider';
// or
import { Divider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| absolute | bool | false | 要素を絶対配置にします。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| flexItem | bool | false | trueの場合、flexコンテナの中で使ったときに縦の区切り線が正しい高さになります（既定では、flexコンテナの子要素になった縦の区切り線の高さは0pxと計算されます）。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向きです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| textAlign | 'center'\| 'left'\| 'right' | 'center' | 文字の揃え方です。 |
| variant | 'fullWidth'\| 'inset'\| 'middle'\| string | 'fullWidth' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiDivider`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDivider-absolute | absolute | absolute={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-flexItem | flexItem | flexItem={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-fullWidth | fullWidth | variant="fullWidth"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-inset | inset | variant="inset"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-middle | middle | variant="middle"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-root | root | ルート要素に適用されるスタイルです。 |
| .MuiDivider-textAlignLeft | textAlignLeft | textAlign="left" orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-textAlignRight | textAlignRight | textAlign="right" orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-withChildren | withChildren | 区切り線に文字がある場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-wrapper | wrapper | orientation="horizontal"の場合に、子のspan要素に適用されるスタイルです。 |
| .MuiDivider-wrapperVertical | wrapperVertical | orientation="vertical"の場合に、子のspan要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Divider/Divider.js)を見ることを検討してください。
