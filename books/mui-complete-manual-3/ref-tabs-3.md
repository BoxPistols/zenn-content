---
title: "部品：Tabs（3/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tabs](https://mui.com/material-ui/react-tabs/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ScrollableTabsButtonVisible」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#forced-scroll-buttons)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-iathf2"><div class="MuiTabs-root css-pagre9"><div class="MuiButtonBase-root MuiTabScrollButton-root MuiTabScrollButton-horizontal Mui-disabled MuiTabs-scrollButtons MuiTabs-scrollButtonsHideMobile css-17gwxid"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></div><div class="MuiTabs-scrollableX MuiTabs-hideScrollbar css-i8yde5" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="MuiTabs-scroller MuiTabs-hideScrollbar MuiTabs-scrollableX css-jb8z7h" style="margin-bottom: 0px;"><div aria-label="visible arrows tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true">Item One</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Two</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Three</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Four</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Five</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Six</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Seven</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 102.875px;"></span></div><div class="MuiButtonBase-root MuiTabScrollButton-root MuiTabScrollButton-horizontal MuiTabs-scrollButtons MuiTabs-scrollButtonsHideMobile css-17gwxid"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-iathf2{flex-grow:1;background-color:var(--mui-palette-background-paper)}@media (min-width:0px){.css-iathf2{max-width:320px}}@media (min-width:600px){.css-iathf2{max-width:480px}}.css-pagre9{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-pagre9 .MuiTabs-scrollButtons{display:none}}.css-pagre9 .MuiTabs-scrollButtons.Mui-disabled{opacity:0.3}.css-17gwxid{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;width:40px;flex-shrink:0;opacity:0.8}.css-17gwxid.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-17gwxid{color-adjust:exact}}.css-17gwxid.Mui-disabled{opacity:0}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-i8yde5{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.css-i8yde5::-webkit-scrollbar{display:none}.css-jb8z7h{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}.css-jb8z7h::-webkit-scrollbar{display:none}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx:ScrollableTabsButtonVisible.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function ScrollableTabsButtonVisible() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        maxWidth: { xs: 320, sm: 480 },
        bgcolor: 'background.paper',
      }}
    >
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons
        aria-label="visible arrows tabs example"
        sx={{
          [`& .${tabsClasses.scrollButtons}`]: {
            '&.Mui-disabled': { opacity: 0.3 },
          },
        }}
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```

### スクロールボタンを出さない（Prevent scroll buttons）

`scrollButtons={false}`にすると、左右のスクロールボタンは表示されません。スクロールはすべて、ユーザーエージェントのスクロールの仕組み（たとえば左右のスワイプや、Shiftを押しながらのマウスホイールなど）で行います。

デモ「ScrollableTabsButtonPrevent」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#prevent-scroll-buttons)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-4xs35k"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scrollableX MuiTabs-hideScrollbar css-i8yde5" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="MuiTabs-scroller MuiTabs-hideScrollbar MuiTabs-scrollableX css-jb8z7h" style="margin-bottom: 0px;"><div aria-label="scrollable prevent tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true">Item One</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Two</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Three</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Four</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Five</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Six</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Seven</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4xs35k{background-color:var(--mui-palette-background-paper)}@media (min-width:0px){.css-4xs35k{max-width:320px}}@media (min-width:600px){.css-4xs35k{max-width:480px}}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-i8yde5{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.css-i8yde5::-webkit-scrollbar{display:none}.css-jb8z7h{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-x:auto;overflow-y:hidden}.css-jb8z7h::-webkit-scrollbar{display:none}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons={false}
  aria-label="scrollable prevent tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonPrevent.tsx（コードの全体、32行）
```tsx:ScrollableTabsButtonPrevent.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonPrevent() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons={false}
        aria-label="scrollable prevent tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiBox-root css-1k9ek97"><div class="MuiTabs-root css-1xdbzax"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="ant example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-1ecjodd" role="tab" aria-selected="true">Tab 1</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-1ecjodd" role="tab" aria-selected="false">Tab 2</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-1ecjodd" role="tab" aria-selected="false">Tab 3</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 68.0781px;"></span></div></div><div class="MuiBox-root css-nl63yj"></div></div><div class="MuiBox-root css-uck6a7"><div class="MuiTabs-root css-8eyapf"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="styled tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-z58cj6" role="tab" aria-selected="true">Workflows</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-z58cj6" role="tab" aria-selected="false">Datasets</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-z58cj6" role="tab" aria-selected="false">Connections</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 104.766px;"><span class="MuiTabs-indicatorSpan"></span></span></div></div><div class="MuiBox-root css-nl63yj"></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1k9ek97{background-color:#fff}.css-1xdbzax{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;border-bottom:1px solid #e8e8e8}@media (max-width:599.95px){.css-1xdbzax .MuiTabs-scrollButtons{display:none}}.css-1xdbzax .MuiTabs-indicator{background-color:#1890ff}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-1ecjodd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary);text-transform:none;min-width:0;font-weight:400;margin-right:var(--mui-spacing);color:rgba(0, 0, 0, 0.85);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}.css-1ecjodd.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ecjodd{color-adjust:exact}}.css-1ecjodd.Mui-selected{color:var(--mui-palette-primary-main)}.css-1ecjodd.Mui-disabled{color:var(--mui-palette-text-disabled)}@media (min-width:600px){.css-1ecjodd{min-width:0}}.css-1ecjodd:hover{color:#40a9ff;opacity:1}.css-1ecjodd.Mui-selected{color:#1890ff;font-weight:500}.css-1ecjodd.Mui-focusVisible{background-color:#d1eaff}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}.css-nl63yj{padding:calc(3 * var(--mui-spacing))}.css-uck6a7{background-color:#2e1534}.css-8eyapf{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-8eyapf .MuiTabs-scrollButtons{display:none}}.css-8eyapf .MuiTabs-indicator{display:flex;justify-content:center;background-color:transparent}.css-8eyapf .MuiTabs-indicatorSpan{max-width:40px;width:100%;background-color:#635ee7}.css-z58cj6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary);text-transform:none;font-weight:400;font-size:0.9375rem;margin-right:var(--mui-spacing);color:rgba(255, 255, 255, 0.7)}.css-z58cj6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-z58cj6{color-adjust:exact}}.css-z58cj6.Mui-selected{color:var(--mui-palette-primary-main)}.css-z58cj6.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-z58cj6.Mui-selected{color:#fff}.css-z58cj6.Mui-focusVisible{background-color:rgba(100, 95, 228, 0.32)}</style>
```

:::details CustomizedTabs.tsx（コード、127行）
```tsx:CustomizedTabs.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

const AntTabs = styled(Tabs)({
  borderBottom: '1px solid #e8e8e8',
  '& .MuiTabs-indicator': {
    backgroundColor: '#1890ff',
  },
});

const AntTab = styled((props: StyledTabProps) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    textTransform: 'none',
    minWidth: 0,
    [theme.breakpoints.up('sm')]: {
      minWidth: 0,
    },
    fontWeight: theme.typography.fontWeightRegular,
    marginRight: theme.spacing(1),
    color: 'rgba(0, 0, 0, 0.85)',
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    '&:hover': {
      color: '#40a9ff',
      opacity: 1,
    },
    '&.Mui-selected': {
      color: '#1890ff',
      fontWeight: theme.typography.fontWeightMedium,
    },
    '&.Mui-focusVisible': {
      backgroundColor: '#d1eaff',
    },
  }),
);

