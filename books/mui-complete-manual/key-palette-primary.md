---
title: "テーマのキー：palette.primary"
---


`palette.primary`は、画面の主な操作に使う色です。`color`を指定しないButtonやCheckboxは、この色で描かれます。この章では、`palette.primary`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.primary.main` | `#1976d2` | `#90caf9` | `--mui-palette-primary-main` |
| `palette.primary.light` | `#42a5f5` | `#e3f2fd` | `--mui-palette-primary-light` |
| `palette.primary.dark` | `#1565c0` | `#42a5f5` | `--mui-palette-primary-dark` |
| `palette.primary.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-primary-contrastText` |
| `palette.primary.mainChannel` | `25 118 210` | ライトと同じ | `--mui-palette-primary-mainChannel` |
| `palette.primary.lightChannel` | `66 165 245` | ライトと同じ | `--mui-palette-primary-lightChannel` |
| `palette.primary.darkChannel` | `21 101 192` | ライトと同じ | `--mui-palette-primary-darkChannel` |
| `palette.primary.contrastTextChannel` | `255 255 255` | ライトと同じ | `--mui-palette-primary-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.primary.main</code><div class="cell l"><span class="chip" style="background:#1976d2"></span><span class="val">#1976d2</span></div><div class="cell d"><span class="chip" style="background:#90caf9"></span><span class="val">#90caf9</span></div></div><div class="row"><code class="name">palette.primary.light</code><div class="cell l"><span class="chip" style="background:#42a5f5"></span><span class="val">#42a5f5</span></div><div class="cell d"><span class="chip" style="background:#e3f2fd"></span><span class="val">#e3f2fd</span></div></div><div class="row"><code class="name">palette.primary.dark</code><div class="cell l"><span class="chip" style="background:#1565c0"></span><span class="val">#1565c0</span></div><div class="cell d"><span class="chip" style="background:#42a5f5"></span><span class="val">#42a5f5</span></div></div><div class="row"><code class="name">palette.primary.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

次の見本は、`color`を指定していない部品と、`color="primary"`を指定した部品です。青いところが`palette.primary`の色です。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-rex5qf"><div class="MuiStack-root css-1pqda0y"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Save</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-atmome" role="button" style="text-align: center;">Cancel</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Details</span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-primary css-iyssds" aria-label="Add task" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorPrimary css-7kn0bj"><span class="MuiChip-label css-14vsv3w">In progress</span></div><span class="MuiBadge-root css-chz7cr"><svg class="MuiSvgIcon-root MuiSvgIcon-colorAction MuiSvgIcon-fontSizeMedium css-n3sr5g" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="MuiBadge-badge MuiBadge-standard MuiBadge-anchorOriginTopRight MuiBadge-anchorOriginTopRightRectangular MuiBadge-overlapRectangular MuiBadge-colorPrimary css-a6nwfv" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">4</span></span></div><div class="MuiStack-root css-1pqda0y"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-label="Done" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary Mui-checked MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input aria-label="High priority" class="PrivateSwitchBase-input css-j8yymo" type="radio" checked="" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-nfs0xh" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked css-1kb1mni"><input role="switch" aria-label="Notify me" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-117jj87">Open task</a></div><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 40%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 40%;"></span></span><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pn9nr4" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Completed tasks"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-40%);"></span></span><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true">All</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Mine</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Done</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 90px;"></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-primary-contrastTextChannel:255 255 255;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-primary-contrastTextChannel:0 0 0;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.css-1pu77pb{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-atmome{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.css-117jj87{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-rex5qf{display:flex;flex-direction:column;width:100%;max-width:520px}.css-rex5qf>:not(style):not(style){margin:0}.css-rex5qf>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.css-1pqda0y{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-atmome.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-atmome{color-adjust:exact}}.css-atmome:hover{text-decoration:none}.css-atmome.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-atmome.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-atmome:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-iyssds{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.css-iyssds.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-iyssds{color-adjust:exact}}.css-iyssds:active{box-shadow:var(--mui-shadows-12)}.css-iyssds:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-iyssds:hover{background-color:var(--mui-palette-grey-300)}}.css-iyssds.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-iyssds:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-iyssds:hover{background-color:var(--mui-palette-primary-main)}}.css-iyssds.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-7kn0bj{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.css-7kn0bj.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-7kn0bj .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-7kn0bj .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-7kn0bj .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-7kn0bj .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-7kn0bj .MuiChip-avatar{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-dark)}.css-7kn0bj .MuiChip-deleteIcon{color:rgba(var(--mui-palette-primary-contrastTextChannel) / 0.7)}.css-7kn0bj .MuiChip-deleteIcon:hover,.css-7kn0bj .MuiChip-deleteIcon:active{color:var(--mui-palette-primary-contrastText)}.css-7kn0bj .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-7kn0bj .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-chz7cr{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.css-n3sr5g{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-action-active)}.css-a6nwfv{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;transition:transform 225ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}@media (forced-colors: active){.css-a6nwfv{border:1px solid ButtonBorder}}.css-a6nwfv.MuiBadge-invisible{transform:scale(0) translate(var(--Badge-translate))}.css-1glot3e{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-1glot3e.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1glot3e{color-adjust:exact}}.css-1glot3e:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-1glot3e.Mui-checked,.css-1glot3e.MuiCheckbox-indeterminate{color:var(--mui-palette-primary-main)}.css-1glot3e.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: none){.css-1glot3e:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-x3g7qp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-x3g7qp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-x3g7qp{color-adjust:exact}}.css-x3g7qp.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-x3g7qp:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-x3g7qp.Mui-checked{color:var(--mui-palette-primary-main)}@media (hover: none){.css-x3g7qp:hover{background-color:transparent}}.css-1qiat4j{position:relative;display:flex}.css-1nyspg7{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;transform:scale(1)}.css-nfs0xh{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms;transform:scale(1);transition:transform 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-117jj87:hover{text-decoration-color:inherit}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-1pn9nr4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}@media print{.css-1pn9nr4{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}</style>
```

