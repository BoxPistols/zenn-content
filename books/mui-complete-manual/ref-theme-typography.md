---
title: "カスタマイズ：タイポグラフィ"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Typography](https://mui.com/material-ui/customization/typography/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# タイポグラフィ（Typography）

テーマには、互いに、またレイアウトのグリッドともよく合う文字の大きさのセットが入っています。

:::message
【この本の注釈】このページの要点
- フォントファミリーは`theme.typography.fontFamily`で変えます。自前で配信するフォントは`CssBaseline`の`styleOverrides`で`@font-face`を宣言します
- 文字の大きさは`rem`で決まり、基準は`theme.typography.fontSize`（既定は14px）と`theme.typography.htmlFontSize`です
- バリアントごとにメディアクエリを書けます。`responsiveFontSizes()`を使うと自動で設定できます
- 既定の13のバリアントは個別に変えられ、独自のバリアントを足したり既定のものを無効にしたりもできます。TypeScriptでは型の拡張も要ります
:::

## フォントファミリー（Font family）

フォントファミリーは`theme.typography.fontFamily`プロパティで変えられます。

たとえば、この例は既定のRobotoの代わりにシステムのフォントを使います。

```js
const theme = createTheme({
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
  },
});
```

### 自前で配信するフォント（Self-hosted fonts）

フォントを自前で配信するには、`woff2`形式のフォントのファイルをダウンロードし、コードに読み込みます。

:::message alert
これには、`woff2`のファイルを読み込めるプラグインかローダーがビルドの過程に入っている必要があります。フォントはバンドルには埋め込まれません。CDNからではなく、自分のWebサーバーから読み込まれます。
:::

```js
import RalewayWoff2 from './fonts/Raleway-Regular.woff2';
```

次に、この新しいフォントを使うようにテーマを変えます。Ralewayをフォントフェイスとして全体に定義するには、[`CssBaseline`](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-css-baseline#css%E3%81%AE%E5%9F%BA%E6%BA%96%EF%BC%88css-baseline%EF%BC%89)コンポーネント（または好みのほかのCSSの手段）を使えます。

```jsx
import RalewayWoff2 from './fonts/Raleway-Regular.woff2';

const theme = createTheme({
  typography: {
    fontFamily: 'Raleway, Arial',
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @font-face {
          font-family: 'Raleway';
          font-style: normal;
          font-display: swap;
          font-weight: 400;
          src: local('Raleway'), local('Raleway-Regular'), url(${RalewayWoff2}) format('woff2');
          unicodeRange: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF;
        }
      `,
    },
  },
});

// ...
return (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Box sx={{ fontFamily: 'Raleway' }}>Raleway</Box>
  </ThemeProvider>
);
```

`@font-face`の宣言をさらに足したい場合は、スタイルの上書きを文字列のCSSテンプレートの構文で書く必要があります。こうすると、先に定義した`@font-face`の宣言が置き換えられません。

## フォントサイズ（Font size）

Material UIは、フォントサイズに`rem`の単位を使います。ブラウザの`<html>`要素の既定のフォントサイズは`16px`ですが、ブラウザにはこの値を変える設定があります。`rem`の単位を使うと利用者の設定に合わせられるので、アクセシビリティへの対応がよくなります。利用者がフォントサイズの設定を変える理由はさまざまで、視力が弱いこともあれば、大きさや見る距離が大きく異なる機器に合わせて最適な設定を選ぶこともあります。

Material UIのフォントサイズを変えるには、`fontSize`プロパティを渡します。既定値は`14px`です。

```js
const theme = createTheme({
  typography: {
    // In Chinese and Japanese the characters are usually larger,
    // so a smaller fontsize may be appropriate.
    fontSize: 12,
  },
});
```

:::message
【この本の注釈】補足：コードのコメントは「中国語と日本語では文字がふつう大きめなので、小さめのフォントサイズが合うことがある」という意味です（根拠：公式のTypographyのページ）。
:::

ブラウザが計算するフォントサイズは、次の式に従います。

  ![font size calculation](https://mui.com/static/images/font-size.svg)

:::message
【この本の注釈】補足：画像の式は「計算後の値 = 仕様の値 × typography.fontSize ÷ 14 × htmlのフォントサイズ ÷ typography.htmlFontSize」です（根拠：公式のTypographyのページの原文に残っている式の注記）。
:::

### レスポンシブなフォントサイズ（Responsive font sizes）

`theme.typography.*`の[バリアント](#%E3%83%90%E3%83%AA%E3%82%A2%E3%83%B3%E3%83%88%EF%BC%88variants%EF%BC%89)のプロパティは、作られるCSSにそのまま対応します。その中で[メディアクエリ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#api)を使えます。

```js
const baseTheme = createTheme();

