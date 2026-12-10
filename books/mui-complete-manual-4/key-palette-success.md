---
title: "テーマのキー：palette.success"
---

`palette.success`は、操作が終わったことや、うまくいったことを示す色です。Alertの`severity`の既定値が`success`なので、`severity`を指定しないAlertはこの色で描かれます。この章では、`palette.success`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.success.main` | `#2e7d32` | `#66bb6a` | `--mui-palette-success-main` |
| `palette.success.light` | `#4caf50` | `#81c784` | `--mui-palette-success-light` |
| `palette.success.dark` | `#1b5e20` | `#388e3c` | `--mui-palette-success-dark` |
| `palette.success.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-success-contrastText` |
| `palette.success.mainChannel` | `46 125 50` | `102 187 106` | `--mui-palette-success-mainChannel` |
| `palette.success.lightChannel` | `76 175 80` | `129 199 132` | `--mui-palette-success-lightChannel` |
| `palette.success.darkChannel` | `27 94 32` | `56 142 60` | `--mui-palette-success-darkChannel` |
| `palette.success.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-success-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.success.main</code><div class="cell l"><span class="chip" style="background:#2e7d32"></span><span class="val">#2e7d32</span></div><div class="cell d"><span class="chip" style="background:#66bb6a"></span><span class="val">#66bb6a</span></div></div><div class="row"><code class="name">palette.success.light</code><div class="cell l"><span class="chip" style="background:#4caf50"></span><span class="val">#4caf50</span></div><div class="cell d"><span class="chip" style="background:#81c784"></span><span class="val">#81c784</span></div></div><div class="row"><code class="name">palette.success.dark</code><div class="cell l"><span class="chip" style="background:#1b5e20"></span><span class="val">#1b5e20</span></div><div class="cell d"><span class="chip" style="background:#388e3c"></span><span class="val">#388e3c</span></div></div><div class="row"><code class="name">palette.success.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

`palette.success`を、propを指定しなくても使う部品はAlertだけです。`Alert.js`は`severity = 'success'`を既定値にしているので、`<Alert>`とだけ書くと、緑の色とチェックのアイコン（`SuccessOutlined`）で描かれます。ほかの部品では、`color="success"`を指定したときだけこの色になります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-h0rpk0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorSuccess MuiAlert-standard css-15qjxjh" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">The task was marked as done.</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorSuccess MuiAlert-outlined css-1ubygyp" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">3 tasks were archived.</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorSuccess MuiAlert-filled css-16oppmr" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">All tasks for today are done.</div></div><div class="MuiStack-root css-1pqda0y"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorSuccess css-12g0b4d" role="button" style="text-align: center;">Complete</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorSuccess css-1ulq4fa" role="button" style="text-align: center;">Reopen</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorSuccess css-1tb4xi6"><span class="MuiChip-label css-14vsv3w">Done</span></div><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorSuccess PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorSuccess Mui-checked css-18hk0v6"><input role="switch" aria-label="Show done tasks" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span></div><span class="MuiLinearProgress-root MuiLinearProgress-colorSuccess MuiLinearProgress-determinate css-1rp5p0j" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Completed tasks"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-701cz1" style="transform: translateX(0%);"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-success-main:#2e7d32;--mui-palette-success-light:#4caf50;--mui-palette-success-dark:#1b5e20;--mui-palette-success-contrastText:#fff;--mui-palette-success-mainChannel:46 125 50;--mui-palette-success-contrastTextChannel:255 255 255;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Alert-successColor:rgb(30, 70, 32);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-main, #2e7d32);--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-successStandardBg:rgb(237, 247, 237);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main, #2e7d32);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-LinearProgress-successBg:rgb(175, 205, 177);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-successDisabledColor:rgb(175, 205, 177);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-success-main:#66bb6a;--mui-palette-success-light:#81c784;--mui-palette-success-dark:#388e3c;--mui-palette-success-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-success-mainChannel:102 187 106;--mui-palette-success-contrastTextChannel:0 0 0;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Alert-successColor:rgb(204, 232, 205);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-dark, #388e3c);--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-successStandardBg:rgb(12, 19, 13);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main, #66bb6a);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-LinearProgress-successBg:rgb(51, 93, 53);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-successDisabledColor:rgb(45, 84, 47);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;--mui-overlays-0:none;color-scheme:dark}.css-12g0b4d{--variant-outlinedColor:var(--mui-palette-success-main);--variant-outlinedBorder:rgba(var(--mui-palette-success-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-success-contrastText);--variant-containedBg:var(--mui-palette-success-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-1ulq4fa{--variant-outlinedColor:var(--mui-palette-success-main);--variant-outlinedBorder:rgba(var(--mui-palette-success-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-success-contrastText);--variant-containedBg:var(--mui-palette-success-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-h0rpk0{display:flex;flex-direction:column;width:100%;max-width:520px}.css-h0rpk0>:not(style):not(style){margin:0}.css-h0rpk0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-15qjxjh{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.css-15qjxjh .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-1ubygyp{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-successColor);border:1px solid var(--mui-palette-success-light)}.css-1ubygyp .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.css-16oppmr{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;font-weight:500;color:var(--mui-palette-Alert-successFilledColor);background-color:var(--mui-palette-Alert-successFilledBg)}.css-1pqda0y{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.css-12g0b4d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-12g0b4d{color-adjust:exact}}.css-12g0b4d:hover{text-decoration:none}.css-12g0b4d.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-12g0b4d:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-12g0b4d:hover{box-shadow:var(--mui-shadows-2)}}.css-12g0b4d:active{box-shadow:var(--mui-shadows-8)}.css-12g0b4d.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-12g0b4d.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-12g0b4d:hover{--variant-containedBg:var(--mui-palette-success-dark);--variant-textBg:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-success-main);--variant-outlinedBg:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1ulq4fa.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ulq4fa{color-adjust:exact}}.css-1ulq4fa:hover{text-decoration:none}.css-1ulq4fa.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1ulq4fa.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1ulq4fa:hover{--variant-containedBg:var(--mui-palette-success-dark);--variant-textBg:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-success-main);--variant-outlinedBg:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1tb4xi6{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText)}.css-1tb4xi6.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1tb4xi6 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1tb4xi6 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1tb4xi6 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1tb4xi6 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1tb4xi6 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-success-contrastTextChannel) / 0.7)}.css-1tb4xi6 .MuiChip-deleteIcon:hover,.css-1tb4xi6 .MuiChip-deleteIcon:active{color:var(--mui-palette-success-contrastText)}.css-1tb4xi6 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-1tb4xi6 .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-18hk0v6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-18hk0v6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-18hk0v6{color-adjust:exact}}.css-18hk0v6.Mui-checked{transform:translateX(20px)}.css-18hk0v6.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-18hk0v6.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-18hk0v6.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-18hk0v6 .MuiSwitch-input{left:-100%;width:300%}.css-18hk0v6:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-18hk0v6:hover{background-color:transparent}}.css-18hk0v6.Mui-checked{color:var(--mui-palette-success-main)}.css-18hk0v6.Mui-checked:hover{background-color:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-18hk0v6.Mui-checked:hover{background-color:transparent}}.css-18hk0v6.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-successDisabledColor)}.css-18hk0v6.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-success-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-1rp5p0j{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-successBg)}@media print{.css-1rp5p0j{color-adjust:exact}}.css-701cz1{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-success-main);transition:transform .4s linear 0ms}</style>
```

