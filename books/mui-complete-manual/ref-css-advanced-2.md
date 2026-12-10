---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（2/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Right-to-left support](https://mui.com/material-ui/customization/right-to-left/)
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 右から左への対応（Right-to-left support）

アラビア語、ペルシア語、ヘブライ語などの言語に対応するために、Material UIで右から左（RTL）の文字の向きを実装する方法を説明します。

:::message
【この本の注釈】このページの要点
- RTLに対応するには、HTMLの`dir`、テーマの`direction`、スタイルのRTLプラグインの3つを設定します
- `dir="rtl"`はページ全体の`<html>`にも、個々の要素にも付けられます。ポータルを使うDialogなどには直接付けます
- Emotionでは`CacheProvider`、styled-componentsでは`StyleSheetManager`に`rtlPlugin`を渡します
- 一部のスタイルだけ向きを反転させたくないときは、`/* @noflip */`を書きます
:::

## 設定（Setup）

このガイドでは、RTLの言語に対応するために、Material UIの文字を扱うコンポーネントの向きを変える3つの手順を説明します。次のデモのようになります。

デモ「RtlDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/right-to-left/#setup)）

```html-embed
<div class="mui-demo"><div dir="rtl"><div class="MuiFormControl-root MuiTextField-root muirtl-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined muirtl-160rfsr" data-shrink="false" for="_r_2_" id="_r_2_-label">ملصق</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl muirtl-iz33ar"><span aria-invalid="false" aria-describedby="_r_2_-helper-text" id="_r_2_" class="MuiInputBase-input MuiOutlinedInput-input muirtl-11jpb82" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline muirtl-5v2ak0"><legend class="muirtl-81qg8w"><span>ملصق</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained muirtl-1kinjm4" id="_r_2_-helper-text">هذا نص مساعد</p></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.muirtl-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0px;padding:0px;margin:0px;border:0px;vertical-align:top}.muirtl-aqpfg7{display:block;transform-origin:right top;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:absolute;right:0px;top:0px;transition:color 200ms cubic-bezier(0,0,0.2,1),transform 200ms cubic-bezier(0,0,0.2,1),max-width 200ms cubic-bezier(0,0,0.2,1);z-index:1;pointer-events:none;transform:translate(-14px,16px) scale(1);max-width:calc(100% - 24px)}.muirtl-160rfsr{color:rgba(0,0,0,0.6);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0px;display:block;transform-origin:right top;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:absolute;right:0px;top:0px;transition:color 200ms cubic-bezier(0,0,0.2,1),transform 200ms cubic-bezier(0,0,0.2,1),max-width 200ms cubic-bezier(0,0,0.2,1);z-index:1;pointer-events:none;transform:translate(-14px,16px) scale(1);max-width:calc(100% - 24px)}.muirtl-160rfsr.Mui-focused{color:rgb(25,118,210)}.muirtl-160rfsr.Mui-disabled{color:rgba(0,0,0,0.38)}.muirtl-160rfsr.Mui-error{color:rgb(211,47,47)}.muirtl-iz33ar{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;cursor:text;display:inline-flex;-webkit-box-align:center;align-items:center;position:relative;border-radius:4px}.muirtl-iz33ar.Mui-disabled{color:rgba(0,0,0,0.38);cursor:default}.muirtl-iz33ar:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.87)}@media (hover: none){.muirtl-iz33ar:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.23)}}.muirtl-iz33ar.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.muirtl-iz33ar.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:rgb(25,118,210)}.muirtl-iz33ar.Mui-error .MuiOutlinedInput-notchedOutline{border-color:rgb(211,47,47)}.muirtl-iz33ar.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.muirtl-11jpb82{font:inherit;letter-spacing:inherit;color:currentcolor;border:0px;box-sizing:content-box;background:none;height:1.4375em;margin:0px;-webkit-tap-highlight-color:transparent;display:block;min-width:0px;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.muirtl-11jpb82::-webkit-input-placeholder{color:currentcolor;opacity:0.42;transition:opacity 200ms cubic-bezier(0.4,0,0.2,1)}.muirtl-11jpb82:focus{outline:0px}.muirtl-11jpb82:invalid{box-shadow:none}.muirtl-11jpb82::-webkit-search-decoration{appearance:none}label[data-shrink="false"] + .MuiInputBase-formControl .muirtl-11jpb82::-webkit-input-placeholder{opacity:0 !important}label[data-shrink="false"] + .MuiInputBase-formControl .muirtl-11jpb82:focus::-webkit-input-placeholder{opacity:0.42}.muirtl-11jpb82.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.muirtl-11jpb82:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.muirtl-11jpb82:-webkit-autofill{border-radius:inherit}.muirtl-h2v8xi{border-color:rgba(0,0,0,0.23)}.muirtl-5v2ak0{text-align:right;position:absolute;inset:-5px 0px 0px;margin:0px;padding:0px 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.muirtl-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0px;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0,0,0.2,1);white-space:nowrap}.muirtl-81qg8w > span{padding-right:5px;padding-left:5px;display:inline-block;opacity:0;visibility:visible}.muirtl-1kinjm4{color:rgba(0,0,0,0.6);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:right;margin:3px 14px 0px}.muirtl-1kinjm4.Mui-disabled{color:rgba(0,0,0,0.38)}.muirtl-1kinjm4.Mui-error{color:rgb(211,47,47)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<CacheProvider value={cacheRtl}>
  <ThemeProvider theme={theme}>
    <div dir="rtl">
      <TextField
        label="ملصق"
        placeholder="العنصر النائب"
        helperText="هذا نص مساعد"
        variant="outlined"
      />
    </div>
  </ThemeProvider>
</CacheProvider>
```

:::details RtlDemo.tsx（コードの全体、40行）
```tsx:RtlDemo.tsx
import type { Theme } from '@mui/material/styles';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { prefixer } from 'stylis';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

// Consuming the outer theme is only required with coexisting themes, like in this documentation.
// If your app/website doesn't deal with this, you can have just:
// const theme = createTheme({ direction: 'rtl' })
const theme = (outerTheme: Theme) =>
  createTheme({
    direction: 'rtl',
    palette: {
      mode: outerTheme.palette.mode,
    },
  });

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

export default function RtlDemo() {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <div dir="rtl">
          <TextField
            label="ملصق"
            placeholder="العنصر النائب"
            helperText="هذا نص مساعد"
            variant="outlined"
          />
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}
```
:::

### 1. HTMLの向きを設定する（1. Set the HTML direction）

文字の向きは、用途に応じて、全体（アプリ全体）にも、局所的（個々のコンポーネント）にも設定できます。

#### 全体に設定する（Globally）

全体の文字の向きを設定するには、アプリのルートの`<html>`に`dir="rtl"`を付けます。

```html
<html dir="rtl"></html>
```

ルートの`<html>`要素に`dir`属性を直接付けられないときは、回避策として、ページがレンダーされる前にJavaScriptのAPIを使います。

```js
document.documentElement.setAttribute('dir', 'rtl');
```

#### 局所的に設定する（Locally）

文字の向きを、ある要素とその子に限りたいときは、ほかのHTML要素やReactのコンポーネントに`dir="rtl"`属性を付けます。

:::message alert
Reactのポータルを使うコンポーネント（[Dialog](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-dialogs#%E3%83%80%E3%82%A4%E3%82%A2%E3%83%AD%E3%82%B0%EF%BC%88dialog%EF%BC%89)など）は、親から`dir`属性を受け継ぎません。実際には親のDOMツリーの外にレンダーされるためです。

全体の向きが右から左に設定されていないときは、これらのコンポーネントに`dir`属性を直接付ける必要があります。

```jsx
<Box dir="rtl">
  <Dialog /> // ❌ this Dialog will still be left-to-right (the default)
</Box>
<Box dir="rtl">
  <Dialog dir="rtl" /> // ✅ this Dialog will be right-to-left as intended
</Box>
```

:::

### 2. テーマの向きを設定する（2. Set the theme direction）

`createTheme()`のAPIを使い、テーマの向きを`'rtl'`にします。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  direction: 'rtl',
});
```

### 3. RTLのスタイルのプラグインを設定する（3. Configure RTL style plugin）

次のコマンドのどれかで、`@mui/stylis-plugin-rtl`を入れます。

```bash:npm
npm install stylis @mui/stylis-plugin-rtl
```

```bash:pnpm
pnpm add stylis @mui/stylis-plugin-rtl
```

```bash:yarn
yarn add stylis @mui/stylis-plugin-rtl
```

#### Emotionで使う（With Emotion）

Emotionを使っているときは、[CacheProvider](https://emotion.sh/docs/cache-provider)を使い、`@mui/stylis-plugin-rtl`の`rtlPlugin`を使う新しいキャッシュのインスタンスを作って、アプリのツリーのいちばん上に置きます。

```jsx
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';

