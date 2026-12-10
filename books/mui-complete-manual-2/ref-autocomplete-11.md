---
title: "部品：Autocomplete（11/13）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので13章に分けています（これは11章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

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

コンポーネントではなく`useAutocomplete`フックを使うカスタマイズの例は、[カスタマイズしたフック](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-autocomplete-6#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%97%E3%81%9F%E3%83%95%E3%83%83%E3%82%AF%EF%BC%88customized-hook%EF%BC%89)の節を参照してください。

### ヒント（Hint）

次のデモでは、Autocompleteにヒントの機能を足す方法を示します。