```tsx:WhereItShows.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* severityを指定しないAlertはsuccessになる */}
      <Alert>The task was marked as done.</Alert>
      <Alert variant="outlined">3 tasks were archived.</Alert>
      <Alert variant="filled">All tasks for today are done.</Alert>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="success">
          Complete
        </Button>
        <Button variant="outlined" color="success">
          Reopen
        </Button>
        <Chip label="Done" color="success" />
        <Switch defaultChecked color="success" slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
      </Stack>
      <LinearProgress variant="determinate" value={100} color="success" aria-label="Completed tasks" />
    </Stack>
  );
}
```

上の見本の3つのAlertには、どれも`severity`を書いていません。エラーや注意を出すつもりで`severity`を書き忘れると、緑の知らせとして表示されます。

`color`のpropで`success`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、Typographyです。PaginationとTabsでは選べません。

## `palette.success.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#2e7d32`（`green[800]`）、ダークが`#66bb6a`（`green[400]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="success"`のButton、`color="success"`のChip、Badge、Fabの地の色
- `severity="success"`（既定）のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="success"`のAlertの地の色（ライトのとき）
- `color="success"`のSwitch、Checkbox、LinearProgress、CircularProgressの色

## `palette.success.light`

`main`より明るい色です。既定値は、ライトが`#4caf50`（`green[500]`）、ダークが`#81c784`（`green[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="success"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(30, 70, 32)`）、ダークでは60%明るくした色（`rgb(204, 232, 205)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(237, 247, 237)`）、ダークでは90%暗くした色（`rgb(12, 19, 13)`）です

## `palette.success.dark`

`main`より暗い色です。既定値は、ライトが`#1b5e20`（`green[900]`）、ダークが`#388e3c`（`green[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="success"`のButtonと、`color="success"`のFabに、ポインターを乗せたときの地
- ダークのときの、`variant="filled"`で`severity="success"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

ダークの`filled`のAlertの文字の色は、CSSテーマ変数を使うかどうかで変わります。CSSテーマ変数を使うときは`dark`（`#388e3c`）から計算して`#fff`、使わないときは`main`（`#66bb6a`）から計算して`rgba(0, 0, 0, 0.87)`です。地はどちらも`#388e3c`です。

