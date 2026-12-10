---
title: "部品：Text Field・Textarea Autosize（8/14）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので14章に分けています（これは8章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「LayoutTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#margin)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1mjoxqy"><div class="MuiBox-root css-71fa6b"></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="margin-none" id="margin-none-label">margin="none"</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="margin-none" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>margin="none"</span></legend></fieldset></div></div><div class="MuiBox-root css-71fa6b"></div><div class="MuiFormControl-root MuiFormControl-marginDense MuiTextField-root css-vjnxua"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="margin-dense" id="margin-dense-label">margin="dense"</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="margin-dense" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>margin="dense"</span></legend></fieldset></div></div><div class="MuiBox-root css-71fa6b"></div><div class="MuiFormControl-root MuiFormControl-marginNormal MuiTextField-root css-g7jkug"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="margin-normal" id="margin-normal-label">margin="normal"</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="margin-normal" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>margin="normal"</span></legend></fieldset></div></div><div class="MuiBox-root css-71fa6b"></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1mjoxqy{display:flex;flex-direction:column}.css-1mjoxqy .MuiTextField-root{width:25ch}.css-71fa6b{height:20px;background-color:rgba(255, 0, 0, 0.1)}*:where([data-theme="dark"]) .css-71fa6b{background-color:rgb(255 132 132 / 25%)}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-vjnxua{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin-top:8px;margin-bottom:4px}.css-g7jkug{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin-top:16px;margin-bottom:8px}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<RedBar />
<TextField label={'margin="none"'} id="margin-none" />
<RedBar />
<TextField label={'margin="dense"'} id="margin-dense" margin="dense" />
<RedBar />
<TextField label={'margin="normal"'} id="margin-normal" margin="normal" />
<RedBar />
```

:::details LayoutTextFields.tsx（コードの全体、36行）
```tsx:LayoutTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

function RedBar() {
  return (
    <Box
      sx={(theme) => ({
        height: 20,
        backgroundColor: 'rgba(255, 0, 0, 0.1)',
        ...theme.applyStyles('dark', {
          backgroundColor: 'rgb(255 132 132 / 25%)',
        }),
      })}
    />
  );
}

export default function LayoutTextFields() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        '& .MuiTextField-root': { width: '25ch' },
      }}
    >
      <RedBar />
      <TextField label={'margin="none"'} id="margin-none" />
      <RedBar />
      <TextField label={'margin="dense"'} id="margin-dense" margin="dense" />
      <RedBar />
      <TextField label={'margin="normal"'} id="margin-normal" margin="normal" />
      <RedBar />
    </Box>
  );
}
```
:::

## 幅いっぱい（Full width）

`fullWidth`を使うと、入力欄をコンテナの幅いっぱいに広げられます。

デモ「FullWidthTextField」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#full-width)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1gyr8kh"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="fullWidth" id="fullWidth-label">fullWidth</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl css-ycvdmh"><span aria-invalid="false" id="fullWidth" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>fullWidth</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1gyr8kh{width:500px;max-width:100%}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-ycvdmh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-ycvdmh.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-ycvdmh.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-ycvdmh.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<TextField fullWidth label="fullWidth" id="fullWidth" />
```

:::details FullWidthTextField.tsx（コードの全体、10行）
```tsx:FullWidthTextField.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function FullWidthTextField() {
  return (
    <Box sx={{ width: 500, maxWidth: '100%' }}>
      <TextField fullWidth label="fullWidth" id="fullWidth" />
    </Box>
  );
}
```
:::

## 非制御と制御（Uncontrolled vs. Controlled）

このコンポーネントは、制御された使い方も、非制御の使い方もできます。

:::message

- 親がpropsで管理するコンポーネントは「制御された」コンポーネントです。
- 自身のローカルな状態で管理するコンポーネントは「非制御の」コンポーネントです。

制御されたコンポーネントと非制御のコンポーネントについては、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)で詳しく説明されています。
:::

デモ「StateTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#uncontrolled-vs-controlled)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1mpjt4o" novalidate=""><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="outlined-controlled" id="outlined-controlled-label">Controlled</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="outlined-controlled" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;">Cat in the Hat</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Controlled</span></legend></fieldset></div></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="outlined-uncontrolled" id="outlined-uncontrolled-label">Uncontrolled</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" id="outlined-uncontrolled" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap;">foo</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Uncontrolled</span></legend></fieldset></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1mpjt4o>:not(style){margin:var(--mui-spacing);width:25ch}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<TextField
  id="outlined-controlled"
  label="Controlled"
  value={name}
  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  }}
/>
<TextField
  id="outlined-uncontrolled"
  label="Uncontrolled"
  defaultValue="foo"
/>
```

:::details StateTextFields.tsx（コードの全体、30行）
```tsx:StateTextFields.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function StateTextFields() {
  const [name, setName] = React.useState('Cat in the Hat');

  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField
        id="outlined-controlled"
        label="Controlled"
        value={name}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setName(event.target.value);
        }}
      />
      <TextField
        id="outlined-uncontrolled"
        label="Uncontrolled"
        defaultValue="foo"
      />
    </Box>
  );
}
```
:::

## コンポーネント（Components）

`TextField`は、より小さなコンポーネント（[`FormControl`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#formcontrol-api)、[`Input`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#input-api)、[`FilledInput`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#filledinput-api)、[`InputLabel`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#inputlabel-api)、[`OutlinedInput`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#outlinedinput-api)、[`FormHelperText`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#formhelpertext-api)）から組み立てられています。これらを直接使うと、フォームの入力欄を大きくカスタマイズできます。

`TextField`コンポーネントに、HTMLのinput要素のいくつかのネイティブの属性が無いことに気づいたかもしれません。これは意図したものです。このコンポーネントは、よく使われる属性を扱います。それ以外は、次のデモのように、中にあるコンポーネントを利用者が使います。それでも、決まりきった記述を避けたいときは、`slotProps.htmlInput`（と`slotProps.input`、`slotProps.inputLabel`）を使えます。
