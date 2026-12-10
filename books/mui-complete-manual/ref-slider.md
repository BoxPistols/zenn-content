---
title: "部品：Slider・Rating"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)
- [Rating](https://mui.com/material-ui/react-rating/)
- [Rating API](https://mui.com/material-ui/api/rating/)
- [Slider API](https://mui.com/material-ui/api/slider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スライダー（Slider）

スライダーは、値の範囲の中から利用者が選べるようにします。

スライダーは、バーに沿って値の範囲を示し、利用者はその中から1つの値を選べます。音量や明るさのような設定の調整や、画像へのフィルターの適用に向いています。

:::message
【この本の注釈】このページの要点
- 連続した値は`Slider`をそのまま使い、決まった刻みの値は`step`と`marks`で作ります
- `value`に配列を渡すと、範囲の始まりと終わりを選ぶスライダーになります
- 縦向きは`orientation="vertical"`、トラックの表示は`track`で切り替えます
- `scale`で、表示する値を別の尺度に変えられます
- つまみごとに、`aria-label`などのラベルと、値を表す文を用意します
:::

## 連続スライダー（Continuous sliders）

連続スライダーでは、主観的な範囲の中から値を選べます。

デモ「ContinuousSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#continuous-sliders)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1domaf0"><div class="MuiStack-root css-1bxb7so"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M5 9v6h4l5 5V4L9 9z"></path></svg><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77"></path></svg></div><span class="MuiSlider-root Mui-disabled MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb Mui-disabled MuiSlider-thumb Mui-disabled css-1g7f6e4" style="left: 30%;"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1domaf0{width:200px}.css-1bxb7so{display:flex;flex-direction:row;align-items:center;margin-bottom:var(--mui-spacing)}.css-1bxb7so>:not(style):not(style){margin:0}.css-1bxb7so>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
  <VolumeDown />
  <Slider aria-label="Volume" value={value} onChange={handleChange} />
  <VolumeUp />
</Stack>
<Slider disabled defaultValue={30} aria-label="Disabled slider" />
```

:::details ContinuousSlider.tsx（コードの全体、25行）
```tsx:ContinuousSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import VolumeDown from '@mui/icons-material/VolumeDown';
import VolumeUp from '@mui/icons-material/VolumeUp';

export default function ContinuousSlider() {
  const [value, setValue] = React.useState<number>(30);

  const handleChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 200 }}>
      <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
        <VolumeDown />
        <Slider aria-label="Volume" value={value} onChange={handleChange} />
        <VolumeUp />
      </Stack>
      <Slider disabled defaultValue={30} aria-label="Disabled slider" />
    </Box>
  );
}
```
:::

## 大きさ（Sizes）

小さいスライダーには、`size="small"`のpropを使います。

デモ「SliderSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#sizes)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeSmall css-1pd34cb"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-2u11rl" style="left: 0%; width: 70%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-18fnnj4" style="left: 70%;"><span class="MuiSlider-valueLabel css-1btvew2" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">70</span></span></span></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 50%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 50%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">50</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1pd34cb{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;height:2px}@media print{.css-1pd34cb{color-adjust:exact}}.css-1pd34cb.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1pd34cb.MuiSlider-dragging .MuiSlider-thumb,.css-1pd34cb.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1pd34cb{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-2u11rl{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: none){.css-2u11rl{border:none}}.css-1btvew2{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center;font-size:0.75rem;padding:0.25rem 0.5rem}.css-1btvew2::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-1btvew2.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-18fnnj4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;width:12px;height:12px;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-18fnnj4{border:1px solid ButtonBorder}}.css-18fnnj4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-18fnnj4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-18fnnj4.Mui-disabled:hover{box-shadow:none}.css-18fnnj4::before{box-shadow:none}.css-18fnnj4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-18fnnj4:hover{box-shadow:none}}.css-18fnnj4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-18fnnj4.Mui-focusVisible{box-shadow:none}}.css-18fnnj4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  size="small"
  defaultValue={70}
  aria-label="Small"
  valueLabelDisplay="auto"
/>
<Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
```

:::details SliderSizes.tsx（コードの全体、16行）
```tsx:SliderSizes.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

export default function SliderSizes() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        size="small"
        defaultValue={70}
        aria-label="Small"
        valueLabelDisplay="auto"
      />
      <Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
    </Box>
  );
}
```
:::

## 離散スライダー（Discrete sliders）

離散スライダーは、値の表示を手がかりにして、決まった値に合わせられます。`marks={true}`で、刻みごとに目盛りを作れます。

デモ「DiscreteSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#discrete-sliders)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 10%;"></span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 30%;"></span><span data-index="4" class="MuiSlider-mark css-1dczh6e" style="left: 40%;"></span><span data-index="5" class="MuiSlider-mark css-1dczh6e" style="left: 50%;"></span><span data-index="6" class="MuiSlider-mark css-1dczh6e" style="left: 60%;"></span><span data-index="7" class="MuiSlider-mark css-1dczh6e" style="left: 70%;"></span><span data-index="8" class="MuiSlider-mark css-1dczh6e" style="left: 80%;"></span><span data-index="9" class="MuiSlider-mark css-1dczh6e" style="left: 90%;"></span><span data-index="10" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">30</span></span></span></span></span><span class="MuiSlider-root Mui-disabled MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 10%;"></span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 30%;"></span><span data-index="4" class="MuiSlider-mark css-1dczh6e" style="left: 40%;"></span><span data-index="5" class="MuiSlider-mark css-1dczh6e" style="left: 50%;"></span><span data-index="6" class="MuiSlider-mark css-1dczh6e" style="left: 60%;"></span><span data-index="7" class="MuiSlider-mark css-1dczh6e" style="left: 70%;"></span><span data-index="8" class="MuiSlider-mark css-1dczh6e" style="left: 80%;"></span><span data-index="9" class="MuiSlider-mark css-1dczh6e" style="left: 90%;"></span><span data-index="10" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span data-index="0" class="MuiSlider-thumb Mui-disabled MuiSlider-thumb Mui-disabled css-1g7f6e4" style="left: 20%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  aria-label="Temperature"
  defaultValue={30}
  getAriaValueText={valuetext}
  valueLabelDisplay="auto"
  shiftStep={30}
  step={10}
  marks
  min={10}
  max={110}
/>
<Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
```

:::details DiscreteSlider.tsx（コードの全体、25行）
```tsx:DiscreteSlider.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSlider() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        shiftStep={30}
        step={10}
        marks
        min={10}
        max={110}
      />
      <Slider defaultValue={30} step={10} marks min={10} max={110} disabled />
    </Box>
  );
}
```
:::

### 小さな刻み（Small steps）

既定の刻みの幅を変えられます。そのときは、`shiftStep`のprop（Page Up/DownやShift＋上下の矢印キーで動かすときの刻みの幅）を、`step`で割り切れる値にしてください。

デモ「DiscreteSliderSteps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#small-steps)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 66.6667%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 6.66667%;"></span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 13.3333%;"></span><span data-index="3" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span data-index="4" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 26.6667%;"></span><span data-index="5" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 33.3333%;"></span><span data-index="6" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 40%;"></span><span data-index="7" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 46.6667%;"></span><span data-index="8" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 53.3333%;"></span><span data-index="9" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 60%;"></span><span data-index="10" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 66.6667%;"></span><span data-index="11" class="MuiSlider-mark css-1dczh6e" style="left: 73.3333%;"></span><span data-index="12" class="MuiSlider-mark css-1dczh6e" style="left: 80%;"></span><span data-index="13" class="MuiSlider-mark css-1dczh6e" style="left: 86.6667%;"></span><span data-index="14" class="MuiSlider-mark css-1dczh6e" style="left: 93.3333%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 66.6667%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">5e-8</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  aria-label="Small steps"
  defaultValue={0.00000005}
  getAriaValueText={valuetext}
  step={0.00000001}
  marks
  min={-0.00000005}
  max={0.0000001}
  valueLabelDisplay="auto"
/>
```

:::details DiscreteSliderSteps.tsx（コードの全体、23行）
```tsx:DiscreteSliderSteps.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderSteps() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Small steps"
        defaultValue={0.00000005}
        getAriaValueText={valuetext}
        step={0.00000001}
        marks
        min={-0.00000005}
        max={0.0000001}
        valueLabelDisplay="auto"
      />
    </Box>
  );
}
```
:::

### 目盛りを指定する（Custom marks）

`marks`のpropに、項目の詳しい配列を渡すと、目盛りを自由に決められます。

デモ「DiscreteSliderMarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#custom-marks)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-marked MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark css-1dczh6e" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-j6qnta{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}@media print{.css-j6qnta{color-adjust:exact}}.css-j6qnta.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-j6qnta.MuiSlider-dragging .MuiSlider-thumb,.css-j6qnta.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-j6qnta{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-c8rv80{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-c8rv80{top:40px}}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-8e9uy9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}@media (pointer: coarse){.css-8e9uy9{top:40px}}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  aria-label="Custom marks"
  defaultValue={20}
  getAriaValueText={valuetext}
  step={10}
  valueLabelDisplay="auto"
  marks={marks}
/>
```

:::details DiscreteSliderMarks.tsx（コードの全体、40行）
```tsx:DiscreteSliderMarks.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderMarks() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Custom marks"
        defaultValue={20}
        getAriaValueText={valuetext}
        step={10}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Box>
  );
}
```
:::

### 選べる値を限る（Restricted values）

`step={null}`にすると、選べる値を`marks`のpropで渡した値だけに限れます。

デモ「DiscreteSliderValues」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#restricted-values)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-marked MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark css-1dczh6e" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-j6qnta{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}@media print{.css-j6qnta{color-adjust:exact}}.css-j6qnta.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-j6qnta.MuiSlider-dragging .MuiSlider-thumb,.css-j6qnta.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-j6qnta{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-c8rv80{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-c8rv80{top:40px}}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-8e9uy9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}@media (pointer: coarse){.css-8e9uy9{top:40px}}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  aria-label="Restricted values"
  defaultValue={20}
  getAriaValueText={valuetext}
  step={null}
  valueLabelDisplay="auto"
  marks={marks}
/>
```

:::details DiscreteSliderValues.tsx（コードの全体、40行）
```tsx:DiscreteSliderValues.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderValues() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Restricted values"
        defaultValue={20}
        getAriaValueText={valuetext}
        step={null}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Box>
  );
}
```
:::

### ラベルを常に表示する（Label always visible）

`valueLabelDisplay="on"`で、つまみのラベルを常に表示できます。

デモ「DiscreteSliderLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#label-always-visible)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-marked MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 80%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 80%;"><span class="MuiSlider-valueLabelOpen MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">80</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-j6qnta{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}@media print{.css-j6qnta{color-adjust:exact}}.css-j6qnta.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-j6qnta.MuiSlider-dragging .MuiSlider-thumb,.css-j6qnta.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-j6qnta{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-c8rv80{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-c8rv80{top:40px}}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-8e9uy9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}@media (pointer: coarse){.css-8e9uy9{top:40px}}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  aria-label="Always visible"
  defaultValue={80}
  getAriaValueText={valuetext}
  step={10}
  marks={marks}
  valueLabelDisplay="on"