## `palette.success.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="success"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#2e7d32`と白の比は約5.1なので、`contrastThreshold: 4.5`にしても白のままです。ダークの`#66bb6a`と白の比は約2.4なので、黒の文字になります。

既定のライトの`main`は`green[800]`です。色の段の中央の`green[500]`（`#4caf50`）を`main`にすると、白との比が約2.8で`3`に届かず、`contrastText`は黒になります。

## 変え方

`createTheme()`の`palette.success`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-etraog"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorSuccess MuiAlert-standard css-1i2nzmk" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1l6e05h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">The task was marked as done.</div></div><div class="MuiStack-root css-rnsgl3"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorSuccess css-lhc8z0" role="button" style="text-align: center;">Complete</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorSuccess css-md3hxu" role="button" style="text-align: center;">Reopen</span></div><div class="MuiStack-root css-kvb41a"><div class="MuiBox-root css-1u8b45r">light: rgb(51, 147, 136)</div><div class="MuiBox-root css-13y450b">main: #00796b</div><div class="MuiBox-root css-39g74">dark: rgb(0, 84, 74)</div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-lhc8z0{--variant-outlinedColor:#00796b;--variant-outlinedBorder:rgba(0, 121, 107, 0.5);--variant-containedColor:#fff;--variant-containedBg:#00796b;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-md3hxu{--variant-outlinedColor:#00796b;--variant-outlinedBorder:rgba(0, 121, 107, 0.5);--variant-containedColor:#fff;--variant-containedBg:#00796b;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-etraog{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;max-width:520px}.css-etraog>:not(style):not(style){margin:0}.css-etraog>:not(style)~:not(style){margin-top:16px}.css-1i2nzmk{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(20, 58, 54);background-color:rgb(234, 244, 243)}.css-1i2nzmk .MuiAlert-icon{color:#00796b}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-1l6e05h{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-rnsgl3{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.css-lhc8z0.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-lhc8z0{color-adjust:exact}}.css-lhc8z0:hover{text-decoration:none}.css-lhc8z0.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-lhc8z0:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-lhc8z0:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-lhc8z0:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-lhc8z0.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-lhc8z0.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-lhc8z0:hover{--variant-containedBg:rgb(0, 84, 74);--variant-textBg:rgba(0, 121, 107, 0.04);--variant-outlinedBorder:#00796b;--variant-outlinedBg:rgba(0, 121, 107, 0.04)}}.css-md3hxu.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-md3hxu{color-adjust:exact}}.css-md3hxu:hover{text-decoration:none}.css-md3hxu.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-md3hxu.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-md3hxu:hover{--variant-containedBg:rgb(0, 84, 74);--variant-textBg:rgba(0, 121, 107, 0.04);--variant-outlinedBorder:#00796b;--variant-outlinedBg:rgba(0, 121, 107, 0.04)}}.css-kvb41a{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap}.css-1u8b45r{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;font-size:14px;background-color:rgb(51, 147, 136);color:#fff}.css-13y450b{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;font-size:14px;background-color:#00796b;color:#fff}.css-39g74{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;font-size:14px;background-color:rgb(0, 84, 74);color:#fff}</style>
```

```tsx:CustomSuccess.tsx
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// mainだけを渡す。light・dark・contrastTextはmainから計算される
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;

export default function CustomSuccess() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', maxWidth: 520 }}>
        <Alert>The task was marked as done.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained" color="success">
            Complete
          </Button>
          <Button variant="outlined" color="success">
            Reopen
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <Box
              key={shade}
              sx={{
                px: 2,
                py: 1,
                borderRadius: 1,
                fontSize: 14,
                bgcolor: `success.${shade}`,
                color: 'success.contrastText',
              }}
            >
              {shade}: {theme.palette.success[shade]}
            </Box>
          ))}
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```

```ts
const theme = createTheme({
  palette: {
    success: { main: '#00796b' },
  },
});
```

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`green`を渡すと`main`は`#4caf50`になり、上のとおり`contrastText`は黒になります。

```ts
import { green } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    success: green, // mainはgreen[500]、contrastTextはrgba(0, 0, 0, 0.87)
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { success: { main: '#00796b' } } },
    dark: { palette: { success: { main: '#4db6ac' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.success.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`46 125 50`です。`rgba(var(--mui-palette-success-mainChannel) / 0.12)`のように書くと、完了したタスクの行に敷く薄い地の色になります。

### `palette.success.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`76 175 80`です。

### `palette.success.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`27 94 32`です。

### `palette.success.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.success`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

interface SimplePaletteColorOptions {
  light?: string;
  main: string;
  dark?: string;
  contrastText?: string;
}
```
