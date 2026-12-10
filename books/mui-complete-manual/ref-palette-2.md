---
title: "カスタマイズ：カラーとパレット（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Palette](https://mui.com/material-ui/customization/palette/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「TonalOffset」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#tonal-offset)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1byxp99"><div class="MuiStack-root css-zwd3xv"><span><b>Default tonal offset</b></span><span>0.2</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-b1yc6e"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-ymjuyb"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-1bcxhq5"></div></div></div></div><div class="MuiStack-root css-zwd3xv"><span><b>Higher tonal offset</b></span><span>0.5</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-10uy2f8"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-ymjuyb"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-1r65ye6"></div></div></div></div><div class="MuiStack-root css-zwd3xv"><span><b>Asymmetric tonal offset</b></span><span>{ light: 0.1, dark: 0.9 }</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-4raq13"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-ymjuyb"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-1hvgltv"></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1byxp99{display:flex;flex-direction:column;gap:calc(8 * var(--mui-spacing))}@media (min-width:0px){.css-1byxp99{flex-direction:column}}@media (min-width:600px){.css-1byxp99{flex-direction:row}}.css-zwd3xv{display:flex;flex-direction:column;gap:8px;align-items:center}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-b1yc6e{background-color:rgb(77, 171, 245);width:40px;height:20px}.css-ymjuyb{background-color:#2196f3;width:40px;height:20px}.css-1bcxhq5{background-color:rgb(23, 105, 170);width:40px;height:20px}.css-10uy2f8{background-color:rgb(144, 202, 249);width:40px;height:20px}.css-1r65ye6{background-color:rgb(8, 37, 60);width:40px;height:20px}.css-4raq13{background-color:rgb(55, 160, 244);width:40px;height:20px}.css-1hvgltv{background-color:rgb(3, 14, 24);width:40px;height:20px}</style>
```

```tsx
<ThemeProvider theme={defaultTonalOffsetTheme}>
  <ColorShowcase title="Default tonal offset" color="primary" />
</ThemeProvider>
<ThemeProvider theme={higherTonalOffsetTheme}>
  <ColorShowcase title="Higher tonal offset" color="primary" />
</ThemeProvider>
<ThemeProvider theme={asymmetricTonalOffsetTheme}>
  <ColorShowcase title="Asymmetric tonal offset" color="primary" />
</ThemeProvider>
```

:::details TonalOffset.tsx（コードの全体、86行）
```tsx:TonalOffset.tsx
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import { blue } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const defaultTonalOffsetTheme = createTheme({
  palette: {
    primary: {
      main: blue[500],
    },
  },
});

const higherTonalOffsetTheme = createTheme({
  palette: {
    primary: {
      main: blue[500],
    },
    tonalOffset: 0.5,
  },
});

const asymmetricTonalOffsetTheme = createTheme({
  palette: {
    primary: {
      main: blue[500],
    },
    tonalOffset: {
      light: 0.1,
      dark: 0.9,
    },
  },
});

function ColorShowcase({ title, color }: { title: string; color: string }) {
  const {
    palette: { tonalOffset },
  } = useTheme();

  let caption;
  if (typeof tonalOffset === 'number') {
    caption = tonalOffset;
  } else {
    caption = `{ light: ${tonalOffset.light}, dark: ${tonalOffset.dark} }`;
  }

  return (
    <Stack sx={{ gap: 1, alignItems: 'center' }}>
      <span>
        <b>{title}</b>
      </span>
      <span>{caption}</span>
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

export default function TonalOffset() {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ gap: 8 }}>
      <ThemeProvider theme={defaultTonalOffsetTheme}>
        <ColorShowcase title="Default tonal offset" color="primary" />
      </ThemeProvider>
      <ThemeProvider theme={higherTonalOffsetTheme}>
        <ColorShowcase title="Higher tonal offset" color="primary" />
      </ThemeProvider>
      <ThemeProvider theme={asymmetricTonalOffsetTheme}>
        <ColorShowcase title="Asymmetric tonal offset" color="primary" />
      </ThemeProvider>
    </Stack>
  );
}
```
:::

## 独自の色（Custom colors）

:::message alert
[既定の色](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E6%97%A2%E5%AE%9A%E3%81%AE%E8%89%B2%EF%BC%88default-colors%EF%BC%89)と違い、独自の色のトークンは自動では計算されません。
:::

独自の色を足すには、トークンを手で書くか、`augmentColor`のユーティリティで作る必要があります。

### トークンを手で書く（Provide tokens manually）

最も単純な方法は、すべてのトークン（`main`・`light`・`dark`・`contrastText`）を手で書くことです。

```jsx
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    ochre: {
      main: '#E3D026',
      light: '#E9DB5D',
      dark: '#A29415',
      contrastText: '#242105',
    },
  },
});
```

デモ「ManuallyProvideCustomColor」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#provide-tokens-manually)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-mlggcq"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorOchre css-auh1ln" role="button" style="text-align: center;">Ochre</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-1rzyd18"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-1hyl7pn"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-53fo87"></div></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-auh1ln{--variant-containedColor:#242105;--variant-containedBg:#E3D026;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-mlggcq{display:flex;flex-direction:column;gap:16px;align-items:center}.css-auh1ln.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-auh1ln{color-adjust:exact}}.css-auh1ln:hover{text-decoration:none}.css-auh1ln.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-auh1ln:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-auh1ln:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-auh1ln:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-auh1ln.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-auh1ln.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-auh1ln:hover{--variant-containedBg:#A29415;--variant-textBg:rgba(227, 208, 38, 0.04);--variant-outlinedBorder:#E3D026;--variant-outlinedBg:rgba(227, 208, 38, 0.04)}}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1rzyd18{background-color:#E9DB5D;width:40px;height:20px}.css-1hyl7pn{background-color:#E3D026;width:40px;height:20px}.css-53fo87{background-color:#A29415;width:40px;height:20px}</style>
```

