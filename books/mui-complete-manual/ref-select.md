---
title: "部品：Select・Number Field"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Select](https://mui.com/material-ui/react-select/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [NativeSelect API](https://mui.com/material-ui/api/native-select/)
- [Select API](https://mui.com/material-ui/api/select/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# セレクト（Select）

Selectコンポーネントは、選択肢の一覧から利用者が入力した情報を集めるのに使います。

:::message
【この本の注釈】このページの要点
- Selectはネイティブの`<select>`と置き換えて使えるように作られ、選んだバリアントに応じてOutlinedInput・Input・FilledInputを土台にします
- `placeholder` propは使えず、枠付きのバリアントではInputLabelとSelectの`label`の両方にラベルを渡します
- `multiple`で複数を選べ、`onChange`で受け取る値は常に配列です
- 開いた状態は`open`で制御でき、`defaultOpen`で非制御の初期の状態を決められます
- ラベルは、`InputLabel`の`id`とSelectの`labelId`を合わせて結び付けます
:::

## 基本のセレクト（Basic select）

メニューは、ビューポートの下端に近い場合を除き、開いた元の要素の下に配置されます。

デモ「BasicSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#basic-select)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-ece9u5"><div class="MuiFormControl-root MuiFormControl-fullWidth css-17qa0m8"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-label" id="demo-simple-select" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ece9u5{min-width:120px}.css-17qa0m8{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<FormControl fullWidth>
  <InputLabel id="demo-simple-select-label">Age</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={age}
    label="Age"
    onChange={handleChange}
  >
    <MenuItem value={10}>Ten</MenuItem>
    <MenuItem value={20}>Twenty</MenuItem>
    <MenuItem value={30}>Thirty</MenuItem>
  </Select>
</FormControl>
```

:::details BasicSelect.tsx（コードの全体、34行）
```tsx:BasicSelect.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function BasicSelect() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value as string);
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
```
:::

## 高度な機能（Advanced features）

Selectコンポーネントは、ネイティブの`<select>`要素と置き換えて使えるように作られています。

コンボボックス、複数選択、オートコンプリート、非同期、新しい項目の作成への対応のような、より高度な機能を探しているなら、[`Autocomplete`コンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)を見てください。Autocompleteは、"react-select"と"downshift"のパッケージを改良したものとして作られています。

## Props

Selectコンポーネントは、[InputBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#inputbase-api)の独自の`<input>`要素として実装されています。選んだバリアントに応じて、[テキストフィールドのコンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E3%83%95%E3%82%A3%E3%83%BC%E3%83%AB%E3%83%89%EF%BC%88text-field%EF%BC%89)の部品である[OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#outlinedinput-api)、[Input](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#input-api)、[FilledInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#filledinput-api)のいずれかを拡張します。同じスタイルと、多くの同じpropsを共有します。詳しくは、それぞれのコンポーネントのAPIのページを見てください。

:::message alert
入力のコンポーネントと違い、Selectでは`placeholder` propを使えません。プレースホルダーを足すには、下の[プレースホルダー](#%E3%83%97%E3%83%AC%E3%83%BC%E3%82%B9%E3%83%9B%E3%83%AB%E3%83%80%E3%83%BC%EF%BC%88placeholder%EF%BC%89)の節を見てください。
:::

### バリアント（Variants）

デモ「SelectVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#variants)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-outlined-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-outlined-label" id="demo-simple-select-outlined" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div></div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" id="demo-simple-select-standard-label">Age</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-mk19a3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-standard-label" id="demo-simple-select-standard" class="MuiSelect-select MuiSelect-standard MuiInputBase-input MuiInput-input css-nvn1kk"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-filled MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-filled css-10i41mp" data-shrink="false" id="demo-simple-select-filled-label">Age</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-1w5zz9h"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-filled-label" id="demo-simple-select-filled" class="MuiSelect-select MuiSelect-filled MuiInputBase-input MuiFilledInput-input css-oncks"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-FilledInput-bg:rgba(0, 0, 0, 0.06);--mui-palette-FilledInput-hoverBg:rgba(0, 0, 0, 0.09);--mui-palette-FilledInput-disabledBg:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-FilledInput-bg:rgba(255, 255, 255, 0.09);--mui-palette-FilledInput-hoverBg:rgba(255, 255, 255, 0.13);--mui-palette-FilledInput-disabledBg:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .css-nvn1kk){--_endAdornment:0px}.MuiInputBase-root:has(> .css-nvn1kk){--_caret:24px}.MuiInputBase-root:has(> .css-nvn1kk ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .css-oncks){--_endAdornment:0px}.MuiInputBase-root:has(> .css-oncks){--_caret:32px}.MuiInputBase-root:has(> .css-oncks ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-nqupt4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-299ow2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-299ow2.Mui-focused{color:var(--mui-palette-primary-main)}.css-299ow2.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-299ow2.Mui-error{color:var(--mui-palette-error-main)}.css-mk19a3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative}.css-mk19a3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-mk19a3,.MuiInputLabel-root+.css-mk19a3{margin-top:16px}.css-mk19a3::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-mk19a3.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-mk19a3.Mui-error::before,.css-mk19a3.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-mk19a3::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-mk19a3:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-mk19a3:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-mk19a3.Mui-disabled:before{border-bottom-style:dotted}.css-mk19a3::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-nvn1kk{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-nvn1kk:focus{border-radius:0}.css-nvn1kk.Mui-disabled{cursor:default}.css-nvn1kk[multiple]{height:auto}.css-nvn1kk:not([multiple]) option,.css-nvn1kk:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-nvn1kk~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-nvn1kk.css-nvn1kk.css-nvn1kk{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-nvn1kk.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-nvn1kk::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-nvn1kk:focus{outline:0}.css-nvn1kk:invalid{box-shadow:none}.css-nvn1kk::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-nvn1kk::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-nvn1kk:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-nvn1kk.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-nvn1kk:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-10i41mp{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(12px, 16px) scale(1);max-width:calc(100% - 24px)}.css-10i41mp.Mui-focused{color:var(--mui-palette-primary-main)}.css-10i41mp.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-10i41mp.Mui-error{color:var(--mui-palette-error-main)}.css-1w5zz9h{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-1w5zz9h.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1w5zz9h:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-1w5zz9h:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-1w5zz9h.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-1w5zz9h.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-1w5zz9h::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-1w5zz9h.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-1w5zz9h.Mui-error::before,.css-1w5zz9h.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-1w5zz9h::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-1w5zz9h:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid var(--mui-palette-text-primary)}.css-1w5zz9h.Mui-disabled:before{border-bottom-style:dotted}.css-1w5zz9h::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-oncks{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.css-oncks:focus{border-radius:0}.css-oncks.Mui-disabled{cursor:default}.css-oncks[multiple]{height:auto}.css-oncks:not([multiple]) option,.css-oncks:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-oncks~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-oncks.css-oncks.css-oncks{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-oncks.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-oncks::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-oncks:focus{outline:0}.css-oncks:invalid{box-shadow:none}.css-oncks::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-oncks::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-oncks:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-oncks.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-oncks:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-oncks:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-oncks:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details SelectVariants.tsx（コード、68行）
```tsx:SelectVariants.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectVariants() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl variant="outlined" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-outlined-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-outlined-label"
          id="demo-simple-select-outlined"
          value={age}
          onChange={handleChange}
          label="Age"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-standard-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          value={age}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-filled-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-filled-label"
          id="demo-simple-select-filled"
          value={age}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

:::message alert
FormControlを枠付きのバリアントのSelectと一緒に使うときは、ラベルを2か所に渡す必要があることに注意してください。InputLabelコンポーネントと、Selectコンポーネントの`label` propです（上のデモを見てください）。これは、ラベルが浮き上がるアニメーションを正しく動かすために必要です。
:::

### ラベルと補助のテキスト（Labels and helper text）

Selectには、常にアクセシブルな名前が必要です。名前は、`labelId`で`Select`に結び付けた`InputLabel`のような、関連付けた目に見えるラベルから得られます。または、入力要素のprops（`inputProps`）に`aria-label` propを足しても得られます。さらに情報が必要なら、補助のテキストの要素を置き、`aria-describedby`で`Select`に結び付けます。

デモ「SelectLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#labels-and-helper-text)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="_r_1_-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_1_-label" aria-describedby="_r_1_-helper-text" id="_r_1_" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b" id="_r_1_-helper-text">Visible label and helper text</p></div><div class="MuiFormControl-root css-nqupt4"><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-label="Age" aria-describedby="_r_2_-helper-text" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><em>None</em></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b" id="_r_2_-helper-text">aria-label and helper text</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-nqupt4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-111pc4b{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-111pc4b.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-111pc4b.Mui-error{color:var(--mui-palette-error-main)}.css-r2tnc2{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0;transition:width 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details SelectLabels.tsx（コード、62行）
```tsx:SelectLabels.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectLabels() {
  const id = React.useId();
  const noLabelId = React.useId();
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Age</InputLabel>
        <Select
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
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
        <FormHelperText id={`${id}-helper-text`}>
          Visible label and helper text
        </FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <Select
          aria-describedby={`${noLabelId}-helper-text`}
          value={age}
          onChange={handleChange}
          displayEmpty
          inputProps={{ 'aria-label': 'Age' }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText id={`${noLabelId}-helper-text`}>
          aria-label and helper text
        </FormHelperText>
      </FormControl>
    </div>
  );
}
```
:::

### 幅の自動調整（Auto width）

デモ「SelectAutoWidth」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#auto-width)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-nz410"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-simple-select-autowidth-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-simple-select-autowidth-label" id="demo-simple-select-autowidth" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-nz410{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:80px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:SelectAutoWidth.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectAutoWidth() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 80 }}>
        <InputLabel id="demo-simple-select-autowidth-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-autowidth-label"
          id="demo-simple-select-autowidth"
          value={age}
          onChange={handleChange}
          autoWidth
          label="Age"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={21}>Twenty one</MenuItem>
          <MenuItem value={22}>Twenty one and a half</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```

### 小さいサイズ（Small Size）

デモ「SelectSmall」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#small-size)）

```html-embed
<div class="mui-demo"><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-sizeSmall MuiInputLabel-outlined css-1beo7yo" data-shrink="false" id="demo-select-small-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-select-small-label" id="demo-select-small" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-mpvdoh"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-mpvdoh){--_endAdornment:0px}.MuiInputBase-root:has(> .css-mpvdoh){--_caret:32px}.MuiInputBase-root:has(> .css-mpvdoh ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-nqupt4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.css-1beo7yo{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1)}.css-1beo7yo.Mui-focused{color:var(--mui-palette-primary-main)}.css-1beo7yo.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1beo7yo.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-mpvdoh{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.css-mpvdoh:focus{border-radius:0}.css-mpvdoh.Mui-disabled{cursor:default}.css-mpvdoh[multiple]{height:auto}.css-mpvdoh:not([multiple]) option,.css-mpvdoh:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-mpvdoh~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-mpvdoh:focus{border-radius:var(--mui-shape-borderRadius)}.css-mpvdoh.css-mpvdoh.css-mpvdoh{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-mpvdoh.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-mpvdoh::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-mpvdoh:focus{outline:0}.css-mpvdoh:invalid{box-shadow:none}.css-mpvdoh::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-mpvdoh::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-mpvdoh:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-mpvdoh.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-mpvdoh:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-mpvdoh:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-mpvdoh:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:SelectSmall.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectSmall() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
      <InputLabel id="demo-select-small-label">Age</InputLabel>
      <Select
        labelId="demo-select-small-label"
        id="demo-select-small"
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
    </FormControl>
  );
}
```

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

`TextField`のラッパーのコンポーネントは、ラベル、入力欄、補助のテキストを含む完全なフォームのコントロールです。セレクトのモードの例は、[この節](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#%E9%81%B8%E6%8A%9E%E5%BC%8F%EF%BC%88select%EF%BC%89)にあります。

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

### 既定（Default）

デモ「MultipleSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#default)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-1ue30lk"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-multiple-name-label">Name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-2dsasy"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-multiple-name-label" id="demo-multiple-name" class="MuiSelect-select MuiSelect-outlined MuiSelect-multiple MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Name</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ue30lk{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);width:300px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details MultipleSelect.tsx（コード、85行）
```tsx:MultipleSelect.tsx
import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