const theme = createTheme({
  typography: {
    h3: {
      fontSize: '1.2rem',
      '@media (min-width:600px)': {
        fontSize: '1.5rem',
      },
      [baseTheme.breakpoints.up('md')]: {
        fontSize: '2.4rem',
      },
    },
  },
});
```

デモ「CustomResponsiveFontSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#responsive-font-sizes)）

```html-embed
<div class="mui-demo"><h3 class="MuiTypography-root MuiTypography-h3 css-1emk2jq">Responsive h3</h3></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1emk2jq{margin:0;font-size:1.2rem}@media (min-width:600px){.css-1emk2jq{font-size:1.5rem}}@media (min-width:900px){.css-1emk2jq{font-size:2rem}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography variant="h3">Responsive h3</Typography>
</ThemeProvider>
```

:::details CustomResponsiveFontSizes.tsx（コードの全体、22行）
```tsx:CustomResponsiveFontSizes.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const theme = createTheme();

theme.typography.h3 = {
  fontSize: '1.2rem',
  '@media (min-width:600px)': {
    fontSize: '1.5rem',
  },
  [theme.breakpoints.up('md')]: {
    fontSize: '2rem',
  },
};

export default function CustomResponsiveFontSizes() {
  return (
    <ThemeProvider theme={theme}>
      <Typography variant="h3">Responsive h3</Typography>
    </ThemeProvider>
  );
}
```
:::

この設定を自動にするには、[`responsiveFontSizes()`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theming#responsivefontsizes(theme%2C-options)-%3D%3E-theme)ヘルパーを使って、テーマのTypographyのフォントサイズをレスポンシブにできます。

デモ「ResponsiveFontSizesChart」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#responsive-font-sizes)）

:::details ResponsiveFontSizesChart.jsx（コード、109行）
```jsx:ResponsiveFontSizesChart.jsx
// import of a small, pure module in a private demo
// bundle size and module duplication is negligible

// eslint-disable-next-line no-restricted-imports
import { convertLength } from '@mui/material/styles/cssUtils';
import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { LineChart } from '@mui/x-charts';

let theme = createTheme();
theme = responsiveFontSizes(theme);

const colors = [
  '#443dc2',
  '#2060df',
  '#277e91',
  '#378153',
  '#4d811d',
  '#63780d',
  '#996600',
];
const variants = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1'];

export default function ResponsiveFontSizesChart() {
  const convert = convertLength(theme.typography.htmlFontSize);
  const toPx = (rem) => parseFloat(convert(rem, 'px'));

  let dataset = theme.breakpoints.keys.map((key) => {
    const viewport = theme.breakpoints.values[key];
    const value = theme.breakpoints.up(key);

    const rep = { viewport };
    variants.forEach((variantName) => {
      const variant = theme.typography[variantName];
      if (variant[value]) {
        const fontSize = toPx(variant[value].fontSize);
        rep[variantName] = fontSize;
      } else if (viewport === 0) {
        const fontSize = toPx(variant.fontSize);
        rep[variantName] = fontSize;
      }
    });
    return rep;
  });

  dataset = [
    ...dataset.slice(0, dataset.length - 1),
    {
      ...dataset[dataset.length - 2],
      viewport: dataset[dataset.length - 1].viewport,

      subtitle1: dataset[0].subtitle1,
    },
  ];

  return (
    <Box sx={{ height: 380, width: '100%', color: 'black' }}>
      <LineChart
        dataset={dataset}
        series={variants.map((variantName) => ({
          curve: 'stepAfter',
          dataKey: variantName,
          label: variantName,
          connectNulls: true,
        }))}
        xAxis={[
          {
            scaleType: 'linear',
            dataKey: 'viewport',
            valueFormatter: (value) => value.toString(),
            tickNumber: 10,
            max: 1600,
            tickLabelStyle: { fontSize: 15 },
            label: 'viewport (px)',
          },
        ]}
        yAxis={[
          {
            valueFormatter: (value) => value.toString(),
            tickNumber: 5,
            min: 0,
            max: 100,
            tickLabelStyle: { fontSize: 15 },
            labelStyle: {
              fontSize: 15,
            },
            label: 'font-size (px)',
          },
        ]}
        colors={colors}
        margin={{ left: 70 }}
        sx={{
          [`.MuiChartsAxis-left .MuiChartsAxis-label`]: {
            transform: 'translateX(-5px)',
          },
          [`.MuiChartsAxis-bottom .MuiChartsAxis-label`]: {
            transform: 'translateY(5px)',
          },
          [`.MuiChartsAxis-root text`]: {
            fill: '#808080',
          },
          [`.MuiChartsAxis-root line`]: {
            stroke: '#808080',
          },
        }}
      />
    </Box>
  );
}
```
:::

下の例で動きを確かめられます。ブラウザのウィンドウの大きさを変えて、幅が各[ブレークポイント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88breakpoints%EF%BC%89)をまたぐときにフォントサイズが変わるのを確かめてください。

```js
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme();
theme = responsiveFontSizes(theme);
```

デモ「ResponsiveFontSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#responsive-font-sizes)）

```html-embed
<div class="mui-demo"><div><h3 class="MuiTypography-root MuiTypography-h3 css-g1s2t4">Responsive h3</h3><h4 class="MuiTypography-root MuiTypography-h4 css-ie0da9">Responsive h4</h4><h5 class="MuiTypography-root MuiTypography-h5 css-1rc606w">Responsive h5</h5></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-g1s2t4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:2rem;line-height:1.167;letter-spacing:0em}@media (min-width:600px){.css-g1s2t4{font-size:2.5707rem}}@media (min-width:900px){.css-g1s2t4{font-size:2.7849rem}}@media (min-width:1200px){.css-g1s2t4{font-size:3rem}}.css-ie0da9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.5625rem;line-height:1.235;letter-spacing:0.00735em}@media (min-width:600px){.css-ie0da9{font-size:1.8219rem}}@media (min-width:900px){.css-ie0da9{font-size:2.0243rem}}@media (min-width:1200px){.css-ie0da9{font-size:2.125rem}}.css-1rc606w{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.25rem;line-height:1.334;letter-spacing:0em}@media (min-width:600px){.css-1rc606w{font-size:1.3118rem}}@media (min-width:900px){.css-1rc606w{font-size:1.4993rem}}@media (min-width:1200px){.css-1rc606w{font-size:1.5rem}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography variant="h3">Responsive h3</Typography>
  <Typography variant="h4">Responsive h4</Typography>
  <Typography variant="h5">Responsive h5</Typography>
</ThemeProvider>
```

:::details ResponsiveFontSizes.tsx（コードの全体、21行）
```tsx:ResponsiveFontSizes.tsx
import {
  createTheme,
  responsiveFontSizes,
  ThemeProvider,
} from '@mui/material/styles';
import Typography from '@mui/material/Typography';

let theme = createTheme();
theme = responsiveFontSizes(theme);

export default function ResponsiveFontSizes() {
  return (
    <div>
      <ThemeProvider theme={theme}>
        <Typography variant="h3">Responsive h3</Typography>
        <Typography variant="h4">Responsive h4</Typography>
        <Typography variant="h5">Responsive h5</Typography>
      </ThemeProvider>
    </div>
  );
}
```
:::

### 流動的なフォントサイズ（Fluid font sizes）

未対応です：[#15251](https://github.com/mui/material-ui/issues/15251)。

### HTMLのフォントサイズ（HTML font size）

`<html>`要素の既定のフォントサイズを変えたい場合があります。たとえば、[10pxにして計算を簡単にする方法](https://www.sitepoint.com/understanding-and-using-rem-units-in-css/)を使う場合です。

:::message alert
フォントサイズを変えると、アクセシビリティを損なうことがあります。ほとんどのブラウザは既定の大きさを16pxにしていますが、利用者はこれを変えられます。たとえば、視覚に障害のある人は、ブラウザの既定のフォントサイズを大きくしていることがあります。
:::

この場合のために`theme.typography.htmlFontSize`プロパティがあります。これは、`<html>`要素のフォントサイズがいくつかをMaterial UIに伝えます。この値で`rem`の値を調整し、計算後のフォントサイズが常に仕様どおりになるようにします。

```js
const theme = createTheme({
  typography: {
    // Tell Material UI what the font-size on the html element is.
    htmlFontSize: 10,
  },
});
```

```css
html {
  font-size: 62.5%; /* 62.5% of 16px = 10px */
}
```

下のデモを正しく表示するには、このページのHTML要素に上のCSSを当てる必要があります。

デモ「FontSizeTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#html-font-size)）

```html-embed
<div class="mui-demo"><p class="MuiTypography-root MuiTypography-body1 css-cc27j1">body1</p></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cc27j1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.6rem;line-height:1.5;letter-spacing:0.00938em}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography>body1</Typography>
</ThemeProvider>
```

:::details FontSizeTheme.tsx（コードの全体、17行）
```tsx:FontSizeTheme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  typography: {
    // Tell MUI what the font-size on the html element is.
    htmlFontSize: 10,
  },
});

