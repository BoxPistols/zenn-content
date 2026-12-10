---
title: "部品：Select・Number Field（3/7）そのほかのprops（Other props）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Select](https://mui.com/material-ui/react-select/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### そのほかのprops（Other props）

デモ「SelectOtherProps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#other-props)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-disabled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-disabled-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-disabled MuiInputBase-formControl MuiSelect-root css-is3nl3"><div role="combobox" aria-disabled="true" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-disabled-label" id="demo-simple-select-disabled" class="MuiSelect-select MuiSelect-outlined Mui-disabled MuiInputBase-input MuiOutlinedInput-input Mui-disabled css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon Mui-disabled css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div><p class="MuiFormHelperText-root Mui-disabled MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b">Disabled</p></div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-error MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-error-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-error MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-error-label" aria-invalid="true" id="demo-simple-select-error" class="MuiSelect-select MuiSelect-outlined Mui-error MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div><p class="MuiFormHelperText-root Mui-error MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b">Error</p></div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-readonly-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-readonly="true" aria-labelledby="demo-simple-select-readonly-label" id="demo-simple-select-readonly" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b">Read only</p></div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-required MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-required-label">Age<span aria-hidden="true" class="MuiFormLabel-asterisk MuiInputLabel-asterisk css-deh46a"> *</span></label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-required-label" aria-required="true" id="demo-simple-select-required" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age * *</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained Mui-required css-111pc4b">Required</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-nqupt4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-111pc4b{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-111pc4b.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-111pc4b.Mui-error{color:var(--mui-palette-error-main)}.css-deh46a.Mui-error{color:var(--mui-palette-error-main)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details SelectOtherProps.tsx（コード、94行）
```tsx:SelectOtherProps.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectOtherProps() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }} disabled>
        <InputLabel id="demo-simple-select-disabled-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-disabled-label"
          id="demo-simple-select-disabled"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Disabled</FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }} error>
        <InputLabel id="demo-simple-select-error-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-error-label"
          id="demo-simple-select-error"
          value={age}
          label="Age"
          onChange={handleChange}
          renderValue={(value) => `⚠️  - ${value}`}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Error</FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-readonly-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-readonly-label"
          id="demo-simple-select-readonly"
          value={age}
          label="Age"
          onChange={handleChange}
          inputProps={{ readOnly: true }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Read only</FormHelperText>
      </FormControl>
      <FormControl required sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-required-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-required-label"
          id="demo-simple-select-required"
          value={age}
          label="Age *"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Required</FormHelperText>
      </FormControl>
    </div>
  );
}
```
:::

## ネイティブのセレクト（Native select）

モバイルでは、プラットフォームのネイティブのセレクトを使うと使い勝手を良くできるため、この形にも対応しています。

デモ「NativeSelectDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#native-select)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-ece9u5"><div class="MuiFormControl-root MuiFormControl-fullWidth css-17qa0m8"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-wv4kyk" data-shrink="true" for="_r_1_-select">Age</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl MuiNativeSelect-root css-180jeg1"><span class="MuiNativeSelect-select MuiNativeSelect-outlined MuiInputBase-input MuiInput-input css-chvpmj" aria-invalid="false" id="_r_1_-select" style="white-space: nowrap; align-items: center; overflow: hidden;">Thirty</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiNativeSelect-icon MuiNativeSelect-iconOutlined css-1wugwuw" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.MuiInputBase-root:has(> .css-chvpmj){--_endAdornment:0px}.MuiInputBase-root:has(> .css-chvpmj){--_caret:32px}.MuiInputBase-root:has(> .css-chvpmj ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ece9u5{min-width:120px}.css-17qa0m8{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-wv4kyk{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-wv4kyk.Mui-focused{color:var(--mui-palette-primary-main)}.css-wv4kyk.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-wv4kyk.Mui-error{color:var(--mui-palette-error-main)}.css-180jeg1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative}.css-180jeg1.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-180jeg1,.MuiInputLabel-root+.css-180jeg1{margin-top:16px}.css-180jeg1::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-180jeg1.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-180jeg1.Mui-error::before,.css-180jeg1.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-180jeg1::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-180jeg1:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-180jeg1:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-180jeg1.Mui-disabled:before{border-bottom-style:dotted}.css-180jeg1::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-chvpmj{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-chvpmj:focus{border-radius:0}.css-chvpmj.Mui-disabled{cursor:default}.css-chvpmj[multiple]{height:auto}.css-chvpmj:not([multiple]) option,.css-chvpmj:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-chvpmj~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-chvpmj:focus{border-radius:var(--mui-shape-borderRadius)}.css-chvpmj.css-chvpmj.css-chvpmj{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-chvpmj::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-chvpmj:focus{outline:0}.css-chvpmj:invalid{box-shadow:none}.css-chvpmj::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-chvpmj::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-chvpmj:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-chvpmj.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-chvpmj:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1wugwuw{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1wugwuw.Mui-disabled{color:var(--mui-palette-action-disabled)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<FormControl fullWidth>
  <InputLabel variant="standard" htmlFor={`${id}-select`}>
    Age
  </InputLabel>
  <NativeSelect
    defaultValue={30}
    inputProps={{
      name: 'age',
      id: `${id}-select`,
    }}
  >
    <option value={10}>Ten</option>
    <option value={20}>Twenty</option>
    <option value={30}>Thirty</option>
  </NativeSelect>