:::details ManuallyProvideCustomColor.tsx（コード、60行）
```tsx:ManuallyProvideCustomColor.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Augment the palette to include an ochre color
declare module '@mui/material/styles' {
  interface Palette {
    ochre: Palette['primary'];
  }

  interface PaletteOptions {
    ochre?: PaletteOptions['primary'];
  }
}

// Update the Button's color options to include an ochre option
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    ochre: true;
  }
}

const theme = createTheme({
  palette: {
    ochre: {
      main: '#E3D026',
      light: '#E9DB5D',
      dark: '#A29415',
      contrastText: '#242105',
    },
  },
});

export default function ManuallyProvideCustomColor() {
  return (
    <ThemeProvider theme={theme}>
      <Stack sx={{ gap: 2, alignItems: 'center' }}>
        <Button variant="contained" color="ochre">
          Ochre
        </Button>
        <Stack direction="row" sx={{ gap: 1 }}>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">light</Typography>
            <Box sx={{ bgcolor: 'ochre.light', width: 40, height: 20 }} />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">main</Typography>
            <Box sx={{ bgcolor: 'ochre.main', width: 40, height: 20 }} />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">dark</Typography>
            <Box sx={{ bgcolor: 'ochre.dark', width: 40, height: 20 }} />
          </Stack>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

:::message
対応している色の形式は、`hex`・`rgb`・`hsl`です。`oklch`のようなほかの形式を使いたいときは、[ネイティブの色](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-variables#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%E3%81%A8%E3%83%8D%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E3%81%AE%E8%89%B2%EF%BC%88css-theme-variables---native-color%EF%BC%89)の機能を有効にする必要があります。
:::

色を加工する必要があるときのために、`@mui/material/styles`は[いくつかのユーティリティ](https://github.com/mui/material-ui/blob/v9.x/packages/mui-material/src/styles/index.d.ts#L52-L67)を用意しています。次の例は、`alpha()`と`getContrastRatio()`のユーティリティを使い、不透明度でトークンを決める例です。

```jsx
import { createTheme, alpha, getContrastRatio } from '@mui/material/styles';

const violetBase = '#7F00FF';
const violetMain = alpha(violetBase, 0.7);

