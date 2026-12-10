---
title: "カスタマイズ：カラーとパレット（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Color](https://mui.com/material-ui/customization/color/)
- [Palette](https://mui.com/material-ui/customization/palette/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 色（Color）

色で意味を伝えます。追加の設定なしで、Material Designのガイドラインにあるすべての色を使えます。

Material Designの[カラーシステム](https://m2.material.io/design/color/)を使うと、ブランドやスタイルに合った色のテーマを作れます。

:::message
【この本の注釈】このページの要点
- 公式の色のツールや、このページのPlaygroundで選んだ色を、`createTheme()`の`palette`にそのまま渡せます
- `main`だけを渡せば、`light`・`dark`・`contrastText`は`createTheme()`が計算します
- 2014年のMaterial Designの色は、`@mui/material/colors`から`red[500]`や`purple.A200`のように読み込めます
- Material UIが確保するコントラスト比は3:1で、WCAG 2.2のAAに合わせるには最小のコントラスト比を上げる設定が要ります
:::

## 色を選ぶ（Picking colors）

### 公式の色のツール（Official color tool）

Material Designのチームは、パレットを設定するための優れたツールも作っています。[material.io/resources/color/](https://m2.material.io/inline-tools/color/)。UIのカラーパレットを作れるほか、任意の色の組み合わせのアクセシビリティの水準を測れます。

[![Official color tool](https://mui.com/static/images/color/colorTool.png)](https://m2.material.io/inline-tools/color/)
<br />
<br />

ツールの出力は、`createTheme()`関数に渡せます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      light: '#757ce8',
      main: '#3f50b5',
      dark: '#002884',
      contrastText: '#fff',
    },
    secondary: {
      light: '#ff7961',
      main: '#f44336',
      dark: '#ba000d',
      contrastText: '#000',
    },
  },
});
```

### Playground

[material.io/design/color](https://m2.material.io/design/color/)の配色をMaterial UIのドキュメントの上で試すには、下のパレットとスライダーで色を選びます。PrimaryとSecondaryのテキストフィールドに16進数の値を入力することもできます。

デモ「ColorTool」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/color/#playground)）

コードは312行あるので載せていません。[ColorTool.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/customization/color/ColorTool.jsx)

色の見本に表示される出力は、そのまま[`createTheme()`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theming#createtheme(options%2C-...args)-%3D%3E-theme)関数に貼り付けられます（[`ThemeProvider`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theming#%E3%83%86%E3%83%BC%E3%83%9E%E3%83%97%E3%83%AD%E3%83%90%E3%82%A4%E3%83%80%E3%83%BC%EF%BC%88theme-provider%EF%BC%89)と一緒に使います）：

```jsx
import { createTheme } from '@mui/material/styles';
import { purple } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: purple[500],
    },
    secondary: {
      main: '#f44336',
    },
  },
});
```

渡す必要があるのは`main`の色だけです（`light`、`dark`、`contrastText`もカスタマイズしたい場合を除きます）。ほかの色は、[テーマのカスタマイズ](#%E3%83%91%E3%83%AC%E3%83%83%E3%83%88%EF%BC%88palette%EF%BC%89)の節で説明しているとおり、`createTheme()`が計算します。

既定のprimaryやsecondaryの色合いを使う場合は、色のオブジェクトを渡すと、`createTheme()`がmain、light、darkにMaterialの色の中から適した色合いを使います。

### コミュニティのツール（Tools by the community）

- [mui-theme-creator](https://zenoo.github.io/mui-theme-creator/)：Material UIのコンポーネントライブラリのテーマを設計し、カスタマイズするためのツールです。基本的なサイトのテンプレートが入っていて、さまざまなコンポーネントと、それらがテーマからどう影響を受けるかを確かめられます
- [MUI Theme Builder](https://petertyliu.github.io/mui-theme-builder/)：Material UIのテーマを生成し、プレビューし、編集するツールです
- [Material palette generator](https://m2.material.io/inline-tools/color/)：入力した任意の色から、パレットを生成できます。
- [MUI Theme Customizer](https://mansourcodes.github.io/mui-theme-customizer/)：Material UIのテーマを試したり生成したりしやすくするツールです。

## 2014年のMaterial Designのカラーパレット（2014 Material Design color palettes）

これらのカラーパレットは、2014年にMaterial Designが作ったもので、互いに調和するように設計された色でできています。ブランドのパレットを作るのに使えます。調和のとれたパレットを自分で生成するには、パレットの生成ツールを使います。

### 重要な用語（Important Terms）

- 「パレット」：パレットは色の集まりで、色相とその濃淡からなります。Material UIは、Material Designのガイドラインにあるすべての色を提供しています。[このカラーパレット](#%E3%82%AB%E3%83%A9%E3%83%BC%E3%83%91%E3%83%AC%E3%83%83%E3%83%88%EF%BC%88color-palette%EF%BC%89)は、互いに調和する色で設計されています。
- 「色相と濃淡（Hue & Shade）」：パレットの中の1つの色は、「red」のような色相と、「500」のような濃淡からなります。「red 50」はredの中で最も明るい濃淡（ピンクです）で、「red 900」は最も暗い濃淡です。また、ほとんどの色相には、`A`で始まる「アクセント」の濃淡があります。

### カラーパレット（Color palette）

色相（red、pinkなど）と濃淡（500、600など）を指定して、次のように色を読み込めます。

```jsx
import { red } from '@mui/material/colors';

