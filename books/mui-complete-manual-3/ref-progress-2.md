---
title: "部品：Progress・Skeleton（2/4）棒状（Linear）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 棒状（Linear）

### 棒状の不確定（Linear indeterminate）

LinearProgressは、既定で不確定の進行状況のバーを表示します。

デモ「LinearIndeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-indeterminate)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-indeterminate css-1pn9nr4" role="progressbar" aria-label="Loading…"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-1hzjewc"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 css-19uy95i"></span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.css-19uy95i{--LinearProgressBar2-barColor:var(--mui-palette-primary-main);position:absolute;left:0px;bottom:0px;top:0px;transition:transform 0.2s linear;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1pn9nr4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}@media print{.css-1pn9nr4{color-adjust:exact}}.css-1hzjewc{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx
<LinearProgress aria-label="Loading…" />
```

:::details LinearIndeterminate.tsx（コードの全体、10行）
```tsx:LinearIndeterminate.tsx
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearIndeterminate() {
  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress aria-label="Loading…" />
    </Box>
  );
}
```
:::

### 棒状のクエリ（Linear query）

不確定のアニメーションの向きを逆にするには、`variant` propに`query`の値を使います。

デモ「LinearQuery」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-query)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-query css-1hsh0xs" role="progressbar" aria-label="Loading…"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-1hzjewc"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 css-19uy95i"></span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.css-19uy95i{--LinearProgressBar2-barColor:var(--mui-palette-primary-main);position:absolute;left:0px;bottom:0px;top:0px;transition:transform 0.2s linear;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1hsh0xs{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);transform:rotate(180deg)}@media print{.css-1hsh0xs{color-adjust:exact}}.css-1hzjewc{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx
<LinearProgress aria-label="Loading…" variant="query" />
```

:::details LinearQuery.tsx（コードの全体、10行）
```tsx:LinearQuery.tsx
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearQuery() {
  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress aria-label="Loading…" variant="query" />
    </Box>
  );
}
```
:::

### 棒状の色（Linear color）

デモ「LinearColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-color)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1vixik5"><span class="MuiLinearProgress-root MuiLinearProgress-colorSecondary MuiLinearProgress-indeterminate css-4gdvmh" role="progressbar" aria-label="Loading…"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-1fk24fd"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 css-cylr7h"></span></span><span class="MuiLinearProgress-root MuiLinearProgress-colorSuccess MuiLinearProgress-indeterminate css-1rp5p0j" role="progressbar" aria-label="Loading…"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-pxxl36"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 css-b3up4s"></span></span><span class="MuiLinearProgress-root MuiLinearProgress-colorInherit MuiLinearProgress-indeterminate css-pzgm51" role="progressbar" aria-label="Loading…"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-1uz3y7w"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 css-1vw8za6"></span></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-success-main:#2e7d32;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-secondaryBg:rgb(217, 172, 224);--mui-palette-LinearProgress-successBg:rgb(175, 205, 177);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-success-main:#66bb6a;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-secondaryBg:rgb(103, 73, 108);--mui-palette-LinearProgress-successBg:rgb(51, 93, 53);color-scheme:dark}.css-cylr7h{--LinearProgressBar2-barColor:var(--mui-palette-secondary-main);position:absolute;left:0px;bottom:0px;top:0px;transition:transform 0.2s linear;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.css-b3up4s{--LinearProgressBar2-barColor:var(--mui-palette-success-main);position:absolute;left:0px;bottom:0px;top:0px;transition:transform 0.2s linear;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vixik5{display:flex;flex-direction:column;width:100%;color:var(--mui-palette-grey-500)}.css-1vixik5>:not(style):not(style){margin:0}.css-1vixik5>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-4gdvmh{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-secondaryBg)}@media print{.css-4gdvmh{color-adjust:exact}}.css-1fk24fd{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-secondary-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite}.css-1rp5p0j{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-successBg)}@media print{.css-1rp5p0j{color-adjust:exact}}.css-pxxl36{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-success-main);width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite}.css-pzgm51{position:relative;overflow:hidden;display:block;height:4px;z-index:0}@media print{.css-pzgm51{color-adjust:exact}}.css-pzgm51::before{content:"";position:absolute;left:0;top:0;right:0;bottom:0;background-color:currentColor;opacity:0.3}.css-1uz3y7w{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:currentColor;width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite}.css-1vw8za6{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:currentColor;opacity:0.3;width:auto;animation:animation-19gglwu 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx
<LinearProgress color="secondary" aria-label="Loading…" />
<LinearProgress color="success" aria-label="Loading…" />
<LinearProgress color="inherit" aria-label="Loading…" />
```

:::details LinearColor.tsx（コードの全体、12行）
```tsx:LinearColor.tsx
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearColor() {
  return (
    <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2}>
      <LinearProgress color="secondary" aria-label="Loading…" />
      <LinearProgress color="success" aria-label="Loading…" />
      <LinearProgress color="inherit" aria-label="Loading…" />
    </Stack>
  );
}
```
:::

### 棒状の確定（Linear determinate）

読み込みのバーに進み具合を示すには、`variant` propに`determinate`の値を使い、`value` propと組み合わせます。

デモ「LinearDeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-determinate)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pn9nr4" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Export data"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-100%);"></span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1pn9nr4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}@media print{.css-1pn9nr4{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}</style>
```