export default function FontSizeTheme() {
  return (
    <ThemeProvider theme={theme}>
      <Typography>body1</Typography>
    </ThemeProvider>
  );
}
```
:::

## バリアント（Variants）

typographyのオブジェクトには、既定で[13のバリアント](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-typography#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%88component%EF%BC%89)があります。

- h1
- h2
- h3
- h4
- h5
- h6
- subtitle1
- subtitle2
- body1
- body2
- button
- caption
- overline

それぞれのバリアントは個別にカスタマイズできます。

```js
const theme = createTheme({
  typography: {
    subtitle1: {
      fontSize: 12,
    },
    body1: {
      fontWeight: 500,
    },
    button: {
      fontStyle: 'italic',
    },
  },
});
```

デモ「TypographyVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#variants)）

```html-embed
<div class="mui-demo"><div><h6 class="MuiTypography-root MuiTypography-subtitle1 css-a4ob6d">subtitle</h6><p class="MuiTypography-root MuiTypography-body1 css-1xtdmd">body1</p><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1a959z4" role="button" style="text-align: center;">Button</span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1a959z4{--variant-textColor:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-style:italic;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-a4ob6d{margin:0;font-size:12px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;line-height:1.75;letter-spacing:0.00938em}.css-1xtdmd{margin:0;font-weight:500;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1a959z4.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1a959z4{color-adjust:exact}}.css-1a959z4:hover{text-decoration:none}.css-1a959z4.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-1a959z4:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Typography variant="subtitle1">subtitle</Typography>
  <Typography>body1</Typography>
  <Button>Button</Button>
