---
title: "部品：Progress・Skeleton（3/4）表示を遅らせる（Delaying appearance）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Progress](https://mui.com/material-ui/react-progress/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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