```tsx:WhereItShows.tsx
import AddIcon from '@mui/icons-material/Add';
import MailIcon from '@mui/icons-material/Mail';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Radio from '@mui/material/Radio';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

export default function WhereItShows() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained">Save</Button>
        <Button variant="outlined">Cancel</Button>
        <Button>Details</Button>
        <Fab color="primary" size="small" aria-label="Add task">
          <AddIcon />
        </Fab>
        <Chip label="In progress" color="primary" />
        <Badge badgeContent={4} color="primary">
          <MailIcon color="action" />
        </Badge>
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        <Radio checked slotProps={{ input: { 'aria-label': 'High priority' } }} />
        <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />
        <Link href="#tasks">Open task</Link>
      </Stack>
      <Slider defaultValue={40} aria-label="Progress" />
      <LinearProgress variant="determinate" value={60} aria-label="Completed tasks" />
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" />
      </Tabs>
    </Stack>
  );
}
```

`color`のpropで色を選べる部品は、`palette`の中の色（`main`を持つもの）を順に読んで、色ごとのスタイルを作ります。v9.6.0でこの作り方をしている部品は、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FilledInput、FormLabel、Icon、IconButton、Input、LinearProgress、Link、OutlinedInput、PaginationItem、Radio、Slider、Switch、ToggleButton、Typographyです。これらの部品の`color`の既定値が`primary`のとき、`palette.primary`を変えると見た目が変わります。

`color`のpropに関係なく、いつも`palette.primary`を使う部品もあります。選択中のTabの文字とTabsの下線、選択中のMenuItemとListItemButtonの地、選択中のTableRowの地、選択中のBottomNavigationActionの文字、進行中と完了のStepIcon、MobileStepperの現在位置の点、`color="primary"`のListSubheaderです。

## `palette.primary.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#1976d2`（`blue[700]`）、ダークが`#90caf9`（`blue[200]`）です。

主な使われ方は次のとおりです。