/>
```

:::details DiscreteSliderLabel.tsx（コードの全体、40行）
```tsx:DiscreteSliderLabel.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function DiscreteSliderLabel() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Always visible"
        defaultValue={80}
        getAriaValueText={valuetext}
        step={10}
        marks={marks}
        valueLabelDisplay="on"
      />
    </Box>
  );
}
```
:::

## 範囲スライダー（Range slider）

`value`のpropに値の配列を渡すと、スライダーで範囲の始まりと終わりを決められます。

デモ「RangeSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#range-slider)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 20%; width: 17%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 37%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">37</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  getAriaLabel={() => 'Temperature range'}
  value={value}
  onChange={handleChange}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
/>
```

:::details RangeSlider.tsx（コードの全体、27行）
```tsx:RangeSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function RangeSlider() {
  const [value, setValue] = React.useState<number[]>([20, 37]);

  const handleChange = (event: Event, newValue: number[]) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        getAriaLabel={() => 'Temperature range'}
        value={value}
        onChange={handleChange}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
      />
    </Box>
  );
}
```
:::

### 最小の間隔（Minimum distance）

`onChange`のイベントハンドラーで、値と値の最小の間隔を守らせられます。既定では、あるつまみをドラッグしている間にポインターが別のつまみに重なると、操作しているつまみが重なったほうに入れ替わります。この動きは`disableSwap`のpropで止められます。最小の間隔に達したときに範囲ごとずらしたい場合は、`onChange`の`activeThumb`の引数を使えます。

デモ「MinimumDistanceSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#minimum-distance)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 20%; width: 17%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 37%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">37</span></span></span></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 20%; width: 17%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 37%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">37</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  getAriaLabel={() => 'Minimum distance'}
  value={value1}
  onChange={handleChange1}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
  disableSwap
/>
<Slider
  getAriaLabel={() => 'Minimum distance shift'}
  value={value2}
  onChange={handleChange2}
  valueLabelDisplay="auto"
  getAriaValueText={valuetext}
  disableSwap
/>
```

:::details MinimumDistanceSlider.tsx（コードの全体、58行）
```tsx:MinimumDistanceSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

const minDistance = 10;

export default function MinimumDistanceSlider() {
  const [value1, setValue1] = React.useState<number[]>([20, 37]);

  const handleChange1 = (event: Event, newValue: number[], activeThumb: number) => {
    if (activeThumb === 0) {
      setValue1([Math.min(newValue[0], value1[1] - minDistance), value1[1]]);
    } else {
      setValue1([value1[0], Math.max(newValue[1], value1[0] + minDistance)]);
    }
  };

  const [value2, setValue2] = React.useState<number[]>([20, 37]);

  const handleChange2 = (event: Event, newValue: number[], activeThumb: number) => {
    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], 100 - minDistance);
        setValue2([clamped, clamped + minDistance]);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setValue2([clamped - minDistance, clamped]);
      }
    } else {
      setValue2(newValue);
    }
  };

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        getAriaLabel={() => 'Minimum distance'}
        value={value1}
        onChange={handleChange1}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        disableSwap
      />
      <Slider
        getAriaLabel={() => 'Minimum distance shift'}
        value={value2}
        onChange={handleChange2}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        disableSwap
      />
    </Box>
  );
}
```
:::

## 入力欄つきのスライダー（Slider with input field）

この例では、入力欄で離散の値を設定できます。

デモ「InputSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#slider-with-input-field)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1hskriy"><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb" id="input-slider">Volume</p><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-18dj2x2"><div class="MuiGrid-root MuiGrid-direction-xs-row css-1n5khr6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77"></path></svg></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-grow css-1fzf7xv"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div><div class="MuiGrid-root MuiGrid-direction-xs-row css-1n5khr6"><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-sizeSmall css-13fus33"><span aria-labelledby="input-slider" class="MuiInputBase-input MuiInput-input css-1o17o84" style="overflow: hidden; white-space: nowrap;">30</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.css-18dj2x2{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);align-items:center}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hskriy{width:250px}.css-1qmqpgb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.css-1n5khr6{min-width:0;box-sizing:border-box}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1fzf7xv{flex-basis:0;flex-grow:1;max-width:100%;min-width:0;box-sizing:border-box}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-13fus33{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;width:42px}.css-13fus33.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-13fus33::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-13fus33.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-13fus33.Mui-error::before,.css-13fus33.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-13fus33::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-13fus33:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-13fus33:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-13fus33.Mui-disabled:before{border-bottom-style:dotted}.css-13fus33::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1o17o84{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px}.css-1o17o84::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1o17o84:focus{outline:0}.css-1o17o84:invalid{box-shadow:none}.css-1o17o84::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1o17o84::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1o17o84:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1o17o84.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1o17o84:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details InputSlider.tsx（コード、67行）
```tsx:InputSlider.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';
import MuiInput from '@mui/material/Input';
import VolumeUp from '@mui/icons-material/VolumeUp';

const Input = styled(MuiInput)`
  width: 42px;
`;