</ThemeProvider>
```

:::details TypographyVariants.tsx（コードの全体、29行）
```tsx:TypographyVariants.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const theme = createTheme({
  typography: {
    subtitle1: {
      fontSize: 12,
    },
    body1: {
      fontWeight: 500,
    },
    button: {
      fontStyle: 'italic',
    },
  },
});

export default function TypographyVariants() {
  return (
    <div>
      <ThemeProvider theme={theme}>
        <Typography variant="subtitle1">subtitle</Typography>
        <Typography>body1</Typography>
        <Button>Button</Button>
      </ThemeProvider>
    </div>
  );
}
```
:::

## バリアントを足す・無効にする（Adding & disabling variants）

既定のタイポグラフィのバリアントを使うだけでなく、独自のバリアントを足したり、不要なものを無効にしたりできます。手順は次のとおりです。

手順1. テーマのtypographyのオブジェクトを更新する

下のコードは、`poster`という独自のバリアントをテーマに足し、既定の`h3`のバリアントを取り除きます。

```js
const theme = createTheme({
  typography: {
    poster: {
      fontSize: '4rem',
      color: 'red',
    },
    // Disable h3 variant
    h3: undefined,
  },
});
```

手順2.（省略可）新しいバリアントの既定の意味的な要素を決める

この時点で、新しい`poster`のバリアントはもう使えます。既定では、独自のスタイルを当てた`<span>`をレンダーします。意味づけのために別のHTML要素を既定にしたい場合や、スタイルのためにインラインの`<span>`をブロックレベルの要素に替えたい場合もあります。

そのためには、テーマの段階で`Typography`コンポーネントの`variantMapping`のpropを全体に対して更新します。

```js
const theme = createTheme({
  typography: {
    poster: {
      fontSize: 64,
      color: 'red',
    },
    // Disable h3 variant
    h3: undefined,
  },
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          // Map the new variant to render a <h1> by default
          poster: 'h1',
        },
      },
    },
  },
});
```

手順3. 必要な型を更新する（TypeScriptを使っている場合）

:::message
TypeScriptを使っていない場合は、この手順を飛ばしてください。
:::

テーマの`typography`のバリアントの型と、`Typography`の`variant`のpropの型が、新しいバリアントの組み合わせを反映するようにする必要があります。

```ts
declare module '@mui/material/styles' {
  interface TypographyVariants {
    poster: React.CSSProperties;
  }