```tsx
<LinearProgress
  variant="determinate"
  value={progress}
  aria-label="Export data"
/>
```

:::details LinearDeterminate.tsx（コードの全体、33行）
```tsx:LinearDeterminate.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearDeterminate() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          return 0;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 500);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress
        variant="determinate"
        value={progress}
        aria-label="Export data"
      />
    </Box>
  );
}
```
:::

### 棒状のバッファー（Linear buffer）

実際の進み具合の値と並べてバッファーの進み具合を示すには、`variant` propに`buffer`の値を使います。`valueBuffer` propは、`value` propより大きくする必要があります。

デモ「LinearBuffer」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-buffer)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-buffer css-1oo8hyv" role="progressbar" aria-valuenow="4" aria-valuemin="0" aria-valuemax="100" aria-label="Loading…"><span class="MuiLinearProgress-dashed css-a9zvmm"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-135spyj" style="transform: translateX(-96%);"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 MuiLinearProgress-colorPrimary css-1fkhm2c" style="transform: translateX(-88.7911%);"></span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.css-1fkhm2c{width:100%;position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--mui-palette-LinearProgress-primaryBg);transition:transform 0.4s linear}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1oo8hyv{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);background-color:transparent}@media print{.css-1oo8hyv{color-adjust:exact}}.css-a9zvmm{position:absolute;margin-top:0;height:100%;width:100%;background-size:10px 10px;background-position:0 -23px;background-image:radial-gradient(var(--mui-palette-LinearProgress-primaryBg) 0%, var(--mui-palette-LinearProgress-primaryBg) 16%, transparent 42%);animation:animation-1lq7mgo 3s infinite linear}.css-135spyj{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);z-index:1;transition:transform .4s linear 0ms}@keyframes animation-1lq7mgo{0%{opacity:1;background-position:0px -23px}60%{opacity:0;background-position:0px -23px}100%{opacity:1;background-position:-200px -23px}}</style>
```

```tsx
<LinearProgress
  variant="buffer"
  value={progress}
  valueBuffer={buffer}
  aria-label="Loading…"
/>
```

:::details LinearBuffer.tsx（コードの全体、45行）
```tsx:LinearBuffer.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearBuffer() {
  const [progress, setProgress] = React.useState(0);
  const [buffer, setBuffer] = React.useState(10);

  const progressRef = React.useRef(() => {});
  React.useEffect(() => {
    progressRef.current = () => {
      if (progress === 100) {
        setProgress(0);
        setBuffer(10);
      } else {
        setProgress(progress + 1);
        if (buffer < 100 && progress % 5 === 0) {
          const newBuffer = buffer + 1 + Math.random() * 10;
          setBuffer(newBuffer > 100 ? 100 : newBuffer);
        }
      }
    };
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      progressRef.current();
    }, 100);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgress
        variant="buffer"
        value={progress}
        valueBuffer={buffer}
        aria-label="Loading…"
      />
    </Box>
  );
}
```
:::

### ラベル付きの棒状（Linear with label）

進み具合の`value`は、進行状況のバーと並べて表示することもできます。

デモ「LinearWithValueLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-with-label)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh" id="_r_1_">Uploading photos…</p><div class="MuiBox-root css-70qvj9"><div class="MuiBox-root css-1sqawmj"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pn9nr4" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100" aria-labelledby="_r_1_"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-90%);"></span></span></div><div class="MuiBox-root css-pazuet"><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">10%</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-70qvj9{display:flex;align-items:center}.css-1sqawmj{width:100%;margin-right:var(--mui-spacing)}.css-1pn9nr4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}@media print{.css-1pn9nr4{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}.css-pazuet{min-width:35px}.css-1hcpxnh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}</style>
```

