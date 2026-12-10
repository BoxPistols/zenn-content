---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（5/12）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので12章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button](https://mui.com/material-ui/react-button/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「LoadingButtonsTransition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#loading-2)）

```html-embed
<div class="mui-demo"><div><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-189p3dr"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked Mui-checked css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Loading</span></label><div class="MuiBox-root css-1egzla3"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary MuiButton-loadingPositionCenter css-e4lqnp" id="_r_1_" role="button" style="text-align: center; margin: 8px;"><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-11vlmox"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_1_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Disabled</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary MuiButton-loadingPositionCenter css-e4lqnp" id="_r_2_" role="button" style="text-align: center; margin: 8px;"><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-11vlmox">Loading…</span></span>Fetch data</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-contained MuiButton-sizeSmall MuiButton-colorPrimary MuiButton-loadingPositionEnd css-s93fdl" id="_r_3_" role="button" style="text-align: center; margin: 8px;">Send<span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-1umqdz5"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_3_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span><span class="MuiButton-icon MuiButton-endIcon css-1jmootq"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"></path></svg></span></span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-contained MuiButton-sizeSmall MuiButton-colorSecondary MuiButton-loadingPositionStart css-1n9r9qp" id="_r_4_" role="button" style="text-align: center; margin: 8px;"><span class="MuiButton-icon MuiButton-startIcon css-zqrjdj"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-1wsabob"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_4_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Save</span></div><div class="MuiBox-root css-1egzla3"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-loadingPositionCenter css-1kerjst" id="_r_5_" role="button" style="text-align: center; margin: 8px;"><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-11vlmox"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_5_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Disabled</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-loadingPositionCenter css-1kerjst" id="_r_6_" role="button" style="text-align: center; margin: 8px;"><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-11vlmox">Loading…</span></span>Fetch data</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-loadingPositionEnd css-1pu77pb" id="_r_7_" role="button" style="text-align: center; margin: 8px;">Send<span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-1ac05qf"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_7_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span><span class="MuiButton-icon MuiButton-endIcon css-44cguf"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"></path></svg></span></span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-loading MuiButton-contained MuiButton-sizeMedium MuiButton-colorSecondary MuiButton-loadingPositionStart css-15u3iw3" id="_r_8_" role="button" style="text-align: center; margin: 8px;"><span class="MuiButton-icon MuiButton-startIcon css-1cbggzd"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-jtz20s"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_8_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Save</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-dark:#7b1fa2;--mui-palette-secondary-contrastText:#fff;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-dark:#ab47bc;--mui-palette-secondary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.css-e4lqnp{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1)}.css-s93fdl{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.css-1n9r9qp{--variant-outlinedColor:var(--mui-palette-secondary-main);--variant-outlinedBorder:rgba(var(--mui-palette-secondary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-secondary-contrastText);--variant-containedBg:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.css-1kerjst{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1)}.css-1pu77pb{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-15u3iw3{--variant-outlinedColor:var(--mui-palette-secondary-main);--variant-outlinedBorder:rgba(var(--mui-palette-secondary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-secondary-contrastText);--variant-containedBg:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-189p3dr{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px;display:block}.css-189p3dr.Mui-disabled{cursor:default}.css-189p3dr .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1egzla3>button{margin:var(--mui-spacing)}.css-e4lqnp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-e4lqnp{color-adjust:exact}}.css-e4lqnp:hover{text-decoration:none}.css-e4lqnp.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-e4lqnp.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-e4lqnp:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-e4lqnp.MuiButton-loading{color:transparent}.css-11vlmox{display:none;position:absolute;visibility:visible;display:flex;left:50%;transform:translate(-50%);color:var(--mui-palette-action-disabled)}.css-1ydh0tu{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}.css-4ejps8{display:block}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}.css-s93fdl.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-s93fdl{color-adjust:exact}}.css-s93fdl:hover{text-decoration:none}.css-s93fdl.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-s93fdl:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-s93fdl:hover{box-shadow:var(--mui-shadows-2)}}.css-s93fdl:active{box-shadow:var(--mui-shadows-8)}.css-s93fdl.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-s93fdl.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-s93fdl:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1umqdz5{display:none;position:absolute;visibility:visible;display:flex;right:14px;right:10px}.css-1jmootq{display:inherit;margin-right:-4px;margin-left:8px;margin-right:-2px;transition:opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0}.css-1jmootq>*:nth-of-type(1){font-size:18px}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1n9r9qp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1n9r9qp{color-adjust:exact}}.css-1n9r9qp:hover{text-decoration:none}.css-1n9r9qp.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1n9r9qp:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1n9r9qp:hover{box-shadow:var(--mui-shadows-2)}}.css-1n9r9qp:active{box-shadow:var(--mui-shadows-8)}.css-1n9r9qp.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1n9r9qp.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1n9r9qp:hover{--variant-containedBg:var(--mui-palette-secondary-dark);--variant-textBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-secondary-main);--variant-outlinedBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-zqrjdj{display:inherit;align-items:center;margin-right:8px;margin-left:-4px;margin-left:-2px;transition:opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0}.css-zqrjdj::before{content:"\200b";width:0;overflow:hidden}.css-zqrjdj>*:nth-of-type(1){font-size:18px}.css-1wsabob{display:none;position:absolute;visibility:visible;display:flex;left:14px;left:10px}.css-1kerjst.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kerjst{color-adjust:exact}}.css-1kerjst:hover{text-decoration:none}.css-1kerjst.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1kerjst.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1kerjst:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1kerjst.MuiButton-loading{color:transparent}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1ac05qf{display:none;position:absolute;visibility:visible;display:flex;right:14px}.css-44cguf{display:inherit;margin-right:-4px;margin-left:8px;transition:opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0}.css-44cguf>*:nth-of-type(1){font-size:20px}.css-15u3iw3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-15u3iw3{color-adjust:exact}}.css-15u3iw3:hover{text-decoration:none}.css-15u3iw3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-15u3iw3:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-15u3iw3:hover{box-shadow:var(--mui-shadows-2)}}.css-15u3iw3:active{box-shadow:var(--mui-shadows-8)}.css-15u3iw3.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-15u3iw3.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-15u3iw3:hover{--variant-containedBg:var(--mui-palette-secondary-dark);--variant-textBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-secondary-main);--variant-outlinedBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1cbggzd{display:inherit;align-items:center;margin-right:8px;margin-left:-4px;transition:opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0}.css-1cbggzd::before{content:"\200b";width:0;overflow:hidden}.css-1cbggzd>*:nth-of-type(1){font-size:20px}.css-jtz20s{display:none;position:absolute;visibility:visible;display:flex;left:14px}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

:::details LoadingButtonsTransition.tsx（コード、104行）
```tsx:LoadingButtonsTransition.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';

export default function LoadingButtonsTransition() {
  const [loading, setLoading] = React.useState(true);
  function handleClick() {
    setLoading(true);
  }

  return (
    <div>
      <FormControlLabel
        sx={{ display: 'block' }}
        control={
          <Switch
            checked={loading}
            onChange={() => setLoading(!loading)}
            name="loading"
            color="primary"
          />
        }
        label="Loading"
      />
      <Box sx={{ '& > button': { m: 1 } }}>
        <Button
          size="small"
          onClick={handleClick}
          loading={loading}
          variant="outlined"
          disabled
        >
          Disabled
        </Button>
        <Button
          size="small"
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </Button>
        <Button
          size="small"
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </Button>
        <Button
          size="small"
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </Box>
      <Box sx={{ '& > button': { m: 1 } }}>
        <Button onClick={handleClick} loading={loading} variant="outlined" disabled>
          Disabled
        </Button>
        <Button
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </Button>
        <Button
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </Button>
        <Button
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </Box>
    </div>
  );
}
```
:::

:::message alert
`loading` propに`boolean`を設定すると、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中の表示のラッパーが常にDOMに置かれます。

`loading`の値は、常に`null`か`boolean`にしてください。次の書き方はGoogle翻訳によるクラッシュを起こすことがあるため、勧めません。

```jsx
<Button {...(isFetching && { loading: true })}> // ❌ Don't do this
```

:::

## ネイティブでないボタンをレンダーする（Rendering non-native buttons）

`<div>`のような操作できない要素をレンダーするReactコンポーネントを[`component`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E3%81%BB%E3%81%8B%E3%81%AEreact%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%E3%82%92%E6%B8%A1%E3%81%99%EF%BC%88passing-other-react-components%EF%BC%89) propに渡すとき、`nativeButton` propを使うと、ボタンをキーボードで操作できるままにできます。

```jsx
const CustomButton = React.forwardRef(function CustomButton(props, ref) {
  return <div ref={ref} {...props} />;
})

<Button component={CustomButton} nativeButton={false}>
  OK
</Button>
```

:::message
【この本の注釈】補足：`nativeButton`は、`component`や`slots`に渡したReactコンポーネントがネイティブの`<button>`要素をレンダーするかどうかを、MUIに伝えるpropです。`component`に文字列のタグ名を渡したときは、それが`'button'`かどうかでMUIが判断します（根拠：MUI v9.6.0のButtonBaseの型と実装）。
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

デモ「CustomizedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1famw5q" role="button" style="text-align: center;">Custom CSS</span><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-14ten1l" role="button" style="text-align: center;">Bootstrap</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1famw5q{--variant-containedColor:var(--mui-palette-primary-contrastText);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);box-shadow:var(--mui-shadows-2);color:rgb(255,255,255);background-color:rgb(156,39,176)}.css-14ten1l{--variant-containedColor:var(--mui-palette-primary-contrastText);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;letter-spacing:0.02857em;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);box-shadow:none;text-transform:none;font-size:16px;padding:6px 12px;border:1px solid rgb(0,99,204);line-height:1.5;background-color:rgb(0,99,204);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1famw5q.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1famw5q{color-adjust:exact}}.css-1famw5q:hover{text-decoration:none}.css-1famw5q.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1famw5q:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1famw5q:hover{box-shadow:var(--mui-shadows-2)}}.css-1famw5q:active{box-shadow:var(--mui-shadows-8)}.css-1famw5q.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1famw5q.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1famw5q:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1famw5q:hover{background-color:#7b1fa2}.css-14ten1l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-14ten1l{color-adjust:exact}}.css-14ten1l:hover{text-decoration:none}.css-14ten1l.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-14ten1l:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-14ten1l:hover{box-shadow:var(--mui-shadows-2)}}.css-14ten1l:active{box-shadow:var(--mui-shadows-8)}.css-14ten1l.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-14ten1l.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-14ten1l:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-14ten1l:hover{background-color:#0069d9;border-color:#0062cc;box-shadow:none}.css-14ten1l:active{box-shadow:none;background-color:#0062cc;border-color:#005cbf}.css-14ten1l:focus{box-shadow:0 0 0 0.2rem rgba(0,123,255,.5)}</style>
```

```tsx
<ColorButton variant="contained">Custom CSS</ColorButton>
<BootstrapButton variant="contained" disableRipple>
  Bootstrap
</BootstrapButton>
```

:::details CustomizedButtons.tsx（コードの全体、60行）
```tsx:CustomizedButtons.tsx
import { styled } from '@mui/material/styles';
import type { ButtonProps } from '@mui/material/Button';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { purple } from '@mui/material/colors';

const BootstrapButton = styled(Button)({
  boxShadow: 'none',
  textTransform: 'none',
  fontSize: 16,
  padding: '6px 12px',
  border: '1px solid',
  lineHeight: 1.5,
  backgroundColor: '#0063cc',
  borderColor: '#0063cc',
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
    backgroundColor: '#0069d9',
    borderColor: '#0062cc',
    boxShadow: 'none',
  },
  '&:active': {
    boxShadow: 'none',
    backgroundColor: '#0062cc',
    borderColor: '#005cbf',
  },
  '&:focus': {
    boxShadow: '0 0 0 0.2rem rgba(0,123,255,.5)',
  },
});

const ColorButton = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(purple[500]),
  backgroundColor: purple[500],
  '&:hover': {
    backgroundColor: purple[700],
  },
}));

export default function CustomizedButtons() {
  return (
    <Stack spacing={2} direction="row">
      <ColorButton variant="contained">Custom CSS</ColorButton>
      <BootstrapButton variant="contained" disableRipple>
        Bootstrap
      </BootstrapButton>
    </Stack>
  );
}
```
:::

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/button)を見てください。
