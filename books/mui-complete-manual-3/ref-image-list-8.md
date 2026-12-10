---
title: "部品：Image List・Masonry・Timeline（8/10）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので10章に分けています（これは8章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Masonry](https://mui.com/material-ui/react-masonry/)
- [Timeline](https://mui.com/material-ui/react-timeline/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## サーバーサイドレンダリング（Server-side rendering）

この例は、`defaultHeight`、`defaultColumns`、`defaultSpacing`の使い方を示しています。これらは、サーバーサイドレンダリングに対応するために使います。

:::message
`defaultHeight`は、すべての行をレンダーできるだけの大きさにしてください。また、サーバーサイドレンダリングの場合は、項目が最も短い列に足されない点にも注意してください。
:::

デモ「SSRMasonry」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#server-side-rendering)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1abqwb7"><div class="MuiMasonry-root css-19m1mig"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-ios3ct" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-6xx128" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">11</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">12</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">13</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">14</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">15</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1abqwb7{width:500px;min-height:393px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-ios3ct{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:110px}*:where([data-theme="dark"]) .css-ios3ct{background-color:#1A2027}.css-6xx128{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:130px}*:where([data-theme="dark"]) .css-6xx128{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-19m1mig{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(440px + calc(2 * var(--mui-spacing)))}.css-19m1mig>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(25.00% - calc(2 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry
  columns={4}
  spacing={2}
  defaultHeight={480}
  defaultColumns={4}
  defaultSpacing={2}
>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details SSRMasonry.tsx（コードの全体、37行）
```tsx:SSRMasonry.tsx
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

export default function SSRMasonry() {
  return (
    <Box sx={{ width: 500, minHeight: 393 }}>
      <Masonry
        columns={4}
        spacing={2}
        defaultHeight={480}
        defaultColumns={4}
        defaultSpacing={2}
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

# タイムライン（Timeline）

タイムラインは、出来事の一覧を時間の順に表示します。

:::message
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には書かれていませんが、Material UIでは使えます。
:::

:::message
【この本の注釈】このページの要点
- Timelineは`@mui/lab`のパッケージにあり、`TimelineItem`・`TimelineSeparator`・`TimelineDot`・`TimelineConnector`・`TimelineContent`・`TimelineOppositeContent`を組み合わせて作ります
- 内容を時間の軸の左に置く、左右交互に置く、交互の順番を逆にする、といった配置ができます
- `TimelineDot`の色はテーマのパレットから選べます
- 既定では中央にそろうので、左右の幅を変えたいときはスタイルを上書きします
:::

## 基本のタイムライン（Basic timeline）

出来事の一覧を表示する基本のタイムラインです。

デモ「BasicTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#basic-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Sleep</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:BasicTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function BasicTimeline() {
  return (
    <Timeline>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 左に置いたタイムライン（Left-positioned timeline）

タイムラインの主な内容は、時間の軸に対して左側に置けます。

デモ「LeftPositionedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-positioned-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionLeft css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-12k7r63{list-style:none;display:flex;position:relative;min-height:70px;flex-direction:row-reverse}.css-12k7r63:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-1v5r7mu{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:right}</style>
```

```tsx:LeftPositionedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function LeftPositionedTimeline() {
  return (
    <Timeline position="left">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 左右交互のタイムライン（Alternating timeline）

タイムラインは、出来事を左右交互に表示できます。

デモ「AlternateTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#alternating-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:AlternateTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function AlternateTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 逆順の左右交互のタイムライン（Reverse Alternating timeline）

タイムラインは、出来事を左右交互に、逆の順番で表示できます。

デモ「AlternateReverseTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#reverse-alternating-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternateReverse css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-1ql9kye{list-style:none;display:flex;position:relative;min-height:70px}.css-1ql9kye:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-1ql9kye:nth-of-type(odd){flex-direction:row-reverse}.css-1ql9kye:nth-of-type(odd) .MuiTimelineContent-root{text-align:right}.css-1ql9kye:nth-of-type(odd) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:AlternateReverseTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function AlternateReverseTimeline() {
  return (
    <Timeline position="alternate-reverse">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 色（Color）

`TimelineDot`は、テーマのパレットにあるさまざまな色で表示できます。

デモ「ColorsTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#color)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledSecondary css-dn25jr"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Secondary</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledSuccess css-1jrd6ll"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Success</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-success-main:#2e7d32;--mui-palette-success-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-success-main:#66bb6a;--mui-palette-success-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-dn25jr{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}.css-1jrd6ll{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-success-contrastText);background-color:var(--mui-palette-success-main)}</style>
```

```tsx
<Timeline position="alternate">
  <TimelineItem>
    <TimelineSeparator>
      <TimelineDot color="secondary" />
      <TimelineConnector />
    </TimelineSeparator>
    <TimelineContent>Secondary</TimelineContent>
  </TimelineItem>
  <TimelineItem>
    <TimelineSeparator>
      <TimelineDot color="success" />
    </TimelineSeparator>
    <TimelineContent>Success</TimelineContent>
  </TimelineItem>
</Timeline>
```

:::details ColorsTimeline.tsx（コードの全体、26行）
```tsx:ColorsTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function ColorsTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="secondary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Secondary</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="success" />
        </TimelineSeparator>
        <TimelineContent>Success</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::
