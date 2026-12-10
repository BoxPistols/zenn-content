---
title: "テーマのキー：palette.text"
---

`palette.text`は文字の色を決める3つの値です。本文、補足の文字、無効になった部品の文字を、濃さの違う3段で描き分けます。この章では、`palette.text`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.text.primary` | `rgba(0, 0, 0, 0.87)` | `#fff` | `--mui-palette-text-primary` |
| `palette.text.secondary` | `rgba(0, 0, 0, 0.6)` | `rgba(255, 255, 255, 0.7)` | `--mui-palette-text-secondary` |
| `palette.text.disabled` | `rgba(0, 0, 0, 0.38)` | `rgba(255, 255, 255, 0.5)` | `--mui-palette-text-disabled` |
| `palette.text.primaryChannel` | `0 0 0` | `255 255 255` | `--mui-palette-text-primaryChannel` |
| `palette.text.secondaryChannel` | `0 0 0` | `255 255 255` | `--mui-palette-text-secondaryChannel` |

`primaryChannel`と`secondaryChannel`の2つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。`disabled`の`Channel`のキーは作られません。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.text.primary</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div><div class="cell d"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div></div><div class="row"><code class="name">palette.text.secondary</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.6)"></span><span class="val">rgba(0, 0, 0, 0.6)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.7)"></span><span class="val">rgba(255, 255, 255, 0.7)</span></div></div><div class="row"><code class="name">palette.text.disabled</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.38)"></span><span class="val">rgba(0, 0, 0, 0.38)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.5)"></span><span class="val">rgba(255, 255, 255, 0.5)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

ライトの3つの値は、どれも黒（`rgba(0, 0, 0, …)`）の濃さを変えた色です。ダークの値は白の濃さを変えた色で、`primary`だけは半透明でない`#fff`です。半透明の色なので、置いた地の色が透けて見えます。

## どこに出る色か

次の見本は、3つの値を文字に使っている部品です。上から順に`primary`、`secondary`、`disabled`が使われます。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-h0rpk0"><div class="MuiStack-root css-gmiez0"><p class="MuiTypography-root MuiTypography-body1 css-z1c5j7">Write the release notes</p><p class="MuiTypography-root MuiTypography-body2 css-1jsdsn8">Due Friday, assigned to the docs team</p><p class="MuiTypography-root MuiTypography-body2 css-1io63an">Archived task</p></div><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-o7n312" role="tab" aria-selected="true">All</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-o7n312" role="tab" aria-selected="false">Mine</span><span class="MuiButtonBase-root Mui-disabled MuiTab-root MuiTab-textColorPrimary Mui-disabled css-o7n312" role="tab" aria-selected="false">Done</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 90px;"></span></div></div><div class="MuiStack-root css-kb1ajn"><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="_r_1_" id="_r_1_-label">Title</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" aria-describedby="_r_1_-helper-text" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input css-7733ki" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Review the plan</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Title</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained MuiFormHelperText-filled css-111pc4b" id="_r_1_-helper-text">Shown in the list</p></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-disabled MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="_r_2_" id="_r_2_-label">Owner</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-disabled MuiInputBase-formControl css-2dsasy"><span aria-invalid="false" aria-describedby="_r_2_-helper-text" id="_r_2_" class="MuiInputBase-input MuiOutlinedInput-input Mui-disabled css-7733ki" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Unassigned</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Owner</span></legend></fieldset></div><p class="MuiFormHelperText-root Mui-disabled MuiFormHelperText-sizeMedium MuiFormHelperText-contained MuiFormHelperText-filled css-111pc4b" id="_r_2_-helper-text">Locked</p></div></div><div class="MuiStack-root css-kb1ajn"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Notify me</span></label><label class="MuiFormControlLabel-root Mui-disabled MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium Mui-disabled MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input disabled="" data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label Mui-disabled css-fyswvn">Repeat weekly</span></label></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-h0rpk0{display:flex;flex-direction:column;width:100%;max-width:520px}.css-h0rpk0>:not(style):not(style){margin:0}.css-h0rpk0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-gmiez0{display:flex;flex-direction:column}.css-gmiez0>:not(style):not(style){margin:0}.css-gmiez0>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}.css-z1c5j7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-primary)}.css-1jsdsn8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.css-1io63an{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-disabled)}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-o7n312{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-o7n312.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o7n312{color-adjust:exact}}.css-o7n312.Mui-selected{color:var(--mui-palette-primary-main)}.css-o7n312.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-111pc4b{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-111pc4b.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-111pc4b.Mui-error{color:var(--mui-palette-error-main)}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1glot3e{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-1glot3e.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1glot3e{color-adjust:exact}}.css-1glot3e:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-1glot3e.Mui-checked,.css-1glot3e.MuiCheckbox-indeterminate{color:var(--mui-palette-primary-main)}.css-1glot3e.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: none){.css-1glot3e:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:WhereItShows.tsx
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* Typographyのcolorにtext.*を指定する */}
      <Stack spacing={0.5}>
        <Typography color="textPrimary">Write the release notes</Typography>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Typography variant="body2" color="textDisabled">
          Archived task
        </Typography>
      </Stack>
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" disabled />
      </Tabs>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
        <TextField label="Owner" defaultValue="Unassigned" helperText="Locked" disabled />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
        <FormControlLabel control={<Checkbox />} label="Repeat weekly" disabled />
      </Stack>
    </Stack>
  );
}
```

Typographyの`color`には、`textPrimary`、`textSecondary`、`textDisabled`を渡せます。Typographyは`palette.text`の下の文字の値を順に読み、`text`に名前の頭を大文字にして付けた値を作ります。`sx`では`color: 'text.secondary'`のように、キーをそのまま書けます。

## `palette.text.primary`

本文の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.87)`、ダークが`#fff`です。