export default function InputSlider() {
  const [value, setValue] = React.useState(30);

  const handleSliderChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value === '' ? 0 : Number(event.target.value));
  };

  const handleBlur = () => {
    if (value < 0) {
      setValue(0);
    } else if (value > 100) {
      setValue(100);
    }
  };

  return (
    <Box sx={{ width: 250 }}>
      <Typography id="input-slider" gutterBottom>
        Volume
      </Typography>
      <Grid container spacing={2} sx={{ alignItems: 'center' }}>
        <Grid>
          <VolumeUp />
        </Grid>
        <Grid size="grow">
          <Slider
            value={typeof value === 'number' ? value : 0}
            onChange={handleSliderChange}
            aria-labelledby="input-slider"
          />
        </Grid>
        <Grid>
          <Input
            value={value}
            size="small"
            onChange={handleInputChange}
            onBlur={handleBlur}
            inputProps={{
              step: 10,
              min: 0,
              max: 100,
              type: 'number',
              'aria-labelledby': 'input-slider',
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## 色（Color）

デモ「ColorSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#color)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorSecondary MuiSlider-sizeMedium css-edphco"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-12byuy9" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-edphco{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-secondary-main);height:4px;width:100%;padding:13px 0}@media print{.css-edphco{color-adjust:exact}}.css-edphco.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-edphco.MuiSlider-dragging .MuiSlider-thumb,.css-edphco.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-edphco{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-12byuy9{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-12byuy9{border:1px solid ButtonBorder}}.css-12byuy9::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-12byuy9::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-12byuy9.Mui-disabled:hover{box-shadow:none}.css-12byuy9:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-secondary-mainChannel) / 0.16)}@media (hover: none){.css-12byuy9:hover{box-shadow:none}}.css-12byuy9.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-secondary-mainChannel) / 0.16)}@media (hover: none){.css-12byuy9.Mui-focusVisible{box-shadow:none}}.css-12byuy9.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-secondary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  aria-label="Temperature"
  defaultValue={30}
  getAriaValueText={valuetext}
  color="secondary"
/>
```

:::details ColorSlider.tsx（コードの全体、19行）
```tsx:ColorSlider.tsx
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function ColorSlider() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="Temperature"
        defaultValue={30}
        getAriaValueText={valuetext}
        color="secondary"
      />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1hjq20a"><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb">iOS</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1j0ucva"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 60%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 60%;"><span class="MuiSlider-valueLabelOpen MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">60</span></span></span></span></span><div class="MuiBox-root css-1sjau9w"></div><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb">pretto.fr</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-245tg2"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span></span><div class="MuiBox-root css-1sjau9w"></div><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb">Tooltip value label</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"></span></span><div class="MuiBox-root css-1sjau9w"></div><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb">Airbnb</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1qgqcit"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 20%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="airbnb-bar"></span><span class="airbnb-bar"></span><span class="airbnb-bar"></span></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 40%;"><span class="airbnb-bar"></span><span class="airbnb-bar"></span><span class="airbnb-bar"></span></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hjq20a{width:320px}.css-1qmqpgb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.css-1j0ucva{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#007bff;height:5px;padding:15px 0}@media print{.css-1j0ucva{color-adjust:exact}}.css-1j0ucva.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1j0ucva.MuiSlider-dragging .MuiSlider-thumb,.css-1j0ucva.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1j0ucva{padding:20px 0}}.css-1j0ucva .MuiSlider-thumb{height:20px;width:20px;background-color:#fff;box-shadow:0 0 2px 0px rgba(0, 0, 0, 0.1)}.css-1j0ucva .MuiSlider-thumb:focus,.css-1j0ucva .MuiSlider-thumb:hover,.css-1j0ucva .MuiSlider-thumb.Mui-active{box-shadow:0px 0px 3px 1px rgba(0, 0, 0, 0.1)}@media (hover: none){.css-1j0ucva .MuiSlider-thumb:focus,.css-1j0ucva .MuiSlider-thumb:hover,.css-1j0ucva .MuiSlider-thumb.Mui-active{box-shadow:0 3px 1px rgba(0,0,0,0.1),0 4px 8px rgba(0,0,0,0.13),0 0 0 1px rgba(0,0,0,0.02)}}.css-1j0ucva .MuiSlider-thumb:before{box-shadow:0px 0px 1px 0px rgba(0,0,0,0.2),0px 0px 0px 0px rgba(0,0,0,0.14),0px 0px 1px 0px rgba(0,0,0,0.12)}.css-1j0ucva .MuiSlider-valueLabel{font-size:12px;font-weight:normal;top:-6px;background-color:unset;color:rgba(0, 0, 0, 0.87)}.css-1j0ucva .MuiSlider-valueLabel::before{display:none}.css-1j0ucva .MuiSlider-valueLabel *{background:transparent;color:#000}*:where([data-theme="dark"]) .css-1j0ucva .MuiSlider-valueLabel *{color:#fff}.css-1j0ucva .MuiSlider-track{border:none;height:5px}.css-1j0ucva .MuiSlider-rail{opacity:0.5;box-shadow:inset 0px 0px 4px -2px #000;background-color:#d0d0d0}*:where([data-theme="dark"]) .css-1j0ucva{color:#0a84ff}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-1sjau9w{margin:calc(3 * var(--mui-spacing))}.css-245tg2{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#52af77;height:8px}@media print{.css-245tg2{color-adjust:exact}}.css-245tg2.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-245tg2.MuiSlider-dragging .MuiSlider-thumb,.css-245tg2.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-245tg2{padding:20px 0}}.css-245tg2 .MuiSlider-track{border:none}.css-245tg2 .MuiSlider-thumb{height:24px;width:24px;background-color:#fff;border:2px solid currentColor}.css-245tg2 .MuiSlider-thumb:focus,.css-245tg2 .MuiSlider-thumb:hover,.css-245tg2 .MuiSlider-thumb.Mui-active,.css-245tg2 .MuiSlider-thumb.Mui-focusVisible{box-shadow:inherit}.css-245tg2 .MuiSlider-thumb::before{display:none}.css-245tg2 .MuiSlider-valueLabel{line-height:1.2;font-size:12px;background:unset;padding:0;width:32px;height:32px;border-radius:50% 50% 50% 0;background-color:#52af77;transform-origin:bottom left;transform:translate(50%, -100%) rotate(-45deg) scale(0)}.css-245tg2 .MuiSlider-valueLabel::before{display:none}.css-245tg2 .MuiSlider-valueLabel.MuiSlider-valueLabelOpen{transform:translate(50%, -100%) rotate(-45deg) scale(1)}.css-245tg2 .MuiSlider-valueLabel>*{transform:rotate(45deg)}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-1qgqcit{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#3a8589;height:3px;padding:13px 0}@media print{.css-1qgqcit{color-adjust:exact}}.css-1qgqcit.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1qgqcit.MuiSlider-dragging .MuiSlider-thumb,.css-1qgqcit.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1qgqcit{padding:20px 0}}.css-1qgqcit .MuiSlider-thumb{height:27px;width:27px;background-color:#fff;border:1px solid currentColor}.css-1qgqcit .MuiSlider-thumb:hover{box-shadow:0 0 0 8px rgba(58, 133, 137, 0.16)}.css-1qgqcit .MuiSlider-thumb .airbnb-bar{height:9px;width:1px;background-color:currentColor;margin-left:1px;margin-right:1px}.css-1qgqcit .MuiSlider-track{height:3px}.css-1qgqcit .MuiSlider-rail{color:#d8d8d8;opacity:1;height:3px}*:where([data-theme="dark"]) .css-1qgqcit .MuiSlider-rail{color:#bfbfbf}</style>
```

:::details CustomizedSlider.tsx（コード、192行）
```tsx:CustomizedSlider.tsx
import * as React from 'react';
import type { SliderValueLabelProps } from '@mui/material/Slider';
import Slider, { SliderThumb } from '@mui/material/Slider';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';

function ValueLabelComponent(props: SliderValueLabelProps) {
  const { children, value } = props;

  return (
    <Tooltip enterTouchDelay={0} placement="top" title={value}>
      {children}
    </Tooltip>
  );
}

const iOSBoxShadow =
  '0 3px 1px rgba(0,0,0,0.1),0 4px 8px rgba(0,0,0,0.13),0 0 0 1px rgba(0,0,0,0.02)';

const IOSSlider = styled(Slider)(({ theme }) => ({
  color: '#007bff',
  height: 5,
  padding: '15px 0',
  '& .MuiSlider-thumb': {
    height: 20,
    width: 20,
    backgroundColor: '#fff',
    boxShadow: '0 0 2px 0px rgba(0, 0, 0, 0.1)',
    '&:focus, &:hover, &.Mui-active': {
      boxShadow: '0px 0px 3px 1px rgba(0, 0, 0, 0.1)',
      // Reset on touch devices, it doesn't add specificity
      '@media (hover: none)': {
        boxShadow: iOSBoxShadow,
      },
    },
    '&:before': {
      boxShadow:
        '0px 0px 1px 0px rgba(0,0,0,0.2), 0px 0px 0px 0px rgba(0,0,0,0.14), 0px 0px 1px 0px rgba(0,0,0,0.12)',
    },
  },
  '& .MuiSlider-valueLabel': {
    fontSize: 12,
    fontWeight: 'normal',
    top: -6,
    backgroundColor: 'unset',
    color: theme.palette.text.primary,
    '&::before': {
      display: 'none',
    },
    '& *': {
      background: 'transparent',
      color: '#000',
      ...theme.applyStyles('dark', {
        color: '#fff',
      }),
    },
  },
  '& .MuiSlider-track': {
    border: 'none',
    height: 5,
  },
  '& .MuiSlider-rail': {
    opacity: 0.5,
    boxShadow: 'inset 0px 0px 4px -2px #000',
    backgroundColor: '#d0d0d0',
  },
  ...theme.applyStyles('dark', {
    color: '#0a84ff',
  }),
}));

const PrettoSlider = styled(Slider)({
  color: '#52af77',
  height: 8,
  '& .MuiSlider-track': {
    border: 'none',
  },
  '& .MuiSlider-thumb': {
    height: 24,
    width: 24,
    backgroundColor: '#fff',
    border: '2px solid currentColor',
    '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
      boxShadow: 'inherit',
    },
    '&::before': {
      display: 'none',
    },
  },
  '& .MuiSlider-valueLabel': {
    lineHeight: 1.2,
    fontSize: 12,
    background: 'unset',
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: '50% 50% 50% 0',
    backgroundColor: '#52af77',
    transformOrigin: 'bottom left',
    transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
    '&::before': { display: 'none' },
    '&.MuiSlider-valueLabelOpen': {
      transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
    },
    '& > *': {
      transform: 'rotate(45deg)',
    },
  },
});

const AirbnbSlider = styled(Slider)(({ theme }) => ({
  color: '#3a8589',
  height: 3,
  padding: '13px 0',
  '& .MuiSlider-thumb': {
    height: 27,
    width: 27,
    backgroundColor: '#fff',
    border: '1px solid currentColor',
    '&:hover': {
      boxShadow: '0 0 0 8px rgba(58, 133, 137, 0.16)',
    },
    '& .airbnb-bar': {
      height: 9,
      width: 1,
      backgroundColor: 'currentColor',
      marginLeft: 1,
      marginRight: 1,
    },
  },
  '& .MuiSlider-track': {
    height: 3,
  },
  '& .MuiSlider-rail': {
    color: '#d8d8d8',
    opacity: 1,
    height: 3,
    ...theme.applyStyles('dark', {
      color: '#bfbfbf',
      opacity: undefined,
    }),
  },
}));

interface AirbnbThumbComponentProps extends React.HTMLAttributes<unknown> {}

function AirbnbThumbComponent(props: AirbnbThumbComponentProps) {
  const { children, ...other } = props;
  return (
    <SliderThumb {...other}>
      {children}
      <span className="airbnb-bar" />
      <span className="airbnb-bar" />
      <span className="airbnb-bar" />
    </SliderThumb>
  );
}

export default function CustomizedSlider() {
  return (
    <Box sx={{ width: 320 }}>
      <Typography gutterBottom>iOS</Typography>
      <IOSSlider aria-label="ios slider" defaultValue={60} valueLabelDisplay="on" />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>pretto.fr</Typography>
      <PrettoSlider
        valueLabelDisplay="auto"
        aria-label="pretto slider"
        defaultValue={20}
      />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>Tooltip value label</Typography>
      <Slider
        valueLabelDisplay="auto"
        slots={{
          valueLabel: ValueLabelComponent,
        }}
        aria-label="custom thumb label"
        defaultValue={20}
      />
      <Box sx={{ m: 3 }} />
      <Typography gutterBottom>Airbnb</Typography>
      <AirbnbSlider
        slots={{ thumb: AirbnbThumbComponent }}
        getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
        defaultValue={[20, 40]}
      />
    </Box>
  );
}
```
:::

### 音楽プレーヤー（Music player）

デモ「MusicPlayerSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#music-player)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1y3kt68"><div class="css-iiximx"><div class="MuiBox-root css-70qvj9"><div class="css-ji2ztm"><img alt="can't win - Chilling Sunday" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div><div class="MuiBox-root css-17dk3f6"><span class="MuiTypography-root MuiTypography-caption css-3c58ug">Jun Pulse</span><p class="MuiTypography-root MuiTypography-body1 MuiTypography-noWrap css-ky738l"><b>คนเก่าเขาทำไว้ดี (Can't win)</b></p><p class="MuiTypography-root MuiTypography-body1 MuiTypography-noWrap css-1j8bvav">Chilling Sunday — คนเก่าเขาทำไว้ดี</p></div></div><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeSmall css-1k2nqt1"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-2u11rl" style="left: 0%; width: 16%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-18fnnj4" style="left: 16%;"></span></span><div class="MuiBox-root css-1yvjli7"><p class="MuiTypography-root MuiTypography-body1 css-1fjx0">0:32</p><p class="MuiTypography-root MuiTypography-body1 css-1fjx0">-2:48</p></div><div class="MuiBox-root css-1l0u6jb"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="previous song" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeLarge css-1cf8mir" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 16.07V7.93c0-.81-.91-1.28-1.58-.82l-5.77 4.07c-.56.4-.56 1.24 0 1.63l5.77 4.07c.67.47 1.58 0 1.58-.81m1.66-3.25 5.77 4.07c.66.47 1.58-.01 1.58-.82V7.93c0-.81-.91-1.28-1.58-.82l-5.77 4.07c-.57.4-.57 1.24 0 1.64"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="pause" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-v4vgf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 19c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2s-2 .9-2 2v10c0 1.1.9 2 2 2m6-12v10c0 1.1.9 2 2 2s2-.9 2-2V7c0-1.1-.9-2-2-2s-2 .9-2 2"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="next song" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeLarge css-1cf8mir" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m5.58 16.89 5.77-4.07c.56-.4.56-1.24 0-1.63L5.58 7.11C4.91 6.65 4 7.12 4 7.93v8.14c0 .81.91 1.28 1.58.82M13 7.93v8.14c0 .81.91 1.28 1.58.82l5.77-4.07c.56-.4.56-1.24 0-1.63l-5.77-4.07c-.67-.47-1.58 0-1.58.81"></path></svg></span></div><div class="MuiStack-root css-1hh4h00"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M5 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.71L9 9H6c-.55 0-1 .45-1 1"></path></svg><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-hjcajl"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.71L7 9H4c-.55 0-1 .45-1 1m13.5 2c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02M14 4.45v.2c0 .38.25.71.6.85C17.18 6.53 19 9.06 19 12s-1.82 5.47-4.4 6.5c-.36.14-.6.47-.6.85v.2c0 .63.63 1.07 1.21.85C18.6 19.11 21 15.84 21 12s-2.4-7.11-5.79-8.4c-.58-.23-1.21.22-1.21.85"></path></svg></div></div><div class="css-88r4fz"></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;color-scheme:dark}.css-xp01zy{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1y3kt68{width:100%;overflow:hidden;position:relative;padding:calc(3 * var(--mui-spacing))}.css-iiximx{padding:16px;border-radius:16px;width:343px;max-width:100%;margin:auto;position:relative;z-index:1;background-color:rgba(255,255,255,0.4);backdrop-filter:blur(40px)}*:where([data-theme="dark"]) .css-iiximx{background-color:rgba(0,0,0,0.6)}.css-70qvj9{display:flex;align-items:center}.css-ji2ztm{width:100px;height:100px;object-fit:cover;overflow:hidden;flex-shrink:0;border-radius:8px;background-color:rgba(0,0,0,0.08)}.css-ji2ztm>img{width:100%}.css-17dk3f6{margin-left:calc(1.5 * var(--mui-spacing));min-width:0}.css-3c58ug{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary);font-weight:500}.css-ky738l{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.css-1j8bvav{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:-0.25px}.css-1k2nqt1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;height:2px;color:rgba(0,0,0,0.87);height:4px}@media print{.css-1k2nqt1{color-adjust:exact}}.css-1k2nqt1.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1k2nqt1.MuiSlider-dragging .MuiSlider-thumb,.css-1k2nqt1.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1k2nqt1{padding:20px 0}}.css-1k2nqt1 .MuiSlider-thumb{width:8px;height:8px;transition:0.3s cubic-bezier(.47,1.64,.41,.8)}.css-1k2nqt1 .MuiSlider-thumb::before{box-shadow:0 2px 12px 0 rgba(0,0,0,0.4)}.css-1k2nqt1 .MuiSlider-thumb:hover,.css-1k2nqt1 .MuiSlider-thumb.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgb(0 0 0 / 16%)}*:where([data-theme="dark"]) .css-1k2nqt1 .MuiSlider-thumb:hover,*:where([data-theme="dark"]) .css-1k2nqt1 .MuiSlider-thumb.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgb(255 255 255 / 16%)}.css-1k2nqt1 .MuiSlider-thumb.Mui-active{width:20px;height:20px}.css-1k2nqt1 .MuiSlider-rail{opacity:0.28}*:where([data-theme="dark"]) .css-1k2nqt1{color:#fff}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-2u11rl{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: none){.css-2u11rl{border:none}}.css-18fnnj4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;width:12px;height:12px;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-18fnnj4{border:1px solid ButtonBorder}}.css-18fnnj4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-18fnnj4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-18fnnj4.Mui-disabled:hover{box-shadow:none}.css-18fnnj4::before{box-shadow:none}.css-18fnnj4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-18fnnj4:hover{box-shadow:none}}.css-18fnnj4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-18fnnj4.Mui-focusVisible{box-shadow:none}}.css-18fnnj4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-1yvjli7{display:flex;align-items:center;justify-content:space-between;margin-top:calc(-2 * var(--mui-spacing))}.css-1fjx0{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-size:0.75rem;opacity:0.38;font-weight:500;letter-spacing:0.2px}.css-1l0u6jb{display:flex;align-items:center;justify-content:center;margin-top:calc(-1 * var(--mui-spacing))}.css-1l0u6jb svg{color:#000}*:where([data-theme="dark"]) .css-1l0u6jb svg{color:#fff}.css-xp01zy.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xp01zy{color-adjust:exact}}.css-xp01zy:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-xp01zy:hover{background-color:transparent}}.css-xp01zy.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-xp01zy.MuiIconButton-loading{color:transparent}.css-1cf8mir{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:2.1875rem}.css-v4vgf{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:3rem}.css-1hh4h00{display:flex;flex-direction:row;align-items:center;margin-bottom:var(--mui-spacing);padding-left:var(--mui-spacing);padding-right:var(--mui-spacing)}.css-1hh4h00>:not(style):not(style){margin:0}.css-1hh4h00>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1hh4h00>svg{color:rgba(0,0,0,0.4)}*:where([data-theme="dark"]) .css-1hh4h00>svg{color:rgba(255,255,255,0.4)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-hjcajl{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:rgba(0,0,0,0.87)}@media print{.css-hjcajl{color-adjust:exact}}.css-hjcajl.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-hjcajl.MuiSlider-dragging .MuiSlider-thumb,.css-hjcajl.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-hjcajl{padding:20px 0}}.css-hjcajl .MuiSlider-track{border:none}.css-hjcajl .MuiSlider-thumb{width:24px;height:24px;background-color:#fff}.css-hjcajl .MuiSlider-thumb::before{box-shadow:0 4px 8px rgba(0,0,0,0.4)}.css-hjcajl .MuiSlider-thumb:hover,.css-hjcajl .MuiSlider-thumb.Mui-focusVisible,.css-hjcajl .MuiSlider-thumb.Mui-active{box-shadow:none}*:where([data-theme="dark"]) .css-hjcajl{color:#fff}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-88r4fz{position:absolute;width:100%;height:100%;top:0;left:0;overflow:hidden;background:linear-gradient(rgb(255, 38, 142) 0%, rgb(255, 105, 79) 100%);transition:all 500ms cubic-bezier(0.175, 0.885, 0.32, 1.275) 0s}.css-88r4fz::before{content:"";width:140%;height:140%;position:absolute;top:-40%;right:-50%;background:radial-gradient(at center center, rgb(62, 79, 249) 0%, rgba(62, 79, 249, 0) 64%)}.css-88r4fz::after{content:"";width:140%;height:140%;position:absolute;bottom:-50%;left:-30%;background:radial-gradient(at center center, rgb(247, 237, 225) 0%, rgba(247, 237, 225, 0) 70%);transform:rotate(30deg)}</style>
```

コードは241行あるので載せていません。[MusicPlayerSlider.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/slider/MusicPlayerSlider.tsx)

## 縦のスライダー（Vertical sliders）

`orientation`のpropを`"vertical"`にすると、縦のスライダーになります。つまみは、横ではなく縦の動きに合わせて動きます。

デモ「VerticalSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#vertical-sliders)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-e2p26w"><span class="MuiSlider-root MuiSlider-vertical MuiSlider-colorPrimary MuiSlider-sizeMedium css-1bbpia0"><span class="MuiSlider-rail css-1styy42"></span><span class="MuiSlider-track css-cwygpr" style="bottom: 0%; height: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-18tosbw" style="bottom: 30%;"><span class="MuiSlider-valueLabel css-luhbtl" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">30</span></span></span></span></span><span class="MuiSlider-root Mui-disabled MuiSlider-vertical MuiSlider-colorPrimary MuiSlider-sizeMedium css-1bbpia0"><span class="MuiSlider-rail css-1styy42"></span><span class="MuiSlider-track css-cwygpr" style="bottom: 0%; height: 30%;"></span><span data-index="0" class="MuiSlider-thumb Mui-disabled MuiSlider-thumb Mui-disabled css-18tosbw" style="bottom: 30%;"><span class="MuiSlider-valueLabel css-luhbtl" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">30</span></span></span></span></span><span class="MuiSlider-root MuiSlider-marked MuiSlider-vertical MuiSlider-colorPrimary MuiSlider-sizeMedium css-36a2k"><span class="MuiSlider-rail css-1styy42"></span><span class="MuiSlider-track css-cwygpr" style="bottom: 20%; height: 17%;"></span><span data-index="0" class="MuiSlider-mark css-kt7r3o" style="bottom: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel css-12gd3mz" style="bottom: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-xhf6r6" style="bottom: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-1jzq9nz" style="bottom: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-xhf6r6" style="bottom: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-1jzq9nz" style="bottom: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark css-kt7r3o" style="bottom: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel css-12gd3mz" style="bottom: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-18tosbw" style="bottom: 20%;"><span class="MuiSlider-valueLabel css-luhbtl" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">20</span></span></span></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-18tosbw" style="bottom: 37%;"><span class="MuiSlider-valueLabel css-luhbtl" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">37</span></span></span></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-e2p26w{display:flex;flex-direction:row;height:300px}.css-e2p26w>:not(style):not(style){margin:0}.css-e2p26w>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-1bbpia0{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:100%;width:4px;padding:0 13px}@media print{.css-1bbpia0{color-adjust:exact}}.css-1bbpia0.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1bbpia0.MuiSlider-dragging .MuiSlider-thumb,.css-1bbpia0.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1bbpia0{padding:0 20px}}.css-1styy42{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;height:100%;width:inherit;left:50%;transform:translateX(-50%)}@media (forced-colors: active){.css-1styy42{border:1px solid transparent;box-sizing:border-box}}.css-cwygpr{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;width:inherit;left:50%;transform:translateX(-50%)}.css-luhbtl{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-50%) scale(0);right:30px;top:50%;transform-origin:right center}.css-luhbtl::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, -50%) rotate(45deg);background-color:inherit;right:-8px;top:50%}.css-luhbtl.MuiSlider-valueLabelOpen{transform:translateY(-50%) scale(1)}.css-18tosbw{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;left:50%;transform:translate(-50%, 50%)}@media (forced-colors: active){.css-18tosbw{border:1px solid ButtonBorder}}.css-18tosbw::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-18tosbw::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-18tosbw.Mui-disabled:hover{box-shadow:none}.css-18tosbw:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-18tosbw:hover{box-shadow:none}}.css-18tosbw.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-18tosbw.Mui-focusVisible{box-shadow:none}}.css-18tosbw.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-36a2k{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:100%;width:4px;padding:0 13px;margin-right:44px}@media print{.css-36a2k{color-adjust:exact}}.css-36a2k.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-36a2k.MuiSlider-dragging .MuiSlider-thumb,.css-36a2k.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-36a2k{padding:0 20px}}.css-kt7r3o{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;left:50%;transform:translate(-50%, 1px)}.css-12gd3mz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;left:36px;transform:translateY(50%)}@media (pointer: coarse){.css-12gd3mz{left:44px}}.css-xhf6r6{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;left:50%;transform:translate(-50%, 1px);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-1jzq9nz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;left:36px;transform:translateY(50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-1jzq9nz{left:44px}}</style>
```

:::details VerticalSlider.tsx（コード、54行）
```tsx:VerticalSlider.tsx
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';

export default function VerticalSlider() {
  return (
    <Stack sx={{ height: 300 }} spacing={1} direction="row">
      <Slider
        aria-label="Temperature"
        orientation="vertical"
        getAriaValueText={getAriaValueText}
        valueLabelDisplay="auto"
        defaultValue={30}
      />
      <Slider
        aria-label="Temperature"
        orientation="vertical"
        defaultValue={30}
        valueLabelDisplay="auto"
        disabled
      />
      <Slider
        getAriaLabel={() => 'Temperature'}
        orientation="vertical"
        getAriaValueText={getAriaValueText}
        defaultValue={[20, 37]}
        valueLabelDisplay="auto"
        marks={marks}
      />
    </Stack>
  );
}

function getAriaValueText(value: number) {
  return `${value}°C`;
}

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];
```
:::

:::message alert
バージョン124より前のChromeは、縦のスライダーの`aria-orientation`を正しく実装しておらず、アクセシビリティツリーで`'horizontal'`として公開します。（[Chromium issue #40736841](https://issues.chromium.org/issues/40736841)）

古いバージョンでは`-webkit-appearance: slider-vertical`のCSSプロパティでこれを直せます。ただし、新しいバージョンのChromeではコンソールに警告が出ます。

```css
.MuiSlider-thumb input {
  -webkit-appearance: slider-vertical;
}
```

:::

## 目盛りの配置（Marks placement）

最小値と最大値の目盛りを足して位置を変えると、スライダーをカスタマイズできます。

デモ「CustomMarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#marks-placement)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1hskriy"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 0%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 0%;"></span><span data-index="1" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 100%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 0%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">0</span></span></span></span></span><div class="MuiBox-root css-gg4vpm"><p class="MuiTypography-root MuiTypography-body2 css-1en53to">0 min</p><p class="MuiTypography-root MuiTypography-body2 css-1en53to">100 max</p></div></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hskriy{width:250px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-c8rv80{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-c8rv80{top:40px}}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-8e9uy9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}@media (pointer: coarse){.css-8e9uy9{top:40px}}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-gg4vpm{display:flex;justify-content:space-between}.css-1en53to{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;cursor:pointer}</style>
```

:::details CustomMarks.tsx（コード、54行）
```tsx:CustomMarks.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';

const MAX = 100;
const MIN = 0;
const marks = [
  {
    value: MIN,
    label: '',
  },
  {
    value: MAX,
    label: '',
  },
];

export default function CustomMarks() {
  const [val, setVal] = React.useState<number>(MIN);
  const handleChange = (_: Event, newValue: number) => {
    setVal(newValue);
  };

  return (
    <Box sx={{ width: 250 }}>
      <Slider
        marks={marks}
        step={10}
        value={val}
        valueLabelDisplay="auto"
        min={MIN}
        max={MAX}
        onChange={handleChange}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography
          variant="body2"
          onClick={() => setVal(MIN)}
          sx={{ cursor: 'pointer' }}
        >
          {MIN} min
        </Typography>
        <Typography
          variant="body2"
          onClick={() => setVal(MAX)}
          sx={{ cursor: 'pointer' }}
        >
          {MAX} max
        </Typography>
      </Box>
    </Box>
  );
}
```
:::

## トラック（Track）

トラックは、利用者が選べる範囲を示します。

### トラックを消す（Removed track）

`track={false}`でトラックを表示しないようにできます。

デモ「TrackFalseSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#removed-track)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1hskriy"><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb" id="_r_1_-label">Removed track</p><span class="MuiSlider-root MuiSlider-marked MuiSlider-trackFalse MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1ddk6rw" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-mark css-1dczh6e" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark css-1dczh6e" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark css-1dczh6e" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><div class="css-1clqs94"></div><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb" id="_r_2_-label">Removed track range slider</p><span class="MuiSlider-root MuiSlider-marked MuiSlider-trackFalse MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1ddk6rw" style="left: 20%; width: 30%;"></span><span data-index="0" class="MuiSlider-mark css-1dczh6e" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark css-1dczh6e" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 37%;"></span><span data-index="2" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 50%;"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hskriy{width:250px}.css-1qmqpgb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.css-j6qnta{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}@media print{.css-j6qnta{color-adjust:exact}}.css-j6qnta.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-j6qnta.MuiSlider-dragging .MuiSlider-thumb,.css-j6qnta.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-j6qnta{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1ddk6rw{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%);display:none}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-8e9uy9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}@media (pointer: coarse){.css-8e9uy9{top:40px}}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-1clqs94{height:calc(3 * var(--mui-spacing))}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-c8rv80{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-c8rv80{top:40px}}</style>
```

:::details TrackFalseSlider.tsx（コード、64行）
```tsx:TrackFalseSlider.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const Separator = styled('div')(
  ({ theme }) => `
  height: ${theme.spacing(3)};
`,
);

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function TrackFalseSlider() {
  const id = React.useId();
  const rangeId = React.useId();
  return (
    <Box sx={{ width: 250 }}>
      <Typography id={`${id}-label`} gutterBottom>
        Removed track
      </Typography>
      <Slider
        track={false}
        aria-labelledby={`${id}-label`}
        getAriaValueText={valuetext}
        defaultValue={30}
        marks={marks}
      />
      <Separator />
      <Typography id={`${rangeId}-label`} gutterBottom>
        Removed track range slider
      </Typography>
      <Slider
        track={false}
        aria-labelledby={`${rangeId}-label`}
        getAriaValueText={valuetext}
        defaultValue={[20, 37, 50]}
        marks={marks}
      />
    </Box>
  );
}
```
:::

### トラックを反転する（Inverted track）

`track="inverted"`でトラックを反転できます。

デモ「TrackInvertedSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#inverted-track)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1hskriy"><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb" id="track-inverted-slider">Inverted track</p><span class="MuiSlider-root MuiSlider-marked MuiSlider-trackInverted MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-k5n3qq"></span><span class="MuiSlider-track css-1c8we7p" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-mark css-1dczh6e" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark css-1dczh6e" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel css-8e9uy9" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><div class="css-1clqs94"></div><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb" id="track-inverted-range-slider">Inverted track range</p><span class="MuiSlider-root MuiSlider-marked MuiSlider-trackInverted MuiSlider-colorPrimary MuiSlider-sizeMedium css-j6qnta"><span class="MuiSlider-rail css-k5n3qq"></span><span class="MuiSlider-track css-1c8we7p" style="left: 20%; width: 17%;"></span><span data-index="0" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 0%;">0°C</span><span data-index="1" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 20%;"></span><span aria-hidden="true" data-index="1" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 20%;">20°C</span><span data-index="2" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 37%;"></span><span aria-hidden="true" data-index="2" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 37%;">37°C</span><span data-index="3" class="MuiSlider-mark MuiSlider-markActive css-7gq0dy" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="MuiSlider-markLabel MuiSlider-markLabel MuiSlider-markLabelActive css-c8rv80" style="left: 100%;">100°C</span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"></span><span data-index="1" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 37%;"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Slider-primaryTrack:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Slider-primaryTrack:rgb(72, 101, 124);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hskriy{width:250px}.css-1qmqpgb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.css-j6qnta{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}@media print{.css-j6qnta{color-adjust:exact}}.css-j6qnta.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-j6qnta.MuiSlider-dragging .MuiSlider-thumb,.css-j6qnta.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-j6qnta{padding:20px 0}}.css-k5n3qq{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%);opacity:1}@media (forced-colors: active){.css-k5n3qq{border:1px solid transparent;box-sizing:border-box}}.css-1c8we7p{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%);background-color:var(--mui-palette-Slider-primaryTrack);border-color:var(--mui-palette-Slider-primaryTrack)}.css-1dczh6e{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%)}.css-8e9uy9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}@media (pointer: coarse){.css-8e9uy9{top:40px}}.css-7gq0dy{position:absolute;width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px, -50%);background-color:var(--mui-palette-background-paper);opacity:0.8}.css-c8rv80{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%);color:var(--mui-palette-text-primary)}@media (pointer: coarse){.css-c8rv80{top:40px}}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-1clqs94{height:calc(3 * var(--mui-spacing))}</style>
```

:::details TrackInvertedSlider.tsx（コード、61行）
```tsx:TrackInvertedSlider.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const Separator = styled('div')(
  ({ theme }) => `
  height: ${theme.spacing(3)};
`,
);

const marks = [
  {
    value: 0,
    label: '0°C',
  },
  {
    value: 20,
    label: '20°C',
  },
  {
    value: 37,
    label: '37°C',
  },
  {
    value: 100,
    label: '100°C',
  },
];

function valuetext(value: number) {
  return `${value}°C`;
}

export default function TrackInvertedSlider() {
  return (
    <Box sx={{ width: 250 }}>
      <Typography id="track-inverted-slider" gutterBottom>
        Inverted track
      </Typography>
      <Slider
        track="inverted"
        aria-labelledby="track-inverted-slider"
        getAriaValueText={valuetext}
        defaultValue={30}
        marks={marks}
      />
      <Separator />
      <Typography id="track-inverted-range-slider" gutterBottom>
        Inverted track range
      </Typography>
      <Slider
        track="inverted"
        aria-labelledby="track-inverted-range-slider"
        getAriaValueText={valuetext}
        defaultValue={[20, 37]}
        marks={marks}
      />
    </Box>
  );
}
```
:::

## 非線形の尺度（Non-linear scale）

`scale`のpropを使うと、`value`を別の尺度で表せます。

次のデモでは、値xは2^xを表します。xを1増やすと、表される値は2倍になります。

デモ「NonLinearSlider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-slider/#non-linear-scale)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1hskriy"><p class="MuiTypography-root MuiTypography-body1 MuiTypography-gutterBottom css-1qmqpgb" id="non-linear-slider">Storage: 1 MB</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 20%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 20%;"><span class="MuiSlider-valueLabel css-i6q8mx" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">1 MB</span></span></span></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hskriy{width:250px}.css-1qmqpgb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-i6q8mx{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--mui-palette-grey-600);border-radius:2px;color:var(--mui-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-i6q8mx::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-i6q8mx.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Typography id="non-linear-slider" gutterBottom>
  Storage: {valueLabelFormat(calculateValue(value))}
</Typography>
<Slider
  value={value}
  min={5}
  step={1}
  max={30}
  scale={calculateValue}
  getAriaValueText={valueLabelFormat}
  valueLabelFormat={valueLabelFormat}
  onChange={handleChange}
  valueLabelDisplay="auto"
  aria-labelledby="non-linear-slider"
/>
```

:::details NonLinearSlider.tsx（コードの全体、50行）
```tsx:NonLinearSlider.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

function valueLabelFormat(value: number) {
  const units = ['KB', 'MB', 'GB', 'TB'];

  let unitIndex = 0;
  let scaledValue = value;

  while (scaledValue >= 1024 && unitIndex < units.length - 1) {
    unitIndex += 1;
    scaledValue /= 1024;
  }

  return `${scaledValue} ${units[unitIndex]}`;
}

function calculateValue(value: number) {
  return 2 ** value;
}

export default function NonLinearSlider() {
  const [value, setValue] = React.useState<number>(10);

  const handleChange = (event: Event, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: 250 }}>
      <Typography id="non-linear-slider" gutterBottom>
        Storage: {valueLabelFormat(calculateValue(value))}
      </Typography>
      <Slider
        value={value}
        min={5}
        step={1}
        max={30}
        scale={calculateValue}
        getAriaValueText={valueLabelFormat}
        valueLabelFormat={valueLabelFormat}
        onChange={handleChange}
        valueLabelDisplay="auto"
        aria-labelledby="non-linear-slider"
      />
    </Box>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/）

このコンポーネントは、アクセシビリティに必要な作業の大半を引き受けます。ただし、次のことは確かめてください。

- それぞれのつまみに、分かりやすいラベルがある（`aria-label`、`aria-labelledby`、`getAriaLabel`のprop）。
- それぞれのつまみに、いまの値を表す分かりやすい文がある。値がラベルの意味と一致していれば不要です。名前は`getAriaValueText`か`aria-valuetext`のpropで変えられます。

# 評価（Rating）

評価は、ほかの人の意見や体験を知る手がかりになり、利用者が自分の評価を送れるようにもします。

:::message
【この本の注釈】このページの要点
- `value`には小数も渡せ、選べる最小の刻みは`precision`で決めます
- ホバーしている値は`onChangeActive`で受け取れ、ラベルの表示に使えます
- 内部はラジオグループで作られており、フォームの中で一意な`name`を渡します
- 英語以外のページでは、`getLabelText`に読み上げの文を作る関数を渡します
- jsdomでのテストでは`getBoundingClientRect()`が`0`を返すため、ホバーに頼らず`fireEvent`でクリックを再現します
:::

## 基本の評価（Basic rating）

デモ「BasicRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#basic-rating)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-jboiif"><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">Controlled</legend><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><label for="simple-controlled-_r_2_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="simple-controlled-_r_2_" type="radio" style=""><label for="simple-controlled-_r_3_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-controlled-_r_3_" type="radio" checked="" style=""><label for="simple-controlled-_r_4_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-controlled-_r_4_" type="radio" style=""><label for="simple-controlled-_r_5_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-controlled-_r_5_" type="radio" style=""><label for="simple-controlled-_r_6_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-controlled-_r_6_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="simple-controlled-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">Uncontrolled</legend><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><label for="simple-uncontrolled-_r_8_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="simple-uncontrolled-_r_8_" type="radio" style=""><label for="simple-uncontrolled-_r_9_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-uncontrolled-_r_9_" type="radio" checked="" style=""><label for="simple-uncontrolled-_r_a_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-uncontrolled-_r_a_" type="radio" style=""><label for="simple-uncontrolled-_r_b_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-uncontrolled-_r_b_" type="radio" style=""><label for="simple-uncontrolled-_r_c_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="simple-uncontrolled-_r_c_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="simple-uncontrolled-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">Read only</legend><span role="img" aria-label="2 Stars" class="MuiRating-root MuiRating-sizeMedium Mui-readOnly css-1ylomes"><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span></span><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">Disabled</legend><span class="MuiRating-root MuiRating-sizeMedium Mui-disabled css-1pj2x4n"><label for="disabled-_r_k_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" disabled="" id="disabled-_r_k_" type="radio" style=""><label for="disabled-_r_l_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" disabled="" id="disabled-_r_l_" type="radio" checked="" style=""><label for="disabled-_r_m_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" disabled="" id="disabled-_r_m_" type="radio" style=""><label for="disabled-_r_n_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" disabled="" id="disabled-_r_n_" type="radio" style=""><label for="disabled-_r_o_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" disabled="" id="disabled-_r_o_" type="radio" style=""></span><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">No rating given</legend><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><label for="no-value-_r_q_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="no-value-_r_q_" type="radio" style=""><label for="no-value-_r_r_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="no-value-_r_r_" type="radio" style=""><label for="no-value-_r_s_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="no-value-_r_s_" type="radio" style=""><label for="no-value-_r_t_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="no-value-_r_t_" type="radio" style=""><label for="no-value-_r_u_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="no-value-_r_u_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="no-value-empty" type="radio" checked="" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jboiif>legend{margin-top:calc(2 * var(--mui-spacing))}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1pj2x4n{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-1pj2x4n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1pj2x4n.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1pj2x4n .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-43jntr{cursor:inherit}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-1ylomes{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent;pointer-events:none}.css-1ylomes.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1ylomes.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1ylomes .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}</style>
```

```tsx:BasicRating.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';

export default function BasicRating() {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <Box sx={{ '& > legend': { mt: 2 } }}>
      <Typography component="legend">Controlled</Typography>
      <Rating
        name="simple-controlled"
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      />
      <Typography component="legend">Uncontrolled</Typography>
      <Rating
        name="simple-uncontrolled"
        onChange={(event, newValue) => {
          console.log(newValue);
        }}
        defaultValue={2}
      />
      <Typography component="legend">Read only</Typography>
      <Rating name="read-only" value={value} readOnly />
      <Typography component="legend">Disabled</Typography>
      <Rating name="disabled" value={value} disabled />
      <Typography component="legend">No rating given</Typography>
      <Rating name="no-value" value={null} />
    </Box>
  );
}
```

## 評価の精度（Rating precision）

評価は、`value` propで任意の浮動小数点数を表示できます。許す値の変化の最小の刻みを決めるには、`precision` propを使います。

デモ「HalfRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#rating-precision)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-11ats39"><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><span class="MuiRating-decimal css-l5xv05"><label for="half-rating-_r_2_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">0.5 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_2_" type="radio" style=""><label for="half-rating-_r_3_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_3_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="half-rating-_r_4_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1.5 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_4_" type="radio" style=""><label for="half-rating-_r_5_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_5_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="half-rating-_r_6_" class="css-43jntr" style="width: 50%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2.5 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_6_" type="radio" checked="" style=""><label for="half-rating-_r_7_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_7_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="half-rating-_r_8_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3.5 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_8_" type="radio" style=""><label for="half-rating-_r_9_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_9_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="half-rating-_r_a_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4.5 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_a_" type="radio" style=""><label for="half-rating-_r_b_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="half-rating-_r_b_" type="radio" style=""></span><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="half-rating-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><span role="img" aria-label="2.5 Stars" class="MuiRating-root MuiRating-sizeMedium Mui-readOnly css-1ylomes"><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 50%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span></span></span></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-11ats39{display:flex;flex-direction:column}.css-11ats39>:not(style):not(style){margin:0}.css-11ats39>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1pj2x4n{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-1pj2x4n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1pj2x4n.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1pj2x4n .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-l5xv05{position:relative}.css-43jntr{cursor:inherit}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-1ylomes{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent;pointer-events:none}.css-1ylomes.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1ylomes.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1ylomes .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}</style>
```