// Create rtl cache
const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

function Rtl(props) {
  return <CacheProvider value={rtlCache}>{props.children}</CacheProvider>;
}
```

#### styled-componentsで使う（With styled-components）

styled-componentsを使っているときは、[StyleSheetManager](https://styled-components.com/docs/api#stylesheetmanager)を使い、`stylisPlugins`のプロパティに`rtlPlugin`を渡します。

```jsx
import { StyleSheetManager } from 'styled-components';
import rtlPlugin from '@mui/stylis-plugin-rtl';

function Rtl(props) {
  return (
    <StyleSheetManager stylisPlugins={[rtlPlugin]}>
      {props.children}
    </StyleSheetManager>
  );
}
```

## 局所的にRTLをやめる（Opting out of RTL locally）

特定のコンポーネントでRTLを無効にするには、テンプレートリテラルの構文を使い、`/* @noflip */`の指示を書きます。

```js
const LeftToRightTextInRtlApp = styled('div')`
  /* @noflip */
  text-align: left;
`;
```

デモ「RtlOptOut」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/right-to-left/#opting-out-of-rtl-locally)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1age63q"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Toggle RTL</span></label><div class="MuiBox-root mui-x3h0ex"><div class="mui-xd87ek">RTL normal behavior</div><div class="mui-107oghv">RTL noflip</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1age63q{width:100%;display:flex}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.mui-x3h0ex{-webkit-box-flex:1;flex-grow:1;margin-left:calc(2 * var(--mui-spacing));margin-right:calc(2 * var(--mui-spacing))}.mui-xd87ek{text-align:left}.mui-107oghv{text-align:left}</style>
```