const theme = createTheme({
  palette: {
    violet: {
      main: violetMain,
      light: alpha(violetBase, 0.5),
      dark: alpha(violetBase, 0.9),
      contrastText: getContrastRatio(violetMain, '#fff') > 4.5 ? '#fff' : '#111',
    },
  },
});
```

デモ「UsingStylesUtils」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#provide-tokens-manually)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-mlggcq"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorViolet css-daz35q" role="button" style="text-align: center;">Violet</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-1y6jfdj"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-1kblyps"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-qq6rog"></div></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-daz35q{--variant-containedColor:#fff;--variant-containedBg:rgba(127, 0, 255, 0.7);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-mlggcq{display:flex;flex-direction:column;gap:16px;align-items:center}.css-daz35q.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-daz35q{color-adjust:exact}}.css-daz35q:hover{text-decoration:none}.css-daz35q.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-daz35q:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-daz35q:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-daz35q:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-daz35q.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-daz35q.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-daz35q:hover{--variant-containedBg:rgba(127, 0, 255, 0.9);--variant-textBg:rgba(127, 0, 255, 0.04);--variant-outlinedBorder:rgba(127, 0, 255, 0.7);--variant-outlinedBg:rgba(127, 0, 255, 0.04)}}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1y6jfdj{background-color:rgba(127, 0, 255, 0.5);width:40px;height:20px}.css-1kblyps{background-color:rgba(127, 0, 255, 0.7);width:40px;height:20px}.css-qq6rog{background-color:rgba(127, 0, 255, 0.9);width:40px;height:20px}</style>
```

:::details UsingStylesUtils.tsx（コード、68行）
```tsx:UsingStylesUtils.tsx
import {
  createTheme,
  ThemeProvider,
  alpha,
  getContrastRatio,
} from '@mui/material/styles';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Augment the palette to include a violet color
declare module '@mui/material/styles' {
  interface Palette {
    violet: Palette['primary'];
  }

  interface PaletteOptions {
    violet?: PaletteOptions['primary'];
  }
}

// Update the Button's color options to include a violet option
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    violet: true;
  }
}

const violetBase = '#7F00FF';
const violetMain = alpha(violetBase, 0.7);

const theme = createTheme({
  palette: {
    violet: {
      main: violetMain,
      light: alpha(violetBase, 0.5),
      dark: alpha(violetBase, 0.9),
      contrastText: getContrastRatio(violetMain, '#fff') > 4.5 ? '#fff' : '#111',
    },
  },
});

export default function UsingStylesUtils() {
  return (
    <ThemeProvider theme={theme}>
      <Stack sx={{ gap: 2, alignItems: 'center' }}>
        <Button variant="contained" color="violet">
          Violet
        </Button>
        <Stack direction="row" sx={{ gap: 1 }}>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">light</Typography>
            <Box sx={{ bgcolor: 'violet.light', width: 40, height: 20 }} />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">main</Typography>
            <Box sx={{ bgcolor: 'violet.main', width: 40, height: 20 }} />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">dark</Typography>
            <Box sx={{ bgcolor: 'violet.dark', width: 40, height: 20 }} />
          </Stack>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

### augmentColorのユーティリティでトークンを作る（Generate tokens using augmentColor utility）

ほかに、パレットの`augmentColor`のユーティリティを使って、`light`・`dark`・`contrastText`のトークンを作る方法もあります。これは既定のパレットの色に使われているのと同じ関数です。この方法では、テーマを2段階で作り、ほかのトークンの元になる`main`のトークンを渡す必要があります。

```jsx
import { createTheme } from '@mui/material/styles';

let theme = createTheme({
  // Theme customization goes here as usual, including tonalOffset and/or
  // contrastThreshold as the augmentColor() function relies on these
});

theme = createTheme(theme, {
  // Custom colors created with augmentColor go here
  palette: {
    salmon: theme.palette.augmentColor({
      color: {
        main: '#FF5733',
      },
      name: 'salmon',
    }),
  },
});
```

デモ「UsingAugmentColor」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#generate-tokens-using-augmentcolor-utility)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-mlggcq"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorSalmon css-zjsn75" role="button" style="text-align: center;">Salmon</span><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-qnaivh"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-1du0hq1"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-1wtklea"></div></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-zjsn75{--variant-containedColor:#fff;--variant-containedBg:#FF5733;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-mlggcq{display:flex;flex-direction:column;gap:16px;align-items:center}.css-zjsn75.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-zjsn75{color-adjust:exact}}.css-zjsn75:hover{text-decoration:none}.css-zjsn75.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-zjsn75:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-zjsn75:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-zjsn75:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-zjsn75.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-zjsn75.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-zjsn75:hover{--variant-containedBg:rgb(178, 60, 35);--variant-textBg:rgba(255, 87, 51, 0.04);--variant-outlinedBorder:#FF5733;--variant-outlinedBg:rgba(255, 87, 51, 0.04)}}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-qnaivh{background-color:rgb(255, 120, 91);width:40px;height:20px}.css-1du0hq1{background-color:#FF5733;width:40px;height:20px}.css-1wtklea{background-color:rgb(178, 60, 35);width:40px;height:20px}</style>
```

