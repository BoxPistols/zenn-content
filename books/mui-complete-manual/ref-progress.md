---
title: "部品：Progress・Skeleton"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)
- [CircularProgress API](https://mui.com/material-ui/api/circular-progress/)
- [LinearProgress API](https://mui.com/material-ui/api/linear-progress/)
- [Skeleton API](https://mui.com/material-ui/api/skeleton/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 進行状況の表示（Progress）

進行状況のインジケーターは、スピナーとも呼ばれ、長さのわからない待ち時間を表したり、処理の長さを示したりします。

進行状況のインジケーターは、アプリの読み込み、フォームの送信、更新の保存のような、進んでいる処理の状態を利用者に知らせます。

- 「確定（Determinate）」のインジケーターは、操作にどれだけ時間がかかるかを示します。
- 「不確定（Indeterminate）」のインジケーターは、長さのわからない待ち時間を目に見える形にします。

これらのコンポーネントのアニメーションは、JavaScriptが読み込まれる前でも動くように、できるだけCSSで作られています。

:::message
【この本の注釈】このページの要点
- 円形のCircularProgressと、棒状のLinearProgressの2つがあり、どちらも既定では不確定の表示です
- 進み具合を示すには`variant="determinate"`と`value`を使い、範囲は`min`と`max`で変えられます
- LinearProgressには、向きが逆の`query`と、読み込み済みの量も示す`buffer`のバリアントがあります
- 遅れが1秒を超えたときだけ表示すると、利用者の考えの流れを妨げにくくなります
- アクセシブルな名前を`aria-labelledby`か`aria-label`で付けます
:::

## 円形（Circular）

### 円形の不確定（Circular indeterminate）

CircularProgressの既定の形は、不確定のスピナーをレンダーします。

デモ「CircularIndeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-indeterminate)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-k008qs"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-k008qs{display:flex}.css-14rdbf1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress aria-label="Loading…" />
```

:::details CircularIndeterminate.tsx（コードの全体、10行）
```tsx:CircularIndeterminate.tsx
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

export default function CircularIndeterminate() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CircularProgress aria-label="Loading…" />
    </Box>
  );
}
```
:::

### 円形の色（Circular color）

デモ「CircularColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-color)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-hrww0p"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorSecondary css-e665qd" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorSuccess css-59b8d3" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-success-main:#2e7d32;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-success-main:#66bb6a;--mui-palette-grey-500:#9e9e9e;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-hrww0p{display:flex;flex-direction:row;color:var(--mui-palette-grey-500)}.css-hrww0p>:not(style):not(style){margin:0}.css-hrww0p>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-e665qd{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-secondary-main)}.css-4ejps8{display:block}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}.css-59b8d3{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-success-main)}.css-1ydh0tu{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress color="secondary" aria-label="Loading…" />
<CircularProgress color="success" aria-label="Loading…" />
<CircularProgress color="inherit" aria-label="Loading…" />
```

:::details CircularColor.tsx（コードの全体、12行）
```tsx:CircularColor.tsx
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularColor() {
  return (
    <Stack sx={{ color: 'grey.500' }} spacing={2} direction="row">
      <CircularProgress color="secondary" aria-label="Loading…" />
      <CircularProgress color="success" aria-label="Loading…" />
      <CircularProgress color="inherit" aria-label="Loading…" />
    </Stack>
  );
}
```
:::

### 円形の大きさ（Circular size）

デモ「CircularSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-size)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-6nandl"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 30px; height: 30px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 3rem; height: 3rem;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-6nandl{display:flex;flex-direction:row;align-items:center}.css-6nandl>:not(style):not(style){margin:0}.css-6nandl>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-14rdbf1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress size="30px" aria-label="Loading…" />
<CircularProgress size={40} aria-label="Loading…" />
<CircularProgress size="3rem" aria-label="Loading…" />
```

:::details CircularSize.tsx（コードの全体、12行）
```tsx:CircularSize.tsx
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularSize() {
  return (
    <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
      <CircularProgress size="30px" aria-label="Loading…" />
      <CircularProgress size={40} aria-label="Loading…" />
      <CircularProgress size="3rem" aria-label="Loading…" />
    </Stack>
  );
}
```
:::

### 円形の確定（Circular determinate）

操作の読み込みの進み具合を示すには、`variant` propに`determinate`の値を使います。実際の進み具合を示すには、`value` propを使います。

デモ「CircularDeterminate」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-determinate)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 95.19px;"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 63.46px;"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 31.73px;"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 0px;"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 126.92px;"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-eywmpk{display:inline-block;transition:transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-jllr68{stroke:currentColor;transition:stroke-dashoffset 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}</style>
```

```tsx
<CircularProgress variant="determinate" value={25} aria-label="Export data" />
<CircularProgress variant="determinate" value={50} aria-label="Export data" />
<CircularProgress variant="determinate" value={75} aria-label="Export data" />
<CircularProgress variant="determinate" value={100} aria-label="Export data" />
<CircularProgress
  variant="determinate"
  value={progress}
  aria-label="Export data"
/>
```

:::details CircularDeterminate.tsx（コードの全体、31行）
```tsx:CircularDeterminate.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularDeterminate() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Stack spacing={2} direction="row">
      <CircularProgress variant="determinate" value={25} aria-label="Export data" />
      <CircularProgress variant="determinate" value={50} aria-label="Export data" />
      <CircularProgress variant="determinate" value={75} aria-label="Export data" />
      <CircularProgress variant="determinate" value={100} aria-label="Export data" />
      <CircularProgress
        variant="determinate"
        value={progress}
        aria-label="Export data"
      />
    </Stack>
  );
}
```
:::

### 円形の目盛りのカスタマイズ（Circular custom scale）

既定では、進み具合の値は0〜100の範囲だと想定されています。この範囲は、`min`と`max`のpropsでカスタマイズできます。

デモ「CircularCustomScale」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-custom-scale)）

```html-embed
<div class="mui-demo"><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="10" aria-valuemin="10" aria-valuemax="20" aria-label="Loading" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 126.92px;"></circle></svg></span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-eywmpk{display:inline-block;transition:transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-jllr68{stroke:currentColor;transition:stroke-dashoffset 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}</style>
```

```tsx
<CircularProgress
  variant="determinate"
  min={10}
  max={20}
  value={progress}
  aria-label="Loading"
/>
```