```tsx
<Rating name="half-rating" defaultValue={2.5} precision={0.5} />
<Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
```

:::details HalfRating.tsx（コードの全体、11行）
```tsx:HalfRating.tsx
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';

export default function HalfRating() {
  return (
    <Stack spacing={1}>
      <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>
  );
}
```
:::

## ホバーでの反応（Hover feedback）

ホバーしたときにラベルを表示して、利用者が正しい評価の値を選べるように助けられます。このデモは`onChangeActive` propを使っています。

デモ「HoverRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#hover-feedback)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-jm3i9k"><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><span class="MuiRating-decimal css-l5xv05"><label for="hover-feedback-_r_2_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">0.5 Stars, Useless</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_2_" type="radio" style=""><label for="hover-feedback-_r_3_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star, Useless+</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_3_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="hover-feedback-_r_4_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1.5 Stars, Poor</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_4_" type="radio" style=""><label for="hover-feedback-_r_5_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars, Poor+</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_5_" type="radio" checked="" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="hover-feedback-_r_6_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2.5 Stars, Ok</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_6_" type="radio" style=""><label for="hover-feedback-_r_7_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars, Ok+</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_7_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="hover-feedback-_r_8_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">3.5 Stars, Good</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_8_" type="radio" style=""><label for="hover-feedback-_r_9_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars, Good+</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_9_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="hover-feedback-_r_a_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">4.5 Stars, Excellent</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_a_" type="radio" style=""><label for="hover-feedback-_r_b_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars, Excellent+</span></label><input class="MuiRating-visuallyHidden" id="hover-feedback-_r_b_" type="radio" style=""></span><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="hover-feedback-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><div class="MuiBox-root css-lqd996">Poor+</div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jm3i9k{width:200px;display:flex;align-items:center}.css-1pj2x4n{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-1pj2x4n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1pj2x4n.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1pj2x4n .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-l5xv05{position:relative}.css-43jntr{cursor:inherit}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-lqd996{margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Rating
  name="hover-feedback"
  value={value}
  precision={0.5}
  getLabelText={getLabelText}
  onChange={(event, newValue) => {
    setValue(newValue);
  }}
  onChangeActive={(event, newHover) => {
    setHover(newHover);
  }}
  emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
