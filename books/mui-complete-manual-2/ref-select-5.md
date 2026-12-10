---
title: "部品：Select・Number Field（5/7）ネイティブ（Native）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Select](https://mui.com/material-ui/react-select/)
- [Number Field](https://mui.com/material-ui/react-number-field/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

[ネイティブのセレクト](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-select-3#%E3%83%8D%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E3%81%AE%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88native-select%EF%BC%89)では、select要素の`id`属性の値を`InputLabel`の`htmlFor`属性に渡して、ラベルを示すべきです。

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

枠付きの入力欄は、Material UIの枠付きの`TextField`と同じ構成部品のコンポーネント（`FormControl`、`OutlinedInput`、`InputLabel`、`FormHelperText`）を使い、末尾の装飾に増やすボタンと減らすボタンを置きます。詳しくは[Text Field（コンポーネント）](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-8#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%88components%EF%BC%89)を見てください。
