---
title: "部品：Image List・Masonry・Timeline（9/10）枠線（Outlined）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので10章に分けています（これは9章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Timeline](https://mui.com/material-ui/react-timeline/)
- [ImageList API](https://mui.com/material-ui/api/image-list/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 枠線（Outlined）

デモ「OutlinedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#outlined)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedGrey css-1ev3uwy"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedPrimary css-17v081e"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedSecondary css-1cc92g2"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedGrey css-1ev3uwy"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Repeat</div></li></ul></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-1ev3uwy{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}.css-17v081e{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-primary-main)}.css-1cc92g2{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-secondary-main)}</style>
```

```tsx:OutlinedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function OutlinedTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" color="primary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" color="secondary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 反対側の内容（Opposite content）

タイムラインは、反対側に内容を表示できます。

デモ「OppositeContentTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#opposite-content)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">09:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">12:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">9:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-lac8nm{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;padding:6px 16px;margin-right:auto;text-align:right;flex:1;color:var(--mui-palette-text-secondary)}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

:::details OppositeContentTimeline.tsx（コード、70行）
```tsx:OppositeContentTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

export default function OppositeContentTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          12:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          9:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)で詳しく説明しています。

デモ「CustomizedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#customization)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body2 MuiTypography-alignRight MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-1najwie" style="--Typography-textAlign: right;">9:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineConnector-root css-1061hjw"></span><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26 1.44 1.42 2.43 2.89 2.43 5.29zM1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1m15.03-7c0-8-15.03-8-15.03 0zM1.02 17h15v2h-15z"></path></svg></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-yn25tz"><span class="MuiTypography-root MuiTypography-h6 css-1rl0qlz">Eat</span><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Because you need strength</p></div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body2 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-4f31is">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineConnector-root css-1061hjw"></span><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledPrimary css-mf8q3y"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2zM4 5h16v11H4zm8 14c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1"></path></svg></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-yn25tz"><span class="MuiTypography-root MuiTypography-h6 css-1rl0qlz">Code</span><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Because it's awesome!</p></div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineConnector-root css-1061hjw"></span><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedPrimary css-17v081e"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3m12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4"></path></svg></span><span class="MuiTimelineConnector-root css-13qdcwt"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-yn25tz"><span class="MuiTypography-root MuiTypography-h6 css-1rl0qlz">Sleep</span><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Because you need rest</p></div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineConnector-root css-13qdcwt"></span><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledSecondary css-dn25jr"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z"></path></svg></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-yn25tz"><span class="MuiTypography-root MuiTypography-h6 css-1rl0qlz">Repeat</span><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Because this is the life you love!</p></div></li></ul></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-1najwie{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;text-align:var(--Typography-textAlign);padding:6px 16px;margin-right:auto;text-align:right;flex:1;color:var(--mui-palette-text-secondary);margin:auto 0}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-yn25tz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left;padding-top:12px;padding-bottom:12px;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing))}.css-1rl0qlz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-4f31is{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:6px 16px;margin-right:auto;text-align:right;flex:1;color:var(--mui-palette-text-secondary);margin:auto 0}.css-mf8q3y{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.css-17v081e{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-primary-main)}.css-13qdcwt{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1;background-color:var(--mui-palette-secondary-main)}.css-dn25jr{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}</style>
```

:::details CustomizedTimeline.tsx（コード、98行）
```tsx:CustomizedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import TimelineDot from '@mui/lab/TimelineDot';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import HotelIcon from '@mui/icons-material/Hotel';
import RepeatIcon from '@mui/icons-material/Repeat';
import Typography from '@mui/material/Typography';

export default function CustomizedTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          align="right"
          variant="body2"
          sx={{
            color: 'text.secondary',
            m: 'auto 0',
          }}
        >
          9:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot>
            <FastfoodIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Eat
          </Typography>
          <Typography>Because you need strength</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          variant="body2"
          sx={{
            color: 'text.secondary',
            m: 'auto 0',
          }}
        >
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary">
            <LaptopMacIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Code
          </Typography>
          <Typography>Because it&apos;s awesome!</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary" variant="outlined">
            <HotelIcon />
          </TimelineDot>
          <TimelineConnector sx={{ bgcolor: 'secondary.main' }} />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Sleep
          </Typography>
          <Typography>Because you need rest</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector sx={{ bgcolor: 'secondary.main' }} />
          <TimelineDot color="secondary">
            <RepeatIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Repeat
          </Typography>
          <Typography>Because this is the life you love!</Typography>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## 配置（Alignment）

Timelineをコンテナの中に置く方法はいくつかあります。

スタイルを上書きすると、配置を変えられます。

既定では、Timelineはコンテナの中央にそろいます。

次のデモでは、Timelineの左側と右側の幅の比を調整する方法を示します。

### 左寄せ（Left-aligned）

デモ「LeftAlignedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-aligned)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-xlbewz"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">09:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-xlbewz{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-xlbewz .MuiTimelineOppositeContent-root{flex:0.2}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-lsykru{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary);padding:6px 16px;margin-right:auto;text-align:right;flex:1}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:LeftAlignedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent';

export default function LeftAlignedTimeline() {
  return (
    <Timeline
      sx={{
        [`& .${timelineOppositeContentClasses.root}`]: {
          flex: 0.2,
        },
      }}
    >
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

### 右寄せ（Right-aligned）

デモ「RightAlignedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#right-aligned)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-1as50vn"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">09:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1as50vn{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-1as50vn .MuiTimelineContent-root{flex:0.2}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-lsykru{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary);padding:6px 16px;margin-right:auto;text-align:right;flex:1}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:RightAlignedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent, { timelineContentClasses } from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

export default function RightAlignedTimeline() {
  return (
    <Timeline
      sx={{
        [`& .${timelineContentClasses.root}`]: {
          flex: 0.2,
        },
      }}
    >
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

### 反対側の内容が無い左寄せ（Left-aligned with no opposite content）

デモ「NoOppositeContent」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-aligned-with-no-opposite-content)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-12npv1c"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-12npv1c{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-12npv1c .MuiTimelineItem-root:before{flex:0;padding:0}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:NoOppositeContent.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function NoOppositeContent() {
  return (
    <Timeline
      sx={{
        [`& .${timelineItemClasses.root}:before`]: {
          flex: 0,
          padding: 0,
        },
      }}
    >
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
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

# APIリファレンス

## ImageList API

ReactのImageListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-image-list#%E7%94%BB%E5%83%8F%E3%81%AE%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88image-list%EF%BC%89)

### インポート（Import）
```jsx
import ImageList from '@mui/material/ImageList';
// or
import { ImageList } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | node | \- | コンポーネントの内容です。ふつうはImageListItemです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| cols | integer | 2 | 列の数です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| gap | number | 4 | アイテムの間の間隔（px）です。 |
| rowHeight | 'auto'\| number | 'auto' | 1行の高さ（px）です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'masonry'\| 'quilted'\| 'standard'\| 'woven'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageList`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageList-masonry | masonry | variant="masonry"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-quilted | quilted | variant="quilted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageList-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-woven | woven | variant="woven"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageList/ImageList.js)を見ることを検討してください。
