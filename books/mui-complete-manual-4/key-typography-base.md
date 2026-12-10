---
title: "テーマのキー：typographyの基本の値（1/3）"
---

`typography`は文字の書体、大きさ、太さを決めるキーです。この章では、`h1`や`body1`のようなバリアントの元になる8つのキー（書体、基準の大きさ、4つの太さ、remへの換算）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.fontSize` | `14` | ライトと同じ | なし |
| `typography.htmlFontSize` | `16` | ライトと同じ | なし |
| `typography.fontWeightLight` | `300` | ライトと同じ | なし |
| `typography.fontWeightRegular` | `400` | ライトと同じ | なし |
| `typography.fontWeightMedium` | `500` | ライトと同じ | なし |
| `typography.fontWeightBold` | `700` | ライトと同じ | なし |
| `typography.pxToRem` | 関数 | 関数 | なし |

`typography`はライトとダークで同じ値です。`palette`のように配色ごとに分かれていません。

## バリアントはこの8つのキーから作られる

`createTheme()`は、渡された`typography`を`createTypography()`（`@mui/material/styles/createTypography.js`）に渡して、13のバリアント（`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`）と`inherit`を作ります。各バリアントは、次の5つの値から作られます。

- `fontFamily`は`typography.fontFamily`の値
- `fontWeight`は`fontWeightLight`、`fontWeightRegular`、`fontWeightMedium`のどれか
- `fontSize`は、Material Designの仕様のpxの値を`pxToRem()`でremにした値
- `lineHeight`は単位の無い数
- `letterSpacing`は、仕様のpxの字間をpxの大きさで割ったem。`fontFamily`が既定値のときだけ付きます

この計算は`createTheme()`を呼んだときに1回だけ行われます。そのため、基本のキーとバリアントの関係には次の決まりがあります。

- 同じ`createTheme()`の呼び出しで基本のキーを渡すと、バリアントもその値で作られます。`fontWeightMedium: 600`を渡すと、`h6`、`subtitle2`、`button`の太さも600になります
- 作ったテーマを`createTheme(theme, { typography: { fontSize: 13 } })`のように2つ目の引数で変えても、バリアントは作り直されません。`typography.fontSize`は13になりますが、`body1.fontSize`は`1rem`のままで、`pxToRem()`も14を基準にしたままです
- 作ったテーマの`theme.typography.fontFamily`を書き換えても、バリアントは変わりません

すべてのバリアントに同じスタイルを足すときは、`allVariants`を渡します。`allVariants`は各バリアントの既定値の後に混ぜられるので、既定値より優先されます。バリアントごとに渡した値（`button: { ... }`など）は、さらにその後に混ぜられるので、`allVariants`より優先されます。渡した`allVariants`は、`theme.typography.allVariants`としても残ります。既定のテーマには、このキーはありません。

```ts
const theme = createTheme({
  typography: {
    allVariants: { fontFeatureSettings: '"palt"' },
  },
});
```

`typography`には、`palette`を受け取ってオブジェクトを返す関数も渡せます。

```ts
const theme = createTheme({
  typography: (palette) => ({
    caption: { color: palette.text.secondary },
  }),
});
```

## `typography.fontFamily`

すべての文字の書体です。既定値は`"Roboto", "Helvetica", "Arial", sans-serif`です。CSSの`font-family`にそのまま入る文字列です。

この値は、13のバリアントすべての`fontFamily`に写されます。バリアントを通さずに、この値を直接読む部品もあります。v9.6.0では、Avatar、Badge、BottomNavigationAction、Chip、ImageListItemBar、ListSubheader、StepIcon（丸の中の数字）、Tooltipです。

`sx`では`fontFamily: 'fontFamily'`と書くと、この値になります（`fontFamily`は`typography`の下のキーを探します）。

変えると、Typography、Button、TextField、Chipなど、文字を持つほぼすべての部品の書体が変わります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-oqhwv2"><div class="MuiBox-root css-1fneq9o"><p class="MuiTypography-root MuiTypography-overline css-14zmm4k">Default theme</p><h6 class="MuiTypography-root MuiTypography-h6 css-1rl0qlz">Today's tasks</h6><p class="MuiTypography-root MuiTypography-body2 css-191or2c">3 tasks left. Review the release notes before Friday.</p><div class="MuiStack-root css-1j676q4"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1sbna68" role="button" style="text-align: center;">Add task</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorPrimary css-1x3od96"><span class="MuiChip-label css-14vsv3w">In progress</span></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-phs6im" data-shrink="true" for="_r_3_" id="_r_3_-label">Task name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall css-iz33ar"><span aria-invalid="false" id="_r_3_" class="MuiInputBase-input MuiOutlinedInput-input css-vh619l" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write tests</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Task name</span></legend></fieldset></div></div></div><p class="MuiTypography-root MuiTypography-caption css-htqc2z">button.letterSpacing: 0.02857em</p></div><div class="MuiBox-root css-1fneq9o"><p class="MuiTypography-root MuiTypography-overline css-yr54pi">fontFamily: Georgia, serif</p><h6 class="MuiTypography-root MuiTypography-h6 css-1rmqjh6">Today's tasks</h6><p class="MuiTypography-root MuiTypography-body2 css-kp8y02">3 tasks left. Review the release notes before Friday.</p><div class="MuiStack-root css-1j676q4"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1oz3oja" role="button" style="letter-spacing: normal; text-align: center;">Add task</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorPrimary css-g9ju3c"><span class="MuiChip-label css-14vsv3w">In progress</span></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-uaoaak" data-shrink="true" for="_r_6_" id="_r_6_-label">Task name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall css-m8l8go"><span aria-invalid="false" id="_r_6_" class="MuiInputBase-input MuiOutlinedInput-input css-vh619l" style="overflow: hidden; white-space: nowrap; width: 169px; max-width: 100%;">Write tests</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Task name</span></legend></fieldset></div></div></div><p class="MuiTypography-root MuiTypography-caption css-43rdak">button.letterSpacing: not set</p></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1sbna68{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1oz3oja{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Georgia,"Times New Roman",serif;font-weight:500;font-size:0.875rem;line-height:1.75;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oqhwv2{display:flex;flex-direction:column;width:100%;max-width:560px}.css-oqhwv2>:not(style):not(style){margin:0}.css-oqhwv2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1fneq9o{padding:16px;border-radius:4px;background-color:#fff;border:1px solid;border-color:rgba(0, 0, 0, 0.12)}.css-14zmm4k{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase}.css-1rl0qlz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.css-191or2c{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:16px}.css-1j676q4{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:16px}.css-1sbna68.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1sbna68{color-adjust:exact}}.css-1sbna68:hover{text-decoration:none}.css-1sbna68.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1sbna68:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1sbna68:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1sbna68:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1sbna68.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1sbna68.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1sbna68:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1x3od96{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#1976d2;color:#fff}.css-1x3od96.Mui-disabled{opacity:0.38;pointer-events:none}.css-1x3od96 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-1x3od96 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1x3od96 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1x3od96 .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-1x3od96 .MuiChip-avatar{color:#fff;background-color:#1565c0}.css-1x3od96 .MuiChip-deleteIcon{color:rgba(255, 255, 255, 0.7)}.css-1x3od96 .MuiChip-deleteIcon:hover,.css-1x3od96 .MuiChip-deleteIcon:active{color:#fff}.css-1x3od96 .MuiChip-icon{color:#616161}.css-1x3od96 .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-phs6im{color:rgba(0, 0, 0, 0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-phs6im.Mui-focused{color:#1976d2}.css-phs6im.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-phs6im.Mui-error{color:#d32f2f}.css-iz33ar{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.87);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:4px}.css-iz33ar.Mui-disabled{color:rgba(0, 0, 0, 0.38);cursor:default}.css-iz33ar:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.87)}@media (hover: none){.css-iz33ar:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-iz33ar.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-iz33ar.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-iz33ar.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.css-iz33ar.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-vh619l{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.css-vh619l::-webkit-input-placeholder{color:currentColor;opacity:0.42;transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-vh619l:focus{outline:0}.css-vh619l:invalid{box-shadow:none}.css-vh619l::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-vh619l::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-vh619l:focus::-webkit-input-placeholder{opacity:0.42}.css-vh619l.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0, 0, 0, 0.38)}.css-vh619l:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-vh619l:-webkit-autofill{border-radius:inherit}.css-5v2ak0{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0, 0, 0, 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-htqc2z{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.css-yr54pi{margin:0;font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:0.75rem;line-height:2.66;text-transform:uppercase}.css-1rmqjh6{margin:0;font-family:Georgia,"Times New Roman",serif;font-weight:500;font-size:1.25rem;line-height:1.6}.css-kp8y02{margin:0;font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:0.875rem;line-height:1.43;margin-bottom:16px}.css-1oz3oja.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1oz3oja{color-adjust:exact}}.css-1oz3oja:hover{text-decoration:none}.css-1oz3oja.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1oz3oja:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1oz3oja:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1oz3oja:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1oz3oja.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1oz3oja.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1oz3oja:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-g9ju3c{max-width:100%;font-family:Georgia,"Times New Roman",serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#1976d2;color:#fff}.css-g9ju3c.Mui-disabled{opacity:0.38;pointer-events:none}.css-g9ju3c .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-g9ju3c .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-g9ju3c .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-g9ju3c .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-g9ju3c .MuiChip-avatar{color:#fff;background-color:#1565c0}.css-g9ju3c .MuiChip-deleteIcon{color:rgba(255, 255, 255, 0.7)}.css-g9ju3c .MuiChip-deleteIcon:hover,.css-g9ju3c .MuiChip-deleteIcon:active{color:#fff}.css-g9ju3c .MuiChip-icon{color:#616161}.css-g9ju3c .MuiChip-icon{color:inherit}.css-uaoaak{color:rgba(0, 0, 0, 0.6);font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:1rem;line-height:1.4375em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-uaoaak.Mui-focused{color:#1976d2}.css-uaoaak.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-uaoaak.Mui-error{color:#d32f2f}.css-m8l8go{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:1rem;line-height:1.4375em;color:rgba(0, 0, 0, 0.87);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:4px}.css-m8l8go.Mui-disabled{color:rgba(0, 0, 0, 0.38);cursor:default}.css-m8l8go:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.87)}@media (hover: none){.css-m8l8go:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-m8l8go.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-m8l8go.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-m8l8go.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.css-m8l8go.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-43rdak{margin:0;font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:0.75rem;line-height:1.66}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:FontFamily.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

const defaultTheme = createTheme();

// fontFamilyを変えると、すべてのバリアントと、fontFamilyを直接読む部品（Chipなど）が変わる
const serifTheme = createTheme({
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', defaultTheme],
  ['fontFamily: Georgia, serif', serifTheme],
];

export default function FontFamily() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              3 tasks left. Review the release notes before Friday.
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" />
              <TextField size="small" label="Task name" defaultValue="Write tests" />
            </Stack>
            <Typography variant="caption" component="p">
              button.letterSpacing: {theme.typography.button.letterSpacing ?? 'not set'}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

:::message
`fontFamily`を既定値から変えると、すべてのバリアントから`letterSpacing`が無くなります。`createTypography()`が、字間はRobotoに合わせて決めた値なので、ほかの書体では付けないようにしているためです。上の見本の下の行で、Georgiaに変えたテーマの`button.letterSpacing`が無いことを確かめられます。字間が要るときは、バリアントごとに`letterSpacing`を渡します。
:::

### 日本語の書体を指定するとき

`fontFamily`はCSSの`font-family`の文字列なので、CSSと同じ書き方の決まりがあります。

- 名前に空白を含む書体は、引用符で囲みます。`'"Noto Sans JP", sans-serif'`のように、JavaScriptの文字列の中に`"`を入れます。配列で書いて`join(',')`でつなげる書き方もあります
- 最後に`sans-serif`や`serif`などの総称の名前を置きます。指定した書体が無い環境では、これが使われます
- ブラウザは、文字ごとに先頭から順に、その文字を持つ書体を探します。英数字をRobotoで、かなと漢字を日本語の書体で出したいときは、Robotoを先に、日本語の書体を後に書きます。日本語の書体を先に書くと、英数字も日本語の書体で出ます
- テーマに名前を書くだけでは、書体は読み込まれません。Webフォントを使うときは、`<link>`や`@font-face`で読み込む必要があります。自分で配信するフォントは、`components.MuiCssBaseline.styleOverrides`に`@font-face`を書く方法が公式のページで案内されています
- 書体が持っていない太さは、ブラウザが近い太さで代用します。`h1`と`h2`は`fontWeightLight`（300）を使うので、300を持たない書体では400などで出ます

```ts
const theme = createTheme({
  typography: {
    fontFamily: [
      'Roboto',
      '"Noto Sans JP"',
      '"Hiragino Sans"',
      'sans-serif',
    ].join(','),
  },
});
```

この書き方でも、文字列が既定値と違うので、上の決まりのとおり`letterSpacing`は付きません。

公式のTypographyのページの例には、「中国語と日本語では文字がふつう大きめなので、小さめのフォントサイズが合うことがある」というコメントとともに`fontSize: 12`を渡す例があります。大きさの変え方は次の「`typography.fontSize`」を見てください。

## `typography.fontSize`

基準の文字の大きさ（px）です。既定値は`14`です。数で渡します（数でないと、開発中にコンソールにエラーが出ます）。

この値は、そのまま文字の大きさになるわけではありません。`pxToRem()`の計算に`fontSize / 14`の係数として入ります。既定の14のときは係数が1で、各バリアントは仕様どおりの大きさ（`body1`は16px、`body2`は14px）になります。13にすると、すべてのバリアントと、`pxToRem()`で大きさを決める部品の文字が13/14倍になります。