const color = red[500];
```

デモ「Color」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/color/#color-palette)）

:::details Color.jsx（コード、131行）
```jsx:Color.jsx
import Box from '@mui/material/Box';
import { styled, useTheme } from '@mui/material/styles';
import * as colors from '@mui/material/colors';

const mainColors = [
  'Red',
  'Pink',
  'Purple',
  'Deep Purple',
  'Indigo',
  'Blue',
  'Light Blue',
  'Cyan',
  'Teal',
  'Green',
  'Light Green',
  'Lime',
  'Yellow',
  'Amber',
  'Orange',
  'Deep Orange',
  'Brown',
  'Grey',
  'Blue Grey',
];

const mainPalette = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const altPalette = ['A100', 'A200', 'A400', 'A700'];

const ColorGroup = styled('ul', { name: 'ColorGroup' })(({ theme }) => ({
  padding: 0,
  margin: theme.spacing(0, 2, 2, 0),
  flexGrow: 1,
  [theme.breakpoints.up('sm')]: {
    flexGrow: 0,
    width: '30%',
  },
}));

const ColorValue = styled('span', { name: 'ColorValue' })(({ theme }) => ({
  ...theme.typography.caption,
  color: 'inherit',
  fontWeight: 'inherit',
}));

const ColorBlock = styled('li', { name: 'ColorBlock' })(
  ({ theme }) => theme.typography.body2,
);

function getColorBlock(theme, colorName, colorValue, colorTitle) {
  const bgColor = colors[colorName][colorValue];
  const fgColor = theme.palette.getContrastText(bgColor);

  let blockTitle;
  if (colorTitle) {
    blockTitle = <Box sx={{ mb: '60px' }}>{colorName}</Box>;
  }

  let rowStyle = {
    backgroundColor: bgColor,
    color: fgColor,
    listStyle: 'none',
    padding: 15,
  };

  if (colorValue.toString().startsWith('A1')) {
    rowStyle = {
      ...rowStyle,
      marginTop: 4,
    };
  }

  return (
    <ColorBlock style={rowStyle} key={colorValue}>
      {blockTitle}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span>{colorValue}</span>
        <ColorValue>{bgColor}</ColorValue>
      </Box>
    </ColorBlock>
  );
}