:::details UsingAugmentColor.tsx（コード、66行）
```tsx:UsingAugmentColor.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Augment the palette to include a salmon color
declare module '@mui/material/styles' {
  interface Palette {
    salmon: Palette['primary'];
  }

  interface PaletteOptions {
    salmon?: PaletteOptions['primary'];
  }
}

// Update the Button's color options to include a salmon option
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    salmon: true;
  }
}

let theme = createTheme({
  // Theme customization goes here as usual, including tonalOffset and/or
  // contrastThreshold as the augmentColor() function relies on these
});

theme = createTheme(theme, {
  // Custom colors created with augmentColor go here
  palette: {
    salmon: theme.palette.augmentColor({
      color: {
        main: '#FF5733',
      },
      name: 'salmon',
    }),
  },
});

export default function UsingAugmentColor() {
  return (
    <ThemeProvider theme={theme}>
      <Stack sx={{ gap: 2, alignItems: 'center' }}>
        <Button variant="contained" color="salmon">
          Salmon
        </Button>
        <Stack direction="row" sx={{ gap: 1 }}>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">light</Typography>
            <Box sx={{ bgcolor: 'salmon.light', width: 40, height: 20 }} />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">main</Typography>
            <Box sx={{ bgcolor: 'salmon.main', width: 40, height: 20 }} />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="body2">dark</Typography>
            <Box sx={{ bgcolor: 'salmon.dark', width: 40, height: 20 }} />
          </Stack>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

このユーティリティで決めた色には、[コントラストのしきい値](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E3%82%B3%E3%83%B3%E3%83%88%E3%83%A9%E3%82%B9%E3%83%88%E3%81%AE%E3%81%97%E3%81%8D%E3%81%84%E5%80%A4%EF%BC%88contrast-threshold%EF%BC%89)と[色調のずらし幅](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E8%89%B2%E8%AA%BF%E3%81%AE%E3%81%9A%E3%82%89%E3%81%97%E5%B9%85%EF%BC%88tonal-offset%EF%BC%89)の値が使われます。

### コンポーネントで使う（Using in components）

独自の色を足したあとは、既定のパレットの色と同じように、コンポーネントで使えます。

```js
<Button color="custom">
```

### TypeScript

TypeScriptを使っているときは、独自の色のために[モジュール拡張](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typescript#theme%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customization-of-theme%EF%BC%89)を使う必要があります。

パレットに独自の色を足すには、`Palette`と`PaletteOptions`のインターフェースにその色を足す必要があります。

```ts
declare module '@mui/material/styles' {
  interface Palette {
    custom: Palette['primary'];
  }

  interface PaletteOptions {
    custom?: PaletteOptions['primary'];
  }
}
```

コンポーネントの`color`のpropに独自の色を使うには、そのコンポーネントの`PropsColorOverrides`のインターフェースにその色を足す必要があります。次の例は、Buttonコンポーネントでの書き方です。

```ts
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    custom: true;
  }
}
```

:::message
【この本の注釈】補足：`PropsColorOverrides`は、コンポーネントごとに`ButtonPropsColorOverrides`・`ChipPropsColorOverrides`のような名前で用意されています。`color`のpropを持つコンポーネントごとに、使う独自の色を足します（根拠：MUI v9.6.0の型の`Button.d.ts`と`Chip.d.ts`）。
:::

## 色のトークンを足す（Adding color tokens）

新しい[色のトークン](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E8%89%B2%E3%81%AE%E3%83%88%E3%83%BC%E3%82%AF%E3%83%B3%EF%BC%88color-tokens%EF%BC%89)を足すには、次のように、その色のオブジェクトに含めます。

```jsx
import { createTheme } from '@mui/material/styles';
import { blue } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      light: blue[300],
      main: blue[500],
      dark: blue[700],
      darker: blue[900],
    },
  },
});
```

デモ「AddingColorTokens」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#adding-color-tokens)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-5ax1kt"><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">light</p><div class="MuiBox-root css-f1l708"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">main</p><div class="MuiBox-root css-ymjuyb"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">dark</p><div class="MuiBox-root css-vefgja"></div></div><div class="MuiStack-root css-dvxtzn"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">darker</p><div class="MuiBox-root css-1vulueu"></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-5ax1kt{display:flex;flex-direction:row;gap:8px}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-f1l708{background-color:#64b5f6;width:40px;height:20px}.css-ymjuyb{background-color:#2196f3;width:40px;height:20px}.css-vefgja{background-color:#1976d2;width:40px;height:20px}.css-1vulueu{background-color:#0d47a1;width:40px;height:20px}</style>
```

