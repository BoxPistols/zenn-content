---
title: "部品：List・Transfer List（5/6）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Lists](https://mui.com/material-ui/react-list/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「CustomizedList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-k008qs"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 css-zmk074" style="--Paper-shadow: none; --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0));"><nav class="MuiList-root css-8oim3q"><a class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-uw3zis" tabindex="0"><div class="MuiListItemIcon-root css-up01vu">🔥</div><div class="MuiListItemText-root css-1a7cznh"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-1gqocpm">Firebash</span></div></a><hr class="MuiDivider-root MuiDivider-fullWidth css-7oc88h"><div class="MuiListItem-root MuiListItem-gutters css-1ohqk82"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-1hpex3d" tabindex="0" role="button"><div class="MuiListItemIcon-root css-mcqwty"><svg class="MuiSvgIcon-root MuiSvgIcon-colorPrimary MuiSvgIcon-fontSizeMedium css-1w31gul" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-swep1r">Project Overview</p></div></div><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeLarge css-1tmbyzq" aria-label="Project Settings" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q31w00" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m10 17 5-5-5-5z"></path></svg></span></div><hr class="MuiDivider-root MuiDivider-fullWidth css-7oc88h"><div class="MuiBox-root css-1jzbexc"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-alignItemsFlexStart css-lo4dw6" tabindex="0" role="button"><div class="MuiListItemText-root MuiListItemText-multiline css-1yd6se"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-iq4qbw">Build</span><p class="MuiTypography-root MuiTypography-body2 MuiTypography-noWrap MuiListItemText-secondary css-bf3pju">Authentication, Firestore Database, Realtime Database, Storage, Hosting, Functions, and Machine Learning</p></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-uowfap" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-k8knvp" tabindex="0" role="button"><div class="MuiListItemIcon-root css-rwl4yz"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-194zste">Authentication</span></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-k8knvp" tabindex="0" role="button"><div class="MuiListItemIcon-root css-rwl4yz"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1M7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2M20 3H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1M7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-194zste">Database</span></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-k8knvp" tabindex="0" role="button"><div class="MuiListItemIcon-root css-rwl4yz"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 6H0v5h.01L0 20c0 1.1.9 2 2 2h18v-2H2zm20-2h-8l-2-2H6c-1.1 0-1.99.9-1.99 2L4 16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M7 15l4.5-6 3.5 4.51 2.5-3.01L21 15z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-194zste">Storage</span></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-k8knvp" tabindex="0" role="button"><div class="MuiListItemIcon-root css-rwl4yz"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-194zste">Hosting</span></div></div></div></nav></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1tmbyzq{--IconButton-hoverBg:rgba(255, 255, 255, 0.08);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:rgb(255,255,255);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:12px;font-size:1.75rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-k008qs{display:flex}.css-zmk074{background-color:rgb(5, 30, 52);color:#fff;transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);max-width:256px}.css-8oim3q{list-style:none;margin:0;padding:0;position:relative}.css-8oim3q .MuiListItemButton-root{padding-left:24px;padding-right:24px}.css-8oim3q .MuiListItemIcon-root{min-width:0;margin-right:16px}.css-8oim3q .MuiSvgIcon-root{font-size:20px}.css-uw3zis{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px}.css-uw3zis.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-uw3zis{color-adjust:exact}}.css-uw3zis:hover{text-decoration:none;background-color:rgba(255, 255, 255, 0.08)}@media (hover: none){.css-uw3zis:hover{background-color:transparent}}.css-uw3zis.Mui-selected{background-color:rgba(102, 157, 246, 0.16)}.css-uw3zis.Mui-selected.Mui-focusVisible{background-color:rgba(102, 157, 246, 0.28)}.css-uw3zis.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.24)}@media (hover: none){.css-uw3zis.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.16)}}.css-uw3zis.Mui-focusVisible{background-color:rgba(255, 255, 255, 0.12)}.css-uw3zis.Mui-disabled{opacity:0.38}.css-up01vu{min-width:36px;color:#fff;flex-shrink:0;display:inline-flex;font-size:20px}.css-1a7cznh{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:0px;margin-bottom:0px}.MuiTypography-root:where(.css-1a7cznh .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-1a7cznh .MuiListItemText-secondary){display:block}.css-1gqocpm{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-size:20px;font-weight:500;letter-spacing:0}.css-7oc88h{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:rgba(255, 255, 255, 0.12);border-bottom-width:thin}.css-1ohqk82{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.css-1hpex3d{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px;height:56px}.css-1hpex3d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hpex3d{color-adjust:exact}}.css-1hpex3d:hover{text-decoration:none;background-color:rgba(255, 255, 255, 0.08)}@media (hover: none){.css-1hpex3d:hover{background-color:transparent}}.css-1hpex3d.Mui-selected{background-color:rgba(102, 157, 246, 0.16)}.css-1hpex3d.Mui-selected.Mui-focusVisible{background-color:rgba(102, 157, 246, 0.28)}.css-1hpex3d.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.24)}@media (hover: none){.css-1hpex3d.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.16)}}.css-1hpex3d.Mui-focusVisible{background-color:rgba(255, 255, 255, 0.12)}.css-1hpex3d.Mui-disabled{opacity:0.38}.css-mcqwty{min-width:36px;color:#fff;flex-shrink:0;display:inline-flex}.css-1w31gul{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:rgb(102, 157, 246)}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-swep1r{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgb(102, 157, 246);font-weight:500}.css-1tmbyzq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1tmbyzq{color-adjust:exact}}.css-1tmbyzq:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1tmbyzq:hover{background-color:transparent}}.css-1tmbyzq.Mui-disabled{background-color:transparent;color:rgba(255, 255, 255, 0.3)}.css-1tmbyzq.MuiIconButton-loading{color:transparent}.css-1tmbyzq svg{color:rgba(255,255,255,0.8);transition:0.2s;transform:translateX(0) rotate(0)}.css-1tmbyzq:hover,.css-1tmbyzq:focus{background-color:unset}.css-1tmbyzq:hover svg:first-of-type,.css-1tmbyzq:focus svg:first-of-type{transform:translateX(-4px) rotate(-20deg)}.css-1tmbyzq:hover svg:last-of-type,.css-1tmbyzq:focus svg:last-of-type{right:0;opacity:1}.css-1tmbyzq::after{content:"";position:absolute;height:80%;display:block;left:0;width:1px;background-color:rgba(255, 255, 255, 0.12)}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-q31w00{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:4px;opacity:0}.css-1jzbexc{background-color:rgba(71, 98, 130, 0.2);padding-bottom:16px}.css-lo4dw6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;align-items:flex-start;padding-left:16px;padding-right:16px;padding-left:24px;padding-right:24px;padding-top:20px;padding-bottom:0px}.css-lo4dw6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-lo4dw6{color-adjust:exact}}.css-lo4dw6:hover{text-decoration:none;background-color:rgba(255, 255, 255, 0.08)}@media (hover: none){.css-lo4dw6:hover{background-color:transparent}}.css-lo4dw6.Mui-selected{background-color:rgba(102, 157, 246, 0.16)}.css-lo4dw6.Mui-selected.Mui-focusVisible{background-color:rgba(102, 157, 246, 0.28)}.css-lo4dw6.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.24)}@media (hover: none){.css-lo4dw6.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.16)}}.css-lo4dw6.Mui-focusVisible{background-color:rgba(255, 255, 255, 0.12)}.css-lo4dw6.Mui-disabled{opacity:0.38}.css-lo4dw6:hover svg,.css-lo4dw6:focus svg{opacity:1}.css-1yd6se{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px;margin-top:0px;margin-bottom:0px}.MuiTypography-root:where(.css-1yd6se .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-1yd6se .MuiListItemText-secondary){display:block}.css-iq4qbw{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-size:15px;font-weight:500;line-height:20px;margin-bottom:2px}.css-bf3pju{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(255, 255, 255, 0.7);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:16px;color:rgba(0,0,0,0)}.css-uowfap{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;margin-right:-8px;opacity:0;transition:0.2s;transform:rotate(-180deg)}.css-k8knvp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px;padding-top:0px;padding-bottom:0px;min-height:32px;color:rgba(255,255,255,.8)}.css-k8knvp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-k8knvp{color-adjust:exact}}.css-k8knvp:hover{text-decoration:none;background-color:rgba(255, 255, 255, 0.08)}@media (hover: none){.css-k8knvp:hover{background-color:transparent}}.css-k8knvp.Mui-selected{background-color:rgba(102, 157, 246, 0.16)}.css-k8knvp.Mui-selected.Mui-focusVisible{background-color:rgba(102, 157, 246, 0.28)}.css-k8knvp.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.24)}@media (hover: none){.css-k8knvp.Mui-selected:hover{background-color:rgba(102, 157, 246, 0.16)}}.css-k8knvp.Mui-focusVisible{background-color:rgba(255, 255, 255, 0.12)}.css-k8knvp.Mui-disabled{opacity:0.38}.css-rwl4yz{min-width:36px;color:#fff;flex-shrink:0;display:inline-flex;color:inherit}.css-194zste{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-size:14px;font-weight:500}</style>
```

コードは243行あるので載せていません。[CustomizedList.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/lists/CustomizedList.tsx)

# トランスファーリスト（Transfer List）

トランスファーリスト（「シャトル」とも呼ばれます）を使うと、利用者は項目を一覧の間で移せます。Material UIにはTransfer Listコンポーネントはありません。ここのデモは、ほかのコンポーネントを組み合わせて作っています。

:::message
【この本の注釈】このページの要点
- `@mui/material`は`TransferList`コンポーネントを公開していません。デモをプロジェクトに写して使います
- デモはMenu List・Button・Checkboxを組み合わせて作られています
- 項目の数が少ないときはAutocompleteの複数選択を使うほうが向いています
- 各一覧に`aria-labelledby`か`aria-label`で名前を付け、項目を移したあともフォーカスの行き先が予測できるようにします
:::

:::message
トランスファーリストは[Material Design](https://m2.material.io/)のガイドラインに含まれておらず、`@mui/material`は`TransferList`コンポーネントを公開していません。次のデモは、[Menu List](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-menus-2#menu-list%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%9F%E7%B5%84%E3%81%BF%E7%AB%8B%E3%81%A6%EF%BC%88composition-with-menu-list%EF%BC%89)、[Button](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons#%E3%83%9C%E3%82%BF%E3%83%B3%EF%BC%88button%EF%BC%89)、[Checkbox](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)で作っています。プロジェクトに写し、必要に応じて変えて使ってください。
:::

## 基本のトランスファーリスト（Basic transfer list）

この例では、一通りそろえるために「すべて移す」ボタンを入れています。ただし、すべてのトランスファーリストにこのボタンが要るわけではありません。

デモ「TransferList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-transfer-list/#basic-transfer-list)）

```html-embed
<div class="mui-demo"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row MuiGrid-spacing-xs-2 css-ctaqkj"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-dqlmfu" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiList-root MuiList-padding MuiList-dense css-1wduhak" role="listbox" tabindex="-1" aria-label="choices" aria-multiselectable="true"><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="0" role="option" aria-selected="false" aria-labelledby="transfer-list-item-0-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-0-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 1</span></div></div><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-1-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-1-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 2</span></div></div><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-2-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-2-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 3</span></div></div><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-3-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-3-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 4</span></div></div></div></div><div class="MuiStack-root css-j7qwjs"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-1nk7ne2" aria-label="move all right" role="button" style="text-align: center;">≫</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-1nk7ne2" aria-label="move selected right" role="button" style="text-align: center;">&gt;</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-1nk7ne2" aria-label="move selected left" role="button" style="text-align: center;">&lt;</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-1nk7ne2" aria-label="move all left" role="button" style="text-align: center;">≪</span></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-dqlmfu" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiList-root MuiList-padding MuiList-dense css-1wduhak" role="listbox" tabindex="-1" aria-label="chosen" aria-multiselectable="true"><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="0" role="option" aria-selected="false" aria-labelledby="transfer-list-item-4-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-4-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 5</span></div></div><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-5-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-5-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 6</span></div></div><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-6-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-6-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 7</span></div></div><div class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-7-label"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1buv4sr" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-7-label" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">List item 8</span></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-ctaqkj{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:center;align-items:center}.css-1nk7ne2{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-right:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;margin-top:calc(0.5 * var(--mui-spacing));margin-bottom:calc(0.5 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-dqlmfu{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:200px;height:230px;overflow:auto}.css-1wduhak{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.css-d2tb9d{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-d2tb9d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-d2tb9d{color-adjust:exact}}.css-d2tb9d:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-d2tb9d:hover{background-color:transparent}}.css-d2tb9d.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-d2tb9d.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-d2tb9d.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-d2tb9d.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-d2tb9d.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-d2tb9d.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-d2tb9d+.MuiDivider-root{margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing)}.css-d2tb9d+.MuiDivider-inset{margin-left:52px}.css-d2tb9d .MuiListItemText-root{margin-top:0;margin-bottom:0}.css-d2tb9d .MuiListItemText-inset{padding-left:36px}.css-d2tb9d .MuiListItemIcon-root{min-width:36px}.css-d2tb9d .MuiListItemIcon-root svg{font-size:1.25rem}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-1buv4sr{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-text-secondary);padding:9px;box-sizing:content-box}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-j7qwjs{display:flex;flex-direction:column}.css-1nk7ne2.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1nk7ne2{color-adjust:exact}}.css-1nk7ne2:hover{text-decoration:none}.css-1nk7ne2.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1nk7ne2.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1nk7ne2:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details TransferList.tsx（コード、192行）
```tsx:TransferList.tsx
import * as React from 'react';
import Grid from '@mui/material/Grid';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';

function not(a: readonly number[], b: readonly number[]) {
  return a.filter((value) => !b.includes(value));
}

function intersection(a: readonly number[], b: readonly number[]) {
  return a.filter((value) => b.includes(value));
}

type CustomListProps = {
  'aria-label': string;
  items: readonly number[];
  selected: readonly number[];
  handleToggle: (value: number) => () => void;
};

const CustomList = React.forwardRef(function CustomList(
  props: CustomListProps,
  ref: React.Ref<HTMLDivElement & { focus: () => void }>,
) {
  const { 'aria-label': ariaLabel, items, selected, handleToggle } = props;

  return (
    <Paper sx={{ width: 200, height: 230, overflow: 'auto' }}>
      <MenuList
        aria-label={ariaLabel}
        aria-multiselectable="true"
        role="listbox"
        dense
        component="div"
        ref={ref}
      >
        {items.map((value: number) => {
          const labelId = `transfer-list-item-${value}-label`;
          const isSelected = selected.includes(value);
          const SelectionIcon = isSelected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

          return (
            <MenuItem
              component="div"
              key={value}
              role="option"
              aria-selected={isSelected}
              aria-labelledby={labelId}
              onClick={handleToggle(value)}
            >
              <ListItemIcon>
                <SelectionIcon
                  sx={{
                    color: isSelected ? 'primary.main' : 'text.secondary',
                    padding: '9px',
                    boxSizing: 'content-box',
                  }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={`List item ${value + 1}`} />
            </MenuItem>
          );
        })}
      </MenuList>
    </Paper>
  );
});

export default function TransferList() {
  const [selected, setSelected] = React.useState<readonly number[]>([]);
  const [left, setLeft] = React.useState<readonly number[]>([0, 1, 2, 3]);
  const [right, setRight] = React.useState<readonly number[]>([4, 5, 6, 7]);

  const leftSelected = intersection(selected, left);
  const rightSelected = intersection(selected, right);

  const leftListRef = React.useRef<HTMLDivElement & { focus: () => void }>(null);
  const rightListRef = React.useRef<HTMLDivElement & { focus: () => void }>(null);

  const handleToggle = (value: number) => () => {
    const currentIndex = selected.indexOf(value);
    const newSelected = [...selected];

    if (currentIndex === -1) {
      newSelected.push(value);
    } else {
      newSelected.splice(currentIndex, 1);
    }

    setSelected(newSelected);
  };

  const handleAllRight = () => {
    setRight(right.concat(left));
    setLeft([]);
    setSelected(not(selected, left));
    rightListRef.current?.focus();
  };

  const handleSelectedRight = () => {
    setRight(right.concat(leftSelected));
    setLeft(not(left, leftSelected));
    setSelected(not(selected, leftSelected));
    rightListRef.current?.focus();
  };

  const handleSelectedLeft = () => {
    setLeft(left.concat(rightSelected));
    setRight(not(right, rightSelected));
    setSelected(not(selected, rightSelected));
    leftListRef.current?.focus();
  };

  const handleAllLeft = () => {
    setLeft(left.concat(right));
    setRight([]);
    setSelected(not(selected, right));
    leftListRef.current?.focus();
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <CustomList
        aria-label="choices"
        ref={leftListRef}
        items={left}
        selected={selected}
        handleToggle={handleToggle}
      />
      <Stack>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleAllRight}
          disabled={left.length === 0}
          aria-label="move all right"
        >
          ≫
        </Button>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleSelectedRight}
          disabled={leftSelected.length === 0}
          aria-label="move selected right"
        >
          &gt;
        </Button>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleSelectedLeft}
          disabled={rightSelected.length === 0}
          aria-label="move selected left"
        >
          &lt;
        </Button>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleAllLeft}
          disabled={right.length === 0}
          aria-label="move all left"
        >
          ≪
        </Button>
      </Stack>
      <CustomList
        aria-label="chosen"
        ref={rightListRef}
        items={right}
        selected={selected}
        handleToggle={handleToggle}
      />
    </Grid>
  );
}
```
:::