function getColorGroup(options) {
  const { theme, color, showAltPalette } = options;
  const cssColor = color
    .replace(' ', '')
    .replace(color.charAt(0), color.charAt(0).toLowerCase());
  let colorsList = [];
  colorsList = mainPalette.map((mainValue) =>
    getColorBlock(theme, cssColor, mainValue),
  );

  if (showAltPalette) {
    altPalette.forEach((altValue) => {
      colorsList.push(getColorBlock(theme, cssColor, altValue));
    });
  }

  return (
    <ColorGroup key={cssColor}>
      {getColorBlock(theme, cssColor, 500, true)}
      <Box sx={{ height: 4, listStyle: 'none' }} component="li" role="separator" />
      {colorsList}
    </ColorGroup>
  );
}

function Color() {
  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
      {mainColors.map((mainColor) =>
        getColorGroup({
          theme,
          color: mainColor,
          showAltPalette: true,
        }),
      )}
    </Box>
  );
}

export default Color;
```
:::

### 例（Examples）

たとえば、補色の関係にあるprimaryとaccentの色、「red 500」と「purple A200」は、次のように参照できます。

```js
import { purple, red } from '@mui/material/colors';

const primary = red[500]; // #f44336
const accent = purple['A200']; // #e040fb
const accent = purple.A200; // #e040fb (alternative method)
```

### アクセシビリティ（Accessibility）

[WCAG 2.2の達成基準1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)は、テキストと画像化されたテキストの視覚的な表示に、少なくとも4.5:1のコントラスト比を確保するよう勧めています。Material UIがいま確保しているのは3:1のコントラスト比だけです。WCAG 2.2のレベルAAに準拠したい場合は、[テーマのカスタマイズ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette-2#%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B7%E3%83%93%E3%83%AA%E3%83%86%E3%82%A3%EF%BC%88accessibility%EF%BC%89)の節で説明しているとおり、最小のコントラスト比を上げられます。

# パレット（Palette）

パレットを使うと、コンポーネントの色をブランドに合わせて変えられます。

:::message
【この本の注釈】このページの要点
- パレットの色は`main`・`light`・`dark`・`contrastText`の4つのトークンで表します
- 既定の色を上書きするときは`main`だけ渡せば、残りのトークンは`contrastThreshold`と`tonalOffset`から計算されます
- 独自の色はトークンが自動で計算されないので、すべて手で書くか`augmentColor`で作ります。TypeScriptではモジュール拡張も要ります
- ライトとダークの両方の配色は`colorSchemes`で作り、`palette`と両方を渡すと`palette`が優先されます
:::

## 色のトークン（Color tokens）

パレットの色は、4つのトークンで表します。

- `main`：その色の主な色合い
- `light`：`main`より明るい色合い
- `dark`：`main`より暗い色合い
- `contrastText`：`main`との対比がはっきりするように選ぶ、文字の色

Material UIの既定のテーマでは、primaryの色のトークンを次のように決めています。

```js
const primary = {
  main: '#1976d2',
  light: '#42a5f5',
  dark: '#1565c0',
  contrastText: '#fff',
};
```

Material Designのカラーシステムの詳細は、[色](#%E8%89%B2%EF%BC%88color%EF%BC%89)のドキュメントを参照してください。

## 既定の色（Default colors）

テーマは、次の既定のパレットの色を持っています（`theme.palette.*`で参照できます）。

- `primary`：主なインターフェースの要素に使います。
- `secondary`：副次的なインターフェースの要素に使います。
- `error`：利用者に気付いてもらうべき要素に使います。
- `warning`：危険になりうる操作や、重要なメッセージに使います。
- `info`：中立的な情報を目立たせるのに使います。
- `success`：利用者が行った操作が成功したことを示すのに使います。

色の使い方とガイドラインの詳細は、Material Designの[カラーシステム](https://m2.material.io/design/color/the-color-system.html)を参照してください。

### 値（Values）

既定のパレットの値は、[テーマの一覧](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette)で確かめるか、このページで開発者ツールのコンソールを開いて（`window.theme.palette`）確かめられます。

デモ「Intentions」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#values)）

:::details Intentions.jsx（コード、77行）
```jsx:Intentions.jsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTheme, rgbToHex, styled } from '@mui/material/styles';

