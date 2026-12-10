---
title: "テーマのキー：部品ごとの色（AlertからInputまで）（2/2）palette.Chip.defaultBorder"
---

## `palette.Chip.defaultBorder`

`variant="outlined"`のChipの枠の色です。`color`を指定していない（`color="default"`の）Chipに出ます。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-700, #616161)`です。`color="primary"`などを指定したChipの枠は、その色から作られます。

## `palette.Chip.defaultAvatarColor`

Chipの`avatar`に置いたAvatarの文字の色です。既定値は、ライトが`var(--mui-palette-common-black, #000)`、ダークが`var(--mui-palette-common-white, #fff)`です。`color="primary"`と`color="secondary"`のChipでは、その色の`contrastText`で上書きされます。

## `palette.Chip.defaultIconColor`

Chipの`icon`に置いたアイコンの色です。アイコン自身に`color`のpropが無く、Chipも`color="default"`のときに使われます。既定値は、ライトが`var(--mui-palette-grey-700, #616161)`、ダークが`var(--mui-palette-grey-300, #e0e0e0)`です。

## `palette.FilledInput.bg`

`variant="filled"`の入力欄（FilledInput）の地の色です。フォーカスしているときも、この色です。既定値は、ライトが`rgba(0, 0, 0, 0.06)`、ダークが`rgba(255, 255, 255, 0.09)`です。

## `palette.FilledInput.hoverBg`

FilledInputにポインターを乗せたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.09)`、ダークが`rgba(255, 255, 255, 0.13)`です。タッチの環境（`@media (hover: none)`）では、`bg`の色に戻ります。

## `palette.FilledInput.disabledBg`

無効にした（`disabled`の）FilledInputの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

## `palette.Input.autofillWebkitBoxShadow`

ブラウザーが入力欄を自動で埋めたとき（`:-webkit-autofill`）に、入力欄に付ける影です。既定値は、ライトが`none`、ダークが`0 0 0 100px #266798 inset`です。

ブラウザーは自動で埋めた欄に独自の地の色を付けます。ダークでは、内側に大きい影を描いてその色を覆い、青い地にします。あわせて、ダークでは文字とカーソルの色を`#fff`にします。この影を読むのは、FilledInput（`variant="filled"`）とOutlinedInput（`variant="outlined"`）です。名前に`Input`とありますが、下線だけの`variant="standard"`の欄（Input）は、この影を使いません。

## 変え方

