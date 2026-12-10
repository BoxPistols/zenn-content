---
title: "部品：IconsとMaterial Icons（2/2）Font Awesome"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Icons](https://mui.com/material-ui/icons/)
- [Material Icons](https://mui.com/material-ui/material-icons/)
- [Icon API](https://mui.com/material-ui/api/icon/)
- [SvgIcon API](https://mui.com/material-ui/api/svg-icon/)
:::

### Font Awesome

[Font Awesome](https://fontawesome.com/icons)は、次のように`Icon`コンポーネントと組み合わせて使えます。

デモ「FontAwesomeIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-awesome)）

```tsx
<Icon baseClassName="fas" className="fa-plus-circle" />
<Icon baseClassName="fas" className="fa-plus-circle" color="primary" />
<Icon
  baseClassName="fas"
  className="fa-plus-circle"
  sx={{ color: green[500] }}
/>
<Icon baseClassName="fas" className="fa-plus-circle" fontSize="small" />
<Icon baseClassName="fas" className="fa-plus-circle" sx={{ fontSize: 30 }} />
```

:::details FontAwesomeIcon.tsx（コードの全体、39行）
```tsx:FontAwesomeIcon.tsx
import * as React from 'react';
import { loadCSS } from 'fg-loadcss';
import Stack from '@mui/material/Stack';
import { green } from '@mui/material/colors';
import Icon from '@mui/material/Icon';

export default function FontAwesomeIcon() {
  React.useEffect(() => {
    const href = 'https://use.fontawesome.com/releases/v5.14.0/css/all.css';
    if (document.querySelector(`link[href="${href}"]`)) {
      return undefined;
    }

    const node = loadCSS(
      href,
      // Inject before JSS
      (document.querySelector('#font-awesome-css') ||
        document.head.firstChild) as HTMLElement,
    );

    return () => {
      node.parentNode!.removeChild(node);
    };
  }, []);

  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: 'flex-end' }}>
      <Icon baseClassName="fas" className="fa-plus-circle" />
      <Icon baseClassName="fas" className="fa-plus-circle" color="primary" />
      <Icon
        baseClassName="fas"
        className="fa-plus-circle"
        sx={{ color: green[500] }}
      />
      <Icon baseClassName="fas" className="fa-plus-circle" fontSize="small" />
      <Icon baseClassName="fas" className="fa-plus-circle" sx={{ fontSize: 30 }} />
    </Stack>
  );
}
```
:::

Font Awesomeのアイコンは、Material Iconsと同じ考え方で作られてはいない点に注意してください（前の2つのデモを比べてください）。faのアイコンは、使える場所をすべて使うように余白が切り詰められています。これは、全体への上書きで調整できます。

```js
const theme = createTheme({
  components: {
    MuiIcon: {
      styleOverrides: {
        root: {
          // Match 24px = 3 * 2 + 1.125 * 16
          boxSizing: 'content-box',
          padding: 3,
          fontSize: '1.125rem',
        },
      },
    },
  },
});
```

デモ「FontAwesomeIconSize」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-awesome)）

```tsx
<ThemeProvider theme={theme}>
  <Chip icon={<MdPhone />} label="Call me" />
  <Chip icon={<Icon className="fas fa-phone-alt" />} label="Call me" />
</ThemeProvider>
```

:::details FontAwesomeIconSize.tsx（コードの全体、52行）
```tsx:FontAwesomeIconSize.tsx
import * as React from 'react';
import { loadCSS } from 'fg-loadcss';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Icon from '@mui/material/Icon';
import MdPhone from '@mui/icons-material/Phone';
import Chip from '@mui/material/Chip';

const theme = createTheme({
  colorSchemes: { light: true, dark: true },
  components: {
    MuiIcon: {
      styleOverrides: {
        root: {
          // Match 24px = 3 * 2 + 1.125 * 16
          boxSizing: 'content-box',
          padding: 3,
          fontSize: '1.125rem',
        },
      },
    },
  },
});

export default function FontAwesomeIconSize() {
  React.useEffect(() => {
    const href = 'https://use.fontawesome.com/releases/v5.14.0/css/all.css';
    if (document.querySelector(`link[href="${href}"]`)) {
      return undefined;
    }

    const node = loadCSS(
      href,
      // Inject before JSS
      (document.querySelector('#font-awesome-css') ||
        document.head.firstChild) as HTMLElement,
    );

    return () => {
      node.parentNode!.removeChild(node);
    };
  }, []);

  return (
    <Stack direction="row" spacing={2}>
      <ThemeProvider theme={theme}>
        <Chip icon={<MdPhone />} label="Call me" />
        <Chip icon={<Icon className="fas fa-phone-alt" />} label="Call me" />
      </ThemeProvider>
    </Stack>
  );
}
```
:::

## フォントとSVGのどちらを使うか（Font vs. SVGs: Which approach to use?）

どちらの方法でも問題なく動きますが、特に性能とレンダーの品質の面で、細かな違いがあります。可能な場合はSVGが推奨されます。SVGはコードの分割ができ、より多くのアイコンに対応し、より速く、よりきれいにレンダーされるからです。

詳しくは、[GitHubがフォントアイコンからSVGアイコンへ移行した理由](https://github.blog/engineering/delivering-octicons-with-svg/)を参照してください。

## アクセシビリティ（Accessibility）

アイコンはさまざまな意味のある情報を伝えられるので、必要な場面でアクセシブルにしておくことが大切です。考えるべき使い方は2つあります。

- 「装飾のアイコン」は、見た目やブランドの印象を補うためだけに使うものです。ページから取り除いても、利用者はページを理解し、使えます。
- 「意味を持つアイコン」は、飾りのためではなく、意味を伝えるために使うものです。これには、横に文字が無く、操作の部品（ボタン、フォームの要素、トグルなど）として使うアイコンが含まれます。

### 装飾のアイコン（Decorative icons）

アイコンが純粋に装飾であれば、何もする必要はありません。`aria-hidden=true`属性が付くので、アイコンは正しくアクセシブル（支援技術から見えない状態）になります。

### 意味を持つアイコン（Semantic icons）

#### 意味を持つSVGアイコン（Semantic SVG icons）

意味のある値を設定した`titleAccess` propを含めてください。`role="img"`属性と`<title>`要素が付くので、アイコンは正しくアクセシブルになります。

フォーカスできる操作の要素の場合、たとえばアイコンボタンと組み合わせて使う場合は、`aria-label` propを使えます。

```jsx
import IconButton from '@mui/material/IconButton';
import SvgIcon from '@mui/material/SvgIcon';

// ...

<IconButton aria-label="delete">
  <SvgIcon>
    <path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" />
  </SvgIcon>
</IconButton>;
```

#### 意味を持つフォントアイコン（Semantic font icons）

支援技術にだけ見える代わりの文を用意する必要があります。

```jsx
import Box from '@mui/material/Box';
import Icon from '@mui/material/Icon';
import { visuallyHidden } from '@mui/utils';

// ...

<Icon>add_circle</Icon>
<Box component="span" sx={visuallyHidden}>Create a user</Box>
```

#### 参考（Reference）

- https://www.tpgi.com/using-aria-enhance-svg-accessibility/

# Materialのアイコン（Material Icons）

公式のサイトにある、すぐに使える2,100を超えるReactのMaterial Iconsです。

:::message
【この本の注釈】このページの要点
- `@mui/icons-material`は、公式のMaterial Iconsを`SvgIcon`コンポーネントに変換したものです
- `@mui/material`とEmotionのパッケージと一緒にインストールします
- 後継のMaterial Symbolsには、いまはまだ対応していません
- このページの検索欄では、同じ意味の語でもアイコンを探せます
:::

<br/>

[@mui/icons-material](https://www.npmjs.com/package/@mui/icons-material)には、2,100を超える公式の[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)を[`SvgIcon`](#svgicon-api)コンポーネントに変換したものが入っています。このパッケージは`@mui/material`に依存しており、`@mui/material`にはEmotionのパッケージが必要です。インストールするには、次のコマンドのどれかを使います。

```bash:npm
npm install @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash:pnpm
pnpm add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash:yarn
yarn add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

すべてが正しく設定されていることを確かめる方法についての追加のドキュメントは、[インストール](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-start#%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB%EF%BC%88installation%EF%BC%89)のページを参照してください。

:::message
Googleは、Material Iconsの後継として[Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols)を提供しています。ただし、`@mui/icons-material`がいま対応しているのはIconsだけで、Symbolsにはまだ対応していません。
:::

---

## Material Iconsの検索（Search Material Icons）

下のアイコンを見て回り、必要なものを探してください。検索欄は同じ意味の語に対応しています。たとえば「hamburger」や「logout」で検索してみてください。

デモ「SearchIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/material-icons/#search-material-icons)）

コードは780行あるので載せていません。[SearchIcons.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/material-icons/SearchIcons.jsx)

# APIリファレンス

## Icon API

ReactのIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-icons#%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icons%EF%BC%89)
- [Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)

### インポート（Import）
```jsx
import Icon from '@mui/material/Icon';
// or
import { Icon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| baseClassName | string | 'material-icons' | アイコンに適用する基本のクラスです。既定は'material-icons'ですが、使っているアイコンフォントに合うほかの基本のクラス（たとえばmaterial-icons-rounded、fasなど）に変えられます。 |
| children | node | \- | アイコンフォントの合字の名前です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Icon/Icon.js)を見ることを検討してください。

## SvgIcon API

ReactのSvgIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-icons#%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icons%EF%BC%89)
- [Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)

### インポート（Import）
```jsx
import SvgIcon from '@mui/material/SvgIcon';
// or
import { SvgIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | SVG要素に渡すノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。SVG要素にcolor属性を付けるにはhtmlColor propを使えます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| htmlColor | string | \- | SVG要素にcolor属性を当てます。 |
| inheritViewBox | bool | false | trueの場合、ルートのノードが独自のコンポーネントのviewBoxを引き継ぎ、viewBox propは無視されます。独自のコンポーネントを参照し、そのコンポーネントのviewBoxをSvgIconからルートのノードに渡したいときに役立ちます。 |
| shapeRendering | string | \- | shape-rendering属性です。各値の動作は[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering)で説明されています。アイコンがぼやける問題があるときは、このpropを調べてください。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| titleAccess | string | \- | それを含む要素に、人が読める題を付けます。<https://www.w3.org/TR/SVG-access/#Equivalent> |
| viewBox | string | '0 0 24 24' | SVG要素の中で、単位の無い座標が何を意味するかを定め直せます。たとえばSVG要素の幅が500、高さが200のときにviewBox="0 0 50 20"を渡すと、SVGの中の座標は左上（0,0）から右下（50,20）までになり、1単位が10pxに相当します。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSvgIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSvgIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeMedium | fontSizeMedium | fontSize="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SvgIcon/SvgIcon.js)を見ることを検討してください。