const Group = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(3),
}));

const Color = styled(Grid)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  '& div:first-of-type': {
    width: theme.spacing(6),
    height: theme.spacing(6),
    marginRight: theme.spacing(1),
    borderRadius: theme.shape.borderRadius,
    boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, .06)',
  },
}));

export default function Intentions() {
  const theme = useTheme();

  const item = (color, name) => (
    <Color size={{ xs: 12, sm: 6, md: 4 }}>
      <div style={{ backgroundColor: color }} />
      <div>
        <Typography variant="body2">{name}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {rgbToHex(color)}
        </Typography>
      </div>
    </Color>
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Group gutterBottom>Primary</Group>
      <Grid container spacing={2}>
        {item(theme.palette.primary.light, 'palette.primary.light')}
        {item(theme.palette.primary.main, 'palette.primary.main')}
        {item(theme.palette.primary.dark, 'palette.primary.dark')}
      </Grid>
      <Group gutterBottom>Secondary</Group>
      <Grid container spacing={2}>
        {item(theme.palette.secondary.light, 'palette.secondary.light')}
        {item(theme.palette.secondary.main, 'palette.secondary.main')}
        {item(theme.palette.secondary.dark, 'palette.secondary.dark')}
      </Grid>
      <Group gutterBottom>Error</Group>
      <Grid container spacing={2}>
        {item(theme.palette.error.light, 'palette.error.light')}
        {item(theme.palette.error.main, 'palette.error.main')}
        {item(theme.palette.error.dark, 'palette.error.dark')}
      </Grid>
      <Group gutterBottom>Warning</Group>
      <Grid container spacing={2}>
        {item(theme.palette.warning.light, 'palette.warning.light')}
        {item(theme.palette.warning.main, 'palette.warning.main')}
        {item(theme.palette.warning.dark, 'palette.warning.dark')}
      </Grid>
      <Group gutterBottom>Info</Group>
      <Grid container spacing={2}>
        {item(theme.palette.info.light, 'palette.info.light')}
        {item(theme.palette.info.main, 'palette.info.main')}
        {item(theme.palette.info.dark, 'palette.info.dark')}
      </Grid>
      <Group gutterBottom>Success</Group>
      <Grid container spacing={2}>
        {item(theme.palette.success.light, 'palette.success.light')}
        {item(theme.palette.success.main, 'palette.success.main')}
        {item(theme.palette.success.dark, 'palette.success.dark')}
      </Grid>
    </Box>
  );
}
```
:::

既定のパレットでは、secondaryの色には`A`が付いた色合い（`A200`など）を、そのほかの色には`A`の付かない色合いを使っています。

### カスタマイズ（Customization）

テーマにパレットのオブジェクトを含めると、既定のパレットの値を上書きできます。次のパレットの色のオブジェクトのどれかを渡すと、既定のものと置き換わります。

- [`.palette.primary`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.primary)
- [`.palette.secondary`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.secondary)
- [`.palette.error`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.error)
- [`.palette.warning`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.warning)
- [`.palette.info`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.info)
- [`.palette.success`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.palette.success)

これには、色のオブジェクトを使う方法と、色を直接渡す方法があります。

#### 色のオブジェクトを使う（Using a color object）

パレットの色をカスタマイズする最も直接的な方法は、1つ以上の[色のオブジェクト](#2014%E5%B9%B4%E3%81%AEmaterial-design%E3%81%AE%E3%82%AB%E3%83%A9%E3%83%BC%E3%83%91%E3%83%AC%E3%83%83%E3%83%88%EF%BC%882014-material-design-color-palettes%EF%BC%89)を読み込んで使うことです。次のように書きます。

デモ「UsingColorObject」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#using-a-color-object)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-qca49s" role="button" style="text-align: center;">Primary</span><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorSecondary css-1n6orjw" role="button" style="text-align: center;">Secondary</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-qca49s{--variant-containedColor:rgba(0, 0, 0, 0.87);--variant-containedBg:#cddc39;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1n6orjw{--variant-containedColor:#fff;--variant-containedBg:#d500f9;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px 0px 0px 16px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qca49s.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-qca49s{color-adjust:exact}}.css-qca49s:hover{text-decoration:none}.css-qca49s.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-qca49s:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-qca49s:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-qca49s:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-qca49s.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-qca49s.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-qca49s:hover{--variant-containedBg:#afb42b;--variant-textBg:rgba(205, 220, 57, 0.04);--variant-outlinedBorder:#cddc39;--variant-outlinedBg:rgba(205, 220, 57, 0.04)}}.css-1n6orjw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1n6orjw{color-adjust:exact}}.css-1n6orjw:hover{text-decoration:none}.css-1n6orjw.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1n6orjw:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1n6orjw:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1n6orjw:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1n6orjw.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1n6orjw.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1n6orjw:hover{--variant-containedBg:#aa00ff;--variant-textBg:rgba(213, 0, 249, 0.04);--variant-outlinedBorder:#d500f9;--variant-outlinedBg:rgba(213, 0, 249, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Button variant="contained">Primary</Button>
  <Button variant="contained" color="secondary" sx={{ ml: 2 }}>
    Secondary
  </Button>
</ThemeProvider>
```

