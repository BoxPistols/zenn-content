---
title: "部品：Text Field・Textarea Autosize（10/14）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので14章に分けています（これは10章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ColorTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#color)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1mpjt4o" novalidate=""><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorSecondary Mui-focused MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1iny7rj" data-shrink="true" for="_r_1_" id="_r_1_-label">Outlined secondary</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorSecondary Mui-focused MuiInputBase-formControl css-svdrz7"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Outlined secondary</span></legend></fieldset></div></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled MuiFormLabel-colorSuccess Mui-focused MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled css-phqxqs" data-shrink="true" for="_r_2_" id="_r_2_-label">Filled success</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiInputBase-colorSuccess Mui-focused MuiInputBase-formControl css-133zv89"><span aria-invalid="false" id="_r_2_" class="MuiInputBase-input MuiFilledInput-input css-19v6m" style="overflow: hidden; white-space: nowrap;"></span></div></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorWarning Mui-focused MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-1aw5ixe" data-shrink="true" for="_r_3_" id="_r_3_-label">Standard warning</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorWarning Mui-focused MuiInputBase-formControl css-i9oir9"><span aria-invalid="false" id="_r_3_" class="MuiInputBase-input MuiInput-input css-1t28bpd" style="overflow: hidden; white-space: nowrap;"></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-secondary-main:#9c27b0;--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-FilledInput-bg:rgba(0, 0, 0, 0.06);--mui-palette-FilledInput-hoverBg:rgba(0, 0, 0, 0.09);--mui-palette-FilledInput-disabledBg:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-secondary-main:#ce93d8;--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-FilledInput-bg:rgba(255, 255, 255, 0.09);--mui-palette-FilledInput-hoverBg:rgba(255, 255, 255, 0.13);--mui-palette-FilledInput-disabledBg:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1mpjt4o>:not(style){margin:var(--mui-spacing);width:25ch}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1iny7rj{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1iny7rj.Mui-focused{color:var(--mui-palette-secondary-main)}.css-1iny7rj.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1iny7rj.Mui-error{color:var(--mui-palette-error-main)}.css-svdrz7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-svdrz7.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-svdrz7:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-svdrz7:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-svdrz7.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-svdrz7.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-secondary-main)}.css-svdrz7.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-svdrz7.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-phqxqs{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(12px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;transform:translate(12px, 7px) scale(0.75);max-width:calc(133% - 24px)}.css-phqxqs.Mui-focused{color:var(--mui-palette-success-main)}.css-phqxqs.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-phqxqs.Mui-error{color:var(--mui-palette-error-main)}.css-133zv89{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-133zv89.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-133zv89:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-133zv89:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-133zv89.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-133zv89.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-133zv89::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-133zv89.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-133zv89.Mui-error::before,.css-133zv89.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-133zv89::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-133zv89:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid var(--mui-palette-text-primary)}.css-133zv89.Mui-disabled:before{border-bottom-style:dotted}.css-133zv89::after{border-bottom:2px solid var(--mui-palette-success-main)}.css-19v6m{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.css-19v6m::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-19v6m:focus{outline:0}.css-19v6m:invalid{box-shadow:none}.css-19v6m::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-19v6m::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-19v6m:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-19v6m.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-19v6m:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-19v6m:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-19v6m:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1aw5ixe{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-1aw5ixe.Mui-focused{color:var(--mui-palette-warning-main)}.css-1aw5ixe.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1aw5ixe.Mui-error{color:var(--mui-palette-error-main)}.css-i9oir9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative}.css-i9oir9.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-i9oir9,.MuiInputLabel-root+.css-i9oir9{margin-top:16px}.css-i9oir9::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-i9oir9.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-i9oir9.Mui-error::before,.css-i9oir9.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-i9oir9::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-i9oir9:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-i9oir9:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-i9oir9.Mui-disabled:before{border-bottom-style:dotted}.css-i9oir9::after{border-bottom:2px solid var(--mui-palette-warning-main)}.css-1t28bpd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1t28bpd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1t28bpd:focus{outline:0}.css-1t28bpd:invalid{box-shadow:none}.css-1t28bpd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1t28bpd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1t28bpd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<TextField label="Outlined secondary" color="secondary" focused />
<TextField label="Filled success" variant="filled" color="success" focused />
<TextField
  label="Standard warning"
  variant="standard"
  color="warning"
  focused
/>
```

:::details ColorTextFields.tsx（コードの全体、22行）
```tsx:ColorTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function ColorTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField label="Outlined secondary" color="secondary" focused />
      <TextField label="Filled success" variant="filled" color="success" focused />
      <TextField
        label="Standard warning"
        variant="standard"
        color="warning"
        focused
      />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例をいくつか示します。カスタマイズについては、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)で詳しく説明しています。