:::details AddingColorTokens.tsx（コード、51行）
```tsx:AddingColorTokens.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { blue } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

declare module '@mui/material/styles' {
  interface PaletteColor {
    darker?: string;
  }

  interface SimplePaletteColorOptions {
    darker?: string;
  }
}

const theme = createTheme({
  palette: {
    primary: {
      light: blue[300],
      main: blue[500],
      dark: blue[700],
      darker: blue[900],
    },
  },
});

export default function AddingColorTokens() {
  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" sx={{ gap: 1 }}>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">light</Typography>
          <Box sx={{ bgcolor: `primary.light`, width: 40, height: 20 }} />
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">main</Typography>
          <Box sx={{ bgcolor: `primary.main`, width: 40, height: 20 }} />
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">dark</Typography>
          <Box sx={{ bgcolor: `primary.dark`, width: 40, height: 20 }} />
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>
          <Typography variant="body2">darker</Typography>
          <Box sx={{ bgcolor: `primary.darker`, width: 40, height: 20 }} />
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

### TypeScript

TypeScriptを使っているときは、[モジュール拡張](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typescript#theme%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customization-of-theme%EF%BC%89)を使い、新しい色のトークンを`PaletteColor`と`SimplePaletteColorOptions`のインターフェースに次のように足す必要があります。

```ts
declare module '@mui/material/styles' {
  interface PaletteColor {
    darker?: string;
  }

  interface SimplePaletteColorOptions {
    darker?: string;
  }
}
```

## パレットの外の色（Non-palette colors）

`theme.palette`の外に色を足す方法は、[テーマ設定の独自の変数](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theming#%E7%8B%AC%E8%87%AA%E3%81%AE%E5%A4%89%E6%95%B0%EF%BC%88custom-variables%EF%BC%89)を参照してください。

## アクセシビリティ（Accessibility）

[WCAG 2.2の達成基準1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)で決められた、少なくとも4.5:1の最小のコントラストを満たすには、次のように[コントラストのしきい値](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E3%82%B3%E3%83%B3%E3%83%88%E3%83%A9%E3%82%B9%E3%83%88%E3%81%AE%E3%81%97%E3%81%8D%E3%81%84%E5%80%A4%EF%BC%88contrast-threshold%EF%BC%89)を4.5にした独自のテーマを作ります。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});
```

