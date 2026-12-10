---
title: "テーマのキー：palette.primary（2/2）"
---

- `light`は、`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色です
- `dark`は、`main`を`tonalOffset`の1.5倍（既定値では`0.3`）のぶん暗くした色です
- `contrastText`は、上の「`palette.primary.contrastText`」の決め方で決まります

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-e6zdh1"><div class="MuiStack-root css-rnsgl3"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1ccc7pj" role="button" style="text-align: center;">Save</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1pkvmpq" role="button" style="text-align: center;">Cancel</span><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1c693j"><input data-indeterminate="false" aria-label="Done" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="MuiStack-root css-kvb41a"><div class="MuiBox-root css-1vm3s8b">light: rgb(51, 135, 124)</div><div class="MuiBox-root css-1o66o9t">main: #00695c</div><div class="MuiBox-root css-1q9n3qd">dark: rgb(0, 73, 64)</div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1ccc7pj{--variant-outlinedColor:#00695c;--variant-outlinedBorder:rgba(0, 105, 92, 0.5);--variant-containedColor:#fff;--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1pkvmpq{--variant-outlinedColor:#00695c;--variant-outlinedBorder:rgba(0, 105, 92, 0.5);--variant-containedColor:#fff;--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-e6zdh1{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff}.css-e6zdh1>:not(style):not(style){margin:0}.css-e6zdh1>:not(style)~:not(style){margin-top:16px}.css-rnsgl3{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.css-1ccc7pj.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ccc7pj{color-adjust:exact}}.css-1ccc7pj:hover{text-decoration:none}.css-1ccc7pj.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1ccc7pj:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1ccc7pj:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1ccc7pj:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1ccc7pj.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1ccc7pj.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1ccc7pj:hover{--variant-containedBg:rgb(0, 73, 64);--variant-textBg:rgba(0, 105, 92, 0.04);--variant-outlinedBorder:#00695c;--variant-outlinedBg:rgba(0, 105, 92, 0.04)}}.css-1pkvmpq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pkvmpq{color-adjust:exact}}.css-1pkvmpq:hover{text-decoration:none}.css-1pkvmpq.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1pkvmpq.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1pkvmpq:hover{--variant-containedBg:rgb(0, 73, 64);--variant-textBg:rgba(0, 105, 92, 0.04);--variant-outlinedBorder:#00695c;--variant-outlinedBg:rgba(0, 105, 92, 0.04)}}.css-1c693j{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0, 0, 0, 0.6)}.css-1c693j.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1c693j{color-adjust:exact}}.css-1c693j:hover{background-color:rgba(0, 105, 92, 0.04)}.css-1c693j.Mui-checked,.css-1c693j.MuiCheckbox-indeterminate{color:#00695c}.css-1c693j.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: none){.css-1c693j:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-kvb41a{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap}.css-1vm3s8b{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;background-color:rgb(51, 135, 124);color:#fff}.css-1o66o9t{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;background-color:#00695c;color:#fff}.css-1q9n3qd{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;background-color:rgb(0, 73, 64);color:#fff}</style>
```

```tsx:CustomPrimary.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// main だけを渡す。light・dark・contrastText は、main から計算される
const theme = createTheme({
  palette: {
    primary: { main: '#00695c' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;

export default function CustomPrimary() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <Box
              key={shade}
              sx={{ px: 2, py: 1, borderRadius: 1, bgcolor: `primary.${shade}`, color: 'primary.contrastText' }}
            >
              {shade}: {theme.palette.primary[shade]}
            </Box>
          ))}
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```

計算された色が合わないときは、`light`、`dark`、`contrastText`も自分で渡します。渡したキーは計算されません。

```ts
const theme = createTheme({
  palette: {
    primary: {
      main: '#00695c',
      light: '#4db6ac',
      dark: '#004d40',
      contrastText: '#fff',
    },
  },
});
```

MUIの色のオブジェクト（`@mui/material/colors`）を、そのまま渡すこともできます。このとき、`main`には`500`、`light`には`300`、`dark`には`700`の色が使われます。

```ts
import { teal } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: teal,
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.primary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`25 118 210`です。`rgba(var(--mui-palette-primary-mainChannel) / 0.5)`のように書くと、`main`を半分の濃さにした色になります。

### `palette.primary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`66 165 245`です。

### `palette.primary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`21 101 192`です。

### `palette.primary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

:::message
v9では、半透明の色を作るには`theme.alpha()`を使うのが簡単です。`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず同じ色になります。
:::

## 型

`palette.primary`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`だけが必須です。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

interface SimplePaletteColorOptions {
  light?: string;
  main: string;
  dark?: string;
  contrastText?: string;
}
```