部品ごとの色は、`createTheme()`の`colorSchemes`の下に、配色ごとに渡します。渡したキーだけが置き換わり、ほかのキーは計算されます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        Alert: { infoStandardBg: '#ede7f6', infoColor: '#311b92' },
        Chip: { defaultBorder: '#5e35b1' },
        FilledInput: { bg: 'rgba(94, 53, 177, 0.08)' },
      },
    },
    dark: {
      palette: {
        Alert: { infoStandardBg: '#1f1633', infoColor: '#d1c4e9' },
        Chip: { defaultBorder: '#b39ddb' },
        FilledInput: { bg: 'rgba(179, 157, 219, 0.12)' },
      },
    },
  },
});
```

`createTheme({ cssVariables: true, palette: { Alert: { … } } })`のように`palette`の直下に書いても、実行時は同じ結果になります。ただしv9.6.0の型では、`palette`に渡す値（`PaletteOptions`）に`Alert`などのキーが無く、型の検査で止まります。型を通すには`colorSchemes`の下に書きます。

画面の一部だけ色を変えたいときは、テーマを作り直さずに、CSS変数を上書きできます。部品のスタイルは`var(--mui-palette-Alert-infoStandardBg)`のように変数を参照しているので、囲んだ要素で変数に値を入れると、その中の部品だけが変わります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-8r4adg"><div class="MuiStack-root css-dzgy7m"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorInfo MuiAlert-standard css-3wb39w" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">Default info alert.</div></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-zi6t3t"><span class="MuiChip-label css-qbwvub">Default chip</span></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled css-17avigf" data-shrink="true" for="_r_1_" id="_r_1_-label">Default field</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl css-14kig9k"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiFilledInput-input css-19v6m" style="overflow: hidden; white-space: nowrap;">Plan sprint</span></div></div></div><div class="MuiStack-root css-104i2cc"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorInfo MuiAlert-standard css-3wb39w" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">Overridden info alert.</div></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-zi6t3t"><span class="MuiChip-label css-qbwvub">Overridden chip</span></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled css-17avigf" data-shrink="true" for="_r_2_" id="_r_2_-label">Overridden field</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl css-14kig9k"><span aria-invalid="false" id="_r_2_" class="MuiInputBase-input MuiFilledInput-input css-19v6m" style="overflow: hidden; white-space: nowrap;">Plan sprint</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-info-main:#0288d1;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-Alert-infoColor:rgb(1, 67, 97);--mui-palette-Alert-infoStandardBg:rgb(229, 246, 253);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main, #0288d1);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-FilledInput-bg:rgba(0, 0, 0, 0.06);--mui-palette-FilledInput-hoverBg:rgba(0, 0, 0, 0.09);--mui-palette-FilledInput-disabledBg:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-info-main:#29b6f6;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-Alert-infoColor:rgb(184, 231, 251);--mui-palette-Alert-infoStandardBg:rgb(7, 19, 24);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main, #29b6f6);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700, #616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-FilledInput-bg:rgba(255, 255, 255, 0.09);--mui-palette-FilledInput-hoverBg:rgba(255, 255, 255, 0.13);--mui-palette-FilledInput-disabledBg:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;--mui-overlays-0:none;color-scheme:dark}.css-104i2cc{--mui-palette-Alert-infoStandardBg:#ede7f6;--mui-palette-Alert-infoColor:#311b92;--mui-palette-Alert-infoIconColor:#5e35b1;--mui-palette-Chip-defaultBorder:#5e35b1;--mui-palette-FilledInput-bg:rgba(94, 53, 177, 0.08);display:flex;flex-direction:column;flex:1 1 240px}:where([data-theme="dark"]) .css-104i2cc{--mui-palette-Alert-infoStandardBg:#1f1633;--mui-palette-Alert-infoColor:#d1c4e9;--mui-palette-Alert-infoIconColor:#b39ddb;--mui-palette-Chip-defaultBorder:#b39ddb;--mui-palette-FilledInput-bg:rgba(179, 157, 219, 0.12)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8r4adg{display:flex;flex-direction:row;gap:calc(3 * var(--mui-spacing));flex-wrap:wrap;width:100%}.css-dzgy7m{display:flex;flex-direction:column;flex:1 1 240px}.css-dzgy7m>:not(style):not(style){margin:0}.css-dzgy7m>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.css-3wb39w{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-infoColor);background-color:var(--mui-palette-Alert-infoStandardBg)}.css-3wb39w .MuiAlert-icon{color:var(--mui-palette-Alert-infoIconColor)}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-zi6t3t{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);align-self:flex-start}.css-zi6t3t.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-zi6t3t .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-zi6t3t .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-zi6t3t .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-zi6t3t .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-zi6t3t .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-zi6t3t.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-zi6t3t.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-zi6t3t .MuiChip-avatar{margin-left:4px}.css-zi6t3t .MuiChip-icon{margin-left:4px}.css-zi6t3t .MuiChip-deleteIcon{margin-right:5px}.css-qbwvub{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-17avigf{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(12px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;transform:translate(12px, 7px) scale(0.75);max-width:calc(133% - 24px)}.css-17avigf.Mui-focused{color:var(--mui-palette-primary-main)}.css-17avigf.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-17avigf.Mui-error{color:var(--mui-palette-error-main)}.css-14kig9k{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-14kig9k.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-14kig9k:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-14kig9k:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-14kig9k.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-14kig9k.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-14kig9k::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-14kig9k.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-14kig9k.Mui-error::before,.css-14kig9k.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-14kig9k::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-14kig9k:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid var(--mui-palette-text-primary)}.css-14kig9k.Mui-disabled:before{border-bottom-style:dotted}.css-14kig9k::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-19v6m{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.css-19v6m::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-19v6m:focus{outline:0}.css-19v6m:invalid{box-shadow:none}.css-19v6m::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-19v6m::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-19v6m:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-19v6m.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-19v6m:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-19v6m:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-19v6m:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-104i2cc>:not(style):not(style){margin:0}.css-104i2cc>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:OverrideTokens.tsx
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

export default function OverrideTokens() {
  return (
    <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack spacing={1.5} sx={{ flex: '1 1 240px' }}>
        <Alert severity="info">Default info alert.</Alert>
        <Chip variant="outlined" label="Default chip" sx={{ alignSelf: 'flex-start' }} />
        <TextField variant="filled" label="Default field" defaultValue="Plan sprint" />
      </Stack>
      {/* 部品ごとの色はCSS変数なので、囲んだ要素で変数を上書きすると中の部品だけが変わる */}
      <Stack
        spacing={1.5}
        sx={[
          {
            flex: '1 1 240px',
            '--mui-palette-Alert-infoStandardBg': '#ede7f6',
            '--mui-palette-Alert-infoColor': '#311b92',
            '--mui-palette-Alert-infoIconColor': '#5e35b1',
            '--mui-palette-Chip-defaultBorder': '#5e35b1',
            '--mui-palette-FilledInput-bg': 'rgba(94, 53, 177, 0.08)',
          },
          (theme) =>
            theme.applyStyles('dark', {
              '--mui-palette-Alert-infoStandardBg': '#1f1633',
              '--mui-palette-Alert-infoColor': '#d1c4e9',
              '--mui-palette-Alert-infoIconColor': '#b39ddb',
              '--mui-palette-Chip-defaultBorder': '#b39ddb',
              '--mui-palette-FilledInput-bg': 'rgba(179, 157, 219, 0.12)',
            }),
        ]}
      >
        <Alert severity="info">Overridden info alert.</Alert>
        <Chip variant="outlined" label="Overridden chip" sx={{ alignSelf: 'flex-start' }} />
        <TextField variant="filled" label="Overridden field" defaultValue="Plan sprint" />
      </Stack>
    </Stack>
  );
}
```