</FormControl>
```

:::details NativeSelectDemo.tsx（コードの全体、29行）
```tsx:NativeSelectDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import NativeSelect from '@mui/material/NativeSelect';

export default function NativeSelectDemo() {
  const id = React.useId();
  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel variant="standard" htmlFor={`${id}-select`}>
          Age
        </InputLabel>
        <NativeSelect
          defaultValue={30}
          inputProps={{
            name: 'age',
            id: `${id}-select`,
          }}
        >
          <option value={10}>Ten</option>
          <option value={20}>Twenty</option>
          <option value={30}>Thirty</option>
        </NativeSelect>
      </FormControl>
    </Box>
  );
}
```
:::

## TextField

`TextField`のラッパーのコンポーネントは、ラベル、入力欄、補助のテキストを含む完全なフォームのコントロールです。セレクトのモードの例は、[この節](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-4#%E9%81%B8%E6%8A%9E%E5%BC%8F%EF%BC%88select%EF%BC%89)にあります。

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

最初の手順は、`InputBase`コンポーネントにスタイルを当てることです。スタイルを当てたら、それをテキストフィールドとしてそのまま使うことも、セレクトの`input` propに渡して`select`の入力欄にすることもできます。`"standard"`のバリアントは、内容を`fieldset`/`legend`のマークアップで包まないため、カスタマイズしやすいことに注意してください。

デモ「CustomizedSelects」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#customization)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-1sq8iu4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="_r_1_-input">Age</label><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiInputBase-formControl css-1yq0aha"><span aria-invalid="false" id="_r_1_-input" class="MuiInputBase-input css-ea2zjm" style="overflow: hidden; white-space: nowrap; width: 175px; max-width: 100%;"></span></div></div><div class="MuiFormControl-root css-1sq8iu4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" id="_r_2_-label">Age</label><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-1yq0aha"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_-label" id="_r_2_-select" class="MuiSelect-select MuiSelect-standard MuiInputBase-input css-1yst1qv"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div><div class="MuiFormControl-root css-1sq8iu4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="_r_3_-select">Age</label><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiNativeSelect-root css-1yq0aha"><span class="MuiNativeSelect-select MuiNativeSelect-standard MuiInputBase-input css-mrps7y" aria-invalid="false" id="_r_3_-select" style="white-space: nowrap; align-items: center; overflow: hidden;"></span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiNativeSelect-icon MuiNativeSelect-iconStandard css-1penbt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-1yst1qv){--_endAdornment:0px}.MuiInputBase-root:has(> .css-1yst1qv){--_caret:24px}.MuiInputBase-root:has(> .css-1yst1qv ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .css-mrps7y){--_endAdornment:0px}.MuiInputBase-root:has(> .css-mrps7y){--_caret:24px}.MuiInputBase-root:has(> .css-mrps7y ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1sq8iu4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing)}.css-299ow2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-299ow2.Mui-focused{color:var(--mui-palette-primary-main)}.css-299ow2.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-299ow2.Mui-error{color:var(--mui-palette-error-main)}.css-1yq0aha{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center}.css-1yq0aha.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-1yq0aha{margin-top:calc(3 * var(--mui-spacing))}.css-1yq0aha .MuiInputBase-input{border-radius:4px;position:relative;background-color:var(--mui-palette-background-paper);border:1px solid #ced4da;font-size:16px;padding:10px 26px 10px 12px;transition:border-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"}.css-1yq0aha .MuiInputBase-input:focus{border-radius:4px;border-color:#80bdff;box-shadow:0 0 0 0.2rem rgba(0,123,255,.25)}.css-ea2zjm{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-ea2zjm::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-ea2zjm:focus{outline:0}.css-ea2zjm:invalid{box-shadow:none}.css-ea2zjm::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-ea2zjm::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-ea2zjm:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-ea2zjm.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-ea2zjm:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1yst1qv{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1yst1qv:focus{border-radius:0}.css-1yst1qv.Mui-disabled{cursor:default}.css-1yst1qv[multiple]{height:auto}.css-1yst1qv:not([multiple]) option,.css-1yst1qv:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-1yst1qv~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-1yst1qv.css-1yst1qv.css-1yst1qv{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-1yst1qv.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-1yst1qv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yst1qv:focus{outline:0}.css-1yst1qv:invalid{box-shadow:none}.css-1yst1qv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1yst1qv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1yst1qv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-mrps7y{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-mrps7y:focus{border-radius:0}.css-mrps7y.Mui-disabled{cursor:default}.css-mrps7y[multiple]{height:auto}.css-mrps7y:not([multiple]) option,.css-mrps7y:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-mrps7y~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-mrps7y.css-mrps7y.css-mrps7y{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-mrps7y::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-mrps7y:focus{outline:0}.css-mrps7y:invalid{box-shadow:none}.css-mrps7y::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-mrps7y::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-mrps7y:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-mrps7y.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-mrps7y:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1penbt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-1penbt.Mui-disabled{color:var(--mui-palette-action-disabled)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details CustomizedSelects.tsx（コード、90行）
```tsx:CustomizedSelects.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import NativeSelect from '@mui/material/NativeSelect';
import InputBase from '@mui/material/InputBase';

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3),
  },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: (theme.vars ?? theme).palette.background.paper,
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 26px 10px 12px',
    transition: theme.transitions.create(['border-color', 'box-shadow']),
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
      borderRadius: 4,
      borderColor: '#80bdff',
      boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)',
    },
  },
}));

