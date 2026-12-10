---
title: "部品：Slider・Rating（3/7）色（Color）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Slider](https://mui.com/material-ui/react-slider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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
