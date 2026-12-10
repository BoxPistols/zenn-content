---
title: "部品：Tabs（4/5）アイコンのタブ（Icon tabs）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tabs](https://mui.com/material-ui/react-tabs/)
- [Tab API](https://mui.com/material-ui/api/tab/)
- [TabContext API](https://mui.com/material-ui/api/tab-context/)
- [TabList API](https://mui.com/material-ui/api/tab-list/)
- [TabPanel API](https://mui.com/material-ui/api/tab-panel/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## アイコンのタブ（Icon tabs）

タブのラベルは、すべてアイコンにするか、すべて文字にします。

デモ「IconTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-tabs)）

```html-embed
<div class="mui-demo"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="icon tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-hmk8o" role="tab" aria-selected="true" aria-label="phone"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"></path></svg></span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-hmk8o" role="tab" aria-selected="false" aria-label="favorite"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-hmk8o" role="tab" aria-selected="false" aria-label="person"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3m0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22"></path></svg></span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 90px;"></span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-hmk8o{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;color:var(--mui-palette-text-secondary)}.css-hmk8o.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-hmk8o{color-adjust:exact}}.css-hmk8o.Mui-selected{color:var(--mui-palette-primary-main)}.css-hmk8o.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs value={value} onChange={handleChange} aria-label="icon tabs example">
  <Tab icon={<PhoneIcon />} aria-label="phone" />
  <Tab icon={<FavoriteIcon />} aria-label="favorite" />
  <Tab icon={<PersonPinIcon />} aria-label="person" />
</Tabs>
```

:::details IconTabs.tsx（コードの全体、22行）
```tsx:IconTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';

export default function IconTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="icon tabs example">
      <Tab icon={<PhoneIcon />} aria-label="phone" />
      <Tab icon={<FavoriteIcon />} aria-label="favorite" />
      <Tab icon={<PersonPinIcon />} aria-label="person" />
    </Tabs>
  );
}
```
:::

デモ「IconLabelTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-tabs)）

```html-embed
<div class="mui-demo"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="icon label tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary Mui-selected css-16guvn" role="tab" aria-selected="true"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"></path></svg>RECENTS</span><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary css-16guvn" role="tab" aria-selected="false"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg>FAVORITES</span><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary css-16guvn" role="tab" aria-selected="false"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3m0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22"></path></svg>NEARBY</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 101.703px;"></span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-16guvn{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.css-16guvn.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-16guvn{color-adjust:exact}}.css-16guvn>.MuiTab-icon{margin-bottom:6px}.css-16guvn.Mui-selected{color:var(--mui-palette-primary-main)}.css-16guvn.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
  <Tab icon={<PhoneIcon />} label="RECENTS" />
  <Tab icon={<FavoriteIcon />} label="FAVORITES" />
  <Tab icon={<PersonPinIcon />} label="NEARBY" />
</Tabs>
```

:::details IconLabelTabs.tsx（コードの全体、22行）
```tsx:IconLabelTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';

export default function IconLabelTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
      <Tab icon={<PhoneIcon />} label="RECENTS" />
      <Tab icon={<FavoriteIcon />} label="FAVORITES" />
      <Tab icon={<PersonPinIcon />} label="NEARBY" />
    </Tabs>
  );
}
```
:::

## アイコンの位置（Icon position）

既定では、アイコンはタブの`top`に置かれます。ほかに対応している位置は、`start`、`end`、`bottom`です。

デモ「IconPositionTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-position)）

```html-embed
<div class="mui-demo"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="icon position tabs example" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary Mui-selected css-16guvn" role="tab" aria-selected="true"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z"></path></svg>top</span><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary css-1kg99nq" role="tab" aria-selected="false"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6.5 5.5 12 11l7-7-1-1-6 6-4.5-4.5H11V3H5v6h1.5zm17.21 11.17C20.66 13.78 16.54 12 12 12S3.34 13.78.29 16.67c-.18.18-.29.43-.29.71s.11.53.29.71l2.48 2.48c.18.18.43.29.71.29.27 0 .52-.11.7-.28.79-.74 1.69-1.36 2.66-1.85.33-.16.56-.5.56-.9v-3.1c1.45-.48 3-.73 4.6-.73s3.15.25 4.6.72v3.1c0 .39.23.74.56.9.98.49 1.87 1.12 2.67 1.85.18.18.43.28.7.28.28 0 .53-.11.71-.29l2.48-2.48c.18-.18.29-.43.29-.71s-.12-.52-.3-.7"></path></svg>start</span><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary css-1r6gxgh" role="tab" aria-selected="false">end<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiButtonBase-root MuiTab-root MuiTab-labelIcon MuiTab-textColorPrimary css-19ii49a" role="tab" aria-selected="false">bottom<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTab-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9m0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3m0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22"></path></svg></span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 90px;"></span></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-16guvn{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.css-16guvn.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-16guvn{color-adjust:exact}}.css-16guvn>.MuiTab-icon{margin-bottom:6px}.css-16guvn.Mui-selected{color:var(--mui-palette-primary-main)}.css-16guvn.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}.css-1kg99nq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:row;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.css-1kg99nq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kg99nq{color-adjust:exact}}.css-1kg99nq>.MuiTab-icon{margin-right:var(--mui-spacing)}.css-1kg99nq.Mui-selected{color:var(--mui-palette-primary-main)}.css-1kg99nq.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1r6gxgh{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:row;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.css-1r6gxgh.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1r6gxgh{color-adjust:exact}}.css-1r6gxgh>.MuiTab-icon{margin-left:var(--mui-spacing)}.css-1r6gxgh.Mui-selected{color:var(--mui-palette-primary-main)}.css-1r6gxgh.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-19ii49a{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;min-height:72px;padding-top:9px;padding-bottom:9px;color:var(--mui-palette-text-secondary)}.css-19ii49a.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-19ii49a{color-adjust:exact}}.css-19ii49a>.MuiTab-icon{margin-top:6px}.css-19ii49a.Mui-selected{color:var(--mui-palette-primary-main)}.css-19ii49a.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="icon position tabs example"
>
  <Tab icon={<PhoneIcon />} label="top" />
  <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="start" />
  <Tab icon={<FavoriteIcon />} iconPosition="end" label="end" />
  <Tab icon={<PersonPinIcon />} iconPosition="bottom" label="bottom" />
</Tabs>
```

:::details IconPositionTabs.tsx（コードの全体、28行）
```tsx:IconPositionTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import PhoneMissedIcon from '@mui/icons-material/PhoneMissed';

export default function IconPositionTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="icon position tabs example"
    >
      <Tab icon={<PhoneIcon />} label="top" />
      <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="start" />
      <Tab icon={<FavoriteIcon />} iconPosition="end" label="end" />
      <Tab icon={<PersonPinIcon />} iconPosition="bottom" label="bottom" />
    </Tabs>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/）

支援技術に必要な情報を渡すには、次の手順が要ります。

1. `Tabs`に、`aria-label`か`aria-labelledby`でラベルを付けます。
2. 各`Tab`は、正しい`id`、`aria-controls`、`aria-labelledby`を設定して、対応する`[role="tabpanel"]`と結び付ける必要があります。
3. タブパネルにフォーカスできる内容が無い場合や、意味のある内容を持つ最初の要素がフォーカスできない場合は、パネルに`tabIndex={0}`を設定します。

いまの実装の例は、このページのデモにあります。`@mui/lab`には、追加の作業が要らない[実験的なAPI](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs#%E5%AE%9F%E9%A8%93%E7%9A%84%E3%81%AAapi%EF%BC%88experimental-api%EF%BC%89)も公開しています。

### キーボードのナビゲーション（Keyboard navigation）

このコンポーネントは、「手動での選択」の動きでキーボードのナビゲーションを実装しています。「選択がフォーカスに自動で付いてくる」動きに切り替えたい場合は、`Tabs`コンポーネントに`selectionFollowsFocus`を渡します。WAI-ARIA Authoring Practicesには、[選択をフォーカスに自動で付いてこさせるかどうかの決め方](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#x6-4-deciding-when-to-make-selection-automatically-follow-focus)についての詳しいガイドがあります。

#### デモ（Demo）

次の2つのデモは、キーボードのナビゲーションの動きだけが違います。タブにフォーカスを置き、矢印キー（たとえば`Arrow Left`）で移動すると、違いが分かります。

```jsx
/* Tabs where selection follows focus */
<Tabs selectionFollowsFocus />
```

デモ「AccessibleTabs1」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#demo)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Tabs where selection follows focus" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true">Item One</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Two</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Three</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  onChange={handleChange}
  value={value}
  aria-label="Tabs where selection follows focus"
  selectionFollowsFocus
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details AccessibleTabs1.tsx（コードの全体、26行）
```tsx:AccessibleTabs1.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs1() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        onChange={handleChange}
        value={value}
        aria-label="Tabs where selection follows focus"
        selectionFollowsFocus
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

```jsx
/* Tabs where each tab needs to be selected manually */
<Tabs />
```

デモ「AccessibleTabs2」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#demo)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Tabs where each tab needs to be selected manually" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true">Item One</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Two</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Item Three</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 102.875px;"></span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Tabs
  onChange={handleChange}
  value={value}
  aria-label="Tabs where each tab needs to be selected manually"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details AccessibleTabs2.tsx（コードの全体、25行）
```tsx:AccessibleTabs2.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs2() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        onChange={handleChange}
        value={value}
        aria-label="Tabs where each tab needs to be selected manually"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

# APIリファレンス

## Tab API

ReactのTabコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import Tab from '@mui/material/Tab';
// or
import { Tab } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| icon | element\| string | \- | 表示するアイコンです。 |
| iconPosition | 'bottom'\| 'end'\| 'start'\| 'top' | 'top' | ラベルを基準にしたアイコンの位置です。 |
| label | node | \- | ラベルの要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 独自の値を指定できます。指定しない場合は、子の位置のインデックスを使います。 |
| wrapped | bool | false | タブのラベルを1行に並べます。必要なら2行目を使えます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Tabでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTab`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .MuiTab-fullWidth | fullWidth | fullWidth={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用されるスタイルです。 |
| .MuiTab-icon | icon | アイコンとラベルの両方が渡された場合に、アイコンのHTML要素に適用されるスタイルです。 |
| .MuiTab-labelIcon | labelIcon | アイコンとラベルの両方が渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorInherit | textColorInherit | 親の[Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs-5#tabs-api)がtextColor="inherit"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorPrimary | textColorPrimary | 親の[Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs-5#tabs-api)がtextColor="primary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorSecondary | textColorSecondary | 親の[Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs-5#tabs-api)がtextColor="secondary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-wrapped | wrapped | wrapped={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tab/Tab.js)を見ることを検討してください。

## TabContext API

ReactのTabContextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabContext from '@mui/lab/TabContext';
// or
import { TabContext } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| value\* | number\| string | 現在選択されているTabの値です。 |
| children | node | コンポーネントの中身です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabContext/TabContext.tsx)を見ることを検討してください。

## TabList API

ReactのTabListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabList from '@mui/lab/TabList';
// or
import { TabList } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs-5#tabs-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | <Tab />要素のリストです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TabListでも[Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs-5#tabs-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabList-centered | centered | centered={true}かつ!variant="scrollable"の場合に、flexコンテナの要素に適用されるスタイルです。 |
| .MuiTabList-fixed | fixed | !variant="scrollable"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-hideScrollbar | hideScrollbar | variant="scrollable"かつvisibleScrollbar={false}の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-indicator | indicator | TabIndicatorコンポーネントに適用されるスタイルです。 |
| .MuiTabList-list | list | リストの要素に適用されるスタイルです。 |
| .MuiTabList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTabList-scrollableX | scrollableX | variant="scrollable"かつorientation="horizontal"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-scrollableY | scrollableY | variant="scrollable"かつorientation="vertical"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-scrollButtons | scrollButtons | ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabList-scrollButtonsHideMobile | scrollButtonsHideMobile | allowScrollButtonsMobile={true}の場合に、ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabList-scroller | scroller | tablist要素に適用されるスタイルです。 |
| .MuiTabList-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabList/TabList.tsx)を見ることを検討してください。

## TabPanel API

ReactのTabPanelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-tabs#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabPanel from '@mui/lab/TabPanel';
// or
import { TabPanel } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| value\* | number\| string | \- | 対応するTabの値です。Tabに値を渡していない場合は、Tabのインデックスを使う必要があります。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabPanel-hidden | hidden | hidden={true}の場合に、ルートのdiv要素に適用される状態のクラスです。 |
| .MuiTabPanel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabPanel/TabPanel.tsx)を見ることを検討してください。