```tsx
<FormControlLabel
  control={<Switch onChange={handleChange} />}
  label="Toggle RTL"
/>
<CacheProvider value={rtl ? rtlCache : ltrCache}>
  <Box sx={{ flexGrow: 1, mx: 2 }} dir={rtl ? 'rtl' : undefined}>
    <Normal>RTL normal behavior</Normal>
    <Noflip>RTL noflip</Noflip>
  </Box>
</CacheProvider>
```

:::details RtlOptOut.tsx（コードの全体、50行）
```tsx:RtlOptOut.tsx
import * as React from 'react';
import { prefixer } from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

const Normal = styled('div')`
  text-align: left;
`;

const Noflip = styled('div')`
  /* @noflip */
  text-align: left;
`;

const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

const ltrCache = createCache({
  key: 'mui',
});

export default function RtlOptOut() {
  const [rtl, setRtl] = React.useState(false);

  const handleChange = () => {
    setRtl(!rtl);
  };

  return (
    <Box sx={{ width: '100%', display: 'flex' }}>
      <FormControlLabel
        control={<Switch onChange={handleChange} />}
        label="Toggle RTL"
      />
      <CacheProvider value={rtl ? rtlCache : ltrCache}>
        <Box sx={{ flexGrow: 1, mx: 2 }} dir={rtl ? 'rtl' : undefined}>
          <Normal>RTL normal behavior</Normal>
          <Noflip>RTL noflip</Noflip>
        </Box>
      </CacheProvider>
    </Box>
  );
}
```
:::

# フォーカスの表示（Focus visible）

Material UIのコンポーネント全体に、キーボードでのフォーカスを示す外側の線または内側の線を当てます。

バージョン9.4から、Material UIは、キーボードでのフォーカスを目に見える形で示す表示に、CSSで組み込みの対応をしています。このページのデモは、フォーカスの表示だけを見せるために、リップルを無効にしています。

:::message
【この本の注釈】このページの要点
- テーマに`focusVisible: true`を指定すると、ButtonBaseから派生するコンポーネントに、キーボードでフォーカスしたときの表示が付きます
- 既定の表示は、`palette.primary.main`の色で2pxの実線を、2px離して描くoutlineです
- `focusVisible`にCSSのオブジェクトを渡すと、色を変えたり、box-shadowを重ねたり、outlineをbox-shadowに置き換えたりできます
- Tabのように内側に表示を描くコンポーネントは、`insetOverrides`で表示を変えます
- 有効にすると、Chipなどの半透明の背景によるフォーカスのスタイルは取り除かれ、テーマの表示に統一されます
:::

## 使い方（Usage）