v9.6.0の部品では、次のところに使われます。

- CssBaselineを置いたときの`body`の文字
- Paperの文字。Paperを土台にするCard、Dialog、Menu、Popoverの中の文字も、この色を受け継ぎます
- InputBaseの入力した文字（TextField、Select、Autocompleteの入力欄）
- TableCellの`head`と`body`の文字、TablePaginationの文字、並べ替えた列のTableSortLabelの文字
- Chipの`color="default"`の文字。Chipの削除のアイコンは、この色を`0.26`の濃さにした色で、ポインターを乗せると`0.4`になります
- 選択中の`color="standard"`のToggleButtonの文字。地は、この色に`palette.action.selectedOpacity`の濃さを掛けた色です
- StepLabelの現在の手順と完了した手順の文字、PaginationItemの文字、Sliderの範囲に入った目盛りのラベル
- ポインターを乗せたときの、OutlinedInputの枠の色とInputとFilledInputの下線の色
- `color="inherit"`のButtonの`text`と`outlined`に、ポインターを乗せたときの地。この色に`palette.action.hoverOpacity`の濃さを掛けた色です
- `color="default"`のAppBarの文字（CSSテーマ変数を使うとき）
- Skeletonの地。この色を、ライトでは`0.11`、ダークでは`0.13`の濃さにした色です

## `palette.text.secondary`

補足の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.6)`、ダークが`rgba(255, 255, 255, 0.7)`です。

v9.6.0の部品では、次のところに使われます。

- FormLabelとFormHelperTextの文字（TextFieldのラベルと補足の文字）
- 選択していないCheckboxとRadioの枠の色
- 選択していないTabの文字（`textColor`が`primary`か`secondary`のとき。既定は`primary`）
- 選択していないBottomNavigationActionの文字
- ListSubheaderの文字、Tableの`caption`の文字、TableCellの`footer`の文字
- TableSortLabelにポインターを乗せたときとフォーカスしたときの文字、並べ替えた列の矢印のアイコン
- Autocompleteの読み込み中（`loading`）と候補が無いときの文字
- Sliderの目盛りのラベル、StepLabelのラベルを囲む部分、SpeedDialActionのアイコンとラベル
- `underline="always"`と`color="textSecondary"`を指定したLinkの下線。この色を`0.4`の濃さにした色です

## `palette.text.disabled`

無効になった部品の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.38)`、ダークが`rgba(255, 255, 255, 0.5)`です。