```tsx
<LinearProgressWithLabelAndValue value={progress} />
```

:::details LinearWithValueLabel.tsx（コードの全体、51行）
```tsx:LinearWithValueLabel.tsx
import * as React from 'react';
import type { LinearProgressProps } from '@mui/material/LinearProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function LinearProgressWithLabelAndValue(
  props: LinearProgressProps & { value: number },
) {
  const progressId = React.useId();
  return (
    <div>
      <Typography id={progressId} variant="body2" color="text.secondary">
        Uploading photos…
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress
            variant="determinate"
            aria-labelledby={progressId}
            {...props}
          />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {`${Math.round(props.value)}%`}
          </Typography>
        </Box>
      </Box>
    </div>
  );
}

export default function LinearWithValueLabel() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 10 : prevProgress + 10));
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgressWithLabelAndValue value={progress} />
    </Box>
  );
}
```
:::

### 値の読み上げの文をカスタマイズした棒状（Linear with custom value text）

既定では、進み具合の値は支援技術にパーセントとして読み上げられます。進み具合の値がパーセントでないときは、`aria-valuetext`を使います。

デモ「LinearWithAriaValueText」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#linear-with-custom-value-text)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div><p class="MuiTypography-root MuiTypography-body2 css-1xoomd3" id="_r_1_">Elevator status</p><div class="MuiBox-root css-70qvj9"><div class="MuiBox-root css-1sqawmj"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pn9nr4" role="progressbar" aria-valuenow="1" aria-valuemin="1" aria-valuemax="10" aria-labelledby="_r_1_" aria-valuetext="Elevator at floor 1 out of 10."><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-100%);"></span></span></div><div class="MuiBox-root css-epvm6"><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">Elevator at floor 1 out of 10.</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1xoomd3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-right:var(--mui-spacing)}.css-70qvj9{display:flex;align-items:center}.css-1sqawmj{width:100%;margin-right:var(--mui-spacing)}.css-1pn9nr4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}@media print{.css-1pn9nr4{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}.css-epvm6{white-space:nowrap}.css-1hcpxnh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}</style>
```

```tsx
<LinearProgressWithLabelAndValue value={progress} min={1} max={10} />
```

:::details LinearWithAriaValueText.tsx（コードの全体、70行）
```tsx:LinearWithAriaValueText.tsx
import * as React from 'react';
import type { LinearProgressProps } from '@mui/material/LinearProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

type LinearProgressWithLabelAndValueProps = LinearProgressProps & {
  min: number;
  max: number;
  value: number;
};