:::message
入れ子の`ThemeProvider`に、外と同じ接頭辞（`cssVarPrefix`）のCSSテーマ変数のテーマを渡すと、中の`ThemeProvider`はCSS変数を書き出しません（`@mui/system/cssVars/createCssVarsProvider.js`）。そのため、中のテーマで部品ごとの色を変えても画面に出ません。画面の一部だけ変えるときは、上のようにCSS変数を上書きするか、接頭辞を変えたテーマを使います。
:::

## 型

部品ごとの色の型は、部品ごとに`PaletteAlert`、`PaletteAppBar`のように分かれています。`createTheme()`の`colorSchemes`に渡すときは、どのキーも省けます（`Partial<PaletteAlert>`）。

```ts
interface PaletteAlert {
  errorColor: string;
  infoColor: string;
  successColor: string;
  warningColor: string;
  errorFilledBg: string;
  infoFilledBg: string;
  successFilledBg: string;
  warningFilledBg: string;
  errorFilledColor: string;
  infoFilledColor: string;
  successFilledColor: string;
  warningFilledColor: string;
  errorStandardBg: string;
  infoStandardBg: string;
  successStandardBg: string;
  warningStandardBg: string;
  errorIconColor: string;
  infoIconColor: string;
  successIconColor: string;
  warningIconColor: string;
}

interface PaletteAppBar {
  defaultBg: string;
  darkBg: string;
  darkColor: string;
}

interface PaletteAvatar {
  defaultBg: string;
}

interface PaletteButton {
  inheritContainedBg: string;
  inheritContainedHoverBg: string;
}

interface PaletteChip {
  defaultBorder: string;
  defaultAvatarColor: string;
  defaultIconColor: string;
}

interface PaletteFilledInput {
  bg: string;
  hoverBg: string;
  disabledBg: string;
}

interface PaletteInput {
  autofillWebkitBoxShadow: string;
}
```

`theme.palette.Alert`を型のうえで読むには、`CssThemeVariables`を広げて、CSSテーマ変数を使うことを宣言します。

```ts
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}
```