:::details CircularCustomScale.tsx（コードの全体、26行）
```tsx:CircularCustomScale.tsx
import * as React from 'react';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularCustomScale() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 20 ? 10 : prevProgress + 2));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <CircularProgress
      variant="determinate"
      min={10}
      max={20}
      value={progress}
      aria-label="Loading"
    />
  );
}
```
:::

### 円形のトラック（Circular track）

円形のトラックを常に表示するには、`enableTrackSlot` propを渡します。

デモ「CircularEnableTrack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-track)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 30px; height: 30px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track css-ykoryo" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track css-ykoryo" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 3rem; height: 3rem;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track css-ykoryo" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" aria-label="Export data" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track css-ykoryo" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 38.076px;"></circle></svg></span><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorSecondary css-z98lp7" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Upload photos" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-track css-ykoryo" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" aria-hidden="true"></circle><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 126.92px;"></circle></svg></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-activatedOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-activatedOpacity:0.24;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-14rdbf1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-ykoryo{stroke:currentColor;opacity:var(--mui-palette-action-activatedOpacity)}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}.css-eywmpk{display:inline-block;transition:transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-primary-main)}.css-jllr68{stroke:currentColor;transition:stroke-dashoffset 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-z98lp7{display:inline-block;transition:transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-secondary-main)}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<CircularProgress enableTrackSlot size="30px" aria-label="Loading…" />
<CircularProgress enableTrackSlot size={40} aria-label="Loading…" />
<CircularProgress enableTrackSlot size="3rem" aria-label="Loading…" />
<CircularProgress
  enableTrackSlot
  variant="determinate"
  value={70}
  aria-label="Export data"
/>
<CircularProgress
  enableTrackSlot
  variant="determinate"
  color="secondary"
  value={progress}
  aria-label="Upload photos"
/>
```

:::details CircularEnableTrack.tsx（コードの全体、38行）
```tsx:CircularEnableTrack.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularEnableTrack() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Stack spacing={2} direction="row">
      <CircularProgress enableTrackSlot size="30px" aria-label="Loading…" />
      <CircularProgress enableTrackSlot size={40} aria-label="Loading…" />
      <CircularProgress enableTrackSlot size="3rem" aria-label="Loading…" />
      <CircularProgress
        enableTrackSlot
        variant="determinate"
        value={70}
        aria-label="Export data"
      />
      <CircularProgress
        enableTrackSlot
        variant="determinate"
        color="secondary"
        value={progress}
        aria-label="Upload photos"
      />
    </Stack>
  );
}
```
:::

### 操作との組み合わせ（Interactive integration）

次の例は、CircularProgressをButtonとFABのコンポーネントに組み込み、利用者の操作で始まる読み込みの状態を作る方法を示します。

デモ「CircularIntegration」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#interactive-integration)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-70qvj9"><div class="MuiBox-root css-1iews4z"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeLarge MuiFab-primary css-y1hovx" aria-label="save" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span></div><div class="MuiBox-root css-1iews4z"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Accept terms</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1pu77pb{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-70qvj9{display:flex;align-items:center}.css-1iews4z{margin:var(--mui-spacing);position:relative}.css-y1hovx{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.css-y1hovx.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-y1hovx{color-adjust:exact}}.css-y1hovx:active{box-shadow:var(--mui-shadows-12)}.css-y1hovx:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-y1hovx:hover{background-color:var(--mui-palette-grey-300)}}.css-y1hovx.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-y1hovx:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-y1hovx:hover{background-color:var(--mui-palette-primary-main)}}.css-y1hovx.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details CircularIntegration.tsx（コード、92行）
```tsx:CircularIntegration.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { green } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import CheckIcon from '@mui/icons-material/Check';
import SaveIcon from '@mui/icons-material/Save';

