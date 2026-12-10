---
title: "部品：Autocomplete"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Autocomplete API](https://mui.com/material-ui/api/autocomplete/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# オートコンプリート（Autocomplete）

オートコンプリートは、普通の文字の入力欄に、候補の選択肢のパネルを足したものです。

このウィジェットは、1行のテキストボックスの値を決める次の2種類の場面で役に立ちます。

1. テキストボックスの値を、あらかじめ決めた許される値の中から選ばなければならない場面。たとえば、場所の欄には正しい場所の名前が入っていなければなりません。[コンボボックス](#%E3%82%B3%E3%83%B3%E3%83%9C%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88combo-box%EF%BC%89)を使います。
2. テキストボックスにはどんな値を入れてもよいが、入りそうな値を利用者に提案すると役に立つ場面。たとえば、検索の欄では、似た検索や以前の検索を提案して利用者の手間を省けます。[フリーソロ](#%E3%83%95%E3%83%AA%E3%83%BC%E3%82%BD%E3%83%AD%EF%BC%88free-solo%EF%BC%89)を使います。

「react-select」と「downshift」のパッケージを改良したものを目指しています。

:::message
【この本の注釈】このページの要点
- 決まった選択肢から選ぶならコンボボックス、自由に入力させるなら`freeSolo`を使います
- 選択肢の形は`getOptionLabel`で、比べ方は`isOptionEqualToValue`で、値の取り出し方は`getOptionValue`で変えられます
- 選んだ値（`value`）と入力欄の文字（`inputValue`）は別々の状態で、別々に制御します
- 描画を伴わない`useAutocomplete()`フックがあり、Autocompleteもこのフックで作られています
- 絞り込みは`createFilterOptions`で変えられ、`filterOptions`に渡します
:::

## コンボボックス（Combo box）

値は、あらかじめ決めた許される値の中から選ばなければなりません。

デモ「ComboBox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#combo-box)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Movie</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Movie</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  disablePortal
  options={top100Films}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Movie" />}
/>
```

:::details ComboBox.tsx（コードの全体、14行）
```tsx:ComboBox.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import top100Films from './top100Films';

export default function ComboBox() {
  return (
    <Autocomplete
      disablePortal
      options={top100Films}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Movie" />}
    />
  );
}
```
:::

### 選択肢の形（Options structure）

既定では、コンポーネントは次の形の選択肢を受け取ります。

```ts
interface AutocompleteOption {
  label: string;
}
// or
type AutocompleteOption = string;
```

たとえば次のとおりです。

```js
const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'Pulp Fiction', id: 2 },
];
// or
const options = ['The Godfather', 'Pulp Fiction'];
```

ただし、`getOptionLabel` propを渡すと、ほかの形も使えます。

`getOptionValue`が無いとき、コンポーネントは選択肢といまの値を厳密等価で比べます。選択肢がオブジェクトで、値が選択肢のインスタンスと同じものではないときは、`isOptionEqualToValue` propを渡して比べ方をカスタマイズします。`getOptionValue`を渡したときは、代わりにその戻り値を既定の比較に使います。

:::message alert
選択肢のラベルが重なるときは、`getOptionKey` propで一意のキーを取り出す必要があります。

```tsx
const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'The Godfather', id: 2 },
];

return <Autocomplete options={options} getOptionKey={(option) => option.id} />;
```

:::

### プリミティブの値を持つオブジェクトの選択肢（Object options with primitive values）

既定では、`value`、`defaultValue`、`onChange`に渡される値には、選んだ選択肢のオブジェクトが入ります。代わりにIDのようなプリミティブの値を入れたいときは、`getOptionValue` propを使います。このpropは、どの選択肢にも、一意でnullではない文字列、数値、真偽値のどれかを返さなければなりません。`freeSolo`を有効にしているときは、文字列はフリーソロの値のために取っておかれるので、数値か真偽値を返さなければなりません。

この条件は、`filterOptions`が作る選択肢にも当てはまります。作るどの選択肢にも、`getOptionValue`が読む項目を含めてください。

`getOptionLabel`や`renderOption`のような、選択肢を扱うコールバックは、引き続き元の選択肢のオブジェクトを受け取ります。`onChange`に渡される`details.option`にも、元の選択肢が入ります。

選択肢を探した結果のキャッシュを使い回せるように、`getOptionValue`と、独自の`isOptionEqualToValue`のコールバックは、レンダーのたびに変わらないようにしてください。次のデモのようにコンポーネントの外で定義するか、すべての依存を指定した`React.useCallback`を使います。一致を決めるコールバックを変えると、探すための表を作り直すので、結果は新しい動作を反映します。

デモ「OptionValueMapping」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#object-options-with-primitive-values)）

```html-embed
<div class="mui-demo"><div><div>value: 2</div><br><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="_r_1_" id="_r_1_-label">Film</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">The Godfather</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Film</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-2mwmyr{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:4px;visibility:hidden}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-2mwmyr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2mwmyr{color-adjust:exact}}.css-2mwmyr:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-2mwmyr:hover{background-color:transparent}}.css-2mwmyr.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-2mwmyr.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<div>{`value: ${value ?? 'null'}`}</div>
<br />
<Autocomplete
  options={films}
  getOptionLabel={(option) => option.label}
  getOptionValue={getFilmValue}
  value={value}
  onChange={(_event, newValue) => {
    setValue(newValue);
  }}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Film" />}
/>
```

:::details OptionValueMapping.tsx（コードの全体、40行）
```tsx:OptionValueMapping.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

interface Film {
  id: number;
  label: string;
}

const films: Film[] = [
  { id: 1, label: 'The Shawshank Redemption' },
  { id: 2, label: 'The Godfather' },
  { id: 3, label: 'The Dark Knight' },
];

function getFilmValue(film: Film) {
  return film.id;
}

export default function OptionValueMapping() {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <div>
      <div>{`value: ${value ?? 'null'}`}</div>
      <br />
      <Autocomplete
        options={films}
        getOptionLabel={(option) => option.label}
        getOptionValue={getFilmValue}
        value={value}
        onChange={(_event, newValue) => {
          setValue(newValue);
        }}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Film" />}
      />
    </div>
  );
}
```
:::

#### 型付きのラッパー（Typed wrappers）

型付きのラッパーでは、変換したあとの値の型を、`AutocompleteProps`か`UseAutocompleteProps`の最後のジェネリック引数に渡します。`Value`は元の選択肢の型で、`MappedValue`は`getOptionValue`が返す型です。次のラッパーは映画の選択肢を受け取り、選んだ値には`number | null`を使います。呼び出す側が必ず変換を渡すように、`getOptionValue`を必須にしています。

```tsx
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import { ChipTypeMap } from '@mui/material/Chip';

interface Film {
  id: number;
  label: string;
}

interface FilmAutocompleteProps extends AutocompleteProps<
  Film, // Value: the original option type
  false, // Multiple
  false, // DisableClearable
  false, // FreeSolo
  ChipTypeMap['defaultComponent'], // ChipComponent
  number // MappedValue: the type returned by getOptionValue
> {
  getOptionValue: (option: Film) => number;
}

function FilmAutocomplete(props: FilmAutocompleteProps) {
  return <Autocomplete {...props} />;
}
```

`useAutocomplete`を包むラッパーでは、`UseAutocompleteProps<Film, false, false, false, number>`を使い、同じように`getOptionValue`を必須にします。最後のジェネリック引数を省くと、元の選択肢の値をそのまま使います。

### 試せる例（Playground）

次の例は、それぞれAutocompleteコンポーネントの機能を1つずつ示しています。

デモ「Playground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#playground)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1fy1svx"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="disable-close-on-select" id="disable-close-on-select-label">disableCloseOnSelect</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="disable-close-on-select" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="clear-on-escape" id="clear-on-escape-label">clearOnEscape</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="clear-on-escape" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="disable-clearable" id="disable-clearable-label">disableClearable</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="disable-clearable" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="include-input-in-list" id="include-input-in-list-label">includeInputInList</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="include-input-in-list" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="flat-demo" id="flat-demo-label">flat</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="flat-demo" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="controlled-demo" id="controlled-demo-label">controlled</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="controlled-demo" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="auto-complete" id="auto-complete-label">autoComplete</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="auto-complete" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="both" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="disable-list-wrap" id="disable-list-wrap-label">disableListWrap</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="disable-list-wrap" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="open-on-focus" id="open-on-focus-label">openOnFocus</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="open-on-focus" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="auto-highlight" id="auto-highlight-label">autoHighlight</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="auto-highlight" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="auto-select" id="auto-select-label">autoSelect</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="auto-select" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary Mui-disabled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="disabled" id="disabled-label">disabled</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary Mui-disabled MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="disabled" class="MuiInputBase-input MuiInput-input Mui-disabled MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="disable-portal" id="disable-portal-label">disablePortal</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="disable-portal" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="blur-on-select" id="blur-on-select-label">blurOnSelect</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="blur-on-select" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="clear-on-blur" id="clear-on-blur-label">clearOnBlur</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="clear-on-blur" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="select-on-focus" id="select-on-focus-label">selectOnFocus</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="select-on-focus" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-wv4kyk" data-shrink="true" for="readOnly" id="readOnly-label">readOnly</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="readOnly" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1fy1svx{display:flex;flex-direction:column;width:300px}.css-1fy1svx>:not(style):not(style){margin:0}.css-1fy1svx>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1hdoajr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1hdoajr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1hdoajr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:56px}.css-1hdoajr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1hdoajr .MuiInput-root{padding-bottom:1px}.css-1hdoajr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1hdoajr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1hdoajr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:65px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1hdoajr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:65px}.css-1hdoajr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1hdoajr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1hdoajr .MuiInputBase-hiddenLabel{padding-top:8px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1hdoajr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1hdoajr .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-299ow2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-299ow2.Mui-focused{color:var(--mui-palette-primary-main)}.css-299ow2.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-299ow2.Mui-error{color:var(--mui-palette-error-main)}.css-vlnkc7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative}.css-vlnkc7.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-vlnkc7,.MuiInputLabel-root+.css-vlnkc7{margin-top:16px}.css-vlnkc7::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-vlnkc7.Mui-error::before,.css-vlnkc7.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-vlnkc7::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-vlnkc7.Mui-disabled:before{border-bottom-style:dotted}.css-vlnkc7::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1t28bpd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1t28bpd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1t28bpd:focus{outline:0}.css-1t28bpd:invalid{box-shadow:none}.css-1t28bpd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1t28bpd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1t28bpd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-wv4kyk{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-wv4kyk.Mui-focused{color:var(--mui-palette-primary-main)}.css-wv4kyk.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-wv4kyk.Mui-error{color:var(--mui-palette-error-main)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details Playground.tsx（コード、173行）
```tsx:Playground.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Stack from '@mui/material/Stack';

