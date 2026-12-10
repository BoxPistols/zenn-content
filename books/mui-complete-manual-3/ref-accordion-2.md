---
title: "部品：Accordion・App Bar（2/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Accordion](https://mui.com/material-ui/react-accordion/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「AccordionTransition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#transition)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-jlrt1h" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Custom transition using Fade</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region" class="MuiAccordion-region css-1xdhyk6" style="opacity: 0; visibility: hidden;"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Default transition using Collapse</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jlrt1h{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-jlrt1h::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-jlrt1h:first-of-type::before{display:none}.css-jlrt1h.Mui-expanded::before{opacity:0}.css-jlrt1h.Mui-expanded:first-of-type{margin-top:0}.css-jlrt1h.Mui-expanded:last-of-type{margin-bottom:0}.css-jlrt1h.Mui-expanded+.css-jlrt1h.Mui-expanded::before{display:none}.css-jlrt1h.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-jlrt1h:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-jlrt1h:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-jlrt1h:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-jlrt1h.Mui-expanded{margin:16px 0}.css-jlrt1h .MuiAccordion-region{height:0}.css-jlrt1h .MuiAccordionDetails-root{display:none}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}.css-cf2iwe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-cf2iwe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-cf2iwe:first-of-type::before{display:none}.css-cf2iwe.Mui-expanded::before{opacity:0}.css-cf2iwe.Mui-expanded:first-of-type{margin-top:0}.css-cf2iwe.Mui-expanded:last-of-type{margin-bottom:0}.css-cf2iwe.Mui-expanded+.css-cf2iwe.Mui-expanded::before{display:none}.css-cf2iwe.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-cf2iwe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-cf2iwe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-cf2iwe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-cf2iwe.Mui-expanded{margin:16px 0}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}</style>
```

:::details AccordionTransition.tsx（コード、78行）
```tsx:AccordionTransition.tsx
import * as React from 'react';
import type { AccordionSlots } from '@mui/material/Accordion';
import Accordion, { accordionClasses } from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails, {
  accordionDetailsClasses,
} from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Fade from '@mui/material/Fade';