:::message alert
`contrastThreshold`のパラメーターは、逆効果になる結果を生むことがあります。[APCA](https://contrast.tools/?tab=apca)での色のコントラストが良くなっているかを確かめてください（WCAG 3はこの新しいアルゴリズムを[使う予定です](https://typefully.com/DanHollick/wcag-3-and-apca-sle13GMW2Brp)）。
:::

### Windowsのハイコントラストモード（Windows High Contrast mode）

Windowsのハイコントラストモード（[強制カラー](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)とも呼ばれます）でコンポーネントを見やすくするには、v9.1.0から使える`enhanceHighContrast`のテーマの拡張関数を使います。この関数は、作り終えたテーマを受け取り、影響を受けるコンポーネントに`@media (forced-colors: active)`の上書きを当てたテーマを返します。

```js
import { createTheme, enhanceHighContrast } from '@mui/material/styles';

const theme = enhanceHighContrast(createTheme());
```

既定では、[CSSのシステムカラーのキーワード](https://www.w3.org/TR/css-color-4/#css-system-colors)（`Highlight`、`HighlightText`、`ButtonBorder`など）を使います。ブランドやデザインの要件に合わせて、個々のトークンをほかの[システムカラー](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/system-color)で上書きできます。対になるトークンを上書きするときは、互いの対比がブラウザーで保証されている値を選んでください。たとえば、`SelectedItem`は必ず`SelectedItemText`と、`Highlight`は`HighlightText`と対になります。

```js
import { createTheme, enhanceHighContrast } from '@mui/material/styles';

const theme = enhanceHighContrast(createTheme(), {
  // Use the system's selection colors for active or toggled controls.
  activeBackground: 'SelectedItem',
  activeText: 'SelectedItemText',
});
```

使えるトークンは次のとおりです。いまの環境で、ブラウザーがそれぞれのシステムカラーのキーワードをどの色にしているかも示しています。

デモ「HighContrastTokens」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/palette/#windows-high-contrast-mode)）

:::details HighContrastTokens.jsx（コード、111行）
```jsx:HighContrastTokens.jsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// TODO: Ideally this should be generated from the HighContrastTokens TS interface
// rather than maintained manually, but auto-extraction would lose descriptions and
// default values. A solution that exports token metadata from the interface is needed.
const tokens = [
  {
    token: 'disabled',
    color: 'GrayText',
    description: 'Color for disabled elements',
  },
  { token: 'error', color: 'ActiveText', description: 'Color for error states' },
  {
    token: 'selectedBackground',
    color: 'SelectedItem',
    description: 'Background color for selected items',
  },
  {
    token: 'selectedText',
    color: 'SelectedItemText',
    description: 'Text color on selected items',
  },
  {
    token: 'activeBackground',
    color: 'Highlight',
    description: 'Background color for active or toggled controls',
  },
  {
    token: 'activeText',
    color: 'HighlightText',
    description: 'Text color on active or toggled controls',
  },
  {
    token: 'buttonBorder',
    color: 'ButtonBorder',
    description: 'Border color for interactive controls',
  },
  {
    token: 'buttonText',
    color: 'ButtonText',
    description: 'Text and icon color on buttons',
  },
  {
    token: 'canvas',
    color: 'Canvas',
    description: 'Background color for the page or canvas',
  },
];

const Table = styled('table')(({ theme }) => ({
  width: '100%',
  borderCollapse: 'collapse',
  ...theme.typography.body2,
}));

const Th = styled('th')(({ theme }) => ({
  textAlign: 'left',
  padding: theme.spacing(1, 2),
  borderBottom: `2px solid ${theme.palette.divider}`,
  whiteSpace: 'nowrap',
}));

const Td = styled('td')(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderBottom: `1px solid ${theme.palette.divider}`,
  verticalAlign: 'middle',
}));

const ColorSwatch = styled('div')(({ theme }) => ({
  display: 'inline-block',
  width: theme.spacing(3),
  height: theme.spacing(3),
  marginRight: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  outline: '1px solid ButtonBorder',
  verticalAlign: 'middle',
}));

export default function HighContrastTokens() {
  return (
    <Box sx={{ width: '100%', overflowX: 'auto' }}>
      <Table>
        <thead>
          <tr>
            <Th>Token</Th>
            <Th>Default</Th>
            <Th>Description</Th>
          </tr>
        </thead>
        <tbody>
          {tokens.map(({ token, color, description }) => (
            <tr key={token}>
              <Td>
                <code>{token}</code>
              </Td>
              <Td>
                <ColorSwatch style={{ backgroundColor: color }} />
                <Typography component="code" variant="body2">
                  {color}
                </Typography>
              </Td>
              <Td sx={{ color: 'text.secondary' }}>{description}</Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Box>
  );
}
```
:::

## 色を選ぶ（Picking colors）

参考になるものを探していますか。Material Designのチームは、そのための[パレットを設定するツール](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E8%89%B2%E3%82%92%E9%81%B8%E3%81%B6%EF%BC%88picking-colors%EF%BC%89)を作っています。

## 配色（Color schemes）

テーマを分けて作らずに、組み込みのライトとダークの両方の配色を足すには、`colorSchemes: { light: true, dark: true }`を使います。これで、両方の配色の既定のトークンが作られます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  colorSchemes: {
    light: true,
    dark: true,
  },
});
```

それぞれの配色の既定のトークンを上書きするには、次のように、同じ[パレットのオブジェクト](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customization%EF%BC%89)を使います。

```js
const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#FF5733',
        },
        // ...other tokens
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#E0C2FF',
        },
        // ...other tokens
      },
    },
  },
});
```

:::message alert
`colorSchemes`のAPIは`palette`のAPIを拡張したもので、Material UI v6からはこの目的に推奨されるAPIです。`colorSchemes`と`palette`の両方を渡すと、後者が前者で決めたスタイルを上書きします。

```js
const theme = createTheme({
  palette: {
    primary: {
      main: '...',
    },
  },
  colorSchemes: {
    light: {
      // This will be replaced by the palette defined above
      palette: {
        primary: {
          main: '...',
        },
      },
    },
    dark: { ... },
  },
});
```

:::

## ダークモード（Dark mode）

テーマにダークモードを用意する方法の詳細は、[ダークモードのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dark-mode#%E3%83%80%E3%83%BC%E3%82%AF%E3%83%A2%E3%83%BC%E3%83%89%EF%BC%88dark-mode%EF%BC%89)を参照してください。