- `variant="contained"`のButtonとFabの地の色
- `variant="outlined"`と`variant="text"`のButtonの文字の色。`outlined`の枠は、この色を半分の濃さにした色です
- 選択したCheckbox、Radioと、SwitchとSliderのつまみの色
- フォーカスしたTextFieldの枠とラベルの色
- Linkの文字の色
- 選択中のMenuItemやListItemButtonの地。この色に`palette.action.selectedOpacity`の濃さを掛けた色です

`sx`では`color: 'primary.main'`や`bgcolor: 'primary.main'`と書けます。

## `palette.primary.light`

`main`より明るい色です。既定値は、ライトが`#42a5f5`（`blue[400]`）、ダークが`#e3f2fd`（`blue[50]`）です。

部品のスタイルでは、ほとんど使われません。v9.6.0の部品のソースで各色の`light`を読むのはAlertだけです（CSSテーマ変数を使わないとき、`standard`の地と文字、`outlined`の枠と文字を`light`から計算します）。画面の中で`main`より弱く見せたい地や枠に、`sx`から使うための色と考えるとよいです。

## `palette.primary.dark`

`main`より暗い色です。既定値は、ライトが`#1565c0`（`blue[800]`）、ダークが`#42a5f5`（`blue[400]`）です。

`variant="contained"`のButtonにポインターを乗せたときの地の色が、この色です。`color="primary"`のChipの中に置いたAvatarの地にも使われます。

## `palette.primary.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`variant="contained"`のButton、`color="primary"`のChip、Fab、Badge、AppBarの文字とアイコンが、この色です。渡さなければ、`main`と白の文字のコントラスト比を計算して決まります。比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。

:::message
既定の`contrastThreshold`の`3`は、WCAG 2.1の大きい文字の基準です。通常の大きさの文字の基準は`4.5`なので、Buttonの文字（14px、太さ500）を基準に合わせたいときは、`contrastThreshold: 4.5`を指定します。
:::

## 3つの色と文字の色の関係

次の見本は、`light`、`main`、`dark`を地に、`contrastText`を文字に使った箱です。`sx`には`bgcolor: 'primary.light'`のように、キーをそのまま書けます。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-kb1ajn"><div class="MuiBox-root css-lr7f8z">primary.light</div><div class="MuiBox-root css-z7yfe3">primary.main</div><div class="MuiBox-root css-z3b4qu">primary.dark</div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-light:#42a5f5;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-light:#e3f2fd;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-lr7f8z{width:160px;padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-primary-light);color:var(--mui-palette-primary-contrastText)}.css-z7yfe3{width:160px;padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.css-z3b4qu{width:160px;padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-primary-dark);color:var(--mui-palette-primary-contrastText)}</style>
```

```tsx:Shades.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const SHADES = ['light', 'main', 'dark'] as const;