:::details UsingColorObject.tsx（コードの全体、21行）
```tsx:UsingColorObject.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { lime, purple } from '@mui/material/colors';
import Button from '@mui/material/Button';

const theme = createTheme({
  palette: {
    primary: lime,
    secondary: purple,
  },
});

export default function UsingColorObject() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="contained">Primary</Button>
      <Button variant="contained" color="secondary" sx={{ ml: 2 }}>
        Secondary
      </Button>
    </ThemeProvider>
  );
}
```
:::

#### 色を直接渡す（Providing the colors directly）

それぞれの色を直接変えるには、1つ以上の色のトークンを持つオブジェクトを渡します。必須なのは`main`のトークンだけです。`light`・`dark`・`contrastText`は省略でき、渡さなければ値は自動で計算されます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5733',
      // light: will be calculated from palette.primary.main,
      // dark: will be calculated from palette.primary.main,
      // contrastText: will be calculated to contrast with palette.primary.main
    },
    secondary: {
      main: '#E0C2FF',
      light: '#F5EBFF',
      // dark: will be calculated from palette.secondary.main,
      contrastText: '#47008F',
    },
  },
});
```

デモ「ManuallyProvidePaletteColor」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#providing-the-colors-directly)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-529kse"><div class="MuiStack-root css-mlggcq"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-zjsn75" role="button" style="text-align: center;">Primary</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-qnaivh"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-1du0hq1"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-1wtklea"></div></div></div></div><div class="MuiStack-root css-mlggcq"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorSecondary css-1lzfxad" role="button" style="text-align: center;">Secondary</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-6p4cni"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-o7cexs"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-bqf3ma"></div></div></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-zjsn75{--variant-containedColor:#fff;--variant-containedBg:#FF5733;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1lzfxad{--variant-containedColor:#47008F;--variant-containedBg:#E0C2FF;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-529kse{display:flex;flex-direction:row;gap:64px}.css-mlggcq{display:flex;flex-direction:column;gap:16px;align-items:center}.css-zjsn75.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-zjsn75{color-adjust:exact}}.css-zjsn75:hover{text-decoration:none}.css-zjsn75.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-zjsn75:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-zjsn75:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-zjsn75:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-zjsn75.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-zjsn75.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-zjsn75:hover{--variant-containedBg:rgb(178, 60, 35);--variant-textBg:rgba(255, 87, 51, 0.04);--variant-outlinedBorder:#FF5733;--variant-outlinedBg:rgba(255, 87, 51, 0.04)}}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-qnaivh{background-color:rgb(255, 120, 91);width:40px;height:20px}.css-1du0hq1{background-color:#FF5733;width:40px;height:20px}.css-1wtklea{background-color:rgb(178, 60, 35);width:40px;height:20px}.css-1lzfxad.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1lzfxad{color-adjust:exact}}.css-1lzfxad:hover{text-decoration:none}.css-1lzfxad.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1lzfxad:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1lzfxad:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1lzfxad:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1lzfxad.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1lzfxad.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1lzfxad:hover{--variant-containedBg:rgb(156, 135, 178);--variant-textBg:rgba(224, 194, 255, 0.04);--variant-outlinedBorder:#E0C2FF;--variant-outlinedBg:rgba(224, 194, 255, 0.04)}}.css-6p4cni{background-color:#F5EBFF;width:40px;height:20px}.css-o7cexs{background-color:#E0C2FF;width:40px;height:20px}.css-bqf3ma{background-color:rgb(156, 135, 178);width:40px;height:20px}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Stack direction="row" sx={{ gap: 8 }}>
    <ColorShowcase color="primary" />
    <ColorShowcase color="secondary" />
  </Stack>
</ThemeProvider>
```