v9.6.0の部品では、次のところに使われます。

- `disabled`のInputBaseの文字（Safariのために`-webkit-text-fill-color`にも同じ色を入れます）
- `disabled`のFormLabel、FormHelperText、FormControlLabelのラベルの文字
- `disabled`のTabの文字（`textColor`が`primary`か`secondary`のとき）
- まだ進んでいない手順のStepIconの丸
- `underline="always"`と`color="textDisabled"`を指定したLinkの下線

無効のときの見た目には、ほかに`palette.action.disabled`（アイコンや枠）と`palette.action.disabledOpacity`（部品の全体を薄くする）が使われます。部品によって、どれを使うかが違います。

## 変え方

`createTheme()`の`palette.text`に、変えたいキーだけを渡します。渡さなかったキーは既定値のままです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});
```

次の見本は、上のテーマで同じ部品を描いたものです。本文、ラベル、選択していないCheckbox、無効の入力欄の文字が、それぞれ変わります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-e6zdh1"><div class="MuiStack-root css-4jin6z"><div class="MuiBox-root css-mhkr05">text.primary: #1c2430</div><div class="MuiBox-root css-8jlt5z">text.secondary: #4a5565</div><div class="MuiBox-root css-8mkquc">text.disabled: rgba(28, 36, 48, 0.45)</div></div><p class="MuiTypography-root MuiTypography-body2 css-1uhwevx">Due Friday, assigned to the docs team</p><div class="MuiStack-root css-1eybjch"><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1t7x4tq" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-a5qmzo"><span aria-invalid="false" aria-describedby="_r_2_-helper-text" id="_r_2_" class="MuiInputBase-input MuiOutlinedInput-input css-mpg3im" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Review the plan</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Title</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained MuiFormHelperText-filled css-n4mz69" id="_r_2_-helper-text">Shown in the list</p></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-disabled MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1t7x4tq" data-shrink="true" for="_r_3_" id="_r_3_-label">Owner</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-disabled MuiInputBase-formControl css-a5qmzo"><span aria-invalid="false" id="_r_3_" class="MuiInputBase-input MuiOutlinedInput-input Mui-disabled css-mpg3im" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Unassigned</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Owner</span></legend></fieldset></div></div></div><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-1gvh4we"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-s7gq9o"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Notify me</span></label></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-e6zdh1{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff}.css-e6zdh1>:not(style):not(style){margin:0}.css-e6zdh1>:not(style)~:not(style){margin-top:16px}.css-4jin6z{display:flex;flex-direction:column}.css-4jin6z>:not(style):not(style){margin:0}.css-4jin6z>:not(style)~:not(style){margin-top:4px}.css-mhkr05{color:#1c2430}.css-8jlt5z{color:#4a5565}.css-8mkquc{color:rgba(28, 36, 48, 0.45)}.css-1uhwevx{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:#4a5565}.css-1eybjch{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-1t7x4tq{color:#4a5565;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1t7x4tq.Mui-focused{color:#1976d2}.css-1t7x4tq.Mui-disabled{color:rgba(28, 36, 48, 0.45)}.css-1t7x4tq.Mui-error{color:#d32f2f}.css-a5qmzo{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:#1c2430;box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:4px}.css-a5qmzo.Mui-disabled{color:rgba(28, 36, 48, 0.45);cursor:default}.css-a5qmzo:hover .MuiOutlinedInput-notchedOutline{border-color:#1c2430}@media (hover: none){.css-a5qmzo:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-a5qmzo.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-a5qmzo.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-a5qmzo.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.css-a5qmzo.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-mpg3im{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-mpg3im::-webkit-input-placeholder{color:currentColor;opacity:0.42;transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-mpg3im:focus{outline:0}.css-mpg3im:invalid{box-shadow:none}.css-mpg3im::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-mpg3im::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-mpg3im:focus::-webkit-input-placeholder{opacity:0.42}.css-mpg3im.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(28, 36, 48, 0.45)}.css-mpg3im:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-mpg3im:-webkit-autofill{border-radius:inherit}.css-5v2ak0{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0, 0, 0, 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-n4mz69{color:#4a5565;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-n4mz69.Mui-disabled{color:rgba(28, 36, 48, 0.45)}.css-n4mz69.Mui-error{color:#d32f2f}.css-1gvh4we{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-1gvh4we.Mui-disabled{cursor:default}.css-1gvh4we .MuiFormControlLabel-label.Mui-disabled{color:rgba(28, 36, 48, 0.45)}.css-s7gq9o{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:#4a5565}.css-s7gq9o.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-s7gq9o{color-adjust:exact}}.css-s7gq9o:hover{background-color:rgba(25, 118, 210, 0.04)}.css-s7gq9o.Mui-checked,.css-s7gq9o.MuiCheckbox-indeterminate{color:#1976d2}.css-s7gq9o.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: none){.css-s7gq9o:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:CustomText.tsx
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 文字の3つの値だけを変える。ほかのキーは既定値のまま
const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});

const KEYS = ['primary', 'secondary', 'disabled'] as const;

export default function CustomText() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
        <Stack spacing={0.5}>
          {KEYS.map((key) => (
            <Box key={key} sx={{ color: `text.${key}` }}>
              text.{key}: {theme.palette.text[key]}
            </Box>
          ))}
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
          <TextField label="Owner" defaultValue="Unassigned" disabled />
        </Stack>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
      </Stack>
    </ThemeProvider>
  );
}
```

