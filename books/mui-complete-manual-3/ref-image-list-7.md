---
title: "部品：Image List・Masonry・Timeline（7/10）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので10章に分けています（これは7章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Masonry](https://mui.com/material-ui/react-masonry/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ResponsiveColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#columns)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1yidw79"><div class="MuiMasonry-root css-1qj2ssq"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1yidw79{width:500px;min-height:253px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-1qj2ssq{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(294px + calc(2 * var(--mui-spacing)))}.css-1qj2ssq>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2)}@media (min-width:0px){.css-1qj2ssq>*{width:calc(33.33% - calc(2 * var(--mui-spacing)))}}@media (min-width:600px){.css-1qj2ssq>*{width:calc(25.00% - calc(2 * var(--mui-spacing)))}}</style>
```

```tsx
<Masonry columns={{ xs: 3, sm: 4 }} spacing={2}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details ResponsiveColumns.tsx（コードの全体、31行）
```tsx:ResponsiveColumns.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveColumns() {
  return (
    <Box sx={{ width: 500, minHeight: 253 }}>
      <Masonry columns={{ xs: 3, sm: 4 }} spacing={2}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## スペーシング（Spacing）

この例は、`spacing`を使って項目どうしの間隔を設定する方法を示しています。`spacing` propに渡した値は、テーマのspacingの値と掛け合わされる点に注意してください。

デモ「FixedSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#spacing)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dsnsmk"><div class="MuiMasonry-root css-1db85g7"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dsnsmk{width:500px;min-height:377px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-1db85g7{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(3 * var(--mui-spacing)) / 2));height:calc(386px + calc(3 * var(--mui-spacing)))}.css-1db85g7>*{box-sizing:border-box;margin:calc(calc(3 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(3 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry columns={3} spacing={3}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details FixedSpacing.tsx（コードの全体、31行）
```tsx:FixedSpacing.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FixedSpacing() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={3}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

`spacing`はレスポンシブな値を受け付けます。

デモ「ResponsiveSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#spacing)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dsnsmk"><div class="MuiMasonry-root css-1cexrq6"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dsnsmk{width:500px;min-height:377px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-1cexrq6{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box}.css-1cexrq6>*{box-sizing:border-box;width:calc(33.33% - 0px)}@media (min-width:0px){.css-1cexrq6{margin:calc(0px - (var(--mui-spacing) / 2));height:calc(354px + var(--mui-spacing))}.css-1cexrq6>*{margin:calc(var(--mui-spacing) / 2);width:calc(33.33% - var(--mui-spacing))}}@media (min-width:600px){.css-1cexrq6{margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(354px + calc(2 * var(--mui-spacing)))}.css-1cexrq6>*{margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(2 * var(--mui-spacing)))}}@media (min-width:900px){.css-1cexrq6{margin:calc(0px - (calc(3 * var(--mui-spacing)) / 2));height:calc(354px + calc(3 * var(--mui-spacing)))}.css-1cexrq6>*{margin:calc(calc(3 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(3 * var(--mui-spacing)))}}</style>
```

```tsx
<Masonry columns={3} spacing={{ xs: 1, sm: 2, md: 3 }}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details ResponsiveSpacing.tsx（コードの全体、31行）
```tsx:ResponsiveSpacing.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveSpacing() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={{ xs: 1, sm: 2, md: 3 }}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## 順番どおりの配置（Sequential）

この例は、`sequential`を使って、順番どおりに並べる設定をする方法を示しています。`sequential`を有効にすると、項目は最も短い列に足されるのではなく、左から右へ順に足されます。

デモ「Sequential」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#sequential)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1abqwb7"><div class="MuiMasonry-root css-1fzrp4u"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-ios3ct" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-6xx128" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">11</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">12</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">13</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">14</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">15</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1abqwb7{width:500px;min-height:393px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-ios3ct{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:110px}*:where([data-theme="dark"]) .css-ios3ct{background-color:#1A2027}.css-6xx128{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:130px}*:where([data-theme="dark"]) .css-6xx128{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-1fzrp4u{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(464px + calc(2 * var(--mui-spacing)))}.css-1fzrp4u>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(25.00% - calc(2 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry
  columns={4}
  spacing={2}
  defaultHeight={480}
  defaultColumns={4}
  defaultSpacing={2}
  sequential
>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details Sequential.tsx（コードの全体、38行）
```tsx:Sequential.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function Sequential() {
  return (
    <Box sx={{ width: 500, minHeight: 393 }}>
      <Masonry
        columns={4}
        spacing={2}
        defaultHeight={480}
        defaultColumns={4}
        defaultSpacing={2}
        sequential
      >
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::