/>
{value !== null && (
  <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
)}
```

:::details HoverRating.tsx（コードの全体、47行）
```tsx:HoverRating.tsx
import * as React from 'react';
import Rating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import StarIcon from '@mui/icons-material/Star';

const labels: { [index: string]: string } = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};

function getLabelText(value: number) {
  return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`;
}

export default function HoverRating() {
  const [value, setValue] = React.useState<number | null>(2);
  const [hover, setHover] = React.useState(-1);

  return (
    <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
      <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover);
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      {value !== null && (
        <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
      )}
    </Box>
  );
}
```
:::

## 大きさ（Sizes）

評価を大きくしたり小さくしたりするには、`size` propを使います。

デモ「RatingSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#sizes)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-11ats39"><span class="MuiRating-root MuiRating-sizeSmall css-1k64lu"><label for="size-small-_r_2_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="size-small-_r_2_" type="radio" style=""><label for="size-small-_r_3_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-small-_r_3_" type="radio" checked="" style=""><label for="size-small-_r_4_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-small-_r_4_" type="radio" style=""><label for="size-small-_r_5_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-small-_r_5_" type="radio" style=""><label for="size-small-_r_6_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-small-_r_6_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="size-small-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><label for="size-medium-_r_8_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="size-medium-_r_8_" type="radio" style=""><label for="size-medium-_r_9_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-medium-_r_9_" type="radio" checked="" style=""><label for="size-medium-_r_a_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-medium-_r_a_" type="radio" style=""><label for="size-medium-_r_b_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-medium-_r_b_" type="radio" style=""><label for="size-medium-_r_c_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-medium-_r_c_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="size-medium-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><span class="MuiRating-root MuiRating-sizeLarge css-188xurg"><label for="size-large-_r_e_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="size-large-_r_e_" type="radio" style=""><label for="size-large-_r_f_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-large-_r_f_" type="radio" checked="" style=""><label for="size-large-_r_g_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-large-_r_g_" type="radio" style=""><label for="size-large-_r_h_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-large-_r_h_" type="radio" style=""><label for="size-large-_r_i_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="size-large-_r_i_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="size-large-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-11ats39{display:flex;flex-direction:column}.css-11ats39>:not(style):not(style){margin:0}.css-11ats39>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1k64lu{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent;font-size:1.125rem}.css-1k64lu.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1k64lu.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1k64lu .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-43jntr{cursor:inherit}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-1pj2x4n{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-1pj2x4n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1pj2x4n.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1pj2x4n .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-188xurg{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent;font-size:1.875rem}.css-188xurg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-188xurg.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-188xurg .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}</style>
```

```tsx
<Rating name="size-small" defaultValue={2} size="small" />
<Rating name="size-medium" defaultValue={2} />
<Rating name="size-large" defaultValue={2} size="large" />
```

:::details RatingSize.tsx（コードの全体、12行）
```tsx:RatingSize.tsx
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';

export default function RatingSize() {
  return (
    <Stack spacing={1}>
      <Rating name="size-small" defaultValue={2} size="small" />
      <Rating name="size-medium" defaultValue={2} />
      <Rating name="size-large" defaultValue={2} size="large" />
    </Stack>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

デモ「CustomizedRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-jboiif"><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">Custom icon and color</legend><span class="MuiRating-root MuiRating-sizeMedium css-ui5wqq"><span class="MuiRating-decimal css-l5xv05"><label for="customized-color-_r_2_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">0.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_2_" type="radio" style=""><label for="customized-color-_r_3_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Heart</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_3_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="customized-color-_r_4_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">1.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_4_" type="radio" style=""><label for="customized-color-_r_5_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_5_" type="radio" checked="" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="customized-color-_r_6_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">2.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_6_" type="radio" style=""><label for="customized-color-_r_7_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">3 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_7_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="customized-color-_r_8_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">3.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_8_" type="radio" style=""><label for="customized-color-_r_9_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">4 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_9_" type="radio" style=""></span><span class="MuiRating-decimal css-l5xv05"><label for="customized-color-_r_a_" class="css-43jntr" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">4.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_a_" type="radio" style=""><label for="customized-color-_r_b_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_b_" type="radio" style=""></span><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="customized-color-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><legend class="MuiTypography-root MuiTypography-body1 css-fyswvn">10 stars</legend><span class="MuiRating-root MuiRating-sizeMedium css-1pj2x4n"><label for="customized-10-_r_d_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_d_" type="radio" style=""><label for="customized-10-_r_e_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_e_" type="radio" checked="" style=""><label for="customized-10-_r_f_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_f_" type="radio" style=""><label for="customized-10-_r_g_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_g_" type="radio" style=""><label for="customized-10-_r_h_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_h_" type="radio" style=""><label for="customized-10-_r_i_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">6 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_i_" type="radio" style=""><label for="customized-10-_r_j_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">7 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_j_" type="radio" style=""><label for="customized-10-_r_k_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">8 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_k_" type="radio" style=""><label for="customized-10-_r_l_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">9 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_l_" type="radio" style=""><label for="customized-10-_r_m_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">10 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_m_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="customized-10-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jboiif>legend{margin-top:calc(2 * var(--mui-spacing))}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-ui5wqq{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-ui5wqq.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-ui5wqq.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-ui5wqq .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-ui5wqq .MuiRating-iconFilled{color:#ff6d75}.css-ui5wqq .MuiRating-iconHover{color:#ff3d47}.css-l5xv05{position:relative}.css-43jntr{cursor:inherit}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-1pj2x4n{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-1pj2x4n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1pj2x4n.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1pj2x4n .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}</style>
```

```tsx
<Typography component="legend">Custom icon and color</Typography>
<StyledRating
  name="customized-color"
  defaultValue={2}
  getLabelText={(value: number) => `${value} Heart${value !== 1 ? 's' : ''}`}
  precision={0.5}
  icon={<FavoriteIcon fontSize="inherit" />}
  emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
/>
<Typography component="legend">10 stars</Typography>
<Rating name="customized-10" defaultValue={2} max={10} />
```

:::details CustomizedRating.tsx（コードの全体、33行）
```tsx:CustomizedRating.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Typography from '@mui/material/Typography';

const StyledRating = styled(Rating)({
  '& .MuiRating-iconFilled': {
    color: '#ff6d75',
  },
  '& .MuiRating-iconHover': {
    color: '#ff3d47',
  },
});

export default function CustomizedRating() {
  return (
    <Box sx={{ '& > legend': { mt: 2 } }}>
      <Typography component="legend">Custom icon and color</Typography>
      <StyledRating
        name="customized-color"
        defaultValue={2}
        getLabelText={(value: number) => `${value} Heart${value !== 1 ? 's' : ''}`}
        precision={0.5}
        icon={<FavoriteIcon fontSize="inherit" />}
        emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
      />
      <Typography component="legend">10 stars</Typography>
      <Rating name="customized-10" defaultValue={2} max={10} />
    </Box>
  );
}
```
:::

## ラジオグループ（Radio group）

評価はラジオグループで実装されています。ラジオグループ本来の動作に戻すには、`highlightSelectedOnly`を設定します。

デモ「RadioGroupRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#radio-group)）

```html-embed
<div class="mui-demo"><span class="MuiRating-root MuiRating-sizeMedium css-cjsalt"><label for="highlight-selected-only-_r_2_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-colorError MuiSvgIcon-fontSizeMedium css-bi21wj" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m0-6c-2.33 0-4.32 1.45-5.12 3.5h1.67c.69-1.19 1.97-2 3.45-2s2.75.81 3.45 2h1.67c-.8-2.05-2.79-3.5-5.12-3.5"></path></svg></span><span class="MuiRating-visuallyHidden">Very Dissatisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_2_" type="radio" style=""><label for="highlight-selected-only-_r_3_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-colorError MuiSvgIcon-fontSizeMedium css-bi21wj" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m0-3.5c.73 0 1.39.19 1.97.53.12-.14.86-.98 1.01-1.14-.85-.56-1.87-.89-2.98-.89s-2.13.33-2.99.88c.97 1.09.01.02 1.01 1.14.59-.33 1.25-.52 1.98-.52"></path></svg></span><span class="MuiRating-visuallyHidden">Dissatisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_3_" type="radio" checked="" style=""><label for="highlight-selected-only-_r_4_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-colorWarning MuiSvgIcon-fontSizeMedium css-at7of6" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m0-4c-.73 0-1.38-.18-1.96-.52-.12.14-.86.98-1.01 1.15.86.55 1.87.87 2.97.87 1.11 0 2.12-.33 2.98-.88-.97-1.09-.01-.02-1.01-1.15-.59.35-1.24.53-1.97.53"></path></svg></span><span class="MuiRating-visuallyHidden">Neutral</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_4_" type="radio" style=""><label for="highlight-selected-only-_r_5_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-colorSuccess MuiSvgIcon-fontSizeMedium css-1kiq9rz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M12 16c-1.48 0-2.75-.81-3.45-2H6.88c.8 2.05 2.79 3.5 5.12 3.5s4.32-1.45 5.12-3.5h-1.67c-.69 1.19-1.97 2-3.45 2m-.01-14C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"></path></svg></span><span class="MuiRating-visuallyHidden">Satisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_5_" type="radio" style=""><label for="highlight-selected-only-_r_6_" class="css-43jntr"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-colorSuccess MuiSvgIcon-fontSizeMedium css-1kiq9rz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m-5-6c.78 2.34 2.72 4 5 4s4.22-1.66 5-4z"></path></svg></span><span class="MuiRating-visuallyHidden">Very Satisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_6_" type="radio" style=""><label class="MuiRating-label MuiRating-pristine css-43jntr"><input class="MuiRating-visuallyHidden" id="highlight-selected-only-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cjsalt{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent}.css-cjsalt.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-cjsalt.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-cjsalt .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-cjsalt .MuiRating-iconEmpty .MuiSvgIcon-root{color:var(--mui-palette-action-disabled)}.css-43jntr{cursor:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-bi21wj{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-error-main)}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-at7of6{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-warning-main)}.css-1kiq9rz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-success-main)}</style>
```

```tsx
<StyledRating
  name="highlight-selected-only"
  defaultValue={2}
  getLabelText={(value: number) => customIcons[value].label}
  slotProps={{ icon: { component: IconContainer } }}
  highlightSelectedOnly
/>
```

:::details RadioGroupRating.tsx（コードの全体、60行）
```tsx:RadioGroupRating.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { IconContainerProps } from '@mui/material/Rating';
import Rating from '@mui/material/Rating';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAltOutlined';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';

const StyledRating = styled(Rating)(({ theme }) => ({
  '& .MuiRating-iconEmpty .MuiSvgIcon-root': {
    color: (theme.vars || theme).palette.action.disabled,
  },
}));

const customIcons: {
  [index: string]: {
    icon: React.ReactElement<unknown>;
    label: string;
  };
} = {
  1: {
    icon: <SentimentVeryDissatisfiedIcon color="error" />,
    label: 'Very Dissatisfied',
  },
  2: {
    icon: <SentimentDissatisfiedIcon color="error" />,
    label: 'Dissatisfied',
  },
  3: {
    icon: <SentimentSatisfiedIcon color="warning" />,
    label: 'Neutral',
  },
  4: {
    icon: <SentimentSatisfiedAltIcon color="success" />,
    label: 'Satisfied',
  },
  5: {
    icon: <SentimentVerySatisfiedIcon color="success" />,
    label: 'Very Satisfied',
  },
};

function IconContainer(props: IconContainerProps) {
  const { value, ...other } = props;
  return <span {...other}>{customIcons[value].icon}</span>;
}

export default function RadioGroupRating() {
  return (
    <StyledRating
      name="highlight-selected-only"
      defaultValue={2}
      getLabelText={(value: number) => customIcons[value].label}
      slotProps={{ icon: { component: IconContainer } }}
      highlightSelectedOnly
    />
  );
}
```
:::

## アクセシビリティ（Accessibility）

（[WAIのチュートリアル](https://www.w3.org/WAI/tutorials/forms/custom-controls/#a-star-rating)）

このコンポーネントのアクセシビリティは、次のものに支えられています。

- 入力欄を見た目の上で隠したラジオグループ。星1つごとに1つと、既定で選ばれている星0のためのもう1つの、計6つのラジオボタンを含みます。`name` propには、親のフォームの中で一意な値を必ず渡してください。
- 実際のテキスト（"1 Star"、"2 Stars"、…）を含むラジオボタンのラベル。ページが英語以外の言語のときは、`getLabelText` propに適切な関数を必ず渡してください。[同梱のロケール](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-responsive-l10n#%E3%83%AD%E3%83%BC%E3%82%AB%E3%83%A9%E3%82%A4%E3%82%BA%EF%BC%88localization%EF%BC%89)を使うことも、自前のものを渡すこともできます。
- 見た目ではっきり区別できる評価のアイコン。既定では、評価のコンポーネントは色と形（塗りつぶしたアイコンと空のアイコン）の両方の違いで値を示します。色だけで値を示す場合は、このデモのように、情報をテキストでも表示するべきです。これは[WCAG 2.2の達成基準1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)を満たすのに重要です。

デモ「TextRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#accessibility)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-jm3i9k"><span role="img" aria-label="3.5 Stars" class="MuiRating-root MuiRating-sizeMedium Mui-readOnly css-1ylomes"><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 50%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconFilled css-e8k0ez"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="MuiRating-decimal css-l5xv05"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="MuiRating-icon MuiRating-iconEmpty css-7tf5eo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span></span><div class="MuiBox-root css-lqd996">Good</div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jm3i9k{width:200px;display:flex;align-items:center}.css-1ylomes{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;cursor:pointer;text-align:left;width:min-content;-webkit-tap-highlight-color:transparent;pointer-events:none}.css-1ylomes.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1ylomes.Mui-focusVisible .MuiRating-iconActive{outline:1px solid #999}.css-1ylomes .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-l5xv05{position:relative}.css-e8k0ez{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-7tf5eo{display:flex;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none;color:var(--mui-palette-action-disabled)}.css-lqd996{margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Rating
  name="text-feedback"
  value={value}
  readOnly
  precision={0.5}
  emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
/>
<Box sx={{ ml: 2 }}>{labels[value]}</Box>
```

:::details TextRating.tsx（コードの全体、33行）
```tsx:TextRating.tsx
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';

const labels: { [index: string]: string } = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};

export default function TextRating() {
  const value = 3.5;

  return (
    <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
      <Rating
        name="text-feedback"
        value={value}
        readOnly
        precision={0.5}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      <Box sx={{ ml: 2 }}>{labels[value]}</Box>
    </Box>
  );
}
```
:::

### ARIA

読み取り専用の評価は、ロール"img"と、表示している評価を説明するaria-labelを持ちます。

### キーボード（Keyboard）

評価のコンポーネントはラジオボタンを使うため、キーボードでの操作はブラウザー本来の動作に従います。Tabキーで現在の評価にフォーカスが移り、矢印キーで選ぶ評価を変えます。

読み取り専用の評価には、フォーカスが移りません。

## テスト（Testing）

jsdomを使うJestのような環境でRatingコンポーネントをテストすると、利用者の一部の操作、特にホバーに基づく操作が、期待どおりに動かないことがあります。これは、このコンポーネントが`getBoundingClientRect()`を使って各アイコンの位置を計算し、いまどのアイコンがホバーされているかを判断しているためです。jsdomでは、`getBoundingClientRect()`は既定で`0`の値を返すため、`onChange`ハンドラーに`NaN`が渡されるような誤った動作につながることがあります。

テストでこの問題を避けるには、次のようにします。

- クリックのイベントを再現するときは、`userEvent`より`fireEvent`を使う。
- 変更のきっかけをホバーの動作に頼らない。
- 必要なら、より高度な操作のために`getBoundingClientRect()`を手でモックする。

```tsx
// @vitest-environment jsdom

import { Rating } from '@mui/material';
import { render, fireEvent, screen } from '@testing-library/react';

import { describe, test, vi } from 'vitest';

describe('Rating', () => {
  test('should update rating on click', () => {
    const handleChange = vi.fn();
    render(<Rating onChange={(_, newValue) => handleChange(newValue)} />);

    fireEvent.click(screen.getByLabelText('2 Stars'));

    expect(handleChange).toHaveBeenCalledWith(2);
  });
});
```

# APIリファレンス

## Rating API

ReactのRatingコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Rating](#%E8%A9%95%E4%BE%A1%EF%BC%88rating%EF%BC%89)

### インポート（Import）
```jsx
import Rating from '@mui/material/Rating';
// or
import { Rating } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| defaultValue | number | null | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| emptyIcon | node | <StarBorder fontSize="inherit" /> | 空のときに表示するアイコンです。 |
| emptyLabelText | node | 'Empty' | 評価の入力が空のときに読み上げるラベルです。 |
| getLabelText | func\| function defaultLabelText(value) { return \`${value \| | '0'} Star${value !== 1 ? 's' : ''}\`; } | レーティングの現在の値について、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。シグネチャ:function(value: number) => stringvalue: 書式を整えるレーティングのラベルの値です。 |
| highlightSelectedOnly | bool | false | trueの場合、選ばれたアイコンだけを強調します。 |
| icon | node | <Star fontSize="inherit" /> | 表示するアイコンです。 |
| max | number | 5 | レーティングの最大値です。 |
| name | string | \- | ラジオのinput要素のname属性です。この名前はページの中で一意にしてください。名前はIDを作るのに使われるので、フォームの中で一意なだけでは足りません。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: number \| null) => voidevent: コールバックの元になったイベントです。value: 新しい値です。 |
| onChangeActive | func | \- | ホバーの状態が変わったときに呼ばれるコールバック関数です。シグネチャ:function(event: React.SyntheticEvent, value: number) => voidevent: コールバックの元になったイベントです。value: 新しい値です。 |
| precision | number | 1 | 値の変化として許される最小の増分です。 |
| readOnly | bool | false | ホバーの効果とポインターイベントをすべて取り除きます。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { decimal?: func\| object, icon?: func\| object, label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { decimal?: elementType, icon?: elementType, label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | 評価の値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiRating`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRating-root | 'span' | rootスロットに使うコンポーネントです。 |
| label | .MuiRating-label | 'label' | labelスロットに使うコンポーネントです。 |
| icon | .MuiRating-icon | 'span' | iconスロットに使うコンポーネントです。 |
| decimal | .MuiRating-decimal | 'span' | decimalスロットに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .Mui-readOnly |  | readOnly={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-iconActive | iconActive | アクティブなときに、アイコンを包む要素に適用されるスタイルです。 |
| .MuiRating-iconEmpty | iconEmpty | 空のときに、アイコンを包む要素に適用されるスタイルです。 |
| .MuiRating-iconFilled | iconFilled | 入力済みのとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-iconFocus | iconFocus | フォーカスがあるとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-iconHover | iconHover | ホバーしたとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-labelEmptyValueActive | labelEmptyValueActive | 「値なし」の入力がアクティブなときに、そのラベルに適用されるスタイルです。 |
| .MuiRating-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-visuallyHidden | visuallyHidden | 要素を見た目の上で隠します。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Rating/Rating.js)を見ることを検討してください。

## Slider API

ReactのSliderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Slider](#%E3%82%B9%E3%83%A9%E3%82%A4%E3%83%80%E3%83%BC%EF%BC%88slider%EF%BC%89)

### インポート（Import）
```jsx
import Slider from '@mui/material/Slider';
// or
import { Slider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| aria-label | string | \- | スライダーのラベルです。 |
| aria-labelledby | string | \- | スライダーのラベルを含む要素のidです。 |
| aria-valuetext | string | \- | スライダーの現在の値に、利用者にわかりやすい名前を付ける文字列の値です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultValue | Array<number>\| number | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableSwap | bool | false | trueの場合、あるつまみをドラッグしている間にポインターを別のつまみの上に動かしても、操作中のつまみが入れ替わりません。 |
| getAriaLabel | func | \- | スライダーのつまみのラベルについて、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。シグネチャ:function(index: number) => stringindex: 書式を整えるつまみのラベルのインデックスです。 |
| getAriaValueText | func | \- | スライダーの現在の値について、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。シグネチャ:function(value: number, index: number) => stringvalue: 書式を整えるつまみのラベルの値です。index: 書式を整えるつまみのラベルのインデックスです。 |
| marks | Array<{ label?: node, value: number }>\| bool | false | 目盛りは、利用者がスライダーを動かせるあらかじめ決めた値を示します。trueの場合、目盛りはstep propの値に従った間隔で並びます。配列の場合は、valueと任意のlabelのキーを持つオブジェクトを入れてください。 |
| max | number | 100 | スライダーで許される最大値です。minと同じにしないでください。 |
| min | number | 0 | スライダーで許される最小値です。maxと同じにしないでください。 |
| name | string | \- | 隠れたinput要素のname属性です。 |
| onChange | func | \- | スライダーの値が変わったときに呼ばれるコールバック関数です。シグネチャ:function(event: Event, value: Value, activeThumb: number) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: これはchangeイベントではなく汎用のイベントです。value: 新しい値です。activeThumb: いま動かしているつまみのインデックスです。 |
| onChangeCommitted | func | \- | ポインターやタッチの操作が終わったときに呼ばれるコールバック関数です。シグネチャ:function(event: React.SyntheticEvent \| Event, value: Value) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 新しい値です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向きです。 |
| scale | func | function Identity(x) { return x; } | スライダーの目盛りを変える変換関数です。シグネチャ:function(x: any) => any |
| shiftStep | number | 10 | Page Up/Page DownまたはShift + Arrow Up/Arrow Downを使うときに、スライダーが値を進める刻みです。 |
| size | 'small'\| 'medium'\| string | 'medium' | スライダーのサイズです。 |
| slotProps | { input?: func\| object, mark?: func\| object, markLabel?: func\| object, rail?: func\| object, root?: func\| object, thumb?: func\| object, track?: func\| object, valueLabel?: func\| { children?: element, className?: string, open?: bool, style?: object, value?: node, valueLabelDisplay?: 'auto'\| 'off'\| 'on' } } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, mark?: elementType, markLabel?: elementType, rail?: elementType, root?: elementType, thumb?: elementType, track?: elementType, valueLabel?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| step | number | 1 | スライダーが値を進める刻みです（「離散的な」スライダー）。有効な値の起点はmin propです。(max - min)がstepで割り切れるようにすることをお勧めします。stepがnullの場合、つまみはmarks propで渡したマークの位置にだけ動かせます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | \- | 隠れたinput要素のtabindex属性です。 |
| track | 'inverted'\| 'normal'\| false | 'normal' | トラックの表示です。normalは、スライダーの値を表すバーを描画します。invertedは、スライダーの残りの値を表すバーを描画します。falseは、バーを描画しません。 |
| value | Array<number>\| number | \- | スライダーの値です。範囲を選ぶスライダーでは、2つの値の配列を渡します。 |
| valueLabelDisplay | 'auto'\| 'off'\| 'on' | 'off' | 値のラベルをいつ表示するかを決めます。autoはつまみにホバーまたはフォーカスしたときに表示します。onは常に表示します。offは表示しません。 |
| valueLabelFormat | func\| string | function Identity(x) { return x; } | 値のラベルの値を整える関数です。関数を渡す場合は、次のシグネチャにします。\- {number} value（整える、値のラベルの値） - {number} index（整える、値のラベルのインデックス） |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSlider`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSlider-root | 'span' | ルートをレンダーするコンポーネントです。 |
| track | .MuiSlider-track | 'span' | トラックを描画するコンポーネントです。 |
| rail | .MuiSlider-rail | 'span' | レールを描画するコンポーネントです。 |
| thumb | .MuiSlider-thumb | 'span' | つまみを描画するコンポーネントです。 |
| mark | .MuiSlider-mark | 'span' | マークを描画するコンポーネントです。 |
| markLabel | .MuiSlider-markLabel | 'span' | マークのラベルを描画するコンポーネントです。 |
| valueLabel | .MuiSlider-valueLabel | SliderValueLabel | 値のラベルを描画するコンポーネントです。 |
| input |  | 'input' | inputをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | つまみがアクティブなときに、つまみの要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルートとつまみの要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされているときに、つまみの要素に適用される状態のクラスです。 |
| .MuiSlider-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-dragging | dragging | つまみがドラッグされているときに、ルートに適用される状態のクラスです。 |
| .MuiSlider-markActive | markActive | （値に応じて）アクティブな場合に、マークの要素に適用されるスタイルです。 |
| .MuiSlider-marked | marked | ラベルを1つ以上持つmarksが渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-markLabelActive | markLabelActive | （値に応じて）アクティブな場合に、マークのラベルの要素に適用されるスタイルです。 |
| .MuiSlider-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-trackFalse | trackFalse | track={false}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-trackInverted | trackInverted | track="inverted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelCircle | valueLabelCircle | つまみのラベルの円の要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelLabel | valueLabelLabel | つまみのラベルの、ラベルの要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelOpen | valueLabelOpen | 開いている場合に、つまみのラベルの要素に適用されるスタイルです。 |
| .MuiSlider-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slider/Slider.js)を見ることを検討してください。