interface StyledTabsProps {
  children?: React.ReactNode;
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
}

const StyledTabs = styled((props: StyledTabsProps) => (
  <Tabs
    {...props}
    slotProps={{
      indicator: { children: <span className="MuiTabs-indicatorSpan" /> },
    }}
  />
))({
  '& .MuiTabs-indicator': {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  '& .MuiTabs-indicatorSpan': {
    maxWidth: 40,
    width: '100%',
    backgroundColor: '#635ee7',
  },
});

interface StyledTabProps {
  label: string;
}

const StyledTab = styled((props: StyledTabProps) => (
  <Tab disableRipple {...props} />
))(({ theme }) => ({
  textTransform: 'none',
  fontWeight: theme.typography.fontWeightRegular,
  fontSize: theme.typography.pxToRem(15),
  marginRight: theme.spacing(1),
  color: 'rgba(255, 255, 255, 0.7)',
  '&.Mui-selected': {
    color: '#fff',
  },
  '&.Mui-focusVisible': {
    backgroundColor: 'rgba(100, 95, 228, 0.32)',
  },
}));

export default function CustomizedTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ bgcolor: '#fff' }}>
        <AntTabs value={value} onChange={handleChange} aria-label="ant example">
          <AntTab label="Tab 1" />
          <AntTab label="Tab 2" />
          <AntTab label="Tab 3" />
        </AntTabs>
        <Box sx={{ p: 3 }} />
      </Box>
      <Box sx={{ bgcolor: '#2e1534' }}>
        <StyledTabs
          value={value}
          onChange={handleChange}
          aria-label="styled tabs example"
        >
          <StyledTab label="Workflows" />
          <StyledTab label="Datasets" />
          <StyledTab label="Connections" />
        </StyledTabs>
        <Box sx={{ p: 3 }} />
      </Box>
    </Box>
  );
}
```
:::

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/tabs)を見られます。

## 縦のタブ（Vertical tabs）

既定の横のタブではなく縦のタブにするには、`orientation="vertical"`を使います。

デモ「VerticalTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#vertical-tabs)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1y6bfr9"><div class="MuiTabs-root MuiTabs-vertical css-1j4gqgk"><div class="MuiButtonBase-root MuiTabScrollButton-root MuiTabScrollButton-vertical Mui-disabled MuiTabs-scrollButtons MuiTabs-scrollButtonsHideMobile css-67jswl" style="--TabScrollButton-svgRotate: rotate(90deg);"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></div><div class="MuiTabs-hideScrollbar css-i8yde5" style="width: 99px; height: 99px; position: absolute; top: -9999px; overflow: scroll; pointer-events: none;"></div><div class="MuiTabs-scroller MuiTabs-hideScrollbar MuiTabs-scrollableY css-eu05u9" style="margin-right: 0px;"><div aria-label="Vertical tabs example" aria-orientation="vertical" role="tablist" class="MuiTabs-list MuiTabs-vertical css-ype7gs"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true" id="vertical-tab-0" aria-controls="vertical-tabpanel-0">Item One</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false" id="vertical-tab-1" aria-controls="vertical-tabpanel-1">Item Two</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false" id="vertical-tab-2" aria-controls="vertical-tabpanel-2">Item Three</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false" id="vertical-tab-3" aria-controls="vertical-tabpanel-3">Item Four</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false" id="vertical-tab-4" aria-controls="vertical-tabpanel-4">Item Five</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false" id="vertical-tab-5" aria-controls="vertical-tabpanel-5">Item Six</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false" id="vertical-tab-6" aria-controls="vertical-tabpanel-6">Item Seven</span></div><span class="MuiTabs-indicator css-ngyrla" style="top: 0px; height: 48px;"></span></div><div class="MuiButtonBase-root MuiTabScrollButton-root MuiTabScrollButton-vertical MuiTabs-scrollButtons MuiTabs-scrollButtonsHideMobile css-67jswl" style="--TabScrollButton-svgRotate: rotate(90deg);"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></div></div><div role="tabpanel" tabindex="0" id="vertical-tabpanel-0" aria-labelledby="vertical-tab-0"><div class="MuiBox-root css-nl63yj"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Item One</p></div></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-1" aria-labelledby="vertical-tab-1"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-2" aria-labelledby="vertical-tab-2"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-3" aria-labelledby="vertical-tab-3"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-4" aria-labelledby="vertical-tab-4"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-5" aria-labelledby="vertical-tab-5"></div><div role="tabpanel" hidden="" tabindex="0" id="vertical-tabpanel-6" aria-labelledby="vertical-tab-6"></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1y6bfr9{flex-grow:1;background-color:var(--mui-palette-background-paper);display:flex;height:224px}.css-1j4gqgk{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;border-right:1px solid;border-color:var(--mui-palette-divider)}@media (max-width:599.95px){.css-1j4gqgk .MuiTabs-scrollButtons{display:none}}.css-i8yde5{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.css-i8yde5::-webkit-scrollbar{display:none}.css-eu05u9{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;scrollbar-width:none;overflow-y:auto;overflow-x:hidden}.css-eu05u9::-webkit-scrollbar{display:none}.css-ype7gs{display:flex;flex-direction:column}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-ngyrla{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main);height:100%;width:2px;right:0}.css-nl63yj{padding:calc(3 * var(--mui-spacing))}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-67jswl{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;width:40px;flex-shrink:0;opacity:0.8;width:100%;height:40px}.css-67jswl.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-67jswl{color-adjust:exact}}.css-67jswl.Mui-disabled{opacity:0}.css-67jswl svg{transform:var(--TabScrollButton-svgRotate)}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}</style>
```

