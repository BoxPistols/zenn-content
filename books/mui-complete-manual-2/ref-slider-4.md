---
title: "部品：Slider・Rating（4/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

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