:::details ManuallyProvidePaletteColor.tsx（コードの全体、58行）
```tsx:ManuallyProvidePaletteColor.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { unstable_capitalize as capitalize } from '@mui/utils';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5733',
      // light: will be calculated from palette.primary.main,
      // dark: will be calculated from palette.primary.main,
      // contrastText: will be calculated to contrast with palette.primary.main
    },
    secondary: {
      main: '#E0C2FF',
      light: '#F5EBFF',
      // dark: will be calculated from palette.secondary.main,
      contrastText: '#47008F',
    },
  },
});

function ColorShowcase({ color }: { color: 'primary' | 'secondary' }) {
  return (
    <Stack sx={{ gap: 2, alignItems: 'center' }}>
      <Button variant="contained" color={color}>
        {capitalize(color)}
      </Button>
      <Stack direction="row" sx={{ gap: 1 }}>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">light</Typography>
          <Box sx={{ bgcolor: `${color}.light`, width: 40, height: 20 }} />
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">main</Typography>
          <Box sx={{ bgcolor: `${color}.main`, width: 40, height: 20 }} />
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">dark</Typography>
          <Box sx={{ bgcolor: `${color}.dark`, width: 40, height: 20 }} />
        </Stack>
      </Stack>
    </Stack>
  );
}

export default function ManuallyProvidePaletteColor() {
  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" sx={{ gap: 8 }}>
        <ColorShowcase color="primary" />
        <ColorShowcase color="secondary" />
      </Stack>
    </ThemeProvider>
  );
}
```
:::

### コントラストのしきい値（Contrast threshold）

`contrastText`のトークンは、背景と文字の対比が最も大きくなるように、`contrastThreshold`の値を使って計算されます。

コントラストのしきい値を高くすると、背景の色が明るいとみなされ、暗い`contrastText`が与えられる境目が上がります。コントラストのしきい値は線形でない曲線に沿うことに注意してください。既定値は3で、これは最小のコントラスト比が3:1であることを表します。