export default function CustomizedSelects() {
  const textboxId = React.useId();
  const selectId = React.useId();
  const nativeId = React.useId();
  const [age, setAge] = React.useState('');
  const handleChange = (event: { target: { value: string } }) => {
    setAge(event.target.value);
  };
  return (
    <div>
      <FormControl sx={{ m: 1 }} variant="standard">
        <InputLabel htmlFor={`${textboxId}-input`}>Age</InputLabel>
        <BootstrapInput id={`${textboxId}-input`} />
      </FormControl>
      <FormControl sx={{ m: 1 }} variant="standard">
        <InputLabel id={`${selectId}-label`}>Age</InputLabel>
        <Select
          labelId={`${selectId}-label`}
          id={`${selectId}-select`}
          value={age}
          onChange={handleChange}
          input={<BootstrapInput />}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1 }} variant="standard">
        <InputLabel htmlFor={`${nativeId}-select`}>Age</InputLabel>
        <NativeSelect
          id={`${nativeId}-select`}
          value={age}
          onChange={handleChange}
          input={<BootstrapInput />}
        >
          <option aria-label="None" value="" />
          <option value={10}>Ten</option>
          <option value={20}>Twenty</option>
          <option value={30}>Thirty</option>
        </NativeSelect>
      </FormControl>
    </div>
  );
}
```
:::

参考になるものを探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/select)を見てください。

## 複数選択（Multiple select）

`Select`コンポーネントは、複数の選択を扱えます。`multiple` propで有効にします。

1つだけを選ぶときと同じく、新しい値は`onChange`コールバックの中で`event.target.value`から取り出せます。この値は常に配列です。