export default function CircularIntegration() {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  const buttonSx = {
    ...(success && {
      bgcolor: green[500],
      '&:hover': {
        bgcolor: green[700],
      },
    }),
  };

  React.useEffect(() => {
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  const handleButtonClick = () => {
    if (!loading) {
      setSuccess(false);
      setLoading(true);
      timer.current = setTimeout(() => {
        setSuccess(true);
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Box sx={{ m: 1, position: 'relative' }}>
        <Fab
          aria-label="save"
          color="primary"
          sx={buttonSx}
          onClick={handleButtonClick}
        >
          {success ? <CheckIcon /> : <SaveIcon />}
        </Fab>
        {loading && (
          <CircularProgress
            aria-label="Loading…"
            size={68}
            sx={{
              color: green[500],
              position: 'absolute',
              top: -6,
              left: -6,
              zIndex: 1,
            }}
          />
        )}
      </Box>
      <Box sx={{ m: 1, position: 'relative' }}>
        <Button
          variant="contained"
          sx={buttonSx}
          disabled={loading}
          onClick={handleButtonClick}
        >
          Accept terms
        </Button>
        {loading && (
          <CircularProgress
            aria-label="Loading…"
            size={24}
            sx={{
              color: green[500],
              position: 'absolute',
              top: '50%',
              left: '50%',
              marginTop: '-12px',
              marginLeft: '-12px',
            }}
          />
        )}
      </Box>
    </Box>
  );
}
```
:::

### ラベル付きの円形（Circular with label）

この例は、進み具合の値を目に見える形でCircularProgressコンポーネントに組み込む方法を示します。

デモ「CircularWithValueLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#circular-with-label)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-rmz4vk"><span class="MuiCircularProgress-root MuiCircularProgress-determinate MuiCircularProgress-colorPrimary css-eywmpk" role="progressbar" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100" aria-label="Upload photos" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-jllr68" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 114.228px;"></circle></svg></span><div class="MuiBox-root css-1o8dslu"><div class="MuiTypography-root MuiTypography-caption css-sxa7gz">10%</div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-rmz4vk{position:relative;display:inline-flex}.css-eywmpk{display:inline-block;transition:transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-jllr68{stroke:currentColor;transition:stroke-dashoffset 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1o8dslu{top:0;left:0;bottom:0;right:0;position:absolute;display:flex;align-items:center;justify-content:center}.css-sxa7gz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary)}</style>
```

```tsx
<CircularProgressWithLabel value={progress} />
```

:::details CircularWithValueLabel.tsx（コードの全体、52行）
```tsx:CircularWithValueLabel.tsx
import * as React from 'react';
import type { CircularProgressProps } from '@mui/material/CircularProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function CircularProgressWithLabel(
  props: CircularProgressProps & { value: number },
) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        aria-label="Upload photos"
        {...props}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="caption"
          component="div"
          sx={{ color: 'text.secondary' }}
        >{`${Math.round(props.value)}%`}</Typography>
      </Box>
    </Box>
  );
}

export default function CircularWithValueLabel() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return <CircularProgressWithLabel value={progress} />;
}
```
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
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-buffer css-1oo8hyv" role="progressbar" aria-valuenow="4" aria-valuemin="0" aria-valuemax="100" aria-label="Loading…"><span class="MuiLinearProgress-dashed css-a9zvmm"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-135spyj" style="transform: translateX(-96%);"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 MuiLinearProgress-colorPrimary css-1fkhm2c" style="transform: translateX(-84.8533%);"></span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);color-scheme:dark}.css-1fkhm2c{width:100%;position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--mui-palette-LinearProgress-primaryBg);transition:transform 0.4s linear}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1oo8hyv{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);background-color:transparent}@media print{.css-1oo8hyv{color-adjust:exact}}.css-a9zvmm{position:absolute;margin-top:0;height:100%;width:100%;background-size:10px 10px;background-position:0 -23px;background-image:radial-gradient(var(--mui-palette-LinearProgress-primaryBg) 0%, var(--mui-palette-LinearProgress-primaryBg) 16%, transparent 42%);animation:animation-1lq7mgo 3s infinite linear}.css-135spyj{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);z-index:1;transition:transform .4s linear 0ms}@keyframes animation-1lq7mgo{0%{opacity:1;background-position:0px -23px}60%{opacity:0;background-position:0px -23px}100%{opacity:1;background-position:-200px -23px}}</style>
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

## 表示を遅らせる（Delaying appearance）

応答時間については、知っておくべき[3つの重要な限界](https://www.nngroup.com/articles/response-times-3-important-limits/)があります。`ButtonBase`コンポーネントのリップルの効果によって、利用者はUIがすぐに反応していると感じられます。通常、0.1秒より長く1.0秒より短い遅れの間は、特別なフィードバックは要りません。1.0秒を過ぎたら、ローダーを表示して、利用者の考えの流れが途切れないようにできます。

デモ「DelayingAppearance」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#delaying-appearance)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-dvxtzn"><div class="MuiBox-root css-u1jr60"></div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-931ewu" role="button" style="text-align: center;">Loading</span><div class="MuiBox-root css-u1jr60"></div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-931ewu" role="button" style="text-align: center;">Simulate a load</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-931ewu{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin:calc(2 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-dvxtzn{display:flex;flex-direction:column;align-items:center}.css-u1jr60{height:40px}.css-931ewu.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-931ewu{color-adjust:exact}}.css-931ewu:hover{text-decoration:none}.css-931ewu.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-931ewu:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details DelayingAppearance.tsx（コード、76行）
```tsx:DelayingAppearance.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

export default function DelayingAppearance() {
  const [loading, setLoading] = React.useState(false);
  const [query, setQuery] = React.useState('idle');
  const timerRef = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClickLoading = () => {
    setLoading((prevLoading) => !prevLoading);
  };

  const handleClickQuery = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (query !== 'idle') {
      setQuery('idle');
      return;
    }

    setQuery('progress');
    timerRef.current = setTimeout(() => {
      setQuery('success');
    }, 2000);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ height: 40 }}>
        <Fade
          in={loading}
          style={{
            transitionDelay: loading ? '800ms' : '0ms',
          }}
          unmountOnExit
        >
          <CircularProgress aria-label="Loading…" />
        </Fade>
      </Box>
      <Button onClick={handleClickLoading} sx={{ m: 2 }}>
        {loading ? 'Stop loading' : 'Loading'}
      </Button>
      <Box sx={{ height: 40 }}>
        {query === 'success' ? (
          <Typography>Success!</Typography>
        ) : (
          <Fade
            in={query === 'progress'}
            style={{
              transitionDelay: query === 'progress' ? '800ms' : '0ms',
            }}
            unmountOnExit
          >
            <CircularProgress aria-label="Loading…" />
          </Fade>
        )}
      </Box>
      <Button onClick={handleClickQuery} sx={{ m: 2 }}>
        {query !== 'idle' ? 'Reset' : 'Simulate a load'}
      </Button>
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

進行状況のバーには、アクセシブルな名前を必ず付けてください。目に見えるテキストのラベルの`id`を指す`aria-labelledby`を設定するか、`aria-label`属性を使います。

## 制約（Limitations）

### CPUの高い負荷（High CPU load）

負荷が重いと、線の破線のアニメーションが止まったり、`CircularProgress`の輪の太さがばらばらに見えたりすることがあります。レンダーのメインスレッドを止めないように、処理の重い操作はWeb Workerの中で行うか、まとめて行ってください。

[動画を公式サイトで見る](https://mui.com/static/material-ui/react-components/progress-heavy-load.mp4)

それができないときは、`disableShrink` propを使って問題を和らげられます。[このissue](https://github.com/mui/material-ui/issues/10327)を見てください。

デモ「CircularUnderLoad」（[公式サイトで動きを見る](https://mui.com/material-ui/react-progress/#high-cpu-load)）

```html-embed
<div class="mui-demo"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorPrimary css-14rdbf1" role="progressbar" aria-label="Loading…" style="width: 40px; height: 40px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle MuiCircularProgress-circleDisableShrink css-1x6nbu3" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-14rdbf1{display:inline-block;animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.css-4ejps8{display:block}.css-1x6nbu3{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}</style>
```

```tsx
<CircularProgress disableShrink aria-label="Loading…" />
```

:::details CircularUnderLoad.tsx（コードの全体、5行）
```tsx:CircularUnderLoad.tsx
import CircularProgress from '@mui/material/CircularProgress';

export default function CircularUnderLoad() {
  return <CircularProgress disableShrink aria-label="Loading…" />;
}
```
:::

### 頻繁な更新（High frequency updates）

`LinearProgress`は、異なる値の間をなめらかに更新するために、CSSのtransformのプロパティにトランジションを使います。トランジションの既定の長さは200msです。親のコンポーネントが`value` propを速く更新しすぎると、再レンダーから進行状況のバーが更新し終わるまで、少なくとも200msの遅れが生じます。

1秒に30回以上の再レンダーが必要なら、トランジションを無効にすることを勧めます。

```css
.MuiLinearProgress-bar {
  transition: none;
}
```

# スケルトン（Skeleton）

データが読み込まれる前に内容の仮のプレビューを表示して、読み込みの待ち時間のいらだちを減らします。

コンポーネントのデータは、すぐには手に入らないことがあります。スケルトンを使うと、ページの応答の速さの感じ方を良くできます。すぐに何かが起きているように感じられ、そのあと情報が少しずつ画面に表示されます（参考：[Avoid The Spinner](https://www.lukew.com/ff/entry.asp?1797)）。

:::message
【この本の注釈】このページの要点
- Skeletonは、読み込み中に内容の代わりに置く仮の表示で、コンポーネントの中で条件に応じて出し分けます
- 形のバリアントは`text`（既定）・`circular`・`rectangular`・`rounded`の4つです
- アニメーションは既定で明滅し、波に変えることも止めることもできます
- `width`と`height`を渡さなくても、タイポグラフィや`children`から大きさを推し量れます
:::

## 使い方（Usage）

このコンポーネントは、「コンポーネントの中で直接」使うように設計されています。たとえば次のようにします。

```jsx
{
  item ? (
    <img
      style={{
        width: 210,
        height: 118,
      }}
      alt={item.title}
      src={item.src}
    />
  ) : (
    <Skeleton variant="rectangular" width={210} height={118} />
  );
}
```

## バリアント（Variants）

このコンポーネントは、形のバリアントを4つ持ちます。

- `text`（既定）：1行のテキストを表します（高さはフォントの大きさで調整できます）。
- `circular`、`rectangular`、`rounded`：角の丸みがそれぞれ異なり、大きさは自分で決められます。

デモ「Variants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#variants)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-11ats39"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1f7wo9t"></span><span class="MuiSkeleton-root MuiSkeleton-circular MuiSkeleton-pulse css-acosmh" style="width: 40px; height: 40px;"></span><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-pulse css-1ly1x9x" style="width: 210px; height: 60px;"></span><span class="MuiSkeleton-root MuiSkeleton-rounded MuiSkeleton-pulse css-1r1yivp" style="width: 210px; height: 60px;"></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-11ats39{display:flex;flex-direction:column}.css-11ats39>:not(style):not(style){margin:0}.css-11ats39>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1f7wo9t{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite;font-size:1rem}.css-1f7wo9t:empty:before{content:"\00a0"}.css-acosmh{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;border-radius:50%;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-1ly1x9x{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-1r1yivp{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;border-radius:var(--mui-shape-borderRadius);animation:animation-c7515d 2s ease-in-out 0.5s infinite}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

```tsx
{/* For variant="text", adjust the height via font-size */}
<Skeleton variant="text" sx={{ fontSize: '1rem' }} />

{/* For other variants, adjust the size with `width` and `height` */}
<Skeleton variant="circular" width={40} height={40} />
<Skeleton variant="rectangular" width={210} height={60} />
<Skeleton variant="rounded" width={210} height={60} />
```

:::details Variants.tsx（コードの全体、16行）
```tsx:Variants.tsx
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export default function Variants() {
  return (
    <Stack spacing={1}>
      {/* For variant="text", adjust the height via font-size */}
      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />

      {/* For other variants, adjust the size with `width` and `height` */}
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={210} height={60} />
      <Skeleton variant="rounded" width={210} height={60} />
    </Stack>
  );
}
```
:::

## アニメーション（Animations）

既定ではスケルトンは明滅します。アニメーションを波に変えたり、まったく無くしたりもできます。

デモ「Animations」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#animations)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-wave css-z5plbm"></span><span class="MuiSkeleton-root MuiSkeleton-text css-1ari9jm"></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1y38ina{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-1y38ina:empty:before{content:"\00a0"}.css-z5plbm{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white, black)}.css-z5plbm:empty:before{content:"\00a0"}.css-z5plbm::after{background:linear-gradient(
                90deg,
                transparent,
                var(--mui-palette-action-hover),
                transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.css-z5plbm::after{animation:animation-wiooy9 2s linear 0.5s infinite}.css-1ari9jm{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px}.css-1ari9jm:empty:before{content:"\00a0"}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}@keyframes animation-wiooy9{0%{transform:translateX(-100%)}50%{transform:translateX(100%)}100%{transform:translateX(100%)}}</style>
```

```tsx
<Skeleton />
<Skeleton animation="wave" />
<Skeleton animation={false} />
```

:::details Animations.tsx（コードの全体、12行）
```tsx:Animations.tsx
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

export default function Animations() {
  return (
    <Box sx={{ width: 300 }}>
      <Skeleton />
      <Skeleton animation="wave" />
      <Skeleton animation={false} />
    </Box>
  );
}
```
:::

### 明滅の例（Pulsate example）

デモ「YouTube」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#pulsate-example)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i6bazn"><div class="MuiGrid-root MuiGrid-container MuiGrid-wrap-xs-nowrap MuiGrid-direction-xs-row css-8s2mts"><div class="MuiBox-root css-19zh6ux"><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-pulse css-1ly1x9x" style="width: 210px; height: 118px;"></span><div class="MuiBox-root css-18f2atn"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina" style="width: 60%;"></span></div></div><div class="MuiBox-root css-19zh6ux"><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-pulse css-1ly1x9x" style="width: 210px; height: 118px;"></span><div class="MuiBox-root css-18f2atn"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina" style="width: 60%;"></span></div></div><div class="MuiBox-root css-19zh6ux"><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-pulse css-1ly1x9x" style="width: 210px; height: 118px;"></span><div class="MuiBox-root css-18f2atn"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina" style="width: 60%;"></span></div></div></div><div class="MuiGrid-root MuiGrid-container MuiGrid-wrap-xs-nowrap MuiGrid-direction-xs-row css-8s2mts"><div class="MuiBox-root css-19zh6ux"><img alt="Don Diablo @ Tomorrowland Main Stage 2019 | Official…" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E" style="width: 210px; height: 118px;"><div class="MuiBox-root css-veqrxq"><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Don Diablo @ Tomorrowland Main Stage 2019 | Official…</p><span class="MuiTypography-root MuiTypography-caption css-1sjym0a">Don Diablo</span><span class="MuiTypography-root MuiTypography-caption css-sxa7gz">396k views • a week ago</span></div></div><div class="MuiBox-root css-19zh6ux"><img alt="Queen - Greatest Hits" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E" style="width: 210px; height: 118px;"><div class="MuiBox-root css-veqrxq"><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Queen - Greatest Hits</p><span class="MuiTypography-root MuiTypography-caption css-1sjym0a">Queen Official</span><span class="MuiTypography-root MuiTypography-caption css-sxa7gz">40M views • 3 years ago</span></div></div><div class="MuiBox-root css-19zh6ux"><img alt="Calvin Harris, Sam Smith - Promises (Official Video)" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E" style="width: 210px; height: 118px;"><div class="MuiBox-root css-veqrxq"><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Calvin Harris, Sam Smith - Promises (Official Video)</p><span class="MuiTypography-root MuiTypography-caption css-1sjym0a">Calvin Harris</span><span class="MuiTypography-root MuiTypography-caption css-sxa7gz">130M views • 10 months ago</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);color-scheme:dark}.css-8s2mts{--Grid-columnSpacing:0px;--Grid-rowSpacing:0px;flex-flow:row;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i6bazn{overflow:hidden}.css-19zh6ux{width:210px;margin-right:calc(0.5 * var(--mui-spacing));margin-top:calc(5 * var(--mui-spacing));margin-bottom:calc(5 * var(--mui-spacing))}.css-1ly1x9x{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-18f2atn{padding-top:calc(0.5 * var(--mui-spacing))}.css-1y38ina{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-1y38ina:empty:before{content:"\00a0"}.css-veqrxq{padding-right:calc(2 * var(--mui-spacing))}.css-11i2tn2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:0.35em}.css-1sjym0a{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;color:var(--mui-palette-text-secondary)}.css-sxa7gz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary)}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

```tsx
<Media loading />
<Media />
```

:::details YouTube.tsx（コードの全体、84行）
```tsx:YouTube.tsx
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';

const data = [
  {
    src: 'https://i.ytimg.com/vi/pLqipJNItIo/hqdefault.jpg?sqp=-oaymwEYCNIBEHZIVfKriqkDCwgBFQAAiEIYAXAB&rs=AOn4CLBkklsyaw9FxDmMKapyBYCn9tbPNQ',
    title: 'Don Diablo @ Tomorrowland Main Stage 2019 | Official…',
    channel: 'Don Diablo',
    views: '396k views',
    createdAt: 'a week ago',
  },
  {
    src: 'https://i.ytimg.com/vi/_Uu12zY01ts/hqdefault.jpg?sqp=-oaymwEZCPYBEIoBSFXyq4qpAwsIARUAAIhCGAFwAQ==&rs=AOn4CLCpX6Jan2rxrCAZxJYDXppTP4MoQA',
    title: 'Queen - Greatest Hits',
    channel: 'Queen Official',
    views: '40M views',
    createdAt: '3 years ago',
  },
  {
    src: 'https://i.ytimg.com/vi/kkLk2XWMBf8/hqdefault.jpg?sqp=-oaymwEYCNIBEHZIVfKriqkDCwgBFQAAiEIYAXAB&rs=AOn4CLB4GZTFu1Ju2EPPPXnhMZtFVvYBaw',
    title: 'Calvin Harris, Sam Smith - Promises (Official Video)',
    channel: 'Calvin Harris',
    views: '130M views',
    createdAt: '10 months ago',
  },
];

interface MediaProps {
  loading?: boolean;
}

function Media(props: MediaProps) {
  const { loading = false } = props;

  return (
    <Grid container wrap="nowrap">
      {(loading ? Array.from(new Array(3)) : data).map((item, index) => (
        <Box key={index} sx={{ width: 210, marginRight: 0.5, my: 5 }}>
          {item ? (
            <img
              style={{ width: 210, height: 118 }}
              alt={item.title}
              src={item.src}
            />
          ) : (
            <Skeleton variant="rectangular" width={210} height={118} />
          )}
          {item ? (
            <Box sx={{ pr: 2 }}>
              <Typography gutterBottom variant="body2">
                {item.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{ display: 'block', color: 'text.secondary' }}
              >
                {item.channel}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {`${item.views} • ${item.createdAt}`}
              </Typography>
            </Box>
          ) : (
            <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="60%" />
            </Box>
          )}
        </Box>
      ))}
    </Grid>
  );
}

export default function YouTube() {
  return (
    <Box sx={{ overflow: 'hidden' }}>
      <Media loading />
      <Media />
    </Box>
  );
}
```
:::

### 波の例（Wave example）

デモ「Facebook」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#wave-example)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiCard-root css-sdt2ly" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiCardHeader-root css-stdxn0"><div class="MuiCardHeader-avatar css-hsept5"><span class="MuiSkeleton-root MuiSkeleton-circular MuiSkeleton-wave css-1xuly7g" style="width: 40px; height: 40px;"></span></div><div class="MuiCardHeader-content css-1aan0jy"><span class="MuiTypography-root MuiTypography-body2 MuiCardHeader-title css-bxmwoh"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-wave css-z5plbm" style="width: 80%; height: 10px; margin-bottom: 6px;"></span></span><span class="MuiTypography-root MuiTypography-body2 MuiCardHeader-subheader css-1jsdsn8"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-wave css-z5plbm" style="width: 40%; height: 10px;"></span></span></div></div><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-wave css-1d7dla8"></span><div class="MuiCardContent-root css-15q2cw4"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-wave css-z5plbm" style="height: 10px; margin-bottom: 6px;"></span><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-wave css-z5plbm" style="width: 80%; height: 10px;"></span></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiCard-root css-sdt2ly" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiCardHeader-root css-stdxn0"><div class="MuiCardHeader-avatar css-hsept5"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img alt="Ted talk" class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="MuiCardHeader-content css-1aan0jy"><span class="MuiTypography-root MuiTypography-body2 MuiCardHeader-title css-bxmwoh">Ted</span><span class="MuiTypography-root MuiTypography-body2 MuiCardHeader-subheader css-1jsdsn8">5 hours ago</span></div><div class="MuiCardHeader-action css-png13x"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="settings" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2"></path></svg></span></div></div><img class="MuiCardMedia-root MuiCardMedia-media MuiCardMedia-img css-9y3ish" height="140" alt="Nicola Sturgeon on a TED talk stage" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"><div class="MuiCardContent-root css-15q2cw4"><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">Why First Minister of Scotland Nicola Sturgeon thinks GDP is the wrong measure of a country's success:</p></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-xp01zy{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-sdt2ly{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;max-width:345px;margin:calc(2 * var(--mui-spacing))}.css-stdxn0{display:flex;align-items:center;padding:16px}.css-hsept5{display:flex;flex:0 0 auto;margin-right:16px}.css-1xuly7g{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;border-radius:50%;position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white, black)}.css-1xuly7g::after{background:linear-gradient(
                90deg,
                transparent,
                var(--mui-palette-action-hover),
                transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.css-1xuly7g::after{animation:animation-wiooy9 2s linear 0.5s infinite}.css-1aan0jy{flex:1 1 auto}.MuiTypography-root:where(.css-1aan0jy .MuiCardHeader-title){display:block}.MuiTypography-root:where(.css-1aan0jy .MuiCardHeader-subheader){display:block}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-z5plbm{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white, black)}.css-z5plbm:empty:before{content:"\00a0"}.css-z5plbm::after{background:linear-gradient(
                90deg,
                transparent,
                var(--mui-palette-action-hover),
                transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.css-z5plbm::after{animation:animation-wiooy9 2s linear 0.5s infinite}.css-1jsdsn8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.css-1d7dla8{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;position:relative;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white, black);height:190px}.css-1d7dla8::after{background:linear-gradient(
                90deg,
                transparent,
                var(--mui-palette-action-hover),
                transparent
              );content:"";position:absolute;transform:translateX(-100%);bottom:0;left:0;right:0;top:0}.css-1d7dla8::after{animation:animation-wiooy9 2s linear 0.5s infinite}.css-15q2cw4{padding:16px}.css-15q2cw4:last-child{padding-bottom:24px}.css-1dqisx{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none}.css-45do71{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.css-png13x{flex:0 0 auto;align-self:flex-start;margin-top:-4px;margin-right:-8px;margin-bottom:-4px}.css-xp01zy.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xp01zy{color-adjust:exact}}.css-xp01zy:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-xp01zy:hover{background-color:transparent}}.css-xp01zy.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-xp01zy.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-9y3ish{display:block;background-size:cover;background-repeat:no-repeat;background-position:center;width:100%;object-fit:cover}.css-1hcpxnh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}@keyframes animation-wiooy9{0%{transform:translateX(-100%)}50%{transform:translateX(100%)}100%{transform:translateX(100%)}}</style>
```

```tsx
<Media loading />
<Media />
```

:::details Facebook.tsx（コードの全体、94行）
```tsx:Facebook.tsx
import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Skeleton from '@mui/material/Skeleton';

interface MediaProps {
  loading?: boolean;
}

function Media(props: MediaProps) {
  const { loading = false } = props;

  return (
    <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardHeader
        avatar={
          loading ? (
            <Skeleton animation="wave" variant="circular" width={40} height={40} />
          ) : (
            <Avatar
              alt="Ted talk"
              src="https://pbs.twimg.com/profile_images/877631054525472768/Xp5FAPD5_reasonably_small.jpg"
            />
          )
        }
        action={
          loading ? null : (
            <IconButton aria-label="settings">
              <MoreVertIcon />
            </IconButton>
          )
        }
        title={
          loading ? (
            <Skeleton
              animation="wave"
              height={10}
              width="80%"
              style={{ marginBottom: 6 }}
            />
          ) : (
            'Ted'
          )
        }
        subheader={
          loading ? (
            <Skeleton animation="wave" height={10} width="40%" />
          ) : (
            '5 hours ago'
          )
        }
      />
      {loading ? (
        <Skeleton sx={{ height: 190 }} animation="wave" variant="rectangular" />
      ) : (
        <CardMedia
          component="img"
          height="140"
          image="https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/72bda89f-9bbf-4685-910a-2f151c4f3a8a/NicolaSturgeon_2019T-embed.jpg?w=512"
          alt="Nicola Sturgeon on a TED talk stage"
        />
      )}
      <CardContent>
        {loading ? (
          <React.Fragment>
            <Skeleton animation="wave" height={10} style={{ marginBottom: 6 }} />
            <Skeleton animation="wave" height={10} width="80%" />
          </React.Fragment>
        ) : (
          <Typography variant="body2" component="p" sx={{ color: 'text.secondary' }}>
            {
              "Why First Minister of Scotland Nicola Sturgeon thinks GDP is the wrong measure of a country's success:"
            }
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default function Facebook() {
  return (
    <div>
      <Media loading />
      <Media />
    </div>
  );
}
```
:::

## 大きさを推し量る（Inferring dimensions）

このコンポーネントは、`width`と`height`のpropsを受け取るほかに、大きさを推し量ることもできます。

タイポグラフィでは、高さが`em`の単位で設定されるため、うまく働きます。

```jsx
<Typography variant="h1">{loading ? <Skeleton /> : 'h1'}</Typography>
```

デモ「SkeletonTypography」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#inferring-dimensions)）

```html-embed
<div class="mui-demo"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-8 css-molj0y"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div><div class="MuiTypography-root MuiTypography-h1 css-1icdg74"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span></div><div class="MuiTypography-root MuiTypography-h3 css-l3emd6"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span></div><div class="MuiTypography-root MuiTypography-body1 css-fyswvn"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span></div><div class="MuiTypography-root MuiTypography-caption css-htqc2z"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1y38ina"></span></div></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div><div class="MuiTypography-root MuiTypography-h1 css-1icdg74">h1</div><div class="MuiTypography-root MuiTypography-h3 css-l3emd6">h3</div><div class="MuiTypography-root MuiTypography-body1 css-fyswvn">body1</div><div class="MuiTypography-root MuiTypography-caption css-htqc2z">caption</div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);color-scheme:dark}.css-molj0y{--Grid-columnSpacing:calc(8 * var(--mui-spacing));--Grid-rowSpacing:calc(8 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1fzf7xv{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.css-1icdg74{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:300;font-size:6rem;line-height:1.167;letter-spacing:-0.01562em}.css-1y38ina{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-1y38ina:empty:before{content:"\00a0"}.css-l3emd6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:3rem;line-height:1.167;letter-spacing:0em}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-htqc2z{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

```tsx
<Grid container spacing={8}>
  <Grid size="grow">
    <TypographyDemo loading />
  </Grid>
  <Grid size="grow">
    <TypographyDemo />
  </Grid>
</Grid>
```

:::details SkeletonTypography.tsx（コードの全体、38行）
```tsx:SkeletonTypography.tsx
import type { TypographyProps } from '@mui/material/Typography';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';

const variants = [
  'h1',
  'h3',
  'body1',
  'caption',
] as readonly TypographyProps['variant'][];

function TypographyDemo(props: { loading?: boolean }) {
  const { loading = false } = props;

  return (
    <div>
      {variants.map((variant) => (
        <Typography component="div" key={variant} variant={variant}>
          {loading ? <Skeleton /> : variant}
        </Typography>
      ))}
    </div>
  );
}

export default function SkeletonTypography() {
  return (
    <Grid container spacing={8}>
      <Grid size="grow">
        <TypographyDemo loading />
      </Grid>
      <Grid size="grow">
        <TypographyDemo />
      </Grid>
    </Grid>
  );
}
```
:::

タイポグラフィから大きさを推し量るときは`variant="text"`を使います。タイポグラフィに基づく大きさを保ったまま別の形にしたいときは、`sx` propで角の丸みをカスタマイズします。

一方、ほかのコンポーネントでは、幅と高さを繰り返し書きたくないかもしれません。その場合は`children`を渡すと、そこから幅と高さを推し量ります。

```jsx
loading ? (
  <Skeleton variant="circular">
    <Avatar />
  </Skeleton>
) : (
  <Avatar src={data.avatar} />
);
```

デモ「SkeletonChildren」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#inferring-dimensions)）

```html-embed
<div class="mui-demo"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-8 css-molj0y"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div><div class="MuiBox-root css-70qvj9"><div class="MuiBox-root css-w5dwz0"><span class="MuiSkeleton-root MuiSkeleton-circular MuiSkeleton-pulse MuiSkeleton-withChildren MuiSkeleton-fitContent MuiSkeleton-heightAuto css-y0r82i"><div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-nbjv8m"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiAvatar-fallback css-ya380f" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg></div></span></div><div class="MuiBox-root css-8atqhb"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse MuiSkeleton-withChildren MuiSkeleton-heightAuto css-2k8vgd" style="width: 100%;"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">.</p></span></div></div><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-pulse MuiSkeleton-withChildren MuiSkeleton-heightAuto css-laaat0" style="width: 100%;"><div style="padding-top: 57%;"></div></span></div></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><div><div class="MuiBox-root css-70qvj9"><div class="MuiBox-root css-w5dwz0"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div class="MuiBox-root css-8atqhb"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Ted</p></div></div><img alt="" class="css-qsaw8" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600, #757575);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);color-scheme:dark}.css-molj0y{--Grid-columnSpacing:calc(8 * var(--mui-spacing));--Grid-rowSpacing:calc(8 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1fzf7xv{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.css-70qvj9{display:flex;align-items:center}.css-w5dwz0{margin:var(--mui-spacing)}.css-y0r82i{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;border-radius:50%;max-width:fit-content;height:auto;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-y0r82i>*{visibility:hidden}.css-nbjv8m{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg)}@media (forced-colors: active){.css-nbjv8m{box-sizing:border-box;border:1px solid ButtonBorder}}.css-ya380f{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;width:75%;height:75%}.css-8atqhb{width:100%}.css-2k8vgd{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;height:auto;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-2k8vgd:empty:before{content:"\00a0"}.css-2k8vgd>*{visibility:hidden}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-laaat0{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;height:auto;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-laaat0>*{visibility:hidden}.css-1dqisx{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none}.css-45do71{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.css-qsaw8{width:100%}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

```tsx
<Grid container spacing={8}>
  <Grid size="grow">
    <SkeletonChildrenDemo loading />
  </Grid>
  <Grid size="grow">
    <SkeletonChildrenDemo />
  </Grid>
</Grid>
```

:::details SkeletonChildren.tsx（コードの全体、62行）
```tsx:SkeletonChildren.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';

const Image = styled('img')({
  width: '100%',
});

function SkeletonChildrenDemo(props: { loading?: boolean }) {
  const { loading = false } = props;

  return (
    <div>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ margin: 1 }}>
          {loading ? (
            <Skeleton variant="circular">
              <Avatar />
            </Skeleton>
          ) : (
            <Avatar src="https://pbs.twimg.com/profile_images/877631054525472768/Xp5FAPD5_reasonably_small.jpg" />
          )}
        </Box>
        <Box sx={{ width: '100%' }}>
          {loading ? (
            <Skeleton width="100%">
              <Typography>.</Typography>
            </Skeleton>
          ) : (
            <Typography>Ted</Typography>
          )}
        </Box>
      </Box>
      {loading ? (
        <Skeleton variant="rectangular" width="100%">
          <div style={{ paddingTop: '57%' }} />
        </Skeleton>
      ) : (
        <Image
          src="https://pi.tedcdn.com/r/talkstar-photos.s3.amazonaws.com/uploads/72bda89f-9bbf-4685-910a-2f151c4f3a8a/NicolaSturgeon_2019T-embed.jpg?w=512"
          alt=""
        />
      )}
    </div>
  );
}

export default function SkeletonChildren() {
  return (
    <Grid container spacing={8}>
      <Grid size="grow">
        <SkeletonChildrenDemo loading />
      </Grid>
      <Grid size="grow">
        <SkeletonChildrenDemo />
      </Grid>
    </Grid>
  );
}
```
:::

## 色（Color）

このコンポーネントの色は、CSSのプロパティ`background-color`を変えてカスタマイズできます。これは特に黒い背景の上で役立ちます（そうしないとスケルトンが見えなくなるためです）。

デモ「SkeletonColor」（[公式サイトで動きを見る](https://mui.com/material-ui/react-skeleton/#color)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-agikev"><span class="MuiSkeleton-root MuiSkeleton-rectangular MuiSkeleton-pulse css-1e56tfq" style="width: 210px; height: 118px;"></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-agikev{background-color:#121212;padding:calc(8 * var(--mui-spacing));width:100%;display:flex;justify-content:center}.css-1e56tfq{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;animation:animation-c7515d 2s ease-in-out 0.5s infinite;background-color:var(--mui-palette-grey-900)}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

```tsx
<Skeleton
  sx={{ bgcolor: 'grey.900' }}
  variant="rectangular"
  width={210}
  height={118}
/>
```

:::details SkeletonColor.tsx（コードの全体、23行）
```tsx:SkeletonColor.tsx
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

export default function SkeletonColor() {
  return (
    <Box
      sx={{
        bgcolor: '#121212',
        p: 8,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Skeleton
        sx={{ bgcolor: 'grey.900' }}
        variant="rectangular"
        width={210}
        height={118}
      />
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

スケルトンの画面は、従来のスピナーの方法の代わりになります。抽象的な部品を見せるのではなく、スケルトンの画面はこれから表示されるものを予期させ、認知の負荷を減らします。

スケルトンの背景の色は、良い条件（十分な周りの明るさ、良い画面、視覚の障害が無い）で見える最小の輝度を使っています。

### ARIA

ありません。

### キーボード（Keyboard）

スケルトンには、フォーカスが移りません。

# APIリファレンス

## CircularProgress API

ReactのCircularProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](#%E9%80%B2%E8%A1%8C%E7%8A%B6%E6%B3%81%E3%81%AE%E8%A1%A8%E7%A4%BA%EF%BC%88progress%EF%BC%89)

### インポート（Import）
```jsx
import CircularProgress from '@mui/material/CircularProgress';
// or
import { CircularProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disableShrink | bool | false | trueの場合、縮むアニメーションを無効にします。variantがindeterminateのときだけ効きます。 |
| enableTrackSlot | bool | false | trueの場合、進捗の控えめな背景を表示するために、トラックの円のスロットをマウントします。sizeとthicknessはトラックのスロットにも適用され、進捗の円とそろいます。 |
| max | number | 100 | determinateのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateのバリアントで、進捗のインジケーターの最小値です。 |
| size | number\| string | 40 | コンポーネントのサイズです。数値の場合は、単位はピクセルとみなされます。文字列の場合は、'3rem'のようにCSSの単位を付ける必要があります。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| thickness | number | 3.6 | 円の太さです。 |
| value | number | props.min ?? 0 | determinateのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| variant | 'determinate'\| 'indeterminate' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateを使います。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiCircularProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCircularProgress-circle | circle | 円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-circleDisableShrink | circleDisableShrink | disableShrink={true}の場合に、円のSVGのpathに適用されるスタイルです。 |
| .MuiCircularProgress-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-root | root | ルート要素に適用されるスタイルです。 |
| .MuiCircularProgress-svg | svg | svg要素に適用されるスタイルです。 |
| .MuiCircularProgress-track | track | enableTrackSlot={true}の場合に、trackスロットに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CircularProgress/CircularProgress.js)を見ることを検討してください。

## LinearProgress API

ReactのLinearProgressコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Progress](#%E9%80%B2%E8%A1%8C%E7%8A%B6%E6%B3%81%E3%81%AE%E8%A1%A8%E7%A4%BA%EF%BC%88progress%EF%BC%89)

### インポート（Import）
```jsx
import LinearProgress from '@mui/material/LinearProgress';
// or
import { LinearProgress } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### ARIA
プログレスバーがページの特定の領域の読み込みの進み具合を示している場合は、`aria-describedby`でプログレスバーを指し、読み込みが終わるまでその領域の`aria-busy`属性を`true`にしてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'primary'\| 'secondary'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| max | number | 100 | determinateとbufferのバリアントで、進捗のインジケーターの最大値です。 |
| min | number | 0 | determinateとbufferのバリアントで、進捗のインジケーターの最小値です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | determinateとbufferのバリアントで、進捗のインジケーターの値です。minとmaxの間の値です。 |
| valueBuffer | number | \- | bufferのバリアントの値です。minとmaxの間の値です。 |
| variant | 'buffer'\| 'determinate'\| 'indeterminate'\| 'query' | 'indeterminate' | 使うバリアントです。進捗の値が無いときはindeterminateかqueryを使います。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiLinearProgress`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiLinearProgress-bar | bar | 重ねて表示するbar1とbar2の要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar1 | bar1 | bar1要素に適用されるスタイルです。 |
| .MuiLinearProgress-bar2 | bar2 | bar2要素に適用されるスタイルです。 |
| .MuiLinearProgress-buffer | buffer | variant="buffer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-colorPrimary | colorPrimary | color="primary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-colorSecondary | colorSecondary | color="secondary"の場合はルートとbar2の要素に、variant="buffer"の場合はbar2に適用されるスタイルです。 |
| .MuiLinearProgress-dashed | dashed | variant="buffer"の場合に、追加のバーの要素に適用されるスタイルです。 |
| .MuiLinearProgress-determinate | determinate | variant="determinate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-indeterminate | indeterminate | variant="indeterminate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-query | query | variant="query"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLinearProgress-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/LinearProgress/LinearProgress.js)を見ることを検討してください。

## Skeleton API

ReactのSkeletonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Skeleton](#%E3%82%B9%E3%82%B1%E3%83%AB%E3%83%88%E3%83%B3%EF%BC%88skeleton%EF%BC%89)

### インポート（Import）
```jsx
import Skeleton from '@mui/material/Skeleton';
// or
import { Skeleton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| animation | 'pulse'\| 'wave'\| false | 'pulse' | アニメーションです。falseの場合、アニメーションの効果は無効になります。 |
| children | node | \- | 幅と高さを決める元にする、任意の子要素です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| height | number\| string | \- | スケルトンの高さです。スケルトンを文字の要素ではなく、たとえばカードに合わせたいときに役立ちます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rectangular'\| 'rounded'\| 'text'\| string | 'text' | 描画する内容の種類です。 |
| width | number\| string | \- | スケルトンの幅です。スケルトンが、自身の幅を持たないインライン要素の中にあるときに役に立ちます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSkeleton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSkeleton-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-fitContent | fitContent | コンポーネントにchildrenが渡され、widthが無いときに適用されるスタイルです。 |
| .MuiSkeleton-heightAuto | heightAuto | コンポーネントにchildrenが渡され、heightが無いときに適用されるスタイルです。 |
| .MuiSkeleton-pulse | pulse | animation="pulse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-rectangular | rectangular | variant="rectangular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-wave | wave | animation="wave"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSkeleton-withChildren | withChildren | コンポーネントにchildrenが渡されたときに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Skeleton/Skeleton.js)を見ることを検討してください。