デモ「ContrastThreshold」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#contrast-threshold)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-88luht"><div class="MuiStack-root css-zwd3xv"><span><b>Default contrast threshold</b></span><span>3:1</span><div class="MuiStack-root css-5ax1kt"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorWarning css-oro8cf" role="button" style="text-align: center;">Warning</span></div></div><div class="MuiStack-root css-zwd3xv"><span><b>Higher contrast threshold</b></span><span>4.5:1</span><div class="MuiStack-root css-5ax1kt"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorWarning css-qotspr" role="button" style="text-align: center;">Warning</span></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-oro8cf{--variant-containedColor:#fff;--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-qotspr{--variant-containedColor:rgba(0, 0, 0, 0.87);--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-88luht{display:flex;flex-direction:row;gap:calc(4 * var(--mui-spacing))}.css-zwd3xv{display:flex;flex-direction:column;gap:8px;align-items:center}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-oro8cf.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-oro8cf{color-adjust:exact}}.css-oro8cf:hover{text-decoration:none}.css-oro8cf.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-oro8cf:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-oro8cf:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-oro8cf:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-oro8cf.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-oro8cf.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-oro8cf:hover{--variant-containedBg:#e65100;--variant-textBg:rgba(237, 108, 2, 0.04);--variant-outlinedBorder:#ed6c02;--variant-outlinedBg:rgba(237, 108, 2, 0.04)}}.css-qotspr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-qotspr{color-adjust:exact}}.css-qotspr:hover{text-decoration:none}.css-qotspr.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-qotspr:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-qotspr:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-qotspr:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-qotspr.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-qotspr.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-qotspr:hover{--variant-containedBg:#e65100;--variant-textBg:rgba(237, 108, 2, 0.04);--variant-outlinedBorder:#ed6c02;--variant-outlinedBg:rgba(237, 108, 2, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={defaultContrastThresholdTheme}>
  <ContrastShowcase title="Default contrast threshold" />
</ThemeProvider>
<ThemeProvider theme={highContrastThresholdTheme}>
  <ContrastShowcase title="Higher contrast threshold" />
</ThemeProvider>
```

:::details ContrastThreshold.tsx（コードの全体、43行）
```tsx:ContrastThreshold.tsx
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import { Stack } from '@mui/system';

const defaultContrastThresholdTheme = createTheme({});

const highContrastThresholdTheme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});

function ContrastShowcase(props: { title: string }) {
  const { title } = props;
  const theme = useTheme();

  return (
    <Stack sx={{ gap: 1, alignItems: 'center' }}>
      <span>
        <b>{title}</b>
      </span>
      <span>{theme.palette.contrastThreshold}:1</span>
      <Stack direction="row" sx={{ gap: 1 }}>
        <Button variant="contained" color="warning">
          Warning
        </Button>
      </Stack>
    </Stack>
  );
}

export default function ContrastThreshold() {
  return (
    <Stack direction="row" sx={{ gap: 4 }}>
      <ThemeProvider theme={defaultContrastThresholdTheme}>
        <ContrastShowcase title="Default contrast threshold" />
      </ThemeProvider>
      <ThemeProvider theme={highContrastThresholdTheme}>
        <ContrastShowcase title="Higher contrast threshold" />
      </ThemeProvider>
    </Stack>
  );
}
```
:::

### 色調のずらし幅（Tonal offset）

`light`と`dark`のトークンは、`main`の色の輝度をずらすために、`tonalOffset`の値を使って計算されます。色調のずらし幅を大きくすると、`light`のトークンはより明るく、`dark`のトークンはより暗くなります。

:::message alert
これは独自の色を使うときだけに当てはまり、[既定値](#%E6%97%A2%E5%AE%9A%E3%81%AE%E8%89%B2%EF%BC%88default-colors%EF%BC%89)には影響しません。
:::

たとえば、色調のずらし幅の既定値`0.2`は、輝度をおよそ2段階ずらします。そのため、`main`のトークンが`blue[500]`なら、`light`のトークンは`blue[300]`、`dark`は`blue[700]`になります。

色調のずらし幅の値には、0から1までの数（`light`と`dark`の両方のトークンに使われます）か、`light`と`dark`のキーを持つオブジェクトを渡せます。
