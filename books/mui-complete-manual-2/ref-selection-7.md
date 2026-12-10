---
title: "部品：Checkbox・Radio Group・Switch（7/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは7章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Switch](https://mui.com/material-ui/react-switch/)
- [Checkbox API](https://mui.com/material-ui/api/checkbox/)
- [FormControlLabel API](https://mui.com/material-ui/api/form-control-label/)
- [FormGroup API](https://mui.com/material-ui/api/form-group/)
- [FormLabel API](https://mui.com/material-ui/api/form-label/)
- [Radio API](https://mui.com/material-ui/api/radio/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「CustomizedSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiFormGroup-root css-1ytbthu"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-1t4tjv8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">MUI switch</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-wlky12"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Android 12</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-1svph9z"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">iOS style</span></label><div class="MuiStack-root css-l8fxe2"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Off</p><span class="MuiSwitch-root MuiSwitch-sizeMedium css-l1q1s3"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked css-1kb1mni"><input role="switch" aria-label="ant design" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">On</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ytbthu{display:flex;flex-direction:column;flex-wrap:wrap}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1t4tjv8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;width:62px;height:34px;padding:7px;margin:var(--mui-spacing)}@media print{.css-1t4tjv8{color-adjust:exact}}.css-1t4tjv8 .MuiSwitch-switchBase{margin:1px;padding:0;transform:translateX(6px)}.css-1t4tjv8 .MuiSwitch-switchBase.Mui-checked{color:#fff;transform:translateX(22px)}.css-1t4tjv8 .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb:before{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="%23fff" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')}.css-1t4tjv8 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{opacity:1;background-color:#aab4be}*:where([data-theme="dark"]) .css-1t4tjv8 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#8796A5}.css-1t4tjv8 .MuiSwitch-thumb{background-color:#001e3c;width:32px;height:32px}.css-1t4tjv8 .MuiSwitch-thumb::before{content:'';position:absolute;width:100%;height:100%;left:0;top:0;background-repeat:no-repeat;background-position:center;background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="%23fff" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')}*:where([data-theme="dark"]) .css-1t4tjv8 .MuiSwitch-thumb{background-color:#003892}.css-1t4tjv8 .MuiSwitch-track{opacity:1;background-color:#aab4be;border-radius:10px}*:where([data-theme="dark"]) .css-1t4tjv8 .MuiSwitch-track{background-color:#8796A5}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-wlky12{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;padding:8px}@media print{.css-wlky12{color-adjust:exact}}.css-wlky12 .MuiSwitch-track{border-radius:11px}.css-wlky12 .MuiSwitch-track::before,.css-wlky12 .MuiSwitch-track::after{content:"";position:absolute;top:50%;transform:translateY(-50%);width:16px;height:16px}.css-wlky12 .MuiSwitch-track::before{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="%23fff" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>');left:12px}.css-wlky12 .MuiSwitch-track::after{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="%23fff" d="M19,13H5V11H19V13Z" /></svg>');right:12px}.css-wlky12 .MuiSwitch-thumb{box-shadow:none;width:16px;height:16px;margin:2px}.css-1svph9z{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;width:42px;height:26px;padding:0;margin:var(--mui-spacing)}@media print{.css-1svph9z{color-adjust:exact}}.css-1svph9z .MuiSwitch-switchBase{padding:0;margin:2px;transition-duration:300ms}.css-1svph9z .MuiSwitch-switchBase.Mui-checked{transform:translateX(16px);color:#fff}.css-1svph9z .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#65C466;opacity:1;border:0}*:where([data-theme="dark"]) .css-1svph9z .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#2ECA45}.css-1svph9z .MuiSwitch-switchBase.Mui-checked.Mui-disabled+.MuiSwitch-track{opacity:0.5}.css-1svph9z .MuiSwitch-switchBase.Mui-focusVisible .MuiSwitch-thumb{color:#33cf4d;border:6px solid #fff}.css-1svph9z .MuiSwitch-switchBase.Mui-disabled .MuiSwitch-thumb{color:#f5f5f5}*:where([data-theme="dark"]) .css-1svph9z .MuiSwitch-switchBase.Mui-disabled .MuiSwitch-thumb{color:#757575}.css-1svph9z .MuiSwitch-switchBase.Mui-disabled+.MuiSwitch-track{opacity:0.7}*:where([data-theme="dark"]) .css-1svph9z .MuiSwitch-switchBase.Mui-disabled+.MuiSwitch-track{opacity:0.3}.css-1svph9z .MuiSwitch-thumb{box-sizing:border-box;width:22px;height:22px}.css-1svph9z .MuiSwitch-track{border-radius:13px;background-color:#E9E9EA;opacity:1;transition:background-color 500ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}*:where([data-theme="dark"]) .css-1svph9z .MuiSwitch-track{background-color:#39393D}.css-l8fxe2{display:flex;flex-direction:row;align-items:center}.css-l8fxe2>:not(style):not(style){margin:0}.css-l8fxe2>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-l1q1s3{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;width:28px;height:16px;padding:0;display:flex}@media print{.css-l1q1s3{color-adjust:exact}}.css-l1q1s3:active .MuiSwitch-thumb{width:15px}.css-l1q1s3:active .MuiSwitch-switchBase.Mui-checked{transform:translateX(9px)}.css-l1q1s3 .MuiSwitch-switchBase{padding:2px}.css-l1q1s3 .MuiSwitch-switchBase.Mui-checked{transform:translateX(12px);color:#fff}.css-l1q1s3 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{opacity:1;background-color:#1890ff}*:where([data-theme="dark"]) .css-l1q1s3 .MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track{background-color:#177ddc}.css-l1q1s3 .MuiSwitch-thumb{box-shadow:0 2px 4px 0 rgb(0 35 11 / 20%);width:12px;height:12px;border-radius:6px;transition:width 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-l1q1s3 .MuiSwitch-track{border-radius:8px;opacity:1;background-color:rgba(0,0,0,.25);box-sizing:border-box}*:where([data-theme="dark"]) .css-l1q1s3 .MuiSwitch-track{background-color:rgba(255,255,255,.35)}</style>
```

コードは230行あるので載せていません。[CustomizedSwitches.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/switches/CustomizedSwitches.tsx)

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/switch)を見られます。

## ラベルの配置（Label placement）

ラベルの配置を変えられます。

デモ「FormControlLabelPosition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label-placement)）

```html-embed
<div class="mui-demo"><fieldset class="MuiFormControl-root css-1qk38wv"><legend class="MuiFormLabel-root MuiFormLabel-colorPrimary css-13w9xl0">Label placement</legend><div class="MuiFormGroup-root MuiFormGroup-row css-bhi5xm" aria-label="position"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementBottom css-1pq33jc"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Bottom</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">End</span></label></div></fieldset></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-13w9xl0{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.css-13w9xl0.Mui-focused{color:var(--mui-palette-primary-main)}.css-13w9xl0.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-13w9xl0.Mui-error{color:var(--mui-palette-error-main)}.css-bhi5xm{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.css-1pq33jc{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px;flex-direction:column;margin-left:16px}.css-1pq33jc.Mui-disabled{cursor:default}.css-1pq33jc .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

```tsx:FormControlLabelPosition.tsx
import Switch from '@mui/material/Switch';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPosition() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Label placement</FormLabel>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Switch color="primary" />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Switch color="primary" />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}
```

## 使いどころ（When to use）

- [CheckboxとSwitchの使い分け](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

- フォームのすべての操作には、ラベルが要ります。ラジオボタン、チェックボックス、スイッチも含みます。多くの場合、ラベルは`<label>`の要素（[FormControlLabel](#formcontrollabel-api)）で付けます。
- ラベルを使えない場合は、入力のコンポーネントに直接属性を足す必要があります。その場合は、`slotProps.input`のpropを通して、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を渡せます。

```jsx
<Switch value="checkedA" slotProps={{ input: { 'aria-label': 'Switch A' } }} />
```

# APIリファレンス

## Checkbox API

ReactのCheckboxコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Transfer List](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-lists-5#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B9%E3%83%95%E3%82%A1%E3%83%BC%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88transfer-list%EF%BC%89)

### インポート（Import）
```jsx
import Checkbox from '@mui/material/Checkbox';
// or
import { Checkbox } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <CheckBoxIcon /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <CheckBoxOutlineBlankIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| indeterminate | bool | false | trueの場合、コンポーネントを不確定の状態で表示します。ネイティブのinput要素をindeterminateにし、inputにdata-indeterminate属性も付けます。 |
| indeterminateIcon | node | <IndeterminateCheckBoxIcon /> | コンポーネントが不確定（indeterminate）のときに表示するアイコンです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたチェックボックスのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Checkboxでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiCheckbox`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCheckbox-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-indeterminate | indeterminate | indeterminate={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Checkbox/Checkbox.js)を見ることを検討してください。

## FormControlLabel API

ReactのFormControlLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Radio Group](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection-2#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)
- [Switch](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection-5#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormControlLabel from '@mui/material/FormControlLabel';
// or
import { FormControlLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`Radio`、`Switch`、`Checkbox`コンポーネントをそのまま置き換えられるものです。追加のラベルを表示したいときにこのコンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| control\* | element | \- | コントロールの要素です。たとえばRadio、Switch、Checkboxです。 |
| checked | bool | \- | trueの場合、コンポーネントを選ばれた状態で表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| disabled | bool | \- | trueの場合、コントロールを無効にします。 |
| disableTypography | bool | \- | trueの場合、ラベルを渡されたとおりにレンダーし、タイポグラフィのノードを追加しません。 |
| label | node | \- | 囲みのlabel要素の中で使う文字列または要素です。 |
| labelPlacement | 'bottom'\| 'end'\| 'start'\| 'top' | 'end' | ラベルの位置です。 |
| name | string | \- | コントロールの名前です。コントロールが自身の名前を設定しないときに使われます。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | \- | trueの場合、ラベルはinputが必須であることを示します。 |
| slotProps | { typography?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { typography?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormControlLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| typography |  | Typography | ラベルを描画するコンポーネントです。disableTypographyがtrueの場合は使われません。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormControlLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormControlLabel-label | label | ラベルのTypographyコンポーネントに適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementBottom | labelPlacementBottom | labelPlacement="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementEnd | labelPlacementEnd | labelPlacement="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementStart | labelPlacementStart | labelPlacement="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementTop | labelPlacementTop | labelPlacement="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormControlLabel/FormControlLabel.js)を見ることを検討してください。

## FormGroup API

ReactのFormGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Switch](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection-5#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormGroup from '@mui/material/FormGroup';
// or
import { FormGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`FormGroup`は、`Checkbox`や`Switch`のようなコントロールを包みます。詰めた横並びのレイアウトにします。`Radio`には、このコンポーネントではなく`RadioGroup`コンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| row | bool | false | 要素のまとまりを詰めた1行で表示します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFormGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormGroup/FormGroup.js)を見ることを検討してください。

## FormLabel API

ReactのFormLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Number Field](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-select-5#%E6%95%B0%E5%80%A4%E3%81%AE%E5%85%A5%E5%8A%9B%E6%AC%84%EF%BC%88number-field%EF%BC%89)
- [Radio Group](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection-2#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)
- [Switch](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection-5#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormLabel from '@mui/material/FormLabel';
// or
import { FormLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| color | 'error'\| 'info'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | trueの場合、ラベルを無効の状態で表示します。 |
| error | bool | trueの場合、ラベルをエラーの状態で表示します。 |
| filled | bool | trueの場合、ラベルにfilledのclassesのキーを使います。 |
| focused | bool | trueの場合、このラベルの入力欄がフォーカスされています（FormGroupのコンポーネントで使います）。 |
| required | bool | trueの場合、ラベルはinputが必須であることを示します。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormLabel-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormLabel-filled | filled | filled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormLabel/FormLabel.js)を見ることを検討してください。

## Radio API

ReactのRadioコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Radio Group](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-selection-2#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)

### インポート（Import）
```jsx
import Radio from '@mui/material/Radio';
// or
import { Radio } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <RadioButtonIcon checked /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <RadioButtonIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。event.target.checked（boolean）にアクセスすると、新しいチェックの状態を取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたラジオのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Radioでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiRadio`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRadio-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiRadio-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRadio-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRadio-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Radio/Radio.js)を見ることを検討してください。
