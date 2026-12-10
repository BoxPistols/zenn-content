---
title: "部品：Accordion・App Bar（1/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Accordion](https://mui.com/material-ui/react-accordion/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# Accordion

Accordionコンポーネントを使うと、利用者はページの中の関連する内容の区切りを表示したり隠したりできます。

:::message
【この本の注釈】このページの要点
- Accordionは、Accordion・Accordion Summary・Accordion Details・Accordion Actionsの4つを組み合わせて使います
- 開閉のアイコンは`expandIcon`、最初から開くには`defaultExpanded`、無効にするには`disabled`を使います
- 制御された使い方と非制御の使い方のどちらもでき、`expanded`と`useState`で1つだけ開くようにもできます
- 見出しの要素は既定で`h3`で、`slotProps.heading.component`で変えられます
- 閉じていても内容はマウントされ、`slotProps.transition`の`unmountOnExit`で変えられます
:::

## はじめに（Introduction）

Material UIのAccordionコンポーネントには、さまざまな使い方に対応するための、補い合ういくつかのユーティリティのコンポーネントがあります。

- Accordion：関連するコンポーネントをまとめるラッパー。
- Accordion Summary：Accordionの見出しのラッパー。押すと内容を開いたり閉じたりします。
- Accordion Details：Accordionの内容のラッパー。
- Accordion Actions：ボタンの組をまとめる、任意のラッパー。

デモ「AccordionUsage」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#introduction)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 1</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 2</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded Mui-expanded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root Mui-expanded MuiAccordionSummary-gutters css-30k42" aria-expanded="true" aria-controls="_r_1_-panel3-content" id="_r_1_-panel3-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content Mui-expanded css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion Actions</span></span><span class="MuiAccordionSummary-expandIconWrapper Mui-expanded css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-entered css-1cbf1l2" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel3-header" id="_r_1_-panel3-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div><div class="MuiAccordionActions-root MuiAccordionActions-spacing css-f92jpg"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Cancel</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Agree</span></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cf2iwe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-cf2iwe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-cf2iwe:first-of-type::before{display:none}.css-cf2iwe.Mui-expanded::before{opacity:0}.css-cf2iwe.Mui-expanded:first-of-type{margin-top:0}.css-cf2iwe.Mui-expanded:last-of-type{margin-bottom:0}.css-cf2iwe.Mui-expanded+.css-cf2iwe.Mui-expanded::before{display:none}.css-cf2iwe.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-cf2iwe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-cf2iwe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-cf2iwe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-cf2iwe.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}.css-1cbf1l2{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-f92jpg{display:flex;align-items:center;padding:8px;justify-content:flex-end}.css-f92jpg>:not(style)~:not(style){margin-left:8px}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details AccordionUsage.tsx（コード、59行）
```tsx:AccordionUsage.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';

export default function AccordionUsage() {
  const id = React.useId();
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel3-content`}
          id={`${id}-panel3-header`}
        >
          <Typography component="span">Accordion Actions</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
        <AccordionActions>
          <Button>Cancel</Button>
          <Button>Agree</Button>
        </AccordionActions>
      </Accordion>
    </div>
  );
}
```
:::

:::message
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には載っていませんが、Material UIは今後もサポートします。
:::

## 基本（Basics）

```jsx
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
```

### 開閉のアイコン（Expand icon）

開閉を示すアイコンを変えるには、Accordion Summaryコンポーネントの`expandIcon` propを使います。アイコンを上下に反転させるトランジションは、コンポーネントが自動で行います。

デモ「AccordionExpandIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#expand-icon)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 1</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m20 12-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 2</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cf2iwe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-cf2iwe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-cf2iwe:first-of-type::before{display:none}.css-cf2iwe.Mui-expanded::before{opacity:0}.css-cf2iwe.Mui-expanded:first-of-type{margin-top:0}.css-cf2iwe.Mui-expanded:last-of-type{margin-bottom:0}.css-cf2iwe.Mui-expanded+.css-cf2iwe.Mui-expanded::before{display:none}.css-cf2iwe.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-cf2iwe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-cf2iwe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-cf2iwe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-cf2iwe.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}</style>
```

```tsx:AccordionExpandIcon.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

export default function AccordionExpandIcon() {
  const id = React.useId();
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
```

### 最初から開く（Expanded by default）

Accordionコンポーネントを最初から開いておくには、`defaultExpanded` propを使います。

デモ「AccordionExpandDefault」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#expanded-by-default)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded Mui-expanded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root Mui-expanded MuiAccordionSummary-gutters css-30k42" aria-expanded="true" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content Mui-expanded css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Expanded by default</span></span><span class="MuiAccordionSummary-expandIconWrapper Mui-expanded css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-entered css-1cbf1l2" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Header</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cf2iwe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-cf2iwe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-cf2iwe:first-of-type::before{display:none}.css-cf2iwe.Mui-expanded::before{opacity:0}.css-cf2iwe.Mui-expanded:first-of-type{margin-top:0}.css-cf2iwe.Mui-expanded:last-of-type{margin-bottom:0}.css-cf2iwe.Mui-expanded+.css-cf2iwe.Mui-expanded::before{display:none}.css-cf2iwe.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-cf2iwe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-cf2iwe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-cf2iwe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-cf2iwe.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1cbf1l2{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}</style>
```

```tsx:AccordionExpandDefault.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function AccordionExpandDefault() {
  const id = React.useId();
  return (
    <div>
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Expanded by default</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span">Header</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
```

### トランジション（Transition）

Accordionの既定のトランジションを変えるには、`slots.transition`と`slotProps.transition`のpropsを使います。