:::details VerticalTabs.tsx（コード、91行）
```tsx:VerticalTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    'aria-controls': `vertical-tabpanel-${index}`,
  };
}

export default function VerticalTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{ flexGrow: 1, bgcolor: 'background.paper', display: 'flex', height: 224 }}
    >
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
        sx={{ borderRight: 1, borderColor: 'divider' }}
      >
        <Tab label="Item One" {...a11yProps(0)} />
        <Tab label="Item Two" {...a11yProps(1)} />
        <Tab label="Item Three" {...a11yProps(2)} />
        <Tab label="Item Four" {...a11yProps(3)} />
        <Tab label="Item Five" {...a11yProps(4)} />
        <Tab label="Item Six" {...a11yProps(5)} />
        <Tab label="Item Seven" {...a11yProps(6)} />
      </Tabs>
      <TabPanel value={value} index={0}>
        Item One
      </TabPanel>
      <TabPanel value={value} index={1}>
        Item Two
      </TabPanel>
      <TabPanel value={value} index={2}>
        Item Three
      </TabPanel>
      <TabPanel value={value} index={3}>
        Item Four
      </TabPanel>
      <TabPanel value={value} index={4}>
        Item Five
      </TabPanel>
      <TabPanel value={value} index={5}>
        Item Six
      </TabPanel>
      <TabPanel value={value} index={6}>
        Item Seven
      </TabPanel>
    </Box>
  );
}
```
:::