### styled APIを使う（Using the styled API）

デモ「CustomizedInputsStyled」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-styled-api)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-3ipsva" novalidate=""><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-wv4kyk" data-shrink="true" for="_r_1_-input">Bootstrap</label><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiInputBase-formControl css-b87wkz"><span aria-invalid="false" id="_r_1_-input" class="MuiInputBase-input css-ea2zjm" style="overflow: hidden; white-space: nowrap; width: 175px; max-width: 100%;">react-bootstrap</span></div></div><div class="MuiFormControl-root MuiTextField-root css-1khu3oi" style="margin-top: 11px;"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled css-17avigf" data-shrink="true" for="_r_2_-input" id="_r_2_-input-label">Reddit</label><div class="MuiInputBase-root MuiFilledInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-5pi75b"><span aria-invalid="false" id="_r_2_-input" class="MuiInputBase-input MuiFilledInput-input css-19v6m" style="overflow: hidden; white-space: nowrap;">react-reddit</span></div></div><div class="MuiFormControl-root MuiTextField-root css-4x8fj2"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_3_-input" id="_r_3_-input-label">Custom CSS</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="_r_3_-input" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Custom CSS</span></legend></fieldset></div></div><div class="MuiFormControl-root MuiTextField-root css-15atc77"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled Mui-required MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="_r_4_-input" id="_r_4_-input-label">CSS validation style<span aria-hidden="true" class="MuiFormLabel-asterisk MuiInputLabel-asterisk css-deh46a"> *</span></label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="_r_4_-input" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;">Success</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>CSS validation style *</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-FilledInput-bg:rgba(0, 0, 0, 0.06);--mui-palette-FilledInput-hoverBg:rgba(0, 0, 0, 0.09);--mui-palette-FilledInput-disabledBg:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-FilledInput-bg:rgba(255, 255, 255, 0.09);--mui-palette-FilledInput-hoverBg:rgba(255, 255, 255, 0.13);--mui-palette-FilledInput-disabledBg:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-3ipsva{display:grid;gap:calc(2 * var(--mui-spacing))}@media (min-width:600px){.css-3ipsva{grid-template-columns:1fr 1fr}}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-wv4kyk{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-wv4kyk.Mui-focused{color:var(--mui-palette-primary-main)}.css-wv4kyk.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-wv4kyk.Mui-error{color:var(--mui-palette-error-main)}.css-b87wkz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center}.css-b87wkz.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-b87wkz{margin-top:calc(3 * var(--mui-spacing))}.css-b87wkz .MuiInputBase-input{border-radius:4px;position:relative;background-color:#F3F6F9;border:1px solid;border-color:#E0E3E7;font-size:16px;width:auto;padding:10px 12px;transition:border-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}.css-b87wkz .MuiInputBase-input:focus{box-shadow:rgba(25, 118, 210, 0.25) 0 0 0 0.2rem;border-color:#1976d2}*:where([data-theme="dark"]) .css-b87wkz .MuiInputBase-input{background-color:#1A2027;border-color:#2D3843}.css-ea2zjm{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-ea2zjm::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-ea2zjm:focus{outline:0}.css-ea2zjm:invalid{box-shadow:none}.css-ea2zjm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-ea2zjm::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-ea2zjm:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-ea2zjm.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-ea2zjm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1khu3oi{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1khu3oi .MuiFilledInput-root{overflow:hidden;border-radius:4px;border:1px solid;background-color:#F3F6F9;border-color:#E0E3E7;transition:border-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1khu3oi .MuiFilledInput-root:hover{background-color:transparent}.css-1khu3oi .MuiFilledInput-root.Mui-focused{background-color:transparent;box-shadow:rgba(25, 118, 210, 0.25) 0 0 0 2px;border-color:#1976d2}*:where([data-theme="dark"]) .css-1khu3oi .MuiFilledInput-root{background-color:#1A2027;border-color:#2D3843}.css-17avigf{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(12px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;transform:translate(12px, 7px) scale(0.75);max-width:calc(133% - 24px)}.css-17avigf.Mui-focused{color:var(--mui-palette-primary-main)}.css-17avigf.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-17avigf.Mui-error{color:var(--mui-palette-error-main)}.css-5pi75b{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-5pi75b.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-5pi75b:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-5pi75b:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-5pi75b.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-5pi75b.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-19v6m{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.css-19v6m::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-19v6m:focus{outline:0}.css-19v6m:invalid{box-shadow:none}.css-19v6m::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-19v6m::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-19v6m:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-19v6m.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-19v6m:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-19v6m:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-19v6m:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-4x8fj2{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-4x8fj2 label.Mui-focused{color:#A0AAB4}.css-4x8fj2 .MuiInput-underline:after{border-bottom-color:#B2BAC2}.css-4x8fj2 .MuiOutlinedInput-root fieldset{border-color:#E0E3E7}.css-4x8fj2 .MuiOutlinedInput-root:hover fieldset{border-color:#B2BAC2}.css-4x8fj2 .MuiOutlinedInput-root.Mui-focused fieldset{border-color:#6F7E8C}*:where([data-theme="dark"]) .css-4x8fj2 label.Mui-focused{color:#E0E3E7}*:where([data-theme="dark"]) .css-4x8fj2 .MuiOutlinedInput-root fieldset{border-color:#6F7E8C}*:where([data-theme="dark"]) .css-4x8fj2 .MuiOutlinedInput-root.Mui-focused fieldset{border-color:#E0E3E7}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-15atc77{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-15atc77 input:valid+fieldset{border-color:var(--mui-palette-divider);border-width:1px}.css-15atc77 input:invalid+fieldset{border-color:var(--mui-palette-error-main);border-width:1px}.css-15atc77 input:valid:focus+fieldset{border-left-width:4px;padding:4px!important}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-deh46a.Mui-error{color:var(--mui-palette-error-main)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details CustomizedInputsStyled.tsx（コード、169行）
```tsx:CustomizedInputsStyled.tsx
import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import type { TextFieldProps } from '@mui/material/TextField';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import type { OutlinedInputProps } from '@mui/material/OutlinedInput';

const CssTextField = styled(TextField)(({ theme }) => ({
  '& label.Mui-focused': {
    color: '#A0AAB4',
  },
  '& .MuiInput-underline:after': {
    borderBottomColor: '#B2BAC2',
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#E0E3E7',
    },
    '&:hover fieldset': {
      borderColor: '#B2BAC2',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#6F7E8C',
    },
  },
  ...theme.applyStyles('dark', {
    '& label.Mui-focused': {
      color: '#E0E3E7',
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#6F7E8C',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#E0E3E7',
      },
    },
  }),
}));

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3),
  },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: '#F3F6F9',
    border: '1px solid',
    borderColor: '#E0E3E7',
    fontSize: 16,
    width: 'auto',
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    // Use the system font instead of the default Roboto font.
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
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
      borderColor: '#2D3843',
    }),
  },
}));

const RedditTextField = styled((props: TextFieldProps) => (
  <TextField
    slotProps={{
      input: { disableUnderline: true } as Partial<OutlinedInputProps>,
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiFilledInput-root': {
    overflow: 'hidden',
    borderRadius: 4,
    border: '1px solid',
    backgroundColor: '#F3F6F9',
    borderColor: '#E0E3E7',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    '&:hover': {
      backgroundColor: 'transparent',
    },
    '&.Mui-focused': {
      backgroundColor: 'transparent',
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
      borderColor: theme.palette.primary.main,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
      borderColor: '#2D3843',
    }),
  },
}));

const ValidationTextField = styled(TextField)(({ theme }) => ({
  '& input:valid + fieldset': {
    borderColor: (theme.vars ?? theme).palette.divider,
    borderWidth: 1,
  },
  '& input:invalid + fieldset': {
    borderColor: (theme.vars ?? theme).palette.error.main,
    borderWidth: 1,
  },
  '& input:valid:focus + fieldset': {
    borderLeftWidth: 4,
    padding: '4px !important', // override inline-style
  },
}));

export default function CustomizedInputsStyled() {
  const bootstrapId = React.useId();
  const redditId = React.useId();
  const cssId = React.useId();
  const validationId = React.useId();
  return (
    <Box
      component="form"
      noValidate
      sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, gap: 2 }}
    >
      <FormControl variant="standard">
        <InputLabel shrink htmlFor={`${bootstrapId}-input`}>
          Bootstrap
        </InputLabel>
        <BootstrapInput defaultValue="react-bootstrap" id={`${bootstrapId}-input`} />
      </FormControl>
      <RedditTextField
        label="Reddit"
        defaultValue="react-reddit"
        id={`${redditId}-input`}
        variant="filled"
        style={{ marginTop: 11 }}
      />
      <CssTextField label="Custom CSS" id={`${cssId}-input`} />
      <ValidationTextField
        label="CSS validation style"
        required
        variant="outlined"
        defaultValue="Success"
        id={`${validationId}-input`}
      />
    </Box>
  );
}
```
:::