export default function Shades() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {SHADES.map((shade) => (
        <Box
          key={shade}
          sx={{
            width: 160,
            p: 2,
            borderRadius: 1,
            // 地の色に primary の3つの色を、文字の色に contrastText を使う
            bgcolor: `primary.${shade}`,
            color: 'primary.contrastText',
          }}
        >
          primary.{shade}
        </Box>
      ))}
    </Stack>
  );
}
```

## 変え方

`createTheme()`の`palette.primary`に、`main`だけを渡すのが基本です。`light`、`dark`、`contrastText`は`main`から計算されます。

- `light`は、`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色です
- `dark`は、`main`を`tonalOffset`の1.5倍（既定値では`0.3`）のぶん暗くした色です
- `contrastText`は、上の「`palette.primary.contrastText`」の決め方で決まります

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-e6zdh1"><div class="MuiStack-root css-rnsgl3"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1ccc7pj" role="button" style="text-align: center;">Save</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1pkvmpq" role="button" style="text-align: center;">Cancel</span><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1c693j"><input data-indeterminate="false" aria-label="Done" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="MuiStack-root css-kvb41a"><div class="MuiBox-root css-1vm3s8b">light: rgb(51, 135, 124)</div><div class="MuiBox-root css-1o66o9t">main: #00695c</div><div class="MuiBox-root css-1q9n3qd">dark: rgb(0, 73, 64)</div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1ccc7pj{--variant-outlinedColor:#00695c;--variant-outlinedBorder:rgba(0, 105, 92, 0.5);--variant-containedColor:#fff;--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1pkvmpq{--variant-outlinedColor:#00695c;--variant-outlinedBorder:rgba(0, 105, 92, 0.5);--variant-containedColor:#fff;--variant-containedBg:#00695c;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-e6zdh1{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff}.css-e6zdh1>:not(style):not(style){margin:0}.css-e6zdh1>:not(style)~:not(style){margin-top:16px}.css-rnsgl3{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.css-1ccc7pj.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ccc7pj{color-adjust:exact}}.css-1ccc7pj:hover{text-decoration:none}.css-1ccc7pj.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1ccc7pj:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1ccc7pj:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1ccc7pj:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1ccc7pj.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1ccc7pj.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1ccc7pj:hover{--variant-containedBg:rgb(0, 73, 64);--variant-textBg:rgba(0, 105, 92, 0.04);--variant-outlinedBorder:#00695c;--variant-outlinedBg:rgba(0, 105, 92, 0.04)}}.css-1pkvmpq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pkvmpq{color-adjust:exact}}.css-1pkvmpq:hover{text-decoration:none}.css-1pkvmpq.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1pkvmpq.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1pkvmpq:hover{--variant-containedBg:rgb(0, 73, 64);--variant-textBg:rgba(0, 105, 92, 0.04);--variant-outlinedBorder:#00695c;--variant-outlinedBg:rgba(0, 105, 92, 0.04)}}.css-1c693j{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0, 0, 0, 0.6)}.css-1c693j.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1c693j{color-adjust:exact}}.css-1c693j:hover{background-color:rgba(0, 105, 92, 0.04)}.css-1c693j.Mui-checked,.css-1c693j.MuiCheckbox-indeterminate{color:#00695c}.css-1c693j.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: none){.css-1c693j:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-kvb41a{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap}.css-1vm3s8b{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;background-color:rgb(51, 135, 124);color:#fff}.css-1o66o9t{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;background-color:#00695c;color:#fff}.css-1q9n3qd{padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-radius:4px;background-color:rgb(0, 73, 64);color:#fff}</style>
```

```tsx:CustomPrimary.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// main だけを渡す。light・dark・contrastText は、main から計算される
const theme = createTheme({
  palette: {
    primary: { main: '#00695c' },
  },
});

const SHADES = ['light', 'main', 'dark'] as const;

export default function CustomPrimary() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
        </Stack>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {SHADES.map((shade) => (
            <Box
              key={shade}
              sx={{ px: 2, py: 1, borderRadius: 1, bgcolor: `primary.${shade}`, color: 'primary.contrastText' }}
            >
              {shade}: {theme.palette.primary[shade]}
            </Box>
          ))}
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```

計算された色が合わないときは、`light`、`dark`、`contrastText`も自分で渡します。渡したキーは計算されません。

```ts
const theme = createTheme({
  palette: {
    primary: {
      main: '#00695c',
      light: '#4db6ac',
      dark: '#004d40',
      contrastText: '#fff',
    },
  },
});
```

MUIの色のオブジェクト（`@mui/material/colors`）を、そのまま渡すこともできます。このとき、`main`には`500`、`light`には`300`、`dark`には`700`の色が使われます。

```ts
import { teal } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: teal,
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.primary.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`25 118 210`です。`rgba(var(--mui-palette-primary-mainChannel) / 0.5)`のように書くと、`main`を半分の濃さにした色になります。

### `palette.primary.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`66 165 245`です。

### `palette.primary.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`21 101 192`です。

### `palette.primary.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

:::message
v9では、半透明の色を作るには`theme.alpha()`を使うのが簡単です。`theme.alpha((theme.vars || theme).palette.primary.main, 0.5)`と書くと、CSSテーマ変数の有無にかかわらず同じ色になります。
:::

## 型

`palette.primary`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`だけが必須です。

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