`visibleScrollbar`で、スクロールバーを表示できる点も覚えておいてください。

## ナビゲーションのタブ（Nav tabs）

既定では、タブは`button`の要素を使いますが、独自のタグやコンポーネントを渡せます。タブによるナビゲーションを実装する例を示します。

デモ「NavTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#nav-tabs)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div role="navigation" class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="nav tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><a class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" tabindex="0" role="tab" aria-selected="true" aria-current="page">Page One</a><a class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" tabindex="-1" role="tab" aria-selected="false" aria-current="false">Page Two</a><a class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" tabindex="-1" role="tab" aria-selected="false" aria-current="false">Page Three</a></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 107.312px;"></span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="nav tabs example"
  role="navigation"
>
  <LinkTab label="Page One" href="/drafts" />
  <LinkTab label="Page Two" href="/trash" />
  <LinkTab label="Page Three" href="/spam" />
</Tabs>
```

:::details NavTabs.tsx（コードの全体、74行）
```tsx:NavTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

function samePageLinkNavigation(
  event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 || // ignore everything but left-click
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  ) {
    return false;
  }
  return true;
}

interface LinkTabProps {
  label?: string;
  href?: string;
  selected?: boolean;
}

function LinkTab(props: LinkTabProps) {
  return (
    <Tab
      component="a"
      onClick={(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        // Routing libraries handle this, you can remove the onClick handle when using them.
        if (samePageLinkNavigation(event)) {
          event.preventDefault();
        }
      }}
      aria-current={props.selected && 'page'}
      {...props}
    />
  );
}

export default function NavTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    // event.type can be equal to focus with selectionFollowsFocus.
    if (
      event.type !== 'click' ||
      (event.type === 'click' &&
        samePageLinkNavigation(
          event as React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        ))
    ) {
      setValue(newValue);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="nav tabs example"
        role="navigation"
      >
        <LinkTab label="Page One" href="/drafts" />
        <LinkTab label="Page Two" href="/trash" />
        <LinkTab label="Page Three" href="/spam" />
      </Tabs>
    </Box>
  );
}
```
:::

### 外部のルーティングライブラリ（Third-party routing library）

よくある用途の1つは、サーバーへのHTTPの往復をせずに、クライアントだけでナビゲーションを行うことです。`Tab`コンポーネントは、この用途のために`component`のpropを用意しています。[より詳しいガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-routing#tabs)を参照してください。