export default function AccordionTransition() {
  const id = React.useId();
  const [expanded, setExpanded] = React.useState(false);

  const handleExpansion = () => {
    setExpanded((prevExpanded) => !prevExpanded);
  };

  return (
    <div>
      <Accordion
        expanded={expanded}
        onChange={handleExpansion}
        slots={{ transition: Fade as AccordionSlots['transition'] }}
        slotProps={{ transition: { timeout: 400 } }}
        sx={[
          expanded
            ? {
                [`& .${accordionClasses.region}`]: {
                  height: 'auto',
                },
                [`& .${accordionDetailsClasses.root}`]: {
                  display: 'block',
                },
              }
            : {
                [`& .${accordionClasses.region}`]: {
                  height: 0,
                },
                [`& .${accordionDetailsClasses.root}`]: {
                  display: 'none',
                },
              },
        ]}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Custom transition using Fade</Typography>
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
          <Typography component="span">Default transition using Collapse</Typography>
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
:::

### 無効にした項目（Disabled item）

操作とフォーカスを無効にするには、Accordionコンポーネントの`disabled` propを使います。

デモ「DisabledAccordion」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#disabled-item)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel1-content" id="_r_1_-panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 1</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel1-header" id="_r_1_-panel1-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel2-content" id="_r_1_-panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 2</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel2-header" id="_r_1_-panel2-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded Mui-disabled MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root Mui-disabled MuiAccordionSummary-root Mui-disabled MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="_r_1_-panel3-content" id="_r_1_-panel3-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Disabled Accordion</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="_r_1_-panel3-header" id="_r_1_-panel3-content" role="region" class="MuiAccordion-region css-1xdhyk6"></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cf2iwe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-cf2iwe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-cf2iwe:first-of-type::before{display:none}.css-cf2iwe.Mui-expanded::before{opacity:0}.css-cf2iwe.Mui-expanded:first-of-type{margin-top:0}.css-cf2iwe.Mui-expanded:last-of-type{margin-bottom:0}.css-cf2iwe.Mui-expanded+.css-cf2iwe.Mui-expanded::before{display:none}.css-cf2iwe.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-cf2iwe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-cf2iwe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-cf2iwe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-cf2iwe.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}</style>
```

:::details DisabledAccordion.tsx（コード、53行）
```tsx:DisabledAccordion.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function DisabledAccordion() {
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
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion disabled>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel3-content`}
          id={`${id}-panel3-header`}
        >
          <Typography component="span">Disabled Accordion</Typography>
        </AccordionSummary>
      </Accordion>
    </div>
  );
}
```
:::

### 制御されたAccordion（Controlled Accordion）

Accordionコンポーネントは、制御された使い方も非制御の使い方もできます。

デモ「ControlledAccordions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-accordion/#controlled-accordion)）

```html-embed
<div class="mui-demo"><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="panel1bh-content" id="panel1bh-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-95fib3">General settings</span><span class="MuiTypography-root MuiTypography-body1 css-ex301c">I am an accordion</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="panel1bh-header" id="panel1bh-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Nulla facilisi. Phasellus sollicitudin nulla et quam mattis feugiat. Aliquam eget maximus est, id dignissim quam.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="panel2bh-content" id="panel2bh-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-95fib3">Users</span><span class="MuiTypography-root MuiTypography-body1 css-ex301c">You are currently not an owner</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="panel2bh-header" id="panel2bh-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus, varius pulvinar diam eros in elit. Pellentesque convallis laoreet laoreet.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="panel3bh-content" id="panel3bh-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-95fib3">Advanced settings</span><span class="MuiTypography-root MuiTypography-body1 css-ex301c">Filtering has been entirely disabled for whole web server</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="panel3bh-header" id="panel3bh-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit amet egestas eros, vitae egestas augue. Duis vel est augue.</p></div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-cf2iwe" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="panel4bh-content" id="panel4bh-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-95fib3">Personal data</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="panel4bh-header" id="panel4bh-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit amet egestas eros, vitae egestas augue. Duis vel est augue.</p></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-cf2iwe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0}.css-cf2iwe::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-cf2iwe:first-of-type::before{display:none}.css-cf2iwe.Mui-expanded::before{opacity:0}.css-cf2iwe.Mui-expanded:first-of-type{margin-top:0}.css-cf2iwe.Mui-expanded:last-of-type{margin-bottom:0}.css-cf2iwe.Mui-expanded+.css-cf2iwe.Mui-expanded::before{display:none}.css-cf2iwe.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-cf2iwe:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-cf2iwe:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-cf2iwe:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-cf2iwe.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-95fib3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;width:33%;flex-shrink:0}.css-ex301c{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}</style>
```

:::details ControlledAccordions.tsx（コード、98行）
```tsx:ControlledAccordions.tsx
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function ControlledAccordions() {
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <div>
      <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
            General settings
          </Typography>
          <Typography component="span" sx={{ color: 'text.secondary' }}>
            I am an accordion
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Nulla facilisi. Phasellus sollicitudin nulla et quam mattis feugiat.
            Aliquam eget maximus est, id dignissim quam.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2bh-content"
          id="panel2bh-header"
        >
          <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
            Users
          </Typography>
          <Typography component="span" sx={{ color: 'text.secondary' }}>
            You are currently not an owner
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus,
            varius pulvinar diam eros in elit. Pellentesque convallis laoreet
            laoreet.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel3bh-content"
          id="panel3bh-header"
        >
          <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
            Advanced settings
          </Typography>
          <Typography component="span" sx={{ color: 'text.secondary' }}>
            Filtering has been entirely disabled for whole web server
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit
            amet egestas eros, vitae egestas augue. Duis vel est augue.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel4'} onChange={handleChange('panel4')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel4bh-content"
          id="panel4bh-header"
        >
          <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
            Personal data
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit
            amet egestas eros, vitae egestas augue. Duis vel est augue.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
```
:::

:::message

- 親がpropsで管理するコンポーネントを、「制御された」コンポーネントと呼びます。
- 自分のローカルな状態で管理するコンポーネントを、「非制御の」コンポーネントと呼びます。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を見てください。
:::