function LinearProgressWithLabelAndValue({
  max,
  min,
  value,
  ...rest
}: LinearProgressWithLabelAndValueProps) {
  const progressText = `Elevator at floor ${value} out of ${max}.`;
  const progressId = React.useId();
  return (
    <div>
      <Typography
        id={progressId}
        variant="body2"
        color="text.secondary"
        sx={{ mr: 1 }}
      >
        Elevator status
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress
            variant="determinate"
            aria-labelledby={progressId}
            aria-valuetext={progressText}
            min={min}
            max={max}
            value={value}
            {...rest}
          />
        </Box>
        <Box sx={{ whiteSpace: 'nowrap' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {progressText}
          </Typography>
        </Box>
      </Box>
    </div>
  );
}

export default function LinearWithAriaValueText() {
  const [progress, setProgress] = React.useState(1);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 10 ? 1 : prevProgress + 1));
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <LinearProgressWithLabelAndValue value={progress} min={1} max={10} />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

デモ「CustomizedProgressBars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-pns59n"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-kywuet" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track css-ykoryo" cx="44" cy="44" r="20" fill="none" stroke-width="4" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle MuiCircularProgress-circleDisableShrink css-1x6nbu3" cx="44" cy="44" r="20" fill="none" stroke-width="4"></circle></svg></span><svg width="0" height="0"><defs><linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#e01cd5"></stop><stop offset="100%" stop-color="#1CB5E0"></stop></linearGradient></defs></svg><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-1auolkc" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><br><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-puikkq" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Export data"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-50%);"></span></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-grey-200:#eeeeee;--mui-palette-grey-800:#424242;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-activatedOpacity:0.12;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-200:#eeeeee;--mui-palette-grey-800:#424242;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-activatedOpacity:0.24;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-pns59n{display:flex;flex-direction:column;flex-grow:1}.css-pns59n>:not(style):not(style){margin:0}.css-pns59n>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-kywuet{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main);color:#1a90ff;animation-duration:550ms}.css-kywuet .MuiCircularProgress-circle{stroke-linecap:round}.css-kywuet .MuiCircularProgress-track{opacity:1;stroke:var(--mui-palette-grey-200)}*:where([data-theme="dark"]) .css-kywuet .MuiCircularProgress-track{stroke:var(--mui-palette-grey-800)}*:where([data-theme="dark"]) .css-kywuet{color:#308fe8}.css-4ejps8{display:block}.css-ykoryo{stroke:currentColor;opacity:var(--mui-palette-action-activatedOpacity)}.css-1x6nbu3{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0}.css-1auolkc{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.css-1auolkc svg circle{stroke:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E")}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}.css-puikkq{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);height:10px;border-radius:5px}@media print{.css-puikkq{color-adjust:exact}}.css-puikkq.MuiLinearProgress-colorPrimary{background-color:#eeeeee}*:where([data-theme="dark"]) .css-puikkq.MuiLinearProgress-colorPrimary{background-color:#424242}.css-puikkq .MuiLinearProgress-bar{border-radius:5px;background-color:#1a90ff}*:where([data-theme="dark"]) .css-puikkq .MuiLinearProgress-bar{background-color:#308fe8}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<FacebookCircularProgress />
<GradientCircularProgress />
<br />
<BorderLinearProgress
  variant="determinate"
  value={50}
  aria-label="Export data"
/>
```

:::details CustomizedProgressBars.tsx（コードの全体、92行）
```tsx:CustomizedProgressBars.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import type { CircularProgressProps } from '@mui/material/CircularProgress';
import CircularProgress, {
  circularProgressClasses,
} from '@mui/material/CircularProgress';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: '#1a90ff',
    ...theme.applyStyles('dark', {
      backgroundColor: '#308fe8',
    }),
  },
}));

// Inspired by the former Facebook spinners.
function FacebookCircularProgress(props: CircularProgressProps) {
  return (
    <CircularProgress
      variant="indeterminate"
      disableShrink
      enableTrackSlot
      sx={(theme) => ({
        color: '#1a90ff',
        animationDuration: '550ms',
        [`& .${circularProgressClasses.circle}`]: {
          strokeLinecap: 'round',
        },
        [`& .${circularProgressClasses.track}`]: {
          opacity: 1,
          stroke: (theme.vars || theme).palette.grey[200],
          ...theme.applyStyles('dark', {
            stroke: (theme.vars || theme).palette.grey[800],
          }),
        },
        ...theme.applyStyles('dark', {
          color: '#308fe8',
        }),
      })}
      size={40}
      thickness={4}
      aria-label="Loading…"
      {...props}
    />
  );
}

// From https://github.com/mui/material-ui/issues/9496#issuecomment-959408221
function GradientCircularProgress() {
  return (
    <React.Fragment>
      <svg width={0} height={0}>
        <defs>
          <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e01cd5" />
            <stop offset="100%" stopColor="#1CB5E0" />
          </linearGradient>
        </defs>
      </svg>
      <CircularProgress
        aria-label="Loading…"
        sx={{ 'svg circle': { stroke: 'url(#my_gradient)' } }}
      />
    </React.Fragment>
  );
}
export default function CustomizedProgressBars() {
  return (
    <Stack spacing={2} sx={{ flexGrow: 1 }}>
      <FacebookCircularProgress />
      <GradientCircularProgress />
      <br />
      <BorderLinearProgress
        variant="determinate"
        value={50}
        aria-label="Export data"
      />
    </Stack>
  );
}
```
:::
