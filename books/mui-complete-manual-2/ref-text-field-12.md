---
title: "部品：Text Field・Textarea Autosize（12/13）制限（Limitations）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので13章に分けています（これは12章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Textarea Autosize](https://mui.com/material-ui/react-textarea-autosize/)
- [FilledInput API](https://mui.com/material-ui/api/filled-input/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 制限（Limitations）

### 縮小（Shrink）

入力欄のラベルの「縮小」の状態は、常に正しいとは限りません。入力欄のラベルは、入力欄に何かが表示されたらすぐに縮むはずです。しかし、状況によっては「縮小」の状態を判断できません（日時の入力欄、Stripeの入力欄）。ラベルと内容が重なることがあります。

![shrink](https://mui.com/static/images/text-fields/shrink.png)

この問題を回避するには、ラベルの「縮小」の状態を強制します。

```jsx
<TextField slotProps={{ inputLabel: { shrink: true } }} />
```

または

```jsx
<InputLabel shrink>Count</InputLabel>
```

### 浮かぶラベル（Floating label）

浮かぶラベルは絶対位置で配置されます。ページのレイアウトには影響しません。正しく表示されるよう、入力欄をラベルより大きくしてください。

### type="number"

:::message alert
使い勝手の問題が起こりうるため、テキストフィールドで`type="number"`を使うことはおすすめしません。

- 一部の数字ではない文字（'e'、'+'、'-'、'.'）を受け付け、それ以外の文字は知らせずに捨てます
- スクロールで数を増減させる機能のせいで、意図しない、気づきにくい変更が起こることがあります
- ほかにもあります。`<input type="number">`の制限について詳しくは、[Why the GOV.UK Design System team changed the input type for numbers](https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/)を見てください

  :::

数の検証をするテキストフィールドが必要なときは、代わりに[Number Field](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-select-5#%E6%95%B0%E5%80%A4%E3%81%AE%E5%85%A5%E5%8A%9B%E6%AC%84%EF%BC%88number-field%EF%BC%89)を使えます。

### 補助テキスト（Helper text）

補助テキストのpropは、テキストフィールドの高さに影響します。補助テキストのあるテキストフィールドと無いテキストフィールドを横に並べると、高さがそろいません。例を示します。

デモ「HelperTextMisaligned」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#helper-text)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-b6h54e"><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="demo-helper-text-misaligned" id="demo-helper-text-misaligned-label">Name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" aria-describedby="demo-helper-text-misaligned-helper-text" id="demo-helper-text-misaligned" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Name</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b" id="demo-helper-text-misaligned-helper-text">Please enter your name</p></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="demo-helper-text-misaligned-no-helper" id="demo-helper-text-misaligned-no-helper-label">Name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="demo-helper-text-misaligned-no-helper" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Name</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-b6h54e{display:flex;align-items:center}.css-b6h54e>:not(style){margin:var(--mui-spacing)}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-111pc4b{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-111pc4b.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-111pc4b.Mui-error{color:var(--mui-palette-error-main)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<TextField
  helperText="Please enter your name"
  id="demo-helper-text-misaligned"
  label="Name"
/>
<TextField id="demo-helper-text-misaligned-no-helper" label="Name" />
```

:::details HelperTextMisaligned.tsx（コードの全体、15行）
```tsx:HelperTextMisaligned.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function HelperTextMisaligned() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
      <TextField
        helperText="Please enter your name"
        id="demo-helper-text-misaligned"
        label="Name"
      />
      <TextField id="demo-helper-text-misaligned-no-helper" label="Name" />
    </Box>
  );
}
```
:::

これは、`helperText` propに空白の文字を1つ渡すと直せます。

デモ「HelperTextAligned」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#helper-text)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-b6h54e"><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="demo-helper-text-aligned" id="demo-helper-text-aligned-label">Name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" aria-describedby="demo-helper-text-aligned-helper-text" id="demo-helper-text-aligned" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Name</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b" id="demo-helper-text-aligned-helper-text">Please enter your name</p></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="demo-helper-text-aligned-no-helper" id="demo-helper-text-aligned-no-helper-label">Name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" aria-describedby="demo-helper-text-aligned-no-helper-helper-text" id="demo-helper-text-aligned-no-helper" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Name</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-111pc4b" id="demo-helper-text-aligned-no-helper-helper-text"><span class="notranslate" aria-hidden="true">​</span></p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-b6h54e{display:flex;align-items:center}.css-b6h54e>:not(style){margin:var(--mui-spacing)}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-111pc4b{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-111pc4b.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-111pc4b.Mui-error{color:var(--mui-palette-error-main)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<TextField
  helperText="Please enter your name"
  id="demo-helper-text-aligned"
  label="Name"
/>
<TextField
  helperText=" "
  id="demo-helper-text-aligned-no-helper"
  label="Name"
/>
```

:::details HelperTextAligned.tsx（コードの全体、19行）
```tsx:HelperTextAligned.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function HelperTextAligned() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
      <TextField
        helperText="Please enter your name"
        id="demo-helper-text-aligned"
        label="Name"
      />
      <TextField
        helperText=" "
        id="demo-helper-text-aligned-no-helper"
        label="Name"
      />
    </Box>
  );
}
```
:::

## 他社の入力のライブラリーとの統合（Integration with 3rd party input libraries）

他社のライブラリーを使って、入力欄の書式を整えられます。`inputComponent`プロパティーで、`<input>`要素の独自の実装を渡す必要があります。

次のデモでは、[react-imask](https://github.com/uNmAnNeR/imaskjs)と[react-number-format](https://github.com/s-yadav/react-number-format)のライブラリーを使っています。同じ考え方は、たとえば[react-stripe-element](https://github.com/mui/material-ui/issues/16037)にも使えます。

デモ「FormattedInputs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#integration-with-3rd-party-input-libraries)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-wv4kyk" data-shrink="true" for="_r_1_-input">react-imask</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl css-180jeg1"><span aria-invalid="false" id="_r_1_-input" class="MuiInputBase-input MuiInput-input css-1t28bpd" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">(100) 000-0000</span></div></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc" inputmode="numeric"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-wv4kyk" data-shrink="true" for="_r_2_" id="_r_2_-label">react-number-format</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl css-180jeg1"><span aria-invalid="false" id="_r_2_" class="MuiInputBase-input MuiInput-input css-1t28bpd" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">$1,320</span></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-wv4kyk{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-wv4kyk.Mui-focused{color:var(--mui-palette-primary-main)}.css-wv4kyk.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-wv4kyk.Mui-error{color:var(--mui-palette-error-main)}.css-180jeg1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative}.css-180jeg1.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-180jeg1,.MuiInputLabel-root+.css-180jeg1{margin-top:16px}.css-180jeg1::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-180jeg1.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-180jeg1.Mui-error::before,.css-180jeg1.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-180jeg1::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-180jeg1:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-180jeg1:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-180jeg1.Mui-disabled:before{border-bottom-style:dotted}.css-180jeg1::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1t28bpd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1t28bpd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1t28bpd:focus{outline:0}.css-1t28bpd:invalid{box-shadow:none}.css-1t28bpd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1t28bpd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1t28bpd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details FormattedInputs.tsx（コード、71行）
```tsx:FormattedInputs.tsx
import * as React from 'react';
import { IMaskInput } from 'react-imask';
import { NumericFormat } from 'react-number-format';
import Stack from '@mui/material/Stack';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';

interface CustomProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
}

const TextMaskCustom = React.forwardRef<HTMLInputElement, CustomProps>(
  function TextMaskCustom(props, ref) {
    const { onChange, ...other } = props;
    return (
      <IMaskInput
        {...other}
        mask="(#00) 000-0000"
        definitions={{
          '#': /[1-9]/,
        }}
        inputRef={ref}
        onAccept={(value: any) => onChange({ target: { name: props.name, value } })}
        overwrite
      />
    );
  },
);

export default function FormattedInputs() {
  const id = React.useId();
  const [values, setValues] = React.useState({
    textmask: '(100) 000-0000',
    numberformat: '1320',
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <Stack direction="row" spacing={2}>
      <FormControl variant="standard">
        <InputLabel htmlFor={`${id}-input`}>react-imask</InputLabel>
        <Input
          value={values.textmask}
          onChange={handleChange}
          name="textmask"
          id={`${id}-input`}
          inputComponent={TextMaskCustom as any}
        />
      </FormControl>
      <NumericFormat
        value={values.numberformat}
        onChange={handleChange}
        customInput={TextField}
        thousandSeparator
        valueIsNumericString
        prefix="$"
        variant="standard"
        label="react-number-format"
      />
    </Stack>
  );
}
```
:::

渡す入力のコンポーネントは、次のインターフェースを実装した値を持つrefを公開する必要があります。

```ts
interface InputElement {
  focus(): void;
  value?: string;
}
```

```jsx
const MyInputComponent = React.forwardRef((props, ref) => {
  const { component: Component, ...other } = props;

  // implement `InputElement` interface
  React.useImperativeHandle(ref, () => ({
    focus: () => {
      // logic to focus the rendered component from 3rd party belongs here
    },
    // hiding the value e.g. react-stripe-elements
  }));

  // `Component` will be your `SomeThirdPartyComponent` from below
  return <Component {...other} />;
});

// usage
<TextField
  slotProps={{
    input: {
      inputComponent: MyInputComponent,
      inputProps: {
        component: SomeThirdPartyComponent,
      },
    },
  }}
/>;
```

## アクセシビリティ（Accessibility）

テキストフィールドをアクセシブルにするには、入力欄をラベルと補助テキストに結び付ける必要があります。中にあるDOMのノードは、次の構造にします。

```jsx
<div class="form-control">
  <label for="my-input">Email address</label>
  <input id="my-input" aria-describedby="my-helper-text" />
  <span id="my-helper-text">We'll never share your email.</span>
</div>
```

- `TextField`コンポーネントを使っている場合は、一意の`id`を渡すだけで済みます。ただし、`TextField`をクライアント側だけで使う場合は不要です。UIがハイドレーションされるまで、`id`を明示していない`TextField`には、ラベルが結び付きません。
- コンポーネントを組み立てて使う場合は、次のようにします。

```jsx
<FormControl>
  <InputLabel htmlFor="my-input">Email address</InputLabel>
  <Input id="my-input" aria-describedby="my-helper-text" />
  <FormHelperText id="my-helper-text">We'll never share your email.</FormHelperText>
</FormControl>
```

## 補完するプロジェクト（Supplementary projects）

より高度な使い方では、次のものが役に立つかもしれません。

- [react-hook-form-mui](https://github.com/dohomi/react-hook-form-mui)：Material UIと[react-hook-form](https://react-hook-form.com/)を組み合わせたものです。
- [formik-material-ui](https://github.com/stackworx/formik-mui)：Material UIを[formik](https://formik.org/)と一緒に使うためのバインディングです。
- [mui-rff](https://github.com/lookfirst/mui-rff)：Material UIを[React Final Form](https://final-form.org/react)と一緒に使うためのバインディングです。
- [@ui-schema/ds-material](https://www.npmjs.com/package/@ui-schema/ds-material)：Material UIを[UI Schema](https://github.com/ui-schema/ui-schema)と一緒に使うためのバインディングです。JSON Schemaに対応しています。

# 高さが自動で変わるテキストエリア（Textarea Autosize）

Textarea Autosizeコンポーネントは、中の内容の長さに合わせて高さを自動で調整します。

:::message
【この本の注釈】このページの要点
- `TextareaAutosize`は、ネイティブの`<textarea>`の代わりに使うユーティリティーのコンポーネントです
- キーボードからの入力やウィンドウの大きさの変更に合わせて、高さが自動で変わります
- 空のときは1行で表示されます
- 最小の高さは`minRows`、最大の高さは`maxRows`で、行数で指定します
:::

## はじめに（Introduction）

Textarea Autosizeは、HTMLのネイティブの`<textarea>`の代わりになるユーティリティーのコンポーネントです。キーボードからの入力や、ウィンドウの大きさが変わったときのイベントに応じて、高さが自動で調整されます。

既定では、空のTextarea Autosizeコンポーネントは、次のデモのように1行でレンダーされます。

デモ「EmptyTextarea」（[公式サイトで動きを見る](https://mui.com/material-ui/react-textarea-autosize/#introduction)）

```html-embed
<div class="mui-demo"><div aria-label="empty textarea" style="width: 200px; height: 21px; overflow: hidden; font-family: monospace; font-size: 13.3333px; line-height: normal; letter-spacing: normal; white-space: pre-wrap; color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); cursor: text; padding: 2px; border-width: 1px; border-style: solid; border-color: rgb(118, 118, 118); overflow-wrap: break-word;"><span style="opacity: 1;">Empty</span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<TextareaAutosize
  aria-label="empty textarea"
  placeholder="Empty"
  style={{ width: 200 }}
/>
```

:::details EmptyTextarea.tsx（コードの全体、11行）
```tsx:EmptyTextarea.tsx
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function EmptyTextarea() {
  return (
    <TextareaAutosize
      aria-label="empty textarea"
      placeholder="Empty"
      style={{ width: 200 }}
    />
  );
}
```
:::

## 基本（Basics）

### インポート（Import）

```jsx
import TextareaAutosize from '@mui/material/TextareaAutosize';
```

### 最小の高さ（Minimum height）

`minRows` propで、コンポーネントの最小の高さを決めます。

デモ「MinHeightTextarea」（[公式サイトで動きを見る](https://mui.com/material-ui/react-textarea-autosize/#minimum-height)）

```html-embed
<div class="mui-demo"><div aria-label="minimum height" style="width: 200px; height: 51px; font-family: monospace; font-size: 13.3333px; line-height: normal; letter-spacing: normal; white-space: pre-wrap; color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); cursor: text; padding: 2px; border-width: 1px; border-style: solid; border-color: rgb(118, 118, 118); overflow: auto; overflow-wrap: break-word;"><span style="opacity: 1;">Minimum 3 rows</span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<TextareaAutosize
  aria-label="minimum height"
  minRows={3}
  placeholder="Minimum 3 rows"
  style={{ width: 200 }}
/>
```

:::details MinHeightTextarea.tsx（コードの全体、12行）
```tsx:MinHeightTextarea.tsx
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function MinHeightTextarea() {
  return (
    <TextareaAutosize
      aria-label="minimum height"
      minRows={3}
      placeholder="Minimum 3 rows"
      style={{ width: 200 }}
    />
  );
}
```
:::

### 最大の高さ（Maximum height）

`maxRows` propで、コンポーネントの最大の高さを決めます。

デモ「MaxHeightTextarea」（[公式サイトで動きを見る](https://mui.com/material-ui/react-textarea-autosize/#maximum-height)）

```tsx
<TextareaAutosize
  maxRows={4}
  aria-label="maximum height"
  placeholder="Maximum 4 rows"
  defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
      ut labore et dolore magna aliqua."
  style={{ width: 200 }}
/>
```

:::details MaxHeightTextarea.tsx（コードの全体、14行）
```tsx:MaxHeightTextarea.tsx
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function MaxHeightTextarea() {
  return (
    <TextareaAutosize
      maxRows={4}
      aria-label="maximum height"
      placeholder="Maximum 4 rows"
      defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua."
      style={{ width: 200 }}
    />
  );
}
```
:::

# APIリファレンス

## FilledInput API

ReactのFilledInputコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field#%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E3%83%95%E3%82%A3%E3%83%BC%E3%83%AB%E3%83%89%EF%BC%88text-field%EF%BC%89)

### インポート（Import）
```jsx
import FilledInput from '@mui/material/FilledInput';
// or
import { FilledInput } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[InputBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#inputbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | \- | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'primary'\| 'secondary'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'primary'）です。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| disableUnderline | bool | false | trueの場合、inputに下線が付きません。 |
| endAdornment | node | \- | このコンポーネントの末尾に置くInputAdornmentです。 |
| error | bool | \- | trueの場合、inputはエラーを示します。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| hiddenLabel | bool | false | trueの場合、ラベルを隠します。FilledInputの密度を上げるために使います。input要素には必ずaria-labelを付けてください。 |
| id | string | \- | input要素のidです。 |
| inputComponent | elementType | 'input' | input要素に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| inputProps | object | {} | input要素に適用される[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| margin | 'dense'\| 'none' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'none'）です。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、[TextareaAutosize](https://mui.com/material-ui/react-textarea-autosize/)要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| readOnly | bool | \- | 利用者がフィールドの値を変えられないようにします（フィールドの操作自体は妨げません）。 |
| required | bool | \- | trueの場合、input要素は必須になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| slotProps | { input?: object, root?: object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| startAdornment | node | \- | このコンポーネントの先頭に置くInputAdornmentです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、FilledInputでも[InputBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#inputbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiFilledInput`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。