export default function Playground() {
  const defaultProps = {
    options: top100Films,
    getOptionLabel: (option: FilmOptionType) => option.title,
  };
  const flatProps = {
    options: top100Films.map((option) => option.title),
  };
  const [value, setValue] = React.useState<FilmOptionType | null>(null);

  return (
    <Stack spacing={1} sx={{ width: 300 }}>
      <Autocomplete
        {...defaultProps}
        id="disable-close-on-select"
        disableCloseOnSelect
        renderInput={(params) => (
          <TextField {...params} label="disableCloseOnSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="clear-on-escape"
        clearOnEscape
        renderInput={(params) => (
          <TextField {...params} label="clearOnEscape" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-clearable"
        disableClearable
        renderInput={(params) => (
          <TextField {...params} label="disableClearable" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="include-input-in-list"
        includeInputInList
        renderInput={(params) => (
          <TextField {...params} label="includeInputInList" variant="standard" />
        )}
      />
      <Autocomplete
        {...flatProps}
        id="flat-demo"
        renderInput={(params) => (
          <TextField {...params} label="flat" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="controlled-demo"
        value={value}
        onChange={(event: any, newValue: FilmOptionType | null) => {
          setValue(newValue);
        }}
        renderInput={(params) => (
          <TextField {...params} label="controlled" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-complete"
        autoComplete
        includeInputInList
        renderInput={(params) => (
          <TextField {...params} label="autoComplete" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-list-wrap"
        disableListWrap
        renderInput={(params) => (
          <TextField {...params} label="disableListWrap" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="open-on-focus"
        openOnFocus
        renderInput={(params) => (
          <TextField {...params} label="openOnFocus" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-highlight"
        autoHighlight
        renderInput={(params) => (
          <TextField {...params} label="autoHighlight" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-select"
        autoSelect
        renderInput={(params) => (
          <TextField {...params} label="autoSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disabled"
        disabled
        renderInput={(params) => (
          <TextField {...params} label="disabled" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-portal"
        disablePortal
        renderInput={(params) => (
          <TextField {...params} label="disablePortal" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="blur-on-select"
        blurOnSelect
        renderInput={(params) => (
          <TextField {...params} label="blurOnSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="clear-on-blur"
        clearOnBlur
        renderInput={(params) => (
          <TextField {...params} label="clearOnBlur" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="select-on-focus"
        selectOnFocus
        renderInput={(params) => (
          <TextField {...params} label="selectOnFocus" variant="standard" />
        )}
      />
      <Autocomplete
        {...flatProps}
        id="readOnly"
        readOnly
        defaultValue={flatProps.options[13]}
        renderInput={(params) => (
          <TextField {...params} label="readOnly" variant="standard" />
        )}
      />
    </Stack>
  );
}

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### 国の選択（Country select）

248の国から1つを選びます。

デモ「CountrySelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#country-select)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="country-select-demo" id="country-select-demo-label">Choose a country</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="country-select-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Choose a country</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details CountrySelect.tsx（コード、65行）
```tsx:CountrySelect.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function CountrySelect() {
  return (
    <Autocomplete
      id="country-select-demo"
      sx={{ width: 300 }}
      options={countries}
      autoHighlight
      getOptionLabel={(option) => option.label}
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <Box
            key={key}
            component="li"
            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
            {...optionProps}
          >
            <img
              loading="lazy"
              width="20"
              srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
              src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
              alt=""
            />
            {option.label} ({option.code}) +{option.phone}
          </Box>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Choose a country"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              autoComplete: 'new-password', // disable autocomplete and autofill
            },
          }}
        />
      )}
    />
  );
}
interface CountryType {
  code: string;
  label: string;
  phone: string;
  suggested?: boolean;
}
// From https://bitbucket.org/atlassian/atlaskit-mk-2/raw/4ad0e56649c3e6c973e226b7efaeb28cb240ccb0/packages/core/select/src/data/countries.js
const countries: readonly CountryType[] = [
  { code: 'AD', label: 'Andorra', phone: '376' },
  {
    code: 'AE',
    label: 'United Arab Emirates',
    phone: '971',
  },
  { code: 'AF', label: 'Afghanistan', phone: '93' },
  // …ほか245件は省略しています。全体は公式のソースにあります
];
```
:::

### 制御された状態（Controlled states）

このコンポーネントには、制御できる状態が2つあります。

1. 「value」の状態。`value`と`onChange`のpropsの組み合わせで制御します。この状態は、たとえば`Enter`を押したときなどに、利用者が選んだ値を表します。
2. 「input value」の状態。`inputValue`と`onInputChange`のpropsの組み合わせで制御します。この状態は、テキストボックスに表示されている値を表します。

この2つの状態は切り離されていて、別々に制御する必要があります。

:::message

- 親がpropsを使って管理するコンポーネントを「制御された」コンポーネントと言います。
- コンポーネント自身のローカルの状態で管理するコンポーネントを「非制御の」コンポーネントと言います。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を参照してください。
:::

デモ「ControllableStates」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#controlled-states)）

```html-embed
<div class="mui-demo"><div><div>value: 'Option 1'</div><div>inputValue: 'Option 1'</div><br><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="controllable-states-demo" id="controllable-states-demo-label">Controllable</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="controllable-states-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Option 1</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Controllable</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-2mwmyr{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:4px;visibility:hidden}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-2mwmyr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2mwmyr{color-adjust:exact}}.css-2mwmyr:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-2mwmyr:hover{background-color:transparent}}.css-2mwmyr.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-2mwmyr.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:ControllableStates.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const options = ['Option 1', 'Option 2'];

export default function ControllableStates() {
  const [value, setValue] = React.useState<string | null>(options[0]);
  const [inputValue, setInputValue] = React.useState('');

  return (
    <div>
      <div>{`value: ${value !== null ? `'${value}'` : 'null'}`}</div>
      <div>{`inputValue: '${inputValue}'`}</div>
      <br />
      <Autocomplete
        value={value}
        onChange={(event: any, newValue: string | null) => {
          setValue(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        id="controllable-states-demo"
        options={options}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Controllable" />}
      />
    </div>
  );
}
```

:::message alert

`value`を制御するときは、レンダーのたびに参照が変わらないようにしてください。言い換えると、値が変わらないなら、値への参照も変えてはいけません。

```tsx
// ⚠️ BAD
return <Autocomplete multiple value={allValues.filter((v) => v.selected)} />;

// 👍 GOOD
const selectedValues = React.useMemo(
  () => allValues.filter((v) => v.selected),
  [allValues],
);
return <Autocomplete multiple value={selectedValues} />;
```

最初の例では、レンダーのたびに`allValues.filter`が呼ばれ、新しい配列を返します。直し方は、値をメモ化して、必要なときだけ変わるようにすることです。
:::

## フリーソロ（Free solo）

`freeSolo`をtrueにすると、テキストボックスにどんな値でも入れられます。

### 検索の入力欄（Search input）

このpropは、Googleの検索やreact-autowhateverのような、候補を出す「検索の入力欄」という主な使い方に向けて作られています。

デモ「FreeSolo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#search-input)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-71l7n1"><div class="MuiAutocomplete-root css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="free-solo-demo" id="free-solo-demo-label">freeSolo</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiAutocomplete-inputRoot css-ycvdmh"><span aria-invalid="false" id="free-solo-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-7733ki" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>freeSolo</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-root css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="free-solo-2-demo" id="free-solo-2-demo-label">Search input</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiAutocomplete-inputRoot css-ycvdmh"><span aria-invalid="false" id="free-solo-2-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputTypeSearch MuiAutocomplete-input MuiAutocomplete-inputFocused css-vvzva9" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Search input</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-root css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="free-solo-demo3" id="free-solo-demo3-label">freeSolo (handle string values)</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiAutocomplete-inputRoot css-ycvdmh"><span aria-invalid="false" id="free-solo-demo3" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-7733ki" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>freeSolo (handle string values)</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-71l7n1{display:flex;flex-direction:column;width:300px}.css-71l7n1>:not(style):not(style){margin:0}.css-71l7n1>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1hdoajr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1hdoajr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1hdoajr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:56px}.css-1hdoajr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1hdoajr .MuiInput-root{padding-bottom:1px}.css-1hdoajr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1hdoajr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1hdoajr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:65px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1hdoajr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:65px}.css-1hdoajr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1hdoajr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1hdoajr .MuiInputBase-hiddenLabel{padding-top:8px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1hdoajr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1hdoajr .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-ycvdmh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-ycvdmh.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-ycvdmh.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-ycvdmh.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-vvzva9{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;-moz-appearance:textfield;padding:16.5px 14px}.css-vvzva9::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-vvzva9:focus{outline:0}.css-vvzva9:invalid{box-shadow:none}.css-vvzva9::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-vvzva9::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-vvzva9:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-vvzva9.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-vvzva9:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-vvzva9:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-vvzva9:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details FreeSolo.tsx（コード、65行）
```tsx:FreeSolo.tsx
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';

export default function FreeSolo() {
  return (
    <Stack spacing={2} sx={{ width: 300 }}>
      <Autocomplete
        id="free-solo-demo"
        freeSolo
        resetHighlightOnMouseLeave
        options={top100Films.map((option) => option.title)}
        renderInput={(params) => <TextField {...params} label="freeSolo" />}
      />
      <Autocomplete
        freeSolo
        resetHighlightOnMouseLeave
        id="free-solo-2-demo"
        disableClearable
        options={top100Films.map((option) => option.title)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Search input"
            slotProps={{
              ...params.slotProps,
              input: {
                ...params.slotProps.input,
                type: 'search',
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="free-solo-demo3"
        freeSolo
        resetHighlightOnMouseLeave
        options={top100Films}
        renderInput={(params) => (
          <TextField {...params} label="freeSolo (handle string values)" />
        )}
        getOptionLabel={(option) =>
          typeof option === 'string' ? option : option.title
        }
        // this demo demonstrates how the value parameter can be either an object (same type as option) or a string
        // it could become a string if, for example, you press "Enter" in the input field
        isOptionEqualToValue={(option, value) => {
          if (typeof value === 'string') {
            return option.title === value;
          }
          return option.title === value.title;
        }}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

:::message alert
文字列ではない選択肢でフリーソロのモードを使うときは注意してください。型が合わなくなることがあります。

テキストボックスに入力して作った値は、選択肢の型に関係なく、いつも文字列です。
:::

### 新しい値を作る（Creatable）

このモードを[コンボボックス](#%E3%82%B3%E3%83%B3%E3%83%9C%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88combo-box%EF%BC%89)のような使い心地（select要素を強化したもの）で使うつもりなら、次の設定をお勧めします。

- `selectOnFocus`：利用者が選んだ値を消しやすくします。
- `clearOnBlur`：利用者が新しい値を入れやすくします。
- `handleHomeEndKeys`：`Home`と`End`のキーでポップアップの中のフォーカスを動かせるようにします。
- `resetHighlightOnMouseLeave`：ポインターがポップアップから出たときに、マウスで付いた強調を消します。
- 最後の選択肢。たとえば`Add "YOUR SEARCH"`。

デモ「FreeSoloCreateOption」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#creatable)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="free-solo-with-text-demo" id="free-solo-with-text-demo-label">Free solo with text demo</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiAutocomplete-inputRoot css-ycvdmh"><span aria-invalid="false" id="free-solo-with-text-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-7733ki" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Free solo with text demo</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-ycvdmh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-ycvdmh.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-ycvdmh.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-ycvdmh.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details FreeSoloCreateOption.tsx（コード、89行）
```tsx:FreeSoloCreateOption.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filter = createFilterOptions<FilmOptionType>();

export default function FreeSoloCreateOption() {
  const [value, setValue] = React.useState<FilmOptionType | null>(null);

  return (
    <Autocomplete
      value={value}
      onChange={(event, newValue) => {
        if (typeof newValue === 'string') {
          setValue({
            title: newValue,
          });
        } else if (newValue && newValue.inputValue) {
          // Create a new value from the user input
          setValue({
            title: newValue.inputValue,
          });
        } else {
          setValue(newValue);
        }
      }}
      filterOptions={(options, params) => {
        const filtered = filter(options, params);

        const { inputValue } = params;
        // Suggest the creation of a new value
        const isExisting = options.some((option) => inputValue === option.title);
        if (inputValue !== '' && !isExisting) {
          filtered.push({
            inputValue,
            title: `Add "${inputValue}"`,
          });
        }

        return filtered;
      }}
      selectOnFocus
      clearOnBlur
      handleHomeEndKeys
      id="free-solo-with-text-demo"
      options={top100Films}
      getOptionLabel={(option) => {
        // Value selected with enter, right from the input
        if (typeof option === 'string') {
          return option;
        }
        // Add "xxx" option created dynamically
        if (option.inputValue) {
          return option.inputValue;
        }
        // Regular option
        return option.title;
      }}
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <li key={key} {...optionProps}>
            {option.title}
          </li>
        );
      }}
      sx={{ width: 300 }}
      freeSolo
      resetHighlightOnMouseLeave
      renderInput={(params) => (
        <TextField {...params} label="Free solo with text demo" />
      )}
    />
  );
}

interface FilmOptionType {
  inputValue?: string;
  title: string;
  year?: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films: readonly FilmOptionType[] = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

利用者が新しい値を足したいときに、ダイアログを表示することもできます。

デモ「FreeSoloCreateOptionDialog」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#creatable)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="free-solo-dialog-demo" id="free-solo-dialog-demo-label">Free solo dialog</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiAutocomplete-inputRoot css-ycvdmh"><span aria-invalid="false" id="free-solo-dialog-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-7733ki" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Free solo dialog</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-ycvdmh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-ycvdmh.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-ycvdmh.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-ycvdmh.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details FreeSoloCreateOptionDialog.tsx（コード、162行）
```tsx:FreeSoloCreateOptionDialog.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filter = createFilterOptions<FilmOptionType>();

export default function FreeSoloCreateOptionDialog() {
  const [value, setValue] = React.useState<FilmOptionType | null>(null);
  const [open, toggleOpen] = React.useState(false);

  const handleClose = () => {
    setDialogValue({
      title: '',
      year: '',
    });
    toggleOpen(false);
  };

  const [dialogValue, setDialogValue] = React.useState({
    title: '',
    year: '',
  });

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValue({
      title: dialogValue.title,
      year: parseInt(dialogValue.year, 10),
    });
    handleClose();
  };

  return (
    <React.Fragment>
      <Autocomplete
        value={value}
        onChange={(event, newValue) => {
          if (typeof newValue === 'string') {
            // timeout to avoid instant validation of the dialog's form.
            setTimeout(() => {
              toggleOpen(true);
              setDialogValue({
                title: newValue,
                year: '',
              });
            });
          } else if (newValue && newValue.inputValue) {
            toggleOpen(true);
            setDialogValue({
              title: newValue.inputValue,
              year: '',
            });
          } else {
            setValue(newValue);
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);

          if (params.inputValue !== '') {
            filtered.push({
              inputValue: params.inputValue,
              title: `Add "${params.inputValue}"`,
            });
          }

          return filtered;
        }}
        id="free-solo-dialog-demo"
        options={top100Films}
        getOptionLabel={(option) => {
          // for example value selected with enter, right from the input
          if (typeof option === 'string') {
            return option;
          }
          if (option.inputValue) {
            return option.inputValue;
          }
          return option.title;
        }}
        selectOnFocus
        clearOnBlur
        handleHomeEndKeys
        renderOption={(props, option) => {
          const { key, ...optionProps } = props;
          return (
            <li key={key} {...optionProps}>
              {option.title}
            </li>
          );
        }}
        sx={{ width: 300 }}
        freeSolo
        resetHighlightOnMouseLeave
        renderInput={(params) => <TextField {...params} label="Free solo dialog" />}
      />
      <Dialog open={open} onClose={handleClose}>
        <form onSubmit={handleSubmit}>
          <DialogTitle>Add a new film</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Did you miss any film in our list? Please, add it!
            </DialogContentText>
            <TextField
              autoFocus
              margin="dense"
              id="name"
              value={dialogValue.title}
              onChange={(event) =>
                setDialogValue({
                  ...dialogValue,
                  title: event.target.value,
                })
              }
              label="title"
              type="text"
              variant="standard"
            />
            <TextField
              margin="dense"
              id="name"
              value={dialogValue.year}
              onChange={(event) =>
                setDialogValue({
                  ...dialogValue,
                  year: event.target.value,
                })
              }
              label="year"
              type="number"
              variant="standard"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit">Add</Button>
          </DialogActions>
        </form>
      </Dialog>
    </React.Fragment>
  );
}

interface FilmOptionType {
  inputValue?: string;
  title: string;
  year?: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films: readonly FilmOptionType[] = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## グループ分け（Grouped）

`groupBy` propで選択肢をグループに分けられます。そのときは、選択肢もグループ分けと同じ観点で並べておいてください。そうしないと、見出しが重複して表示されます。

デモ「Grouped」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#grouped)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">With categories</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>With categories</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
  groupBy={(option) => option.firstLetter}
  getOptionLabel={(option) => option.title}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="With categories" />}
/>
```

:::details Grouped.tsx（コードの全体、30行）
```tsx:Grouped.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function Grouped() {
  const options = top100Films.map((option) => {
    const firstLetter = option.title[0].toUpperCase();
    return {
      firstLetter: /[0-9]/.test(firstLetter) ? '0-9' : firstLetter,
      ...option,
    };
  });

  return (
    <Autocomplete
      options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
      groupBy={(option) => option.firstLetter}
      getOptionLabel={(option) => option.title}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="With categories" />}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

グループのレンダーのしかたを制御するには、独自の`renderGroup` propを渡します。これは、次の2つの項目を持つオブジェクトを受け取る関数です。

- `group`：グループの名前を表す文字列
- `children`：グループに属するリストの項目の集まり

次のデモでは、このpropを使って独自のマークアップを定義し、既定のグループのスタイルを上書きする方法を示します。

デモ「RenderGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#grouped)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">With categories</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>With categories</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
  groupBy={(option) => option.firstLetter}
  getOptionLabel={(option) => option.title}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="With categories" />}
  renderGroup={(params) => (
    <li key={params.key}>
      <GroupHeader>{params.group}</GroupHeader>
      <GroupItems>{params.children}</GroupItems>
    </li>
  )}
/>
```

:::details RenderGroup.tsx（コードの全体、52行）
```tsx:RenderGroup.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { styled, lighten, darken } from '@mui/system';

const GroupHeader = styled('div')(({ theme }) => ({
  position: 'sticky',
  top: '-8px',
  padding: '4px 10px',
  color: theme.palette.primary.main,
  backgroundColor: lighten(theme.palette.primary.light, 0.85),
  ...theme.applyStyles('dark', {
    backgroundColor: darken(theme.palette.primary.main, 0.8),
  }),
}));

const GroupItems = styled('ul')({
  padding: 0,
});

export default function RenderGroup() {
  const options = top100Films.map((option) => {
    const firstLetter = option.title[0].toUpperCase();
    return {
      firstLetter: /[0-9]/.test(firstLetter) ? '0-9' : firstLetter,
      ...option,
    };
  });

  return (
    <Autocomplete
      options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
      groupBy={(option) => option.firstLetter}
      getOptionLabel={(option) => option.title}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="With categories" />}
      renderGroup={(params) => (
        <li key={params.key}>
          <GroupHeader>{params.group}</GroupHeader>
          <GroupItems>{params.children}</GroupItems>
        </li>
      )}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## 無効な選択肢（Disabled options）

デモ「DisabledOptions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#disabled-options)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Disabled options</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Disabled options</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  options={timeSlots}
  getOptionDisabled={(option) =>
    option === timeSlots[0] || option === timeSlots[2]
  }
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Disabled options" />}
/>
```

:::details DisabledOptions.tsx（コードの全体、23行）
```tsx:DisabledOptions.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function DisabledOptions() {
  return (
    <Autocomplete
      options={timeSlots}
      getOptionDisabled={(option) =>
        option === timeSlots[0] || option === timeSlots[2]
      }
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Disabled options" />}
    />
  );
}

// One time slot every 30 minutes.
const timeSlots = Array.from(new Array(24 * 2)).map(
  (_, index) =>
    `${index < 20 ? '0' : ''}${Math.floor(index / 2)}:${
      index % 2 === 0 ? '00' : '30'
    }`,
);
```
:::

## `useAutocomplete`

高度なカスタマイズのために、描画を伴わない（ヘッドレスの）`useAutocomplete()`フックを公開しています。このフックは、JSXのレンダーに関わるpropsを除いて、Autocompleteコンポーネントとほぼ同じオプションを受け取ります。Autocompleteコンポーネントはこのフックで作られています。

```tsx
import useAutocomplete from '@mui/material/useAutocomplete';
```

- [gzipで圧縮して4.6 kB](https://bundlephobia.com/package/@mui/material)です。

デモ「UseAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#useautocomplete)）

```tsx
<div {...getRootProps()}>
  <Label {...getInputLabelProps()}>useAutocomplete</Label>
  <Input {...getInputProps()} />
</div>
{groupedOptions.length > 0 ? (
  <Listbox {...getListboxProps()}>
    {groupedOptions.map((option, index) => {
      const { key, ...optionProps } = getOptionProps({ option, index });
      return (
        <li key={key} {...optionProps}>
          {option.title}
        </li>
      );
    })}
  </Listbox>
) : null}
```

:::details UseAutocomplete.tsx（コードの全体、85行）
```tsx:UseAutocomplete.tsx
import useAutocomplete from '@mui/material/useAutocomplete';
import { styled } from '@mui/system';

const Label = styled('label')({
  display: 'block',
});

const Input = styled('input')(({ theme }) => ({
  width: 200,
  backgroundColor: '#fff',
  color: '#000',
  ...theme.applyStyles('dark', {
    backgroundColor: '#000',
    color: '#fff',
  }),
}));

const Listbox = styled('ul')(({ theme }) => ({
  width: 200,
  margin: 0,
  padding: 0,
  zIndex: 1,
  position: 'absolute',
  listStyle: 'none',
  backgroundColor: '#fff',
  overflow: 'auto',
  maxHeight: 200,
  border: '1px solid rgba(0,0,0,.25)',
  '& li.Mui-focused': {
    backgroundColor: '#4a8df6',
    color: 'white',
    cursor: 'pointer',
  },
  '& li:active': {
    backgroundColor: '#2977f5',
    color: 'white',
  },
  ...theme.applyStyles('dark', {
    backgroundColor: '#000',
  }),
}));

export default function UseAutocomplete() {
  const {
    getRootProps,
    getInputLabelProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    id: 'use-autocomplete-demo',
    options: top100Films,
    getOptionLabel: (option) => option.title,
  });

  return (
    <div>
      <div {...getRootProps()}>
        <Label {...getInputLabelProps()}>useAutocomplete</Label>
        <Input {...getInputProps()} />
      </div>
      {groupedOptions.length > 0 ? (
        <Listbox {...getListboxProps()}>
          {groupedOptions.map((option, index) => {
            const { key, ...optionProps } = getOptionProps({ option, index });
            return (
              <li key={key} {...optionProps}>
                {option.title}
              </li>
            );
          })}
        </Listbox>
      ) : null}
    </div>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### カスタマイズしたフック（Customized hook）

デモ「CustomizedHook」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#customized-hook)）

```html-embed
<div class="mui-demo"><div class="css-1m0274c"><div><label id="customized-hook-demo-label" for="customized-hook-demo" class="css-9axxk4">Customized hook</label><div class="css-1fvfuev"><div data-item-index="0" tabindex="-1" class="css-uhxl3o"><span>The Godfather</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></div><span id="customized-hook-demo" aria-autocomplete="list" aria-expanded="false" role="combobox" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; background-color: rgb(255, 255, 255); cursor: text; padding: 4px 6px; overflow: hidden; white-space: nowrap;"></span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1m0274c{color:rgba(0,0,0,0.85);font-size:14px}*:where([data-theme="dark"]) .css-1m0274c{color:rgba(255,255,255,0.65)}.css-9axxk4{padding:0 0 4px;line-height:1.5;display:block}.css-1fvfuev{width:300px;border:1px solid #d9d9d9;background-color:#fff;border-radius:4px;padding:1px;display:flex;flex-wrap:wrap}*:where([data-theme="dark"]) .css-1fvfuev{border-color:#434343;background-color:#141414}.css-1fvfuev:hover{border-color:#40a9ff}*:where([data-theme="dark"]) .css-1fvfuev:hover{border-color:#177ddc}.css-1fvfuev.focused{border-color:#40a9ff;box-shadow:0 0 0 2px rgb(24 144 255 / 0.2)}*:where([data-theme="dark"]) .css-1fvfuev.focused{border-color:#177ddc}.css-1fvfuev input{background-color:#fff;color:rgba(0,0,0,.85);height:30px;box-sizing:border-box;padding:4px 6px;width:0;min-width:30px;flex-grow:1;border:0;margin:0;outline:0}*:where([data-theme="dark"]) .css-1fvfuev input{color:rgba(255,255,255,0.65);background-color:#141414}.css-uhxl3o{display:flex;align-items:center;height:24px;margin:2px;line-height:22px;background-color:#fafafa;border:1px solid #e8e8e8;border-radius:2px;box-sizing:content-box;padding:0 4px 0 10px;outline:0;overflow:hidden}*:where([data-theme="dark"]) .css-uhxl3o{background-color:rgba(255,255,255,0.08);border-color:#303030}.css-uhxl3o:focus{border-color:#40a9ff;background-color:#e6f7ff}*:where([data-theme="dark"]) .css-uhxl3o:focus{background-color:#003b57;border-color:#177ddc}.css-uhxl3o span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.css-uhxl3o svg{font-size:12px;cursor:pointer;padding:4px}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

```tsx
<CustomAutocomplete<FilmOptionType>
  id="customized-hook-demo"
  defaultValue={[top100Films[1]]}
  options={top100Films}
  getOptionLabel={(option) => option.title}
/>
```

コードは243行あるので載せていません。[CustomizedHook.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/CustomizedHook.tsx)

フックではなく`Autocomplete`コンポーネントを使う例は、[カスタマイズ](#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customization%EF%BC%89)の節を参照してください。

## 非同期のリクエスト（Asynchronous requests）

このコンポーネントは、2つの異なる非同期の使い方に対応しています。

- [開いたときに読み込む](#%E9%96%8B%E3%81%84%E3%81%9F%E3%81%A8%E3%81%8D%E3%81%AB%E8%AA%AD%E3%81%BF%E8%BE%BC%E3%82%80%EF%BC%88load-on-open%EF%BC%89)：コンポーネントが操作されるのを待ってから選択肢を読み込みます。
- [入力しながら検索する](#%E5%85%A5%E5%8A%9B%E3%81%97%E3%81%AA%E3%81%8C%E3%82%89%E6%A4%9C%E7%B4%A2%E3%81%99%E3%82%8B%EF%BC%88search-as-you-type%EF%BC%89)：キーを押すたびに新しいリクエストを出します。

### 開いたときに読み込む（Load on open）

ネットワークのリクエストが終わるまで、読み込み中の状態を表示します。

デモ「Asynchronous」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#load-on-open)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Asynchronous</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Asynchronous</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details Asynchronous.tsx（コード、78行）
```tsx:Asynchronous.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';

interface Film {
  title: string;
  year: number;
}

function sleep(duration: number): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, duration);
  });
}

export default function Asynchronous() {
  const [open, setOpen] = React.useState(false);
  const [options, setOptions] = React.useState<readonly Film[]>([]);
  const [loading, setLoading] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
    (async () => {
      setLoading(true);
      await sleep(1e3); // For demo purposes.
      setLoading(false);

      setOptions([...topFilms]);
    })();
  };

  const handleClose = () => {
    setOpen(false);
    setOptions([]);
  };

  return (
    <Autocomplete
      sx={{ width: 300 }}
      open={open}
      onOpen={handleOpen}
      onClose={handleClose}
      isOptionEqualToValue={(option, value) => option.title === value.title}
      getOptionLabel={(option) => option.title}
      options={options}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Asynchronous"
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <React.Fragment>
                  {loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.slotProps.input.endAdornment}
                </React.Fragment>
              ),
            },
          }}
        />
      )}
    />
  );
}

// Top films as rated by IMDb users. http://www.imdb.com/chart/top
const topFilms = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

### 入力しながら検索する（Search as you type）

キーを押すたびに新しい選択肢を取得し、テキストボックスのいまの値でサーバー側で絞り込む仕組みなら、リクエストの間引き（スロットリング）を考えるとよいでしょう。

あわせて、`filterOptions` propを上書きして、`Autocomplete`コンポーネントに組み込まれた絞り込みを無効にする必要があります。

```jsx
<Autocomplete filterOptions={(x) => x} />
```

### Google Mapsの場所（Google Maps place）

Google Maps Places Autocompleteのための、カスタマイズしたUIです。このデモでは、[Google Maps JavaScript](https://developers.google.com/maps/documentation/javascript/overview)と[Google Places](https://developers.google.com/maps/documentation/places/web-service/overview)のAPIを読み込む必要があります。

デモ「GoogleMaps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#google-maps-place)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_2_" id="_r_2_-label">Add a location</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_2_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="both" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Add a location</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

コードは351行あるので載せていません。[GoogleMaps.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/GoogleMaps.tsx)

このデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

:::message alert
Google Maps JavaScript APIとPlaces APIを使い始める前に、自分の[APIキー](https://developers.google.com/maps/documentation/javascript/get-api-key)を取得する必要があります。

このデモでは、APIへのリクエストの割り当て量が限られています。割り当て量を超えると、「Paris」に対する応答が表示されます。
:::

### 無限の読み込み（Infinite loading）

このデモでは、`@tanstack/react-query`を使い、いまのリストの最後に達したときに新しいデータを取得して、既存の`options`に足していきます。リストは`@tanstack/react-virtual`で仮想化しています。

デモ「InfiniteLoading」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#infinite-loading)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1di3yhv"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Movie</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Movie</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1di3yhv{width:320px}.css-1di3yhv.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1di3yhv:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1di3yhv .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1di3yhv .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1di3yhv .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1di3yhv .MuiAutocomplete-inputRoot{padding-right:56px}.css-1di3yhv .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1di3yhv .MuiInput-root{padding-bottom:1px}.css-1di3yhv .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1di3yhv .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1di3yhv .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1di3yhv .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1di3yhv .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1di3yhv .MuiOutlinedInput-root{padding-right:65px}.css-1di3yhv .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1di3yhv .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1di3yhv .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1di3yhv .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1di3yhv .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1di3yhv .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1di3yhv .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1di3yhv .MuiFilledInput-root{padding-right:65px}.css-1di3yhv .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1di3yhv .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1di3yhv .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1di3yhv .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1di3yhv .MuiInputBase-hiddenLabel{padding-top:8px}.css-1di3yhv .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1di3yhv .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1di3yhv .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1di3yhv .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1di3yhv .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<QueryClientProvider client={queryClient}>
  <InfiniteQueryAutocomplete />
</QueryClientProvider>
```

コードは356行あるので載せていません。[InfiniteLoading.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/InfiniteLoading.tsx)

## 1つの値のレンダー（Single value rendering）

既定では（`multiple={false}`のとき）、選んだ選択肢は入力欄の中に普通の文字として表示されます。`renderValue` propを使うと、選んだ値のレンダーのしかたをカスタマイズできます。独自のスタイルを足す、追加の情報を表示する、値の書式を変える、といった場面で役に立ちます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などのpropsを返します。正しいアクセシビリティのために、これらのpropsをレンダーするコンポーネントに展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

デモ「CustomSingleValueRendering」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#single-value-rendering)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1uz0xvl"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Movie</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Movie</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-root css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_4_" id="_r_4_-label">freeSolo</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiAutocomplete-inputRoot css-ycvdmh"><span aria-invalid="false" id="_r_4_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-7733ki" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>freeSolo</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1uz0xvl{display:flex;flex-direction:column;width:500px}.css-1uz0xvl>:not(style):not(style){margin:0}.css-1uz0xvl>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.css-1hdoajr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1hdoajr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1hdoajr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:56px}.css-1hdoajr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1hdoajr .MuiInput-root{padding-bottom:1px}.css-1hdoajr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1hdoajr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1hdoajr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:65px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1hdoajr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:65px}.css-1hdoajr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1hdoajr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1hdoajr .MuiInputBase-hiddenLabel{padding-top:8px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1hdoajr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1hdoajr .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-ycvdmh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-ycvdmh.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-ycvdmh:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-ycvdmh.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-ycvdmh.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-ycvdmh.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-7733ki{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-7733ki::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-7733ki:focus{outline:0}.css-7733ki:invalid{box-shadow:none}.css-7733ki::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-7733ki:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-7733ki.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-7733ki:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-7733ki:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-7733ki:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(option) => option.title}
  renderValue={(value, getItemProps) => (
    <Chip label={value.title} {...getItemProps()} />
  )}
  renderInput={(params) => <TextField {...params} label="Movie" />}
/>
<Autocomplete
  options={top100Films.map((option) => option.title)}
  freeSolo
  renderValue={(value, getItemProps) => (
    <Chip label={value} {...getItemProps()} />
  )}
  renderInput={(params) => <TextField {...params} label="freeSolo" />}
/>
```

:::details CustomSingleValueRendering.tsx（コードの全体、35行）
```tsx:CustomSingleValueRendering.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function CustomSingleValueRendering() {
  return (
    <Stack spacing={3} sx={{ width: 500 }}>
      <Autocomplete
        options={top100Films}
        getOptionLabel={(option) => option.title}
        renderValue={(value, getItemProps) => (
          <Chip label={value.title} {...getItemProps()} />
        )}
        renderInput={(params) => <TextField {...params} label="Movie" />}
      />
      <Autocomplete
        options={top100Films.map((option) => option.title)}
        freeSolo
        renderValue={(value, getItemProps) => (
          <Chip label={value} {...getItemProps()} />
        )}
        renderInput={(params) => <TextField {...params} label="freeSolo" />}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

## 複数の値（Multiple values）

`multiple={true}`のとき、利用者は複数の値を選べます。選んだ値は「アイテム」と呼び、`renderValue` propでカスタマイズできます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などの欠かせないpropsを渡します。レンダーするそれぞれのアイテムに、必ず展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

デモ「Tags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#multiple-values)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1uz0xvl"><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-65tdxr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-standard css-wv4kyk" data-shrink="true" for="tags-standard" id="tags-standard-label">Multiple values</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-ih7omk" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="MuiChip-label css-14vsv3w">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="tags-standard" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-65tdxr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="tags-outlined" id="tags-outlined-label">filterSelectedOptions</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-d1j7ig"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-ih7omk" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="MuiChip-label css-14vsv3w">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="tags-outlined" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1lzernw" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>filterSelectedOptions</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon css-65tdxr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-filled css-17avigf" data-shrink="true" for="tags-filled" id="tags-filled-label">freeSolo</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiFilledInput-adornedStart MuiFilledInput-adornedEnd MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1k9g98a"><div class="MuiButtonBase-root MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-1pq8jut" tabindex="-1" role="button" aria-description="Press Backspace or Delete to remove" data-item-index="0"><span class="MuiChip-label css-qbwvub">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="tags-filled" class="MuiInputBase-input MuiFilledInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1nnzoty" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-65tdxr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="tags-readOnly" id="tags-readOnly-label">readOnly</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-d1j7ig"><div tabindex="-1" data-item-index="0" class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-zfan74"><span class="MuiChip-label css-14vsv3w">Forrest Gump</span></div><div tabindex="-1" data-item-index="1" class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-zfan74"><span class="MuiChip-label css-14vsv3w">Inception</span></div><span aria-invalid="false" id="tags-readOnly" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1lzernw" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="2 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>readOnly</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:0 0 0;--mui-palette-action-selectedChannel:0 0 0;--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-FilledInput-bg:rgba(0, 0, 0, 0.06);--mui-palette-FilledInput-hoverBg:rgba(0, 0, 0, 0.09);--mui-palette-FilledInput-disabledBg:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:255 255 255;--mui-palette-action-selectedChannel:255 255 255;--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700, #616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-FilledInput-bg:rgba(255, 255, 255, 0.09);--mui-palette-FilledInput-hoverBg:rgba(255, 255, 255, 0.13);--mui-palette-FilledInput-disabledBg:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.css-2mwmyr{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:4px;visibility:hidden}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.css-d1j7ig{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-left:14px;padding-right:var(--_trailingPad)}.css-d1j7ig.MuiSelect-root{--_trailingPad:0px}.css-1k9g98a{--_trailingPad:12px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0,0,0.2,1);padding-left:12px;padding-right:var(--_trailingPad)}.css-1k9g98a.MuiSelect-root{--_trailingPad:0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1uz0xvl{display:flex;flex-direction:column;width:500px}.css-1uz0xvl>:not(style):not(style){margin:0}.css-1uz0xvl>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.css-65tdxr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-65tdxr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-65tdxr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiAutocomplete-inputRoot{padding-right:56px}.css-65tdxr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-65tdxr .MuiInput-root{padding-bottom:1px}.css-65tdxr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-65tdxr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-65tdxr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiOutlinedInput-root{padding-right:65px}.css-65tdxr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-65tdxr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-65tdxr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-65tdxr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-65tdxr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiFilledInput-root{padding-right:65px}.css-65tdxr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-65tdxr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-65tdxr .MuiInputBase-hiddenLabel{padding-top:8px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-65tdxr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-65tdxr .MuiAutocomplete-input{opacity:1}.css-65tdxr .MuiAutocomplete-inputRoot{flex-wrap:wrap}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-wv4kyk{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-wv4kyk.Mui-focused{color:var(--mui-palette-primary-main)}.css-wv4kyk.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-wv4kyk.Mui-error{color:var(--mui-palette-error-main)}.css-vlnkc7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative}.css-vlnkc7.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-vlnkc7,.MuiInputLabel-root+.css-vlnkc7{margin-top:16px}.css-vlnkc7::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-vlnkc7.Mui-error::before,.css-vlnkc7.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-vlnkc7::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-vlnkc7.Mui-disabled:before{border-bottom-style:dotted}.css-vlnkc7::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-ih7omk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-ih7omk.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-ih7omk{color-adjust:exact}}.css-ih7omk.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-ih7omk .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-ih7omk .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-ih7omk .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-ih7omk .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-ih7omk .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-ih7omk.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1t28bpd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1t28bpd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1t28bpd:focus{outline:0}.css-1t28bpd:invalid{box-shadow:none}.css-1t28bpd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1t28bpd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1t28bpd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-2mwmyr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2mwmyr{color-adjust:exact}}.css-2mwmyr:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-2mwmyr:hover{background-color:transparent}}.css-2mwmyr.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-2mwmyr.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-d1j7ig.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-1lzernw{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-left:0;padding-right:0}.css-1lzernw::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1lzernw:focus{outline:0}.css-1lzernw:invalid{box-shadow:none}.css-1lzernw::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1lzernw::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1lzernw:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1lzernw.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1lzernw:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1lzernw:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1lzernw:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-17avigf{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(12px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;transform:translate(12px, 7px) scale(0.75);max-width:calc(133% - 24px)}.css-17avigf.Mui-focused{color:var(--mui-palette-primary-main)}.css-17avigf.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-17avigf.Mui-error{color:var(--mui-palette-error-main)}.css-1k9g98a.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1k9g98a:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-1k9g98a:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-1k9g98a.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-1k9g98a.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-1k9g98a::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-1k9g98a.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-1k9g98a.Mui-error::before,.css-1k9g98a.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-1k9g98a::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-1k9g98a:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid var(--mui-palette-text-primary)}.css-1k9g98a.Mui-disabled:before{border-bottom-style:dotted}.css-1k9g98a::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1pq8jut{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.css-1pq8jut.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pq8jut{color-adjust:exact}}.css-1pq8jut.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1pq8jut .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1pq8jut .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1pq8jut .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1pq8jut .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1pq8jut .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-1pq8jut.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1pq8jut.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-1pq8jut.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1pq8jut .MuiChip-avatar{margin-left:4px}.css-1pq8jut .MuiChip-icon{margin-left:4px}.css-1pq8jut .MuiChip-deleteIcon{margin-right:5px}.css-qbwvub{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.css-1nnzoty{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-left:0;padding-right:0}.css-1nnzoty::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1nnzoty:focus{outline:0}.css-1nnzoty:invalid{box-shadow:none}.css-1nnzoty::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1nnzoty::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1nnzoty:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1nnzoty.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1nnzoty:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1nnzoty:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1nnzoty:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-zfan74{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-zfan74.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-zfan74 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-zfan74 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-zfan74 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-zfan74 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-zfan74 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details Tags.tsx（コード、158行）
```tsx:Tags.tsx
import * as React from 'react';
import Chip from '@mui/material/Chip';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

const removeDescription = 'Press Backspace or Delete to remove';

function getInputDescription(valueLength: number) {
  return valueLength > 0
    ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
    : undefined;
}

export default function Tags() {
  const [standardValue, setStandardValue] = React.useState([top100Films[13]]);
  const [outlinedValue, setOutlinedValue] = React.useState([top100Films[13]]);
  const [filledValue, setFilledValue] = React.useState<string[]>([
    top100Films[13].title,
  ]);
  const [readOnlyValue] = React.useState([
    top100Films[12].title,
    top100Films[13].title,
  ]);

  return (
    <Stack spacing={3} sx={{ width: 500 }}>
      <Autocomplete
        multiple
        id="tags-standard"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={standardValue}
        onChange={(event, newValue) => {
          setStandardValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Multiple values"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(standardValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-outlined"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={outlinedValue}
        onChange={(event, newValue) => {
          setOutlinedValue(newValue);
        }}
        filterSelectedOptions
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="filterSelectedOptions"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(outlinedValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-filled"
        options={top100Films.map((option) => option.title)}
        value={filledValue}
        onChange={(event, newValue) => {
          setFilledValue(newValue);
        }}
        freeSolo
        renderValue={(value: readonly string[], getItemProps) =>
          value.map((option: string, index: number) => {
            const { key, ...itemProps } = getItemProps({ index });
            return (
              <Chip
                variant="outlined"
                label={option}
                key={key}
                aria-description={removeDescription}
                {...itemProps}
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="freeSolo"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(filledValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-readOnly"
        options={top100Films.map((option) => option.title)}
        defaultValue={readOnlyValue}
        readOnly
        renderInput={(params) => (
          <TextField
            {...params}
            label="readOnly"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(readOnlyValue.length),
              },
            }}
          />
        )}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

スクリーンリーダーの利用者が、選んだアイテムへのたどり着き方と消し方を見つけられるように、デモのように入力欄と、消せるそれぞれの`<Chip>`に`aria-description`を足します。この説明はアプリの文なので、インターフェースのほかの部分と一緒に翻訳してください。

### 固定の選択肢（Fixed options）

特定のタグを消せないように固定する必要があるときは、チップを無効にできます。

デモ「FixedTags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#fixed-options)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-65tdxr" style="width: 500px;"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="fixed-tags-demo" id="fixed-tags-demo-label">Fixed tag</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-d1j7ig"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled Mui-disabled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-ih7omk" tabindex="-1" role="button" data-item-index="0"><span class="MuiChip-label css-14vsv3w">Pulp Fiction</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-ih7omk" tabindex="-1" role="button" aria-description="Press Backspace or Delete to remove" data-item-index="1"><span class="MuiChip-label css-14vsv3w">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="fixed-tags-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1lzernw" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="2 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Fixed tag</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:0 0 0;--mui-palette-action-selectedChannel:0 0 0;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:255 255 255;--mui-palette-action-selectedChannel:255 255 255;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-d1j7ig{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-left:14px;padding-right:var(--_trailingPad)}.css-d1j7ig.MuiSelect-root{--_trailingPad:0px}.css-2mwmyr{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:4px;visibility:hidden}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-65tdxr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-65tdxr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-65tdxr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiAutocomplete-inputRoot{padding-right:56px}.css-65tdxr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-65tdxr .MuiInput-root{padding-bottom:1px}.css-65tdxr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-65tdxr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-65tdxr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiOutlinedInput-root{padding-right:65px}.css-65tdxr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-65tdxr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-65tdxr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-65tdxr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-65tdxr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiFilledInput-root{padding-right:65px}.css-65tdxr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-65tdxr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-65tdxr .MuiInputBase-hiddenLabel{padding-top:8px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-65tdxr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-65tdxr .MuiAutocomplete-input{opacity:1}.css-65tdxr .MuiAutocomplete-inputRoot{flex-wrap:wrap}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-d1j7ig.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-ih7omk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-ih7omk.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-ih7omk{color-adjust:exact}}.css-ih7omk.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-ih7omk .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-ih7omk .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-ih7omk .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-ih7omk .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-ih7omk .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-ih7omk.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1lzernw{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-left:0;padding-right:0}.css-1lzernw::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1lzernw:focus{outline:0}.css-1lzernw:invalid{box-shadow:none}.css-1lzernw::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1lzernw::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1lzernw:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1lzernw.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1lzernw:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1lzernw:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1lzernw:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-2mwmyr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2mwmyr{color-adjust:exact}}.css-2mwmyr:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-2mwmyr:hover{background-color:transparent}}.css-2mwmyr.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-2mwmyr.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details FixedTags.tsx（コード、69行）
```tsx:FixedTags.tsx
import * as React from 'react';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const removeDescription = 'Press Backspace or Delete to remove';

export default function FixedTags() {
  const fixedOptions = [top100Films[6]];
  const [value, setValue] = React.useState([...fixedOptions, top100Films[13]]);

  return (
    <Autocomplete
      multiple
      id="fixed-tags-demo"
      value={value}
      onChange={(event, newValue) => {
        setValue([
          ...fixedOptions,
          ...newValue.filter((option) => !fixedOptions.includes(option)),
        ]);
      }}
      options={top100Films}
      getOptionLabel={(option) => option.title}
      renderValue={(values, getItemProps) =>
        values.map((option, index) => {
          const { key, ...itemProps } = getItemProps({ index });
          return (
            <Chip
              key={key}
              label={option.title}
              aria-description={
                fixedOptions.includes(option) ? undefined : removeDescription
              }
              {...itemProps}
              disabled={fixedOptions.includes(option)}
            />
          );
        })
      }
      style={{ width: 500 }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Fixed tag"
          placeholder="Favorites"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              'aria-description':
                value.length > 0
                  ? `${value.length} selected. From the start of the input, press Left Arrow to focus the selected items`
                  : undefined,
            },
          }}
        />
      )}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### 選択の表示（Selection indicators）

この例では、リストボックスのそれぞれの項目が選ばれているかどうかを、アイコンで示す方法を示します。

デモ「CheckboxesTags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#selection-indicators)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-65tdxr" style="width: 500px;"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="checkboxes-tags-demo" id="checkboxes-tags-demo-label">Checkboxes</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="checkboxes-tags-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Checkboxes</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-65tdxr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-65tdxr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-65tdxr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiAutocomplete-inputRoot{padding-right:56px}.css-65tdxr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-65tdxr .MuiInput-root{padding-bottom:1px}.css-65tdxr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-65tdxr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-65tdxr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiOutlinedInput-root{padding-right:65px}.css-65tdxr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-65tdxr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-65tdxr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-65tdxr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-65tdxr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-65tdxr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-65tdxr .MuiFilledInput-root{padding-right:65px}.css-65tdxr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-65tdxr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-65tdxr .MuiInputBase-hiddenLabel{padding-top:8px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-65tdxr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-65tdxr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-65tdxr .MuiAutocomplete-input{opacity:1}.css-65tdxr .MuiAutocomplete-inputRoot{flex-wrap:wrap}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details CheckboxesTags.tsx（コード、68行）
```tsx:CheckboxesTags.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

export default function CheckboxesTags() {
  const [value, setValue] = React.useState<typeof top100Films>([]);

  return (
    <Autocomplete
      multiple
      id="checkboxes-tags-demo"
      value={value}
      onChange={(event, newValue) => {
        setValue(newValue);
      }}
      options={top100Films}
      disableCloseOnSelect
      getOptionLabel={(option) => option.title}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        const SelectionIcon = selected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

        return (
          <li key={key} {...optionProps}>
            <SelectionIcon
              fontSize="small"
              style={{ marginRight: 8, padding: 9, boxSizing: 'content-box' }}
            />
            {option.title}
          </li>
        );
      }}
      slotProps={{
        chip: {
          'aria-description': 'Press Backspace or Delete to remove',
        },
      }}
      style={{ width: 500 }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Checkboxes"
          placeholder="Favorites"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              'aria-description':
                value.length > 0
                  ? `${value.length} selected. From the start of the input, press Left Arrow to focus the selected items`
                  : undefined,
            },
          }}
        />
      )}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

### タグの数の制限（Limit tags）

`limitTags` propを使うと、フォーカスが無いときに表示する選択肢の数を制限できます。

デモ「LimitTags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#limit-tags)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-493mj1"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="multiple-limit-tags" id="multiple-limit-tags-label">limitTags</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-d1j7ig"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-ih7omk" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="MuiChip-label css-14vsv3w">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium css-ih7omk" tabindex="-1" role="button" data-item-index="1" aria-description="Press Backspace or Delete to remove"><span class="MuiChip-label css-14vsv3w">Forrest Gump</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span class="MuiAutocomplete-tag MuiAutocomplete-tagSizeMedium">+1</span><span aria-invalid="false" id="multiple-limit-tags" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1lzernw" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="3 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>limitTags</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:0 0 0;--mui-palette-action-selectedChannel:0 0 0;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:255 255 255;--mui-palette-action-selectedChannel:255 255 255;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-d1j7ig{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-left:14px;padding-right:var(--_trailingPad)}.css-d1j7ig.MuiSelect-root{--_trailingPad:0px}.css-2mwmyr{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:4px;visibility:hidden}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-493mj1{width:500px}.css-493mj1.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-493mj1:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-493mj1 .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-493mj1 .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-493mj1 .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-493mj1 .MuiAutocomplete-inputRoot{padding-right:56px}.css-493mj1 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-493mj1 .MuiInput-root{padding-bottom:1px}.css-493mj1 .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-493mj1 .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-493mj1 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-493mj1 .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-493mj1 .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-493mj1 .MuiOutlinedInput-root{padding-right:65px}.css-493mj1 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-493mj1 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-493mj1 .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-493mj1 .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-493mj1 .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-493mj1 .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-493mj1 .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-493mj1 .MuiFilledInput-root{padding-right:65px}.css-493mj1 .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-493mj1 .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-493mj1 .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-493mj1 .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-493mj1 .MuiInputBase-hiddenLabel{padding-top:8px}.css-493mj1 .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-493mj1 .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-493mj1 .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-493mj1 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-493mj1 .MuiAutocomplete-input{opacity:1}.css-493mj1 .MuiAutocomplete-inputRoot{flex-wrap:wrap}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-d1j7ig.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-ih7omk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-ih7omk.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-ih7omk{color-adjust:exact}}.css-ih7omk.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-ih7omk .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-ih7omk .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-ih7omk .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-ih7omk .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-ih7omk .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-ih7omk.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1lzernw{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-left:0;padding-right:0}.css-1lzernw::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1lzernw:focus{outline:0}.css-1lzernw:invalid{box-shadow:none}.css-1lzernw::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1lzernw::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1lzernw:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1lzernw.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1lzernw:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1lzernw:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1lzernw:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-2mwmyr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2mwmyr{color-adjust:exact}}.css-2mwmyr:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-2mwmyr:hover{background-color:transparent}}.css-2mwmyr.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-2mwmyr.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  multiple
  limitTags={2}
  id="multiple-limit-tags"
  options={top100Films}
  getOptionLabel={(option) => option.title}
  value={value}
  onChange={(event, newValue) => setValue(newValue)}
  slotProps={slotProps}
  renderInput={(params) => renderInput(params, value.length)}
  sx={{ width: '500px' }}
/>
```

:::details LimitTags.tsx（コードの全体、61行）
```tsx:LimitTags.tsx
import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import type { AutocompleteRenderInputParams } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const slotProps = {
  chip: {
    'aria-description': 'Press Backspace or Delete to remove',
  },
};

function renderInput(params: AutocompleteRenderInputParams, valueLength: number) {
  return (
    <TextField
      {...params}
      label="limitTags"
      placeholder="Favorites"
      slotProps={{
        ...params.slotProps,
        htmlInput: {
          ...params.slotProps.htmlInput,
          'aria-description':
            valueLength > 0
              ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
              : undefined,
        },
      }}
    />
  );
}

export default function LimitTags() {
  const [value, setValue] = React.useState([
    top100Films[13],
    top100Films[12],
    top100Films[11],
  ]);

  return (
    <Autocomplete
      multiple
      limitTags={2}
      id="multiple-limit-tags"
      options={top100Films}
      getOptionLabel={(option) => option.title}
      value={value}
      onChange={(event, newValue) => setValue(newValue)}
      slotProps={slotProps}
      renderInput={(params) => renderInput(params, value.length)}
      sx={{ width: '500px' }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## サイズ（Sizes）

小さい入力欄にしたいときは、`size` propを使います。

デモ「Sizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#sizes)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-daxs42"><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-t7jsne"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-standard MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-standard css-b0c0oe" data-shrink="true" for="size-small-standard" id="size-small-standard-label">Size small</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="size-small-standard" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1o17o84" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-mxei31"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-standard css-b0c0oe" data-shrink="true" for="size-small-standard-multi" id="size-small-standard-multi-label">Size small</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeSmall css-p66i95" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="MuiChip-label css-b9zgoq">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="size-small-standard-multi" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1o17o84" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-t7jsne"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-45yrea" data-shrink="true" for="size-small-outlined" id="size-small-outlined-label">Size small</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="size-small-outlined" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1ec6e8p" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Size small</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-mxei31"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-45yrea" data-shrink="true" for="size-small-outlined-multi" id="size-small-outlined-multi-label">Size small</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-d1j7ig"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeSmall css-p66i95" tabindex="-1" role="button" data-item-index="0" aria-description="Press Backspace or Delete to remove"><span class="MuiChip-label css-b9zgoq">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="size-small-outlined-multi" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-4wh57b" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Size small</span></legend></fieldset></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-t7jsne"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-filled MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-filled css-1v5gns9" data-shrink="true" for="size-small-filled" id="size-small-filled-label">Size small</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiFilledInput-adornedEnd MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1kn3ebf"><span aria-invalid="false" id="size-small-filled" class="MuiInputBase-input MuiFilledInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-17c6ywg" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon css-mxei31"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-filled MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-filled css-1v5gns9" data-shrink="true" for="size-small-filled-multi" id="size-small-filled-multi-label">Size small</label><div class="MuiInputBase-root MuiFilledInput-root MuiFilledInput-underline MuiFilledInput-adornedStart MuiFilledInput-adornedEnd MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-sizeSmall MuiInputBase-adornedStart MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1k9g98a"><div class="MuiButtonBase-root MuiChip-root MuiChip-outlined MuiChip-sizeSmall MuiChip-colorDefault MuiChip-deletable MuiAutocomplete-tag MuiAutocomplete-tagSizeSmall css-6sucb9" tabindex="-1" role="button" aria-description="Press Backspace or Delete to remove" data-item-index="0"><span class="MuiChip-label css-oruufx">Inception</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div><span aria-invalid="false" id="size-small-filled-multi" class="MuiInputBase-input MuiFilledInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-t0k3fg" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-description="1 selected. From the start of the input, press Left Arrow to focus the selected items" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Favorites</span></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-clearIndicator css-2mwmyr" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:0 0 0;--mui-palette-action-selectedChannel:0 0 0;--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-FilledInput-bg:rgba(0, 0, 0, 0.06);--mui-palette-FilledInput-hoverBg:rgba(0, 0, 0, 0.09);--mui-palette-FilledInput-disabledBg:rgba(0, 0, 0, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:255 255 255;--mui-palette-action-selectedChannel:255 255 255;--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700, #616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-FilledInput-bg:rgba(255, 255, 255, 0.09);--mui-palette-FilledInput-hoverBg:rgba(255, 255, 255, 0.13);--mui-palette-FilledInput-disabledBg:rgba(255, 255, 255, 0.12);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.css-2mwmyr{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:4px;visibility:hidden}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-d1j7ig{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-left:14px;padding-right:var(--_trailingPad)}.css-d1j7ig.MuiSelect-root{--_trailingPad:0px}.css-1kn3ebf{--_trailingPad:12px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0,0,0.2,1);padding-right:var(--_trailingPad)}.css-1kn3ebf.MuiSelect-root{--_trailingPad:0px}.css-1k9g98a{--_trailingPad:12px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius);transition:background-color 200ms cubic-bezier(0,0,0.2,1);padding-left:12px;padding-right:var(--_trailingPad)}.css-1k9g98a.MuiSelect-root{--_trailingPad:0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-daxs42{display:flex;flex-direction:column;width:500px}.css-daxs42>:not(style):not(style){margin:0}.css-daxs42>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-t7jsne.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-t7jsne:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-t7jsne .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-t7jsne .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-t7jsne .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-t7jsne .MuiAutocomplete-inputRoot{padding-right:56px}.css-t7jsne .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-t7jsne .MuiInput-root{padding-bottom:1px}.css-t7jsne .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-t7jsne .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-t7jsne .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-t7jsne .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-t7jsne .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-t7jsne .MuiOutlinedInput-root{padding-right:65px}.css-t7jsne .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-t7jsne .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-t7jsne .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-t7jsne .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-t7jsne .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-t7jsne .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-t7jsne .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-t7jsne .MuiFilledInput-root{padding-right:65px}.css-t7jsne .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-t7jsne .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-t7jsne .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-t7jsne .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-t7jsne .MuiInputBase-hiddenLabel{padding-top:8px}.css-t7jsne .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-t7jsne .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-t7jsne .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-t7jsne .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-t7jsne .MuiAutocomplete-tag{margin:2px;max-width:calc(100% - 4px)}.css-t7jsne .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-b0c0oe{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-b0c0oe.Mui-focused{color:var(--mui-palette-primary-main)}.css-b0c0oe.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-b0c0oe.Mui-error{color:var(--mui-palette-error-main)}.css-vlnkc7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative}.css-vlnkc7.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-vlnkc7,.MuiInputLabel-root+.css-vlnkc7{margin-top:16px}.css-vlnkc7::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-vlnkc7.Mui-error::before,.css-vlnkc7.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-vlnkc7::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-vlnkc7.Mui-disabled:before{border-bottom-style:dotted}.css-vlnkc7::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1o17o84{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px}.css-1o17o84::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1o17o84:focus{outline:0}.css-1o17o84:invalid{box-shadow:none}.css-1o17o84::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1o17o84::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1o17o84:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1o17o84.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1o17o84:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-2mwmyr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2mwmyr{color-adjust:exact}}.css-2mwmyr:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-2mwmyr:hover{background-color:transparent}}.css-2mwmyr.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-2mwmyr.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-mxei31.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-mxei31:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-mxei31 .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-mxei31 .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-mxei31 .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-mxei31 .MuiAutocomplete-inputRoot{padding-right:56px}.css-mxei31 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-mxei31 .MuiInput-root{padding-bottom:1px}.css-mxei31 .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-mxei31 .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-mxei31 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-mxei31 .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-mxei31 .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-mxei31 .MuiOutlinedInput-root{padding-right:65px}.css-mxei31 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-mxei31 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-mxei31 .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-mxei31 .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-mxei31 .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-mxei31 .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-mxei31 .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-mxei31 .MuiFilledInput-root{padding-right:65px}.css-mxei31 .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-mxei31 .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-mxei31 .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-mxei31 .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-mxei31 .MuiInputBase-hiddenLabel{padding-top:8px}.css-mxei31 .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-mxei31 .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-mxei31 .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-mxei31 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-mxei31 .MuiAutocomplete-tag{margin:2px;max-width:calc(100% - 4px)}.css-mxei31 .MuiAutocomplete-input{opacity:1}.css-mxei31 .MuiAutocomplete-inputRoot{flex-wrap:wrap}.css-p66i95{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.css-p66i95.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-p66i95{color-adjust:exact}}.css-p66i95.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-p66i95 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-p66i95 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-p66i95 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-p66i95 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-p66i95 .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-p66i95 .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-p66i95 .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-p66i95 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-p66i95.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-b9zgoq{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.css-45yrea{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-45yrea.Mui-focused{color:var(--mui-palette-primary-main)}.css-45yrea.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-45yrea.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-1ec6e8p{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px;padding-right:0}.css-1ec6e8p::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1ec6e8p:focus{outline:0}.css-1ec6e8p:invalid{box-shadow:none}.css-1ec6e8p::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1ec6e8p::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1ec6e8p:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1ec6e8p.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1ec6e8p:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1ec6e8p:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-1ec6e8p:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-d1j7ig.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-d1j7ig:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-d1j7ig.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-d1j7ig.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-d1j7ig.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-4wh57b{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px;padding-left:0;padding-right:0}.css-4wh57b::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-4wh57b:focus{outline:0}.css-4wh57b:invalid{box-shadow:none}.css-4wh57b::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-4wh57b::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-4wh57b:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-4wh57b.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-4wh57b:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-4wh57b:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-4wh57b:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1v5gns9{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(12px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px, 13px) scale(1);user-select:none;pointer-events:auto;transform:translate(12px, 7px) scale(0.75);max-width:calc(133% - 24px);transform:translate(12px, 4px) scale(0.75)}.css-1v5gns9.Mui-focused{color:var(--mui-palette-primary-main)}.css-1v5gns9.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1v5gns9.Mui-error{color:var(--mui-palette-error-main)}.css-1kn3ebf.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1kn3ebf:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-1kn3ebf:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-1kn3ebf.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-1kn3ebf.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-1kn3ebf::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-1kn3ebf.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-1kn3ebf.Mui-error::before,.css-1kn3ebf.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-1kn3ebf::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-1kn3ebf:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid var(--mui-palette-text-primary)}.css-1kn3ebf.Mui-disabled:before{border-bottom-style:dotted}.css-1kn3ebf::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-17c6ywg{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:21px;padding-bottom:4px;padding-right:0}.css-17c6ywg::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-17c6ywg:focus{outline:0}.css-17c6ywg:invalid{box-shadow:none}.css-17c6ywg::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-17c6ywg::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-17c6ywg:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-17c6ywg.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-17c6ywg:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-17c6ywg:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-17c6ywg:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1k9g98a.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1k9g98a:hover{background-color:var(--mui-palette-FilledInput-hoverBg)}@media (hover: none){.css-1k9g98a:hover{background-color:var(--mui-palette-FilledInput-bg)}}.css-1k9g98a.Mui-focused{background-color:var(--mui-palette-FilledInput-bg)}.css-1k9g98a.Mui-disabled{background-color:var(--mui-palette-FilledInput-disabledBg)}.css-1k9g98a::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-1k9g98a.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-1k9g98a.Mui-error::before,.css-1k9g98a.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-1k9g98a::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-1k9g98a:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid var(--mui-palette-text-primary)}.css-1k9g98a.Mui-disabled:before{border-bottom-style:dotted}.css-1k9g98a::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-6sucb9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.css-6sucb9.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-6sucb9{color-adjust:exact}}.css-6sucb9.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-6sucb9 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-6sucb9 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-6sucb9 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-6sucb9 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-6sucb9 .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-6sucb9 .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-6sucb9 .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-6sucb9 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-6sucb9.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-6sucb9.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-6sucb9.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-6sucb9 .MuiChip-avatar{margin-left:4px}.css-6sucb9 .MuiChip-icon{margin-left:4px}.css-6sucb9 .MuiChip-deleteIcon{margin-right:5px}.css-6sucb9 .MuiChip-avatar{margin-left:2px}.css-6sucb9 .MuiChip-icon{margin-left:2px}.css-6sucb9 .MuiChip-deleteIcon{margin-right:3px}.css-oruufx{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}.css-t0k3fg{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px;padding-top:21px;padding-bottom:4px;padding-left:0;padding-right:0}.css-t0k3fg::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-t0k3fg:focus{outline:0}.css-t0k3fg:invalid{box-shadow:none}.css-t0k3fg::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-t0k3fg::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-t0k3fg:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-t0k3fg.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-t0k3fg:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-t0k3fg:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-t0k3fg:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details Sizes.tsx（コード、174行）
```tsx:Sizes.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const removeDescription = 'Press Backspace or Delete to remove';

function getInputDescription(valueLength: number) {
  return valueLength > 0
    ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
    : undefined;
}

export default function Sizes() {
  const [standardValue, setStandardValue] = React.useState([top100Films[13]]);
  const [outlinedValue, setOutlinedValue] = React.useState([top100Films[13]]);
  const [filledValue, setFilledValue] = React.useState([top100Films[13]]);

  return (
    <Stack spacing={2} sx={{ width: 500 }}>
      <Autocomplete
        id="size-small-standard"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Size small"
            placeholder="Favorites"
          />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-standard-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={standardValue}
        onChange={(event, newValue) => {
          setStandardValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(standardValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="size-small-outlined"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField {...params} label="Size small" placeholder="Favorites" />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-outlined-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={outlinedValue}
        onChange={(event, newValue) => {
          setOutlinedValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(outlinedValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="size-small-filled"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="Size small"
            placeholder="Favorites"
          />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-filled-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={filledValue}
        onChange={(event, newValue) => {
          setFilledValue(newValue);
        }}
        renderValue={(values, getItemProps) =>
          values.map((option, index) => {
            const { key, ...itemProps } = getItemProps({ index });
            return (
              <Chip
                key={key}
                variant="outlined"
                label={option.title}
                size="small"
                aria-description={removeDescription}
                {...itemProps}
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(filledValue.length),
              },
            }}
          />
        )}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## カスタマイズ（Customization）

### 独自の入力欄（Custom input）

`renderInput` propを使うと、レンダーする入力欄をカスタマイズできます。その引数には、そのまま渡さなければならないpropsが入っています。特に、`params.slotProps.input`（その`ref`を含む）と`params.slotProps.htmlInput`に注意してください。

Autocompleteは、選んだ値を`params.slotProps.input.startAdornment`を通してレンダーします。独自の先頭の装飾を足すときは、渡された装飾も残してください。

```tsx
const getInputSlotProps = (params) => ({
  ...params.slotProps.input,
  startAdornment: (
    <>
      {customStartAdornment}
      {params.slotProps.input.startAdornment}
    </>
  ),
});

<Autocomplete
  options={options}
  renderInput={(params) => (
    <TextField
      {...params}
      slotProps={{
        ...params.slotProps,
        input: getInputSlotProps(params),
      }}
    />
  )}
/>;
```

同じように、`params.slotProps.input.endAdornment`をカスタマイズするときも、渡されたものを残してください。ここにはAutocompleteに組み込まれた操作の部品が入っています。

:::message alert
Autocompleteの中で独自の入力のコンポーネントを使うときは、その下にあるDOM要素へrefを転送してください。
:::

デモ「CustomInputAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#custom-input)）

```tsx:CustomInputAutocomplete.tsx
import Autocomplete from '@mui/material/Autocomplete';

const options = ['Option 1', 'Option 2'];

export default function CustomInputAutocomplete() {
  return (
    <label>
      Value:{' '}
      <Autocomplete
        sx={(theme) => ({
          display: 'inline-block',
          '& input': {
            width: 200,
            bgcolor: 'background.paper',
            color: theme.palette.getContrastText(theme.palette.background.paper),
          },
        })}
        id="custom-input-demo"
        options={options}
        renderInput={(params) => (
          <div ref={params.slotProps.input.ref}>
            <input type="text" {...params.slotProps.htmlInput} />
          </div>
        )}
      />
    </label>
  );
}
```

### `styled()`で包む（Wrapping with `styled()`）

Autocompleteはジェネリックなコンポーネントです。TypeScriptは`options` propから選択肢の型を推論し、その型を`getOptionLabel`、`renderOption`、`onChange`などのpropsの型付けに使います。`styled()`ユーティリティで包むと、これらのジェネリックの型が失われ、選択肢の型は`unknown`になります。型を残すには、スタイルを当てたコンポーネントを`typeof Autocomplete`にキャストし直します。

```tsx
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

interface Film {
  label: string;
  year: number;
}

const StyledAutocomplete = styled(Autocomplete)({
  // your custom styles go here
}) as typeof Autocomplete;

function FilmPicker({ films }: { films: Film[] }) {
  return (
    <StyledAutocomplete
      options={films}
      getOptionLabel={(option) => option.label} // option is typed as Film
      renderInput={(params) => <TextField {...params} label="Film" />}
    />
  );
}
```

### 選択肢をアプリ全体でカスタマイズする（Globally customized options）

アプリのすべてのAutocompleteの選択肢をまとめてカスタマイズするには、[テーマの既定のprops](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)を使い、`defaultProps`のキーに`renderOption`のプロパティを設定します。`renderOption`のプロパティは、4つめの引数として`ownerState`を受け取ります。ここにはpropsとコンポーネントの内部の状態が入っています。ラベルを表示するには、`ownerState`の`getOptionLabel` propを使えます。この方法なら、選択肢のスタイルを揃えたまま、Autocompleteごとに違う選択肢を使えます。

デモ「GloballyCustomizedOptions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#globally-customized-options)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-7ah1oe"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-standard css-299ow2" data-shrink="false" for="movie-customized-option-demo" id="movie-customized-option-demo-label">Choose a movie</label><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-vlnkc7"><span aria-invalid="false" id="movie-customized-option-demo" class="MuiInputBase-input MuiInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1t28bpd" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_5_" id="_r_5_-label">Choose a country</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_5_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-1ufreq4" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Choose a country</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-7ah1oe{display:flex;flex-direction:column;width:300px}.css-7ah1oe>:not(style):not(style){margin:0}.css-7ah1oe>:not(style)~:not(style){margin-top:calc(5 * var(--mui-spacing))}.css-1hdoajr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1hdoajr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1hdoajr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:56px}.css-1hdoajr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1hdoajr .MuiInput-root{padding-bottom:1px}.css-1hdoajr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1hdoajr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1hdoajr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:65px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1hdoajr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:65px}.css-1hdoajr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1hdoajr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1hdoajr .MuiInputBase-hiddenLabel{padding-top:8px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1hdoajr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1hdoajr .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-299ow2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-299ow2.Mui-focused{color:var(--mui-palette-primary-main)}.css-299ow2.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-299ow2.Mui-error{color:var(--mui-palette-error-main)}.css-vlnkc7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative}.css-vlnkc7.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-vlnkc7,.MuiInputLabel-root+.css-vlnkc7{margin-top:16px}.css-vlnkc7::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-vlnkc7.Mui-error::before,.css-vlnkc7.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-vlnkc7::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-vlnkc7:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-vlnkc7.Mui-disabled:before{border-bottom-style:dotted}.css-vlnkc7::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1t28bpd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1t28bpd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1t28bpd:focus{outline:0}.css-1t28bpd:invalid{box-shadow:none}.css-1t28bpd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1t28bpd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1t28bpd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-1ufreq4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-1ufreq4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1ufreq4:focus{outline:0}.css-1ufreq4:invalid{box-shadow:none}.css-1ufreq4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1ufreq4::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1ufreq4:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1ufreq4.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1ufreq4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1ufreq4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<ThemeProvider theme={customTheme(outerTheme)}>
  <Stack spacing={5} sx={{ width: 300 }}>
    <MovieSelect />
    <CountrySelect />
  </Stack>
</ThemeProvider>
```

:::details GloballyCustomizedOptions.tsx（コードの全体、115行）
```tsx:GloballyCustomizedOptions.tsx
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import type { Theme } from '@mui/material/styles';
import { createTheme, useTheme, ThemeProvider } from '@mui/material/styles';

// Theme.ts
const customTheme = (outerTheme: Theme) =>
  createTheme({
    cssVariables: {
      colorSchemeSelector: 'class',
    },
    palette: {
      mode: outerTheme.palette.mode,
    },
    components: {
      MuiAutocomplete: {
        defaultProps: {
          renderOption: (props, option, state, ownerState) => {
            const { key, ...optionProps } = props;
            return (
              <Box
                key={key}
                sx={{
                  borderRadius: '8px',
                  margin: '5px',
                  [`&.${autocompleteClasses.option}`]: {
                    padding: '8px',
                  },
                }}
                component="li"
                {...optionProps}
              >
                {ownerState.getOptionLabel(option)}
              </Box>
            );
          },
        },
      },
    },
  });

export default function GloballyCustomizedOptions() {
  // useTheme is used to determine the dark or light mode of the docs to maintain the Autocomplete component default styles.
  const outerTheme = useTheme();

  return (
    <ThemeProvider theme={customTheme(outerTheme)}>
      <Stack spacing={5} sx={{ width: 300 }}>
        <MovieSelect />
        <CountrySelect />
      </Stack>
    </ThemeProvider>
  );
}

function MovieSelect() {
  return (
    <Autocomplete
      options={top100Films}
      getOptionLabel={(option: FilmOptionType) => `${option.title} (${option.year})`}
      id="movie-customized-option-demo"
      disableCloseOnSelect
      renderInput={(params) => (
        <TextField {...params} label="Choose a movie" variant="standard" />
      )}
    />
  );
}

function CountrySelect() {
  return (
    <Autocomplete
      options={countries}
      disableCloseOnSelect
      getOptionLabel={(option: CountryType) =>
        `${option.label} (${option.code}) +${option.phone}`
      }
      renderInput={(params) => <TextField {...params} label="Choose a country" />}
    />
  );
}

interface CountryType {
  code: string;
  label: string;
  phone: string;
  suggested?: boolean;
}

// From https://bitbucket.org/atlassian/atlaskit-mk-2/raw/4ad0e56649c3e6c973e226b7efaeb28cb240ccb0/packages/core/select/src/data/countries.js
const countries: readonly CountryType[] = [
  { code: 'AD', label: 'Andorra', phone: '376' },
  {
    code: 'AE',
    label: 'United Arab Emirates',
    phone: '971',
  },
  { code: 'AF', label: 'Afghanistan', phone: '93' },
  // …ほか245件は省略しています。全体は公式のソースにあります
];

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### GitHubのピッカー（GitHub's picker）

このデモは、GitHubのラベルのピッカーを再現しています。

デモ「GitHubLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#githubs-picker)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1awwjye"><span class="MuiButtonBase-root css-7eej00" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><span>Labels</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"></path></svg></span><div class="MuiBox-root css-1rfy888" style="background-color: rgb(0, 134, 114); color: rgb(255, 255, 255);">help wanted</div><div class="MuiBox-root css-1rfy888" style="background-color: rgb(215, 58, 74); color: rgb(255, 255, 255);">type: bug</div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1awwjye{width:221px;font-size:13px}.css-7eej00{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-size:13px;width:100%;text-align:left;padding-bottom:8px;font-weight:600;color:#586069}.css-7eej00.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7eej00{color-adjust:exact}}*:where([data-theme="dark"]) .css-7eej00{color:#8b949e}.css-7eej00:hover,.css-7eej00:focus{color:#0366d6}*:where([data-theme="dark"]) .css-7eej00:hover,*:where([data-theme="dark"]) .css-7eej00:focus{color:#58a6ff}.css-7eej00 span{width:100%}.css-7eej00 svg{width:16px;height:16px}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1rfy888{margin-top:3px;height:20px;padding:.15em 4px;font-weight:600;line-height:15px;border-radius:2px}</style>
```

コードは321行あるので載せていません。[GitHubLabel.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/GitHubLabel.tsx)

コンポーネントではなく`useAutocomplete`フックを使うカスタマイズの例は、[カスタマイズしたフック](#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%97%E3%81%9F%E3%83%95%E3%83%83%E3%82%AF%EF%BC%88customized-hook%EF%BC%89)の節を参照してください。

### ヒント（Hint）

次のデモでは、Autocompleteにヒントの機能を足す方法を示します。

デモ「AutocompleteHint」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#hint)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiBox-root css-79elbk"><p class="MuiTypography-root MuiTypography-body1 css-d4rnj9"></p><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="combo-box-hint-demo" id="combo-box-hint-demo-label">Movie</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="combo-box-hint-demo" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Movie</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-79elbk{position:relative}.css-d4rnj9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;position:absolute;opacity:0.5;left:14px;top:16px;overflow:hidden;white-space:nowrap;width:calc(100% - 75px)}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details AutocompleteHint.tsx（コード、78行）
```tsx:AutocompleteHint.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function AutocompleteHint() {
  const hint = React.useRef('');
  const [inputValue, setInputValue] = React.useState('');
  return (
    <Autocomplete
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          if (hint.current) {
            setInputValue(hint.current);
            event.preventDefault();
          }
        }
      }}
      onClose={() => {
        hint.current = '';
      }}
      onChange={(event, newValue) => {
        setInputValue(newValue && newValue.label ? newValue.label : '');
      }}
      disablePortal
      resetHighlightOnMouseLeave
      inputValue={inputValue}
      id="combo-box-hint-demo"
      options={top100Films}
      sx={{ width: 300 }}
      renderInput={(params) => {
        return (
          <Box sx={{ position: 'relative' }}>
            <Typography
              sx={{
                position: 'absolute',
                opacity: 0.5,
                left: 14,
                top: 16,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                width: 'calc(100% - 75px)', // Adjust based on padding of TextField
              }}
            >
              {hint.current}
            </Typography>
            <TextField
              {...params}
              onChange={(event) => {
                const newValue = event.target.value;
                setInputValue(newValue);
                const matchingOption = top100Films.find((option) =>
                  option.label.startsWith(newValue),
                );

                if (newValue && matchingOption) {
                  hint.current = matchingOption.label;
                } else {
                  hint.current = '';
                }
              }}
              label="Movie"
            />
          </Box>
        );
      }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { label: 'The Shawshank Redemption', year: 1994 },
  { label: 'The Godfather', year: 1972 },
  { label: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## 強調表示（Highlights）

次のデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

デモ「Highlights」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#highlights)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-marginNormal MuiFormControl-fullWidth MuiTextField-root css-98t3eq"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Highlights</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Highlights</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-98t3eq{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin-top:16px;margin-bottom:8px;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:Highlights.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

export default function Highlights() {
  return (
    <Autocomplete
      sx={{ width: 300 }}
      options={top100Films}
      getOptionLabel={(option) => option.title}
      renderInput={(params) => (
        <TextField {...params} label="Highlights" margin="normal" />
      )}
      renderOption={(props, option, { inputValue }) => {
        const { key, ...optionProps } = props;
        const matches = match(option.title, inputValue, { insideWords: true });
        const parts = parse(option.title, matches);

        return (
          <li key={key} {...optionProps}>
            <div>
              {parts.map((part, index) => (
                <span
                  key={index}
                  style={{
                    fontWeight: part.highlight ? 700 : 400,
                  }}
                >
                  {part.text}
                </span>
              ))}
            </div>
          </li>
        );
      }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```

## 独自の絞り込み（Custom filter）

このコンポーネントは、`filterOptions` propに渡せる絞り込みの関数を作るファクトリーを公開しています。これを使って、選択肢の既定の絞り込みの動作を変えられます。

```js
import { createFilterOptions } from '@mui/material/Autocomplete';
```

### `createFilterOptions(config) => filterOptions`

#### 引数（Arguments）

1. `config`（object、任意）

- `config.ignoreAccents`（bool、任意）：既定値は`true`です。発音区別符号を取り除きます。
- `config.ignoreCase`（bool、任意）：既定値は`true`です。すべてを小文字にします。
- `config.limit`（number、任意）：既定値はnullです。表示する候補の選択肢の数を制限します。たとえば`config.limit`が`100`なら、一致した選択肢のうち最初の`100`個だけを表示します。多くの選択肢が一致し、仮想化を設定していないときに役に立ちます。
- `config.matchFrom`（'any' | 'start'、任意）：既定値は`'any'`です。
- `config.stringify`（func、任意）：選択肢を文字列に変える方法を制御します。この文字列を入力した文字と照らし合わせます。
- `config.trim`（bool、任意）：既定値は`false`です。末尾の空白を取り除きます。

:::message
【この本の注釈】補足：`config.trim`を`true`にすると、v9.6.0の実装では入力した文字の前後の空白を取り除いてから照らし合わせます。原文の「末尾の空白」だけではありません（根拠：MUI v9.6.0のuseAutocompleteの実装）。
:::

#### 戻り値（Returns）

`filterOptions`：返された絞り込みの関数は、`Autocomplete`コンポーネントの`filterOptions` propか、フックの同じ名前の引数に、そのまま渡せます。

次のデモでは、選択肢が入力した文字で始まっていなければなりません。

```jsx
const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option) => option.title,
});

<Autocomplete filterOptions={filterOptions} />;
```

デモ「Filter」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#returns)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">Custom filter</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>Custom filter</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(option) => option.title}
  filterOptions={filterOptions}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Custom filter" />}
/>
```

:::details Filter.tsx（コードの全体、32行）
```tsx:Filter.tsx
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option: FilmOptionType) => option.title,
});

export default function Filter() {
  return (
    <Autocomplete
      options={top100Films}
      getOptionLabel={(option) => option.title}
      filterOptions={filterOptions}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Custom filter" />}
    />
  );
}

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### 高度な絞り込み（Advanced）

あいまい一致のような、より豊かな絞り込みの仕組みが必要なら、[match-sorter](https://github.com/kentcdodds/match-sorter)を検討することをお勧めします。たとえば次のとおりです。

```jsx
import { matchSorter } from 'match-sorter';

const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue);

<Autocomplete filterOptions={filterOptions} />;
```

## 仮想化（Virtualization）

ランダムに作った10,000個の選択肢の中から検索します。リストは[react-window](https://github.com/bvaughn/react-window)で仮想化しています。

デモ「Virtualize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#virtualization)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-qjqmwp"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-1wsdmcx" data-shrink="false" for="_r_1_" id="_r_1_-label">10,000 options</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-81qg8w"><span>10,000 options</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qjqmwp{width:300px}.css-qjqmwp.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-qjqmwp:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-qjqmwp .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiAutocomplete-inputRoot{padding-right:56px}.css-qjqmwp .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-qjqmwp .MuiInput-root{padding-bottom:1px}.css-qjqmwp .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-qjqmwp .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-qjqmwp .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiOutlinedInput-root{padding-right:65px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-qjqmwp .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-qjqmwp .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-qjqmwp .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-qjqmwp .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-qjqmwp .MuiFilledInput-root{padding-right:65px}.css-qjqmwp .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-qjqmwp .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-qjqmwp .MuiInputBase-hiddenLabel{padding-top:8px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-qjqmwp .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-qjqmwp .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-qjqmwp .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1wsdmcx{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-1wsdmcx.Mui-focused{color:var(--mui-palette-primary-main)}.css-1wsdmcx.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1wsdmcx.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

コードは216行あるので載せていません。[Virtualize.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/Virtualize.tsx)

## イベント（Events）

キーの既定の処理を止めたいときは、イベントの`defaultMuiPrevented`プロパティを`true`にします。

```jsx
<Autocomplete
  onKeyDown={(event) => {
    if (event.key === 'Enter') {
      // Prevent's default 'Enter' behavior.
      event.defaultMuiPrevented = true;
      // your handler code
    }
  }}
/>
```

## 制限（Limitations）

### 自動補完と自動入力（autocomplete/autofill）

ブラウザには、利用者がフォームの入力欄を埋めるのを助ける経験則の仕組みがあります。ただし、これがこのコンポーネントの使い心地を損なうことがあります。

既定では、このコンポーネントは`autoComplete="off"`属性で、入力欄の「autocomplete」の機能（ある欄に利用者が以前のセッションで入力したものを覚えておく機能）を無効にします。Google Chromeは、いまのところこの属性の設定に対応していません（[Issue 41239842](https://issues.chromium.org/issues/41239842)）。回避策として、`id`を取り除き、コンポーネントにランダムなidを作らせる方法があります。

過去に入力した値を覚えるほかに、ブラウザは「autofill」の候補（保存したログイン、住所、支払いの情報）を出すこともあります。autofillを避けたいときは、次の方法を試せます。

- ブラウザが使える情報が漏れない名前を入力欄に付けます。たとえば`id="country"`ではなく`id="field1"`にします。idを空にすると、コンポーネントはランダムなidを使います。
- `autoComplete="new-password"`を設定します（この属性の設定がある入力欄には、強いパスワードを提案するブラウザもあります）。

  ```jsx
  <TextField
    {...params}
    slotProps={{
      ...params.slotProps,
      htmlInput: {
        ...params.slotProps.htmlInput,
        autoComplete: 'new-password',
      },
    }}
  />
  ```

詳しくは[MDNのガイド](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Turning_off_form_autocompletion)を参照してください。

### ListboxComponent

独自の`ListboxComponent` propを渡すときは、スクロールさせたいコンテナーの`role`属性を`listbox`にしてください。こうすると、キーボードで移動するときなどに、スクロールが正しく動きます。

:::message
【この本の注釈】補足：`ListboxComponent` propはv9で取り除かれ、`slots.listbox`に置き換わりました。元のリストボックスのスタイルを残したまま部品だけを替えるときは、このページのVirtualizeのデモのように`slotProps.listbox.component`を使います（根拠：公式のUpgrade to v9のページと、Migrating from deprecated APIsのページ）。
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/combobox/）

テキストボックスにはラベルを付けることをお勧めします。このコンポーネントは、WAI-ARIAのオーサリングプラクティスを実装しています。

# APIリファレンス

## Autocomplete API

ReactのAutocompleteコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)

### インポート（Import）
```jsx
import Autocomplete from '@mui/material/Autocomplete';
// or
import { Autocomplete } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| options\* | array | \- | Autocompleteに表示する選択肢のリストです。 |
| renderInput\* | func | \- | inputをレンダーします。注：renderInput propは、TextFieldコンポーネントか、InputProps.refを正しく受け渡してinputPropsを展開する互換の独自コンポーネントを返す必要があります。これにより、Autocompleteの内部の処理（フォーカスの管理やキーボード操作など）と正しく連携します。DatePickerやSelectのようなコンポーネントを直接使うのは避けてください。必要なpropsを受け渡さない場合があり、実行時のエラーや予期しない動作につながります。シグネチャ:function(params: object) => ReactNode |
| autoComplete | bool | false | trueの場合、選ばれた候補のうち利用者がまだ入力していない部分（補完文字列）を、テキストボックスの入力カーソルの後ろにそのまま表示します。この補完文字列は見た目で強調され、選択された状態になります。 |
| autoHighlight | bool | false | trueの場合、最初の選択肢を自動で強調表示します。 |
| autoSelect | bool | false | trueの場合、次のいずれかの条件で、inputのフォーカスが外れたときに値を更新します。\- キーボード操作またはautoHighlightで強調表示された選択肢を選びます。ホバーとタッチによる強調表示は無視されます。- それ以外で、freeSoloモードの場合は、入力した文字が値になります。 |
| blurOnSelect | 'mouse'\| 'touch'\| bool | false | 選択肢が選ばれたときにinputのフォーカスを外すかどうかを決めます。false：inputのフォーカスを外しません。true：常にinputのフォーカスを外します。touch：タッチのイベントのあとにinputのフォーカスを外します。mouse：マウスのイベントのあとにinputのフォーカスを外します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| clearIcon | node | <ClearIcon fontSize="small" /> | 既定の消去アイコンの代わりに表示するアイコンです。 |
| clearOnBlur | bool | !props.freeSolo | trueの場合、値が選ばれていなければ、フォーカスが外れたときにinputの文字を消去します。利用者が新しい値を入力しやすくしたい場合はtrueにします。利用者が検索を続けやすくしたい場合はfalseにします。 |
| clearOnEscape | bool | false | trueの場合、ポップアップが閉じているときに利用者がEscapeキーを押すと、すべての値を消去します。 |
| clearText | string | 'Clear' | 「消去」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| defaultValue | any | props.multiple ? \[\] : null | 既定値です。コンポーネントが制御されていないときに使います。 |
| disableClearable | bool | false | trueの場合、inputを消去できません。 |
| disableCloseOnSelect | bool | false | trueの場合、値が選ばれてもポップアップを閉じません。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disabledItemsFocusable | bool | false | trueの場合、無効になっている項目にもフォーカスできるようにします。 |
| disableListWrap | bool | false | trueの場合、ポップアップの中のリストボックスでフォーカスが端から反対の端へ回りません。 |
| disablePortal | bool | false | trueの場合、Popperの内容を親のコンポーネントのDOMの階層の下に置きます。 |
| filterOptions | func | createFilterOptions() | 検索のときにレンダーする、絞り込んだ選択肢を決める関数です。シグネチャ:function(options: Array<Value>, state: object) => Array<Value>。options：レンダーする選択肢です。state：コンポーネントの状態です。 |
| filterSelectedOptions | bool | false | trueの場合、選ばれた選択肢をリストボックスから隠します。 |
| forcePopupIcon | 'auto'\| bool | 'auto' | ポップアップのアイコンを必ず表示します。 |
| freeSolo | bool | false | trueの場合、Autocompleteはfree solo（自由入力）になります。つまり、利用者の入力は用意された選択肢に縛られません。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。Autocompleteはundefinedとfalseを区別します。undefinedの場合、内側のinputはコンテナの幅いっぱいに広がります。falseの場合、内側のinputは本来の幅に制限されます。 |
| getLimitTagsText | func | (more) => \`+${more}\` | タグが省略されたとき（limitTags）に表示するラベルです。シグネチャ:function(more: number) => ReactNode。more：省略されたタグの数です。 |
| getOptionDisabled | func | \- | 指定した選択肢を無効の状態にするかどうかを決めるのに使います。シグネチャ:function(option: Value) => boolean。option: Value：判定する選択肢です。 |
| getOptionKey | func | \- | 指定した選択肢のキーを決めるのに使います。選択肢のラベルが一意でない場合に役立ちます（既定ではラベルをキーに使うためです）。シグネチャ:function(option: Value) => string \| number。option：キーを求める選択肢です。 |
| getOptionLabel | func | (option) => option.label ?? option | 指定した選択肢の文字列の値を決めるのに使います。inputへの入力に使われます（renderOptionを指定していない場合は、リストボックスの選択肢にも使われます）。free soloモードで使う場合は、選択肢の型と文字列の両方を受け付ける必要があります。シグネチャ:function(option: Value \| string) => string |
| getOptionValue | func | \- | 指定した選択肢について、選ばれた値を決めるのに使います。指定すると、value、defaultValue、onChangeの値は、選択肢の型ではなく戻り値の型になります。戻り値は、一意でnullでないプリミティブである必要があります。freeSoloを有効にしている場合、文字列はfree soloの値のために予約されているので、文字列を返してはいけません。シグネチャ:function(option: Value) => MappedValue。option：値を求める選択肢です。 |
| groupBy | func | \- | 指定すると、返した文字列ごとに選択肢をグループにまとめます。renderGroupを指定していない場合、groupByの値はグループの見出しの文字にも使われます。シグネチャ:function(option: Value) => string。option：Autocompleteの選択肢です。 |
| handleHomeEndKeys | bool | !props.freeSolo | trueの場合、ポップアップが開いているときに、コンポーネントが"Home"キーと"End"キーを処理します。それぞれ最初の選択肢と最後の選択肢にフォーカスを移します。 |
| id | string | \- | このpropは、アクセシビリティの処理の実装に使います。idを指定しない場合は、ランダムに作ったidを使います。 |
| includeInputInList | bool | false | trueの場合、強調表示をinputへ移せます。 |
| inputValue | string | \- | inputの値です。 |
| isOptionEqualToValue | func\| \- | Used to determine if the option represents the given value. Uses strict equality against the option by default, or against the value returned by getOptionValue when that prop is provided. ⚠️ Both arguments need to be handled, an option can only match with one value.Signature:function(option: Value, value: Value \| MappedValue | string) => boolean。option：判定する選択肢です。value：比べる対象の選ばれた値です。getOptionValueを指定している場合は、getOptionValueが返した値（またはfree soloの文字列）です。 |
| limitTags | integer | \-1 | フォーカスが無いときに表示するタグの最大の数です。\-1にすると上限が無くなります。 |
| loading | bool | false | trueの場合、コンポーネントは読み込み中の状態になります。候補の代わりにloadingTextを表示します（表示する候補が無い場合、たとえばoptionsが空の場合だけです）。 |
| loadingText | node | 'Loading…' | 読み込み中の状態で表示する文字です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| noOptionsText | node | 'No options' | 選択肢が無いときに表示する文字です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| onChange | func\| \-\| Callback fired when the value changes.Signature:function(event: React.SyntheticEvent, value: Value \| MappedValue | Array<Value | MappedValue>, reason: string, details?: string) => voidevent: コールバックの元になったイベントです。value: コンポーネントで新しく選ばれた値です。getOptionValueを渡したときは、getOptionValueが返した値が入ります。reason: "createOption"、"selectOption"、"removeOption"、"blur"、"clear"のいずれかです。 |
| onClose | func | \- | ポップアップが閉じるよう求めたときに呼ばれるコールバックです。制御されたモードで使います（openを参照）。シグネチャ:function(event: React.SyntheticEvent, reason: string) => void。event：コールバックのイベントの発生元です。reason："toggleInput"、"escape"、"selectOption"、"removeOption"、"createOption"、"blur"のいずれかです。 |
| onHighlightChange | func | \- | 強調表示される選択肢が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, option: Value, reason: string) => void。event：コールバックのイベントの発生元です。option：強調表示された選択肢です。reason："keyboard"、"mouse"、"touch"のいずれかです。 |
| onInputChange | func | \- | 入力の値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent \| null, value: string, reason: string) => void。event：コールバックのイベントの発生元です。プログラムから入力の値をリセットしたときはnullです。value：テキスト入力の新しい値です。reason："input"（利用者の入力）、"reset"（プログラムによる変更）、"clear"、"blur"、"selectOption"、"removeOption"、"createOption"のいずれかです。 |
| onKeyDown | func | \- | キーが押されたときに呼ばれるコールバックです。event.defaultMuiPreventedをtrueにすると、コンポーネントの既定のキーボード操作の処理を飛ばせます。シグネチャ:function(event: React.KeyboardEvent) => void。event：コールバックのイベントの発生元です。 |
| onOpen | func | \- | ポップアップが開くよう求めたときに呼ばれるコールバックです。制御されたモードで使います（openを参照）。シグネチャ:function(event: React.SyntheticEvent) => void。event：コールバックのイベントの発生元です。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| openOnFocus | bool | false | trueの場合、inputにフォーカスしたときにポップアップを開きます。 |
| openText | string | 'Open' | 「ポップアップを開く」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| popupIcon | node | <ArrowDropDownIcon /> | 既定のポップアップのアイコンの代わりに表示するアイコンです。 |
| readOnly | bool | false | trueの場合、コンポーネントは読み取り専用になります。multipleのタグにも対応しており、その場合はタグを削除できません。 |
| renderGroup | func | \- | グループをレンダーします。シグネチャ:function(params: AutocompleteRenderGroupParams) => ReactNode。params：レンダーするグループです。 |
| renderOption | func | \- | 選択肢をレンダーします。既定ではgetOptionLabelを使います。シグネチャ:function(props: object, option: Value, state: object, ownerState: object) => ReactNode。props：li要素に当てるpropsです。option：レンダーする選択肢です。state：各選択肢の状態です。ownerState：Autocompleteコンポーネントの状態です。 |
| renderValue | func | \- | 単一選択と複数選択のどちらでも、選ばれた値をinputの中にリッチな内容としてレンダーします。シグネチャ:function(value: AutocompleteRenderValue<Value \| MappedValue, Multiple, FreeSolo>, getItemProps: function, ownerState: object) => ReactNode。value：コンポーネントに渡された値です。getOptionValueを指定している場合は、対応付けた後の値が入ります。getItemProps：値の項目のpropsです。ownerState：Autocompleteコンポーネントの状態です。 |
| resetHighlightOnMouseLeave | bool | false | trueの場合、マウスの移動で強調表示された選択肢を、マウスがリストボックスから離れたときに解除します。この動作は次のメジャーバージョンで既定で有効になります。 |
| selectOnFocus | bool | !props.freeSolo | trueの場合、フォーカスしたときにinputの文字を選択します。利用者が選んだ値を消しやすくなります。 |
| size | 'small'\| 'medium'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { chip?: func\| object, clearIndicator?: func\| object, listbox?: func\| object, status?: func\| object, paper?: func\| object, popper?: func\| object, popupIndicator?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { chip?: elementType, clearIndicator?: elementType, listbox?: elementType, paper?: elementType, popper?: elementType, popupIndicator?: elementType, root?: elementType, status?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | Autocompleteの値です。getOptionValueが無い場合、選択されるには、値が選択肢と参照として等しい必要があります。getOptionValueを指定している場合は、代わりにその戻り値を使います。等しさの判定はisOptionEqualToValue propでカスタマイズできます。 |

このコンポーネントはrefを保持できません。

#### テーマの既定のprops（Theme default props）
`MuiAutocomplete`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAutocomplete-root | 'div' | ルートをレンダーするコンポーネントです。 |
| chip |  | Chip | multipleがtrueのときに、選択された値を描画するのに使うコンポーネントです。 |
| clearIndicator | .MuiAutocomplete-clearIndicator | IconButton | クリアのインジケーターの要素を描画するのに使うコンポーネントです。 |
| popupIndicator | .MuiAutocomplete-popupIndicator | IconButton | ポップアップのインジケーターの要素を描画するのに使うコンポーネントです。 |
| listbox | .MuiAutocomplete-listbox | 'ul' | リストボックスを描画するのに使うコンポーネントです。 |
| status | .MuiAutocomplete-status | 'div' | 状態のメッセージのコンテナーを描画するのに使うコンポーネントです。 |
| paper | .MuiAutocomplete-paper | Paper | ポップアップの本体を描画するのに使うコンポーネントです。 |
| popper | .MuiAutocomplete-popper | Popper | ポップアップの位置を決めるのに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-expanded |  | リストボックスが表示されているときに、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスされているときに、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされた場合に、選択肢の要素に適用されるスタイルです。 |
| .MuiAutocomplete-endAdornment | endAdornment | endAdornment要素に適用されるスタイルです。 |
| .MuiAutocomplete-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAutocomplete-groupLabel | groupLabel | グループのラベルの要素に適用されるスタイルです。 |
| .MuiAutocomplete-groupUl | groupUl | グループのul要素に適用されるスタイルです。 |
| .MuiAutocomplete-hasClearIcon | hasClearIcon | クリアのアイコンを描画するときに適用されるスタイルです。 |
| .MuiAutocomplete-hasPopupIcon | hasPopupIcon | ポップアップのアイコンを描画するときに適用されるスタイルです。 |
| .MuiAutocomplete-input | input | input要素に適用されるスタイルです。 |
| .MuiAutocomplete-inputFocused | inputFocused | 入力欄にフォーカスがある場合に、input要素に適用されるスタイルです。 |
| .MuiAutocomplete-inputRoot | inputRoot | Input要素に適用されるスタイルです。 |
| .MuiAutocomplete-loading | loading | 読み込み中の表示のラッパーに適用されるスタイルです。 |
| .MuiAutocomplete-noOptions | noOptions | 選択肢が無いときの表示のラッパーに適用されるスタイルです。 |
| .MuiAutocomplete-option | option | 選択肢の要素に適用されるスタイルです。 |
| .MuiAutocomplete-popperDisablePortal | popperDisablePortal | disablePortal={true}の場合に、popper要素に適用されるスタイルです。 |
| .MuiAutocomplete-popupIndicatorOpen | popupIndicatorOpen | ポップアップが開いている場合に、ポップアップのインジケーターに適用されるスタイルです。 |
| .MuiAutocomplete-tag | tag | タグの要素（たとえばチップ）に適用されるスタイルです。 |
| .MuiAutocomplete-tagSizeMedium | tagSizeMedium | size="medium"の場合に、タグの要素（たとえばチップ）に適用されるスタイルです。 |
| .MuiAutocomplete-tagSizeSmall | tagSizeSmall | size="small"の場合に、タグの要素（たとえばチップ）に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Autocomplete/Autocomplete.js)を見ることを検討してください。