テーマに`focusVisible: true`を設定すると、[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)から派生するすべてのコンポーネントに、キーボードでフォーカスを受けたとき（マウスなどではなく）に既定のフォーカスの表示が描かれます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({ focusVisible: true });
```

既定のフォーカスの表示は、`palette.primary.main`の色で2ピクセルの実線のoutlineを、2ピクセル離して描くものです。

デモ「FocusVisibleDefault」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#usage)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1cdg1u5"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.</p><div class="MuiStack-root css-1x4jos1"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1txc2fo" role="button" style="text-align: center;">Outlined</span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-3zprud" aria-label="delete" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1txc2fo{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-3zprud{--IconButton-hoverBg:rgba(0, 0, 0, 0.04);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:rgba(0,0,0,0.54);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1cdg1u5{display:flex;flex-direction:column;align-items:center}.css-1cdg1u5>:not(style):not(style){margin:0}.css-1cdg1u5>:not(style)~:not(style){margin-top:16px}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1x4jos1{display:flex;flex-direction:row;align-items:center}.css-1x4jos1>:not(style):not(style){margin:0}.css-1x4jos1>:not(style)~:not(style){margin-left:16px}.css-1txc2fo.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1txc2fo{color-adjust:exact}}.css-1txc2fo.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-1txc2fo:hover{text-decoration:none}.css-1txc2fo.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1txc2fo.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1txc2fo:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-3zprud.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-3zprud{color-adjust:exact}}.css-3zprud.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-3zprud:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-3zprud:hover{background-color:transparent}}.css-3zprud.Mui-disabled{background-color:transparent;color:rgba(0, 0, 0, 0.26)}.css-3zprud.MuiIconButton-loading{color:transparent}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Stack spacing={2} sx={{ alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">
      Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.
    </Typography>
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Button variant="outlined">Outlined</Button>
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
    </Stack>
  </Stack>
</ThemeProvider>
```

:::details FocusVisibleDefault.tsx（コードの全体、32行）
```tsx:FocusVisibleDefault.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleDefault() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> to move keyboard focus — the ring appears on focus.
        </Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Button variant="outlined">Outlined</Button>
          <IconButton aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

:::message

outlineを使う理由

CSSの`outline`は、Webの標準にある最も一般的な表示で、ハイコントラストの配色モードを含むほとんどの環境で動きます。
:::

### 内側のフォーカスの表示（Inner focus indicator）

`Tab`などの一部のコンポーネントは、`overflow`で切り取るコンテナーに切られたり、ほかの要素と重なったりしないように、フォーカスの表示を内側に描きます。

デモ「FocusVisibleInner」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#inner-focus-indicator)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1cdg1u5"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs scroller cannot clip it.</p><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-1obvt7p" role="tab" aria-selected="true">One</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-1obvt7p" role="tab" aria-selected="false">Two</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-1obvt7p" role="tab" aria-selected="false">Three</span></div><span class="MuiTabs-indicator css-jkmkwa" style="left: 0px; width: 90px;"></span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1cdg1u5{display:flex;flex-direction:column;align-items:center}.css-1cdg1u5>:not(style):not(style){margin:0}.css-1cdg1u5>:not(style)~:not(style){margin-top:16px}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-1obvt7p{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0, 0, 0, 0.6)}.css-1obvt7p.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1obvt7p{color-adjust:exact}}.css-1obvt7p.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-1obvt7p.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:-6px;box-shadow:inset var(--_focusVisible-shadow, 0 0)}.css-1obvt7p.Mui-selected{color:#1976d2}.css-1obvt7p.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-jkmkwa{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:#1976d2}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Stack spacing={2} sx={{ alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">
      Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs
      scroller cannot clip it.
    </Typography>
    <Tabs value={value} onChange={handleChange}>
      <Tab label="One" />
      <Tab label="Two" />
      <Tab label="Three" />
    </Tabs>
  </Stack>
</ThemeProvider>
```

:::details FocusVisibleInner.tsx（コードの全体、35行）
```tsx:FocusVisibleInner.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleInner() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd>, then use the arrow keys — the ring insets so the Tabs
          scroller cannot clip it.
        </Typography>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="One" />
          <Tab label="Two" />
          <Tab label="Three" />
        </Tabs>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

内側にフォーカスの表示を描くコンポーネントの一覧は、下の[すべてのデモ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-advanced-4#%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%81%AE%E3%81%99%E3%81%B9%E3%81%A6%E3%81%AE%E3%83%87%E3%83%A2%EF%BC%88full-focus-visible-demo%EF%BC%89)を見てください。

### 色の付いた面のコンテナー（Colored surface container）

キーボードでのフォーカスの表示に対応するコンポーネントは、`AppBar`、`Alert`、`SnackbarContent`の中でレンダーされると、box-shadowによる表示をもう1層加えて描きます。これは、独自のbox-shadowを指定しない限り、フォーカスの表示の機能を有効にすると既定で付きます。