`palette.text`は`palette.mode`で既定値が切り替わる値です。ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。片方だけ書くと、もう片方は既定値のままです。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { text: { primary: '#1c2430', secondary: '#4a5565' } } },
    dark: { palette: { text: { primary: '#e8ebf0', secondary: '#b4bcc8' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、`primary`と`secondary`について、赤・緑・青の数値を空白で区切った文字が作られます。

### `palette.text.primaryChannel`

`text.primary`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。元の色の透明度は含みません。

CSSテーマ変数を使うとき、`theme.alpha(theme.vars.palette.text.primary, 0.26)`のように変数の色に濃さを掛けると、`rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.26)`という値になります。Chipの削除のアイコン、ToggleButtonの地、`color="inherit"`のButtonにポインターを乗せたときの地、`underline="always"`と`color="textPrimary"`を指定したLinkの下線は、このキーを通して描かれます。Skeletonの地（`palette.Skeleton.bg`）も、このキーから作られます。

### `palette.text.secondaryChannel`

`text.secondary`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`underline="always"`と`color="textSecondary"`を指定したLinkの下線が、このキーを通して描かれます。

`text.primary`を`#nnnnnn`、`rgb()`、`hsl()`などで渡せば、`Channel`のキーは自動で作り直されます。CSSの`var()`のように数値に分けられない値を渡したときは、警告が出ます。そのときは`primaryChannel`も自分で渡します。`cssVariables: { nativeColor: true }`を指定したときは、`Channel`のキーは作られません。

## 型

`palette.text`の型は`TypeText`です。`createTheme()`に渡すときは`Partial<TypeText>`で、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteTextChannel`）にあります。

```ts
interface TypeText {
  primary: string;
  secondary: string;
  disabled: string;
}

interface PaletteTextChannel {
  primaryChannel: string;
  secondaryChannel: string;
}
```