function getStyles(name: string, personName: string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function MultipleSelect() {
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-name-label">Name</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput label="Name" />}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem
              key={name}
              value={name}
              style={getStyles(name, personName, theme)}
            >
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### 選択の表示（Selection indicators）

この例は、リストボックスの各項目が選ばれているかどうかを、アイコンで示す方法を示します。

デモ「MultipleSelectCheckmarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#selection-indicators)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-1ue30lk"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-multiple-checkbox-label">Tag</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-2dsasy"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-multiple-checkbox-label" id="demo-multiple-checkbox" class="MuiSelect-select MuiSelect-outlined MuiSelect-multiple MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Tag</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ue30lk{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);width:300px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details MultipleSelectCheckmarks.tsx（コード、83行）
```tsx:MultipleSelectCheckmarks.tsx
import * as React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ListItemText from '@mui/material/ListItemText';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

export default function MultipleSelectCheckmarks() {
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-checkbox-label">Tag</InputLabel>
        <Select
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput label="Tag" />}
          renderValue={(selected) => selected.join(', ')}
          MenuProps={MenuProps}
        >
          {names.map((name) => {
            const selected = personName.includes(name);
            const SelectionIcon = selected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

            return (
              <MenuItem key={name} value={name}>
                <SelectionIcon
                  fontSize="small"
                  style={{ marginRight: 8, padding: 9, boxSizing: 'content-box' }}
                />
                <ListItemText primary={name} />
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### チップ（Chip）

デモ「MultipleSelectChip」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#chip)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-1ue30lk"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-multiple-chip-label">Chip</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-2dsasy"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-multiple-chip-label" id="demo-multiple-chip" class="MuiSelect-select MuiSelect-outlined MuiSelect-multiple MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Chip</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ue30lk{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);width:300px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details MultipleSelectChip.tsx（コード、94行）
```tsx:MultipleSelectChip.tsx
import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import Chip from '@mui/material/Chip';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

function getStyles(name: string, personName: readonly string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function MultipleSelectChip() {
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-chip-label">Chip</InputLabel>
        <Select
          labelId="demo-multiple-chip-label"
          id="demo-multiple-chip"
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput id="select-multiple-chip" label="Chip" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem
              key={name}
              value={name}
              style={getStyles(name, personName, theme)}
            >
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### プレースホルダー（Placeholder）

デモ「MultipleSelectPlaceholder」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#placeholder)）

```html-embed
<div class="mui-demo"><div><div class="MuiFormControl-root css-9cgze3"><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-2dsasy"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-label="Without label" class="MuiSelect-select MuiSelect-outlined MuiSelect-multiple MuiInputBase-input MuiOutlinedInput-input css-166trec"><em>Placeholder</em></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-9cgze3{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);width:300px;margin-top:calc(3 * var(--mui-spacing))}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-r2tnc2{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0;transition:width 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details MultipleSelectPlaceholder.tsx（コード、93行）
```tsx:MultipleSelectPlaceholder.tsx
import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

function getStyles(name: string, personName: readonly string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function MultipleSelectPlaceholder() {
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
        <Select
          multiple
          displayEmpty
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput />}
          renderValue={(selected) => {
            if (selected.length === 0) {
              return <em>Placeholder</em>;
            }

            return selected.join(', ');
          }}
          MenuProps={MenuProps}
          inputProps={{ 'aria-label': 'Without label' }}
        >
          <MenuItem disabled value="">
            <em>Placeholder</em>
          </MenuItem>
          {names.map((name) => (
            <MenuItem
              key={name}
              value={name}
              style={getStyles(name, personName, theme)}
            >
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### ネイティブ（Native）

デモ「MultipleSelectNative」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#native)）

:::details MultipleSelectNative.tsx（コード、59行）
```tsx:MultipleSelectNative.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

export default function MultipleSelectNative() {
  const id = React.useId();
  const [personName, setPersonName] = React.useState<string[]>([]);
  const handleChangeMultiple = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { options } = event.target;
    const value: string[] = [];
    for (let i = 0, l = options.length; i < l; i += 1) {
      if (options[i].selected) {
        value.push(options[i].value);
      }
    }
    setPersonName(value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120, maxWidth: 300 }}>
        <InputLabel shrink htmlFor={`${id}-select`}>
          Native
        </InputLabel>
        <Select<string[]>
          multiple
          native
          value={personName}
          // @ts-ignore Typings are not considering `native`
          onChange={handleChangeMultiple}
          label="Native"
          inputProps={{
            id: `${id}-select`,
          }}
        >
          {names.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

## 開いた状態を制御する（Controlling the open state）

セレクトの開いた状態は、`open` propで制御できます。または、`defaultOpen` propで、コンポーネントの開いた状態の初期値（非制御）を設定することもできます。

:::message

- コンポーネントが親からpropsで管理されるとき、そのコンポーネントは「制御された」コンポーネントです。
- コンポーネントが自身のローカルな状態で管理されるとき、そのコンポーネントは「非制御の」コンポーネントです。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を見てください。
:::

デモ「ControlledOpenSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#controlling-the-open-state)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1ff5m3" role="button" style="text-align: center;">Open the select</span><div class="MuiFormControl-root css-nqupt4"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" id="demo-controlled-open-select-label">Age</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiSelect-root css-is3nl3"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="demo-controlled-open-select-label" id="demo-controlled-open-select" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-166trec"><span class="notranslate" aria-hidden="true">​</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Age</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1ff5m3{--variant-textColor:var(--mui-palette-primary-main);align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);display:block;margin-top:calc(2 * var(--mui-spacing))}.MuiInputBase-root:has(> .css-166trec){--_endAdornment:0px}.MuiInputBase-root:has(> .css-166trec){--_caret:32px}.MuiInputBase-root:has(> .css-166trec ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ff5m3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ff5m3{color-adjust:exact}}.css-1ff5m3:hover{text-decoration:none}.css-1ff5m3.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1ff5m3:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-nqupt4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:var(--mui-spacing);min-width:120px}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-is3nl3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-is3nl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-is3nl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-is3nl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-is3nl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-is3nl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-166trec{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-166trec:focus{border-radius:0}.css-166trec.Mui-disabled{cursor:default}.css-166trec[multiple]{height:auto}.css-166trec:not([multiple]) option,.css-166trec:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-166trec~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-166trec:focus{border-radius:var(--mui-shape-borderRadius)}.css-166trec.css-166trec.css-166trec{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-166trec.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-166trec::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-166trec:focus{outline:0}.css-166trec:invalid{box-shadow:none}.css-166trec::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-166trec:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-166trec.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-166trec:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-166trec:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-166trec:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details ControlledOpenSelect.tsx（コード、52行）
```tsx:ControlledOpenSelect.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';

export default function ControlledOpenSelect() {
  const [age, setAge] = React.useState<string | number>('');
  const [open, setOpen] = React.useState(false);

  const handleChange = (event: SelectChangeEvent<typeof age>) => {
    setAge(event.target.value);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div>
      <Button sx={{ display: 'block', mt: 2 }} onClick={handleOpen}>
        Open the select
      </Button>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-controlled-open-select-label">Age</InputLabel>
        <Select
          labelId="demo-controlled-open-select-label"
          id="demo-controlled-open-select"
          open={open}
          onClose={handleClose}
          onOpen={handleOpen}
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
      </FormControl>
    </div>
  );
}
```
:::

## ダイアログと一緒に使う（With a dialog）

Material Designのガイドラインでは勧められていませんが、ダイアログの中でセレクトを使えます。

デモ「DialogSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#with-a-dialog)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Open select dialog</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details DialogSelect.tsx（コード、89行）
```tsx:DialogSelect.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function DialogSelect() {
  const nativeId = React.useId();
  const selectId = React.useId();
  const [open, setOpen] = React.useState(false);
  const [age, setAge] = React.useState<number | string>('');

  const handleChange = (event: SelectChangeEvent<typeof age>) => {
    setAge(Number(event.target.value) || '');
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleDialogClose = (
    _event: React.SyntheticEvent<unknown>,
    reason: string,
  ) => {
    if (!['backdropClick', 'escapeKeyDown'].includes(reason)) {
      setOpen(false);
    }
  };

  const handleActionButtonClick = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClickOpen}>Open select dialog</Button>
      <Dialog open={open} onClose={handleDialogClose}>
        <DialogTitle>Fill the form</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ display: 'flex', flexWrap: 'wrap' }}>
            <FormControl sx={{ m: 1, minWidth: 120 }}>
              <InputLabel htmlFor={`${nativeId}-select`}>Age</InputLabel>
              <Select
                native
                value={age}
                onChange={handleChange}
                input={<OutlinedInput label="Age" id={`${nativeId}-select`} />}
              >
                <option aria-label="None" value="" />
                <option value={10}>Ten</option>
                <option value={20}>Twenty</option>
                <option value={30}>Thirty</option>
              </Select>
            </FormControl>
            <FormControl sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id={`${selectId}-label`}>Age</InputLabel>
              <Select
                labelId={`${selectId}-label`}
                id={`${selectId}-select`}
                value={age}
                onChange={handleChange}
                input={<OutlinedInput label="Age" />}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleActionButtonClick}>Cancel</Button>
          <Button onClick={handleActionButtonClick}>Ok</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
```
:::

## グループ分け（Grouping）

分類は、`ListSubheader`コンポーネントか、ネイティブの`<optgroup>`要素で表示します。

デモ「GroupedSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#grouping)）

```tsx:GroupedSelect.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import ListSubheader from '@mui/material/ListSubheader';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function GroupedSelect() {
  const nativeId = React.useId();
  const id = React.useId();
  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel htmlFor={`${nativeId}-select`}>Grouping</InputLabel>
        <Select native defaultValue="" id={`${nativeId}-select`} label="Grouping">
          <option aria-label="None" value="" />
          <optgroup label="Category 1">
            <option value={1}>Option 1</option>
            <option value={2}>Option 2</option>
          </optgroup>
          <optgroup label="Category 2">
            <option value={3}>Option 3</option>
            <option value={4}>Option 4</option>
          </optgroup>
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Grouping</InputLabel>
        <Select
          defaultValue=""
          id={`${id}-select`}
          label="Grouping"
          SelectDisplayProps={{
            'aria-labelledby': `${id}-label`,
          }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <ListSubheader>Category 1</ListSubheader>
          <MenuItem value={1}>Option 1</MenuItem>
          <MenuItem value={2}>Option 2</MenuItem>
          <ListSubheader>Category 2</ListSubheader>
          <MenuItem value={3}>Option 3</MenuItem>
          <MenuItem value={4}>Option 4</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```

## アクセシビリティ（Accessibility）

`Select`の入力欄に正しくラベルを付けるには、ラベルを含み`id`を持つ要素がもう1つ必要です。その`id`は、`Select`の`labelId`と一致させる必要があります。たとえば次のようにします。

```jsx
<InputLabel id="label">Age</InputLabel>
<Select labelId="label" id="select" value="20">
  <MenuItem value="10">Ten</MenuItem>
  <MenuItem value="20">Twenty</MenuItem>
</Select>
```

または、`id`と`label`を持つ`TextField`を使うと、適切なマークアップとidが作られます。

```jsx
<TextField id="select" label="Age" value="20" select>
  <MenuItem value="10">Ten</MenuItem>
  <MenuItem value="20">Twenty</MenuItem>
</TextField>
```

[ネイティブのセレクト](#%E3%83%8D%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E3%81%AE%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88native-select%EF%BC%89)では、select要素の`id`属性の値を`InputLabel`の`htmlFor`属性に渡して、ラベルを示すべきです。

```jsx
<InputLabel htmlFor="select">Age</InputLabel>
<NativeSelect id="select">
  <option value="10">Ten</option>
  <option value="20">Twenty</option>
</NativeSelect>
```

# 数値の入力欄（Number Field）

利用者から数値の入力を受け取るためのReactコンポーネントです。

:::message
【この本の注釈】このページの要点
- Material UIには数値の入力欄のコンポーネントが含まれておらず、このページはBase UIの`NumberField`で組み立てた見本を示します
- 使う前にBase UI（`@base-ui/react`）を入れ、デモのコードをプロジェクトに写して使います
- 枠付きの入力欄と、ボタンを入力欄の横に置くスピナーの入力欄の2種類があります
- 単位や通貨の記号は、入力欄の装飾ではなく`format` propで表します
:::

数値の入力欄は、利用者から数値の入力を受け取るための、増やすボタンと減らすボタンを持つ入力欄です。

Material UIには、数値の入力欄のコンポーネントがはじめから含まれてはいません。このページでは、[Base UIの`NumberField`](https://base-ui.com/react/components/number-field)で組み立て、Material Design（MD2）の仕様に合わせてスタイルを当てたコンポーネントを示します。これらはMaterial UIと一緒に使えます。

そのため、先にBase UIを入れる必要があります。そのあと、以下の例をアプリにそのまま写して貼り付けられます。Base UIはツリーシェイキングできるので、最終的なバンドルにはプロジェクトで使ったコンポーネントだけが含まれることに注意してください。

## 導入（Installation）

```bash:npm
npm install @base-ui/react
```

```bash:pnpm
pnpm add @base-ui/react
```

```bash:yarn
yarn add @base-ui/react
```

## 使い方（Usage）

1. 以下のデモから、見た目の要件に合うものを1つ選びます。
2. ツールバーの「Expand code」を押します。
3. `./components/`で始まるファイルを選びます。
4. コードを写して、プロジェクトに貼り付けます。

## 枠付きの入力欄（Outlined field）

枠付きの入力欄は、Material UIの枠付きの`TextField`と同じ構成部品のコンポーネント（`FormControl`、`OutlinedInput`、`InputLabel`、`FormHelperText`）を使い、末尾の装飾に増やすボタンと減らすボタンを置きます。詳しくは[Text Field（コンポーネント）](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%88components%EF%BC%89)を見てください。

デモ「FieldDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#outlined-field)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-uurdbb"><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_">Number Field</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-adornedEnd css-1d56qje"><span aria-describedby="_r_1_-helper-text" id="_r_1_" autocorrect="off" aria-roledescription="Number field" class="MuiInputBase-input MuiOutlinedInput-input css-153uxmt" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><div class="MuiInputAdornment-root MuiInputAdornment-positionEnd MuiInputAdornment-outlined MuiInputAdornment-sizeMedium css-1ymfvg2"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-pf3hbu" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1qyc8ue" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Number Field</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-1afwzsf" id="_r_1_-helper-text">Enter value between 10 and 40</p></div><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-sizeSmall MuiInputLabel-outlined css-1beo7yo" data-shrink="false" for="_r_5_">Number Field (Small)</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedEnd css-1d56qje"><span aria-describedby="_r_5_-helper-text" id="_r_5_" autocorrect="off" aria-roledescription="Number field" class="MuiInputBase-input MuiOutlinedInput-input css-1ec6e8p" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiInputAdornment-root MuiInputAdornment-positionEnd MuiInputAdornment-outlined MuiInputAdornment-sizeSmall css-1ymfvg2"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-jbdexe" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-qb1u5o" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Number Field (Small)</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeSmall MuiFormHelperText-contained css-ue6b5" id="_r_5_-helper-text">Enter value between 10 and 40</p></div><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-error MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-45yrea" data-shrink="true" for="_r_9_">Number Field with Error</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-error MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedEnd css-1d56qje"><span aria-describedby="_r_9_-helper-text" id="_r_9_" autocorrect="off" aria-roledescription="Number field" class="MuiInputBase-input MuiOutlinedInput-input css-1ec6e8p" style="overflow: hidden; white-space: nowrap;">100</span><div class="MuiInputAdornment-root MuiInputAdornment-positionEnd MuiInputAdornment-outlined MuiInputAdornment-sizeSmall css-1ymfvg2"><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-sizeSmall css-jf0jb0" aria-label="Increase" data-disabled="" aria-disabled="true" aria-controls="base-ui-_r_a_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-jbdexe" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_a_" style="user-select: none; font-family: Arial; line-height: normal; letter-spacing: normal; padding-top: 0px; padding-bottom: 0px; border-radius: 2px;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-qb1u5o" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Number Field with Error</span></legend></fieldset></div><p class="MuiFormHelperText-root Mui-error MuiFormHelperText-sizeSmall MuiFormHelperText-contained MuiFormHelperText-filled css-ue6b5" id="_r_9_-helper-text">Enter value between 10 and 40</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1d56qje{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:0px}.css-xp01zy{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.css-jf0jb0{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:5px;font-size:1.125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-uurdbb{display:grid;gap:calc(4 * var(--mui-spacing))}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1d56qje.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1d56qje:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1d56qje:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1d56qje.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1d56qje.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1d56qje.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1d56qje.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1ymfvg2{display:flex;max-height:2em;align-items:center;white-space:nowrap;color:var(--mui-palette-action-active);margin-left:8px;flex-direction:column;max-height:unset;align-self:stretch;border-left:1px solid;border-color:var(--mui-palette-divider);margin-left:0}.css-1ymfvg2 button{padding-top:0;padding-bottom:0;flex:1;border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-xp01zy.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xp01zy{color-adjust:exact}}.css-xp01zy:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-xp01zy:hover{background-color:transparent}}.css-xp01zy.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-xp01zy.MuiIconButton-loading{color:transparent}.css-pf3hbu{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;transform:translateY(2px)}.css-1qyc8ue{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;transform:translateY(-2px)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-1afwzsf{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px;margin-left:0}.css-1afwzsf.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1afwzsf.Mui-error{color:var(--mui-palette-error-main)}.css-1afwzsf:empty{margin-top:0}.css-1beo7yo{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1)}.css-1beo7yo.Mui-focused{color:var(--mui-palette-primary-main)}.css-1beo7yo.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1beo7yo.Mui-error{color:var(--mui-palette-error-main)}.css-1ec6e8p{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px;padding-right:0}.css-1ec6e8p::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1ec6e8p:focus{outline:0}.css-1ec6e8p:invalid{box-shadow:none}.css-1ec6e8p::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1ec6e8p::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1ec6e8p:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1ec6e8p.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1ec6e8p:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1ec6e8p:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1ec6e8p:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-jf0jb0.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-jf0jb0{color-adjust:exact}}.css-jf0jb0:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-jf0jb0:hover{background-color:transparent}}.css-jf0jb0.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-jf0jb0.MuiIconButton-loading{color:transparent}.css-jbdexe{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem;transform:translateY(2px)}.css-qb1u5o{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem;transform:translateY(-2px)}.css-ue6b5{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-top:4px;margin-left:14px;margin-right:14px;margin-left:0}.css-ue6b5.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-ue6b5.Mui-error{color:var(--mui-palette-error-main)}.css-ue6b5:empty{margin-top:0}.css-45yrea{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-45yrea.Mui-focused{color:var(--mui-palette-primary-main)}.css-45yrea.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-45yrea.Mui-error{color:var(--mui-palette-error-main)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<NumberField label="Number Field" min={10} max={40} />
<NumberField label="Number Field (Small)" size="small" />
<NumberField
  label="Number Field with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details FieldDemo.tsx（コードの全体、20行）
```tsx:FieldDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberField from './components/NumberField';

export default function FieldDemo() {
  return (
    <Box sx={{ display: 'grid', gap: 4 }}>
      <NumberField label="Number Field" min={10} max={40} />
      <NumberField label="Number Field (Small)" size="small" />
      <NumberField
        label="Number Field with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## スピナーの入力欄（Spinner field）

スピナーの入力欄のコンポーネントでは、増やすボタンと減らすボタンを枠付きの入力欄の横に置きます。タッチの端末や、値の範囲が狭い場合に向いています。

デモ「SpinnerDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#spinner-field)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-nbsdpt"><div class="MuiFormControl-root css-3ry3l4"><span class="MuiBox-root css-7sn4i6" role="presentation" style="touch-action: none; user-select: none;"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary css-1y8mk23" for="_r_1_">Number Spinner</label></span><div class="MuiBox-root css-k008qs"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-v02hln" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; text-align: center;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13H5v-2h14z"></path></svg></span><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-16p2nqf"><span id="_r_1_" autocorrect="off" aria-roledescription="Number field" class="MuiInputBase-input MuiOutlinedInput-input css-j0y3mv" style="overflow: hidden; white-space: nowrap; width: 30px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-yg5cnv" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_2_" style="user-select: none; text-align: center;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><div class="MuiFormControl-root css-3ry3l4"><span class="MuiBox-root css-7sn4i6" role="presentation" style="touch-action: none; user-select: none;"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary css-1y8mk23" for="_r_5_">Number Spinner (Small)</label></span><div class="MuiBox-root css-k008qs"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-3ggpge" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; text-align: center;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13H5v-2h14z"></path></svg></span><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall css-16p2nqf"><span id="_r_5_" autocorrect="off" aria-roledescription="Number field" class="MuiInputBase-input MuiOutlinedInput-input css-1fb9oaw" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-19vduzl" aria-label="Increase" aria-disabled="false" aria-controls="base-ui-_r_6_" style="user-select: none; text-align: center;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><div class="MuiFormControl-root css-3ry3l4"><span class="MuiBox-root css-7sn4i6" role="presentation" style="touch-action: none; user-select: none;"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary Mui-error MuiFormLabel-filled css-1y8mk23" for="_r_9_">Spinner with Error</label></span><div class="MuiBox-root css-k008qs"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-3ggpge" aria-label="Decrease" aria-disabled="false" aria-controls="base-ui-_r_a_" style="user-select: none; text-align: center;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13H5v-2h14z"></path></svg></span><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-error MuiInputBase-formControl MuiInputBase-sizeSmall css-16p2nqf"><span id="_r_9_" autocorrect="off" aria-roledescription="Number field" class="MuiInputBase-input MuiOutlinedInput-input css-1fb9oaw" style="overflow: hidden; white-space: nowrap;">100</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary css-19vduzl" aria-label="Increase" data-disabled="" aria-disabled="true" aria-controls="base-ui-_r_a_" style="user-select: none; text-align: center;" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-v02hln{--variant-outlinedColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-top-left-radius:;border-bottom-left-radius:;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px 0px 1px 1px;border-style:solid none solid solid;border-image:none;border-top-color:;border-bottom-color:;border-left-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);border-top-right-radius:0px;border-bottom-right-radius:0px;border-right-color:currentcolor}.css-yg5cnv{--variant-outlinedColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-top-right-radius:;border-bottom-right-radius:;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px 1px 1px 0px;border-style:solid solid solid none;border-image:none;border-top-color:;border-right-color:;border-bottom-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);border-top-left-radius:0px;border-bottom-left-radius:0px;border-left-color:currentcolor}.css-3ggpge{--variant-outlinedColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-top-left-radius:;border-bottom-left-radius:;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border-width:1px 0px 1px 1px;border-style:solid none solid solid;border-image:none;border-top-color:;border-bottom-color:;border-left-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;border-top-right-radius:0px;border-bottom-right-radius:0px;border-right-color:currentcolor}.css-19vduzl{--variant-outlinedColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-top-right-radius:;border-bottom-right-radius:;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border-width:1px 1px 1px 0px;border-style:solid solid solid none;border-image:none;border-top-color:;border-right-color:;border-bottom-color:;background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;border-top-left-radius:0px;border-bottom-left-radius:0px;border-left-color:currentcolor}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-nbsdpt{display:flex;flex-direction:column;gap:calc(4 * var(--mui-spacing));justify-content:center}.css-3ry3l4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-3ry3l4 .MuiButton-root{border-color:var(--mui-palette-divider);min-width:0;background-color:var(--mui-palette-action-hover)}.css-3ry3l4 .MuiButton-root:not(.Mui-disabled){color:var(--mui-palette-text-primary)}.css-7sn4i6{user-select:none;width:max-content}.css-1y8mk23{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:inline-block;cursor:ew-resize;font-size:0.875rem;color:var(--mui-palette-text-primary);font-weight:500;line-height:1.5;margin-bottom:calc(0.5 * var(--mui-spacing))}.css-1y8mk23.Mui-focused{color:var(--mui-palette-primary-main)}.css-1y8mk23.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1y8mk23.Mui-error{color:var(--mui-palette-error-main)}.css-k008qs{display:flex}.css-v02hln.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-v02hln{color-adjust:exact}}.css-v02hln:hover{text-decoration:none}.css-v02hln.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-v02hln.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-v02hln:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-v02hln.Mui-disabled{border-right:0px}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-16p2nqf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:0;border-radius:0;flex:1}.css-16p2nqf.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-16p2nqf:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-16p2nqf:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-16p2nqf.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-16p2nqf.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-16p2nqf.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-16p2nqf.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-j0y3mv{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;text-align:center}.css-j0y3mv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-j0y3mv:focus{outline:0}.css-j0y3mv:invalid{box-shadow:none}.css-j0y3mv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-j0y3mv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-j0y3mv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-j0y3mv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-j0y3mv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-j0y3mv:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-j0y3mv:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-r2tnc2{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0;transition:width 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-yg5cnv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-yg5cnv{color-adjust:exact}}.css-yg5cnv:hover{text-decoration:none}.css-yg5cnv.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-yg5cnv.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-yg5cnv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-yg5cnv.Mui-disabled{border-left:0px}.css-3ggpge.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-3ggpge{color-adjust:exact}}.css-3ggpge:hover{text-decoration:none}.css-3ggpge.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-3ggpge.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-3ggpge:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-3ggpge.Mui-disabled{border-right:0px}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-1fb9oaw{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px;text-align:center}.css-1fb9oaw::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1fb9oaw:focus{outline:0}.css-1fb9oaw:invalid{box-shadow:none}.css-1fb9oaw::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1fb9oaw::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1fb9oaw:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1fb9oaw.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1fb9oaw:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1fb9oaw:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1fb9oaw:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-19vduzl.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-19vduzl{color-adjust:exact}}.css-19vduzl:hover{text-decoration:none}.css-19vduzl.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-19vduzl.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-19vduzl:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-19vduzl.Mui-disabled{border-left:0px}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<NumberSpinner label="Number Spinner" min={10} max={40} />
<NumberSpinner label="Number Spinner (Small)" size="small" />
<NumberSpinner
  label="Spinner with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details SpinnerDemo.tsx（コードの全体、27行）
```tsx:SpinnerDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberSpinner from './components/NumberSpinner';

export default function SpinnerDemo() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        justifyContent: 'center',
      }}
    >
      <NumberSpinner label="Number Spinner" min={10} max={40} />
      <NumberSpinner label="Number Spinner (Small)" size="small" />
      <NumberSpinner
        label="Spinner with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## 単位と通貨（Units and currency）

上の2つの入力欄は、どちらも入力欄の末尾の装飾を増やすボタンと減らすボタンに使っているため、そのスロットを単位や通貨の記号には使えません。代わりに[`format`](https://base-ui.com/react/components/number-field#NumberFieldRoot-format) propを使ってください。このpropは[`Intl.NumberFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options)を受け取り、Base UIの`NumberField.Root`へ渡されます。

```jsx
<NumberField label="Price" format={{ style: 'currency', currency: 'USD' }} />
```

## Base UIのAPI（Base UI API）

すべてのpropsの完全なリファレンスは、次のドキュメントを見てください。

- [`NumberField`](https://base-ui.com/react/components/number-field#api-reference)

# APIリファレンス

## NativeSelect API

ReactのNativeSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](#%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88select%EF%BC%89)

### インポート（Import）
```jsx
import NativeSelect from '@mui/material/NativeSelect';
// or
import { NativeSelect } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`<Select native />`の代わりになるもので、バンドルの大きさがずっと小さく済みます。

### Props
[Input](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#input-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | selectに入れる選択肢の要素です。<option>要素を渡せます。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| input | element | <Input /> | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | select要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select#attributes)です。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLSelectElement>) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（string）で取り出せます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 入力の値です。DOMのAPIはこれを文字列に変換します。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、NativeSelectでも[Input](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#input-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiNativeSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | selectコンポーネントのerrorのクラスに適用される状態のクラスです。 |
| .MuiNativeSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconFilled | iconFilled | variant="filled"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconOutlined | iconOutlined | variant="outlined"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconStandard | iconStandard | variant="standard"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiNativeSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiNativeSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NativeSelect/NativeSelect.js)を見ることを検討してください。

## Select API

ReactのSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](#%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88select%EF%BC%89)

### インポート（Import）
```jsx
import Select from '@mui/material/Select';
// or
import { Select } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#outlinedinput-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoWidth | bool | false | trueの場合、ポップオーバーの幅をメニューの中の項目に合わせて自動で決めます。そうでなければ、少なくともセレクトの入力欄の幅になります。 |
| children | node | \- | selectに入れる選択肢の要素です。nativeがfalseのときはMenuItemを、nativeがtrueのときはoptionを渡せます。⚠️nativeがfalseのとき、MenuItem要素は直接の子孫でなければなりません。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| defaultOpen | bool | false | trueの場合、コンポーネントを最初から開いた状態にします。コンポーネントの開閉の状態を制御しないとき（つまりopen propを指定しないとき）に使います。native propがfalse（既定）のときだけ使えます。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| displayEmpty | bool | false | trueの場合、何も選ばれていなくても値を表示します。意味のある値を表示するには、何も選ばれていないときに表示する値を返す関数をrenderValue propに渡せます。⚠️ このpropを使うときは、ラベルが空の表示値と重ならないようにしてください。ラベルは隠すか、縮んだ状態に固定してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| id | string | \- | ラッパー要素のid、またはnativeの場合はselect要素のidです。 |
| input | element | \- | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | input要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。nativeがtrueの場合は、select要素に適用されます。 |
| label | node | \- | [OutlinedInput#label](https://mui.com/material-ui/api/outlined-input/#props)を見てください。 |
| labelId | string | \- | 追加のラベルとして働く要素のIDです。Selectには、この追加のラベルと選択された値がラベルとして付きます。 |
| MenuProps | object | \- | [Menu](https://mui.com/material-ui/api/menu/)要素に適用されるpropsです。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| native | bool | false | trueの場合、コンポーネントはネイティブのselect要素を使います。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: SelectChangeEvent<Value>, child?: object) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: ブラウザの自動入力で起きた場合を除き、これはchangeイベントではなく汎用のイベントです。child nativeがfalse（既定）のときに選ばれたReact要素です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが閉じたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが開いたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントを表示します。native propがfalse（既定）のときだけ使えます。 |
| renderValue | func | \- | 選ばれた値をレンダーします。native propがfalse（既定）のときだけ使えます。シグネチャ:function(value: any) => ReactNodevalue: コンポーネントに渡された値です。 |
| SelectDisplayProps | object | \- | クリックできるdiv要素に適用されるpropsです。 |
| size | 'medium'\| 'small'\| string | \- | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | ''\| any | \- | 入力の値です。空の文字列を渡すと、どの選択肢も選択されません。使える選択肢をどれも選択したくない場合は、空の文字列''にしてください。値がオブジェクトの場合、選択されるには選択肢と参照として等しい必要があります。値がオブジェクトでない場合、選択されるには、その文字列表現が選択肢の文字列表現と一致する必要があります。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Selectでも[OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#outlinedinput-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスがある場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-iconOpen | iconOpen | ポップアップが開いている場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Select/Select.js)を見ることを検討してください。