  // allow configuration using `createTheme()`
  interface TypographyVariantsOptions {
    poster?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    poster: true;
    h3: false;
  }
}
```

手順4. 新しいバリアントを使う

デモ「TypographyCustomVariant」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/typography/#adding-disabling-variants)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-16y0hlj"><h1 class="MuiTypography-root MuiTypography-poster css-1xjtgt5">poster</h1><h3 class="MuiTypography-root MuiTypography-h3 css-54ro1u">h3</h3></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-16y0hlj>*{display:block}.css-1xjtgt5{margin:0;font-size:4rem;color:indianred}.css-54ro1u{margin:0}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Box sx={{ '& > *': { display: 'block' } }}>
    {/* @ts-ignore */}
    <Typography variant="poster">poster</Typography>
    <Typography variant="h3">h3</Typography>
  </Box>
</ThemeProvider>
```

:::details TypographyCustomVariant.tsx（コードの全体、37行）
```tsx:TypographyCustomVariant.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  typography: {
    // @ts-ignore
    poster: {
      fontSize: '4rem',
      color: 'indianred',
    },
    // Disable v3 variant
    h3: undefined,
  },
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          // @ts-ignore
          poster: 'h1', // map our new variant to render an <h1> by default
        },
      },
    },
  },
});

export default function TypographyCustomVariant() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ '& > *': { display: 'block' } }}>
        {/* @ts-ignore */}
        <Typography variant="poster">poster</Typography>
        <Typography variant="h3">h3</Typography>
      </Box>
    </ThemeProvider>
  );
}
```
:::

```jsx
<Typography variant="poster">poster</Typography>;

/* This variant is no longer supported. If you are using TypeScript it will give an error */
<Typography variant="h3">h3</Typography>;
```

## 既定値（Default values）

タイポグラフィの既定値は、[テーマの一覧](https://mui.com/material-ui/customization/default-theme/?expand-path=$.typography)で確かめられます。このページで開発者ツールのコンソールを開き、`window.theme.typography`を見ても確かめられます。
