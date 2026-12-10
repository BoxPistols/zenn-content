---
title: "テーマのキー：typographyのbutton・caption・overline・inherit（1/2）"
---

`typography.button`、`caption`、`overline`は、ボタンの文字、補足の小さい文字、項目名のような大文字の文字のスタイルです。`typography.inherit`は、親の文字のスタイルをそのまま受け継ぐための値です。この章では、この4つの下のキーを1つずつ説明し、最後に独自のバリアントの足し方を説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.button.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.button.fontWeight` | `500` | ライトと同じ | なし |
| `typography.button.fontSize` | `0.875rem` | ライトと同じ | なし |
| `typography.button.lineHeight` | `1.75` | ライトと同じ | なし |
| `typography.button.letterSpacing` | `0.02857em` | ライトと同じ | なし |
| `typography.button.textTransform` | `uppercase` | ライトと同じ | なし |
| `typography.caption.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.caption.fontWeight` | `400` | ライトと同じ | なし |
| `typography.caption.fontSize` | `0.75rem` | ライトと同じ | なし |
| `typography.caption.lineHeight` | `1.66` | ライトと同じ | なし |
| `typography.caption.letterSpacing` | `0.03333em` | ライトと同じ | なし |
| `typography.overline.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.overline.fontWeight` | `400` | ライトと同じ | なし |
| `typography.overline.fontSize` | `0.75rem` | ライトと同じ | なし |
| `typography.overline.lineHeight` | `2.66` | ライトと同じ | なし |
| `typography.overline.letterSpacing` | `0.08333em` | ライトと同じ | なし |
| `typography.overline.textTransform` | `uppercase` | ライトと同じ | なし |
| `typography.inherit.fontFamily` | `inherit` | ライトと同じ | なし |
| `typography.inherit.fontWeight` | `inherit` | ライトと同じ | なし |
| `typography.inherit.fontSize` | `inherit` | ライトと同じ | なし |
| `typography.inherit.lineHeight` | `inherit` | ライトと同じ | なし |
| `typography.inherit.letterSpacing` | `inherit` | ライトと同じ | なし |

```html-embed
<div class="tk"><div class="t"><span class="meta">button　0.875rem / 太さ 500 / 行の高さ 1.75 / 字間 0.02857em</span><span class="s" style="font-size:0.875rem;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase">Heading button 見出し</span></div><div class="t"><span class="meta">caption　0.75rem / 太さ 400 / 行の高さ 1.66 / 字間 0.03333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:1.66;letter-spacing:0.03333em">Heading caption 見出し</span></div><div class="t"><span class="meta">overline　0.75rem / 太さ 400 / 行の高さ 2.66 / 字間 0.08333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase">Heading overline 見出し</span></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme="dark"] .tk .t{border-color:#3a414b}.tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}.tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}</style>
```

`typography`はライトとダークで同じ値です。

## 既定値の決まり方

`button`、`caption`、`overline`は、`createTypography()`（`@mui/material/styles/createTypography.js`）が次の値から作ります。大きさと字間はMaterial Designの仕様のpxの値です。

| バリアント | 太さ | 大きさ（px） | 行の高さ | 字間（px） | 大文字 |
| --- | --- | --- | --- | --- | --- |
| `button` | `fontWeightMedium` | 14 | 1.75 | 0.4 | あり |
| `caption` | `fontWeightRegular` | 12 | 1.66 | 0.4 | なし |
| `overline` | `fontWeightRegular` | 12 | 2.66 | 1 | あり |

- `fontFamily`は`typography.fontFamily`の値
- `fontSize`は`pxToRem(大きさ)`。既定では「大きさ ÷ 16」のremです
- `letterSpacing`は「字間 ÷ 大きさ」を小数5桁に丸めたem。`typography.fontFamily`が既定値のときだけ付きます
- 大文字の「あり」は、`textTransform: 'uppercase'`が付くことを表します。`caption`には`textTransform`のキーがありません

`inherit`だけは計算されず、5つのキーがすべて`'inherit'`の文字列です。

## Typographyでの要素

| `variant` | 既定の要素（`variantMapping`） |
| --- | --- |
| `button` | `<span>` |
| `caption` | `<span>` |
| `overline` | `<span>` |
| `inherit` | `<p>` |

`button`、`caption`、`overline`はTypographyの`variantMapping`の既定値に無いので、`<span>`になります。`<span>`は行の中の要素なので、`caption`を段落として置くときは`component="p"`を渡すか、`display: 'block'`を当てます。

## `typography.button`

ボタンの文字のバリアントです。v9.6.0では、Button、Fab、Tab、ToggleButtonが、このバリアントのスタイルをそのまま根の要素に当てます。

- Buttonは、`size="small"`のとき`pxToRem(13)`、`size="large"`のとき`pxToRem(15)`で大きさを上書きします。`button.fontSize`が効くのは`size="medium"`（既定）のときだけです
- ToggleButtonも、`small`で13px、`large`で15pxに上書きします
- Tabは、`lineHeight`を`1.25`に上書きします。`wrapped`のときは大きさを`pxToRem(12)`に上書きします

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-oqhwv2"><div class="MuiBox-root css-1fneq9o"><p class="MuiTypography-root MuiTypography-overline css-14zmm4k">Default theme</p><div class="MuiStack-root css-1k20ios"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1sbna68" role="button" style="text-align: center;">Add task</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1j8db1z" role="button" style="text-align: center;">Cancel</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1esfaxh" role="button" style="text-align: center;">Small</span><span class="MuiButtonBase-root MuiFab-root MuiFab-extended MuiFab-sizeMedium MuiFab-primary css-138qirk" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-i4693q" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg>New task</span></div><div class="MuiTabs-root css-c7mtrw"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-154i0fu" role="tab" aria-selected="true">All tasks</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-154i0fu" role="tab" aria-selected="false">Mine</span></div><span class="MuiTabs-indicator css-jkmkwa" style="left: 0px; width: 108.516px;"></span></div></div><div role="group" class="MuiToggleButtonGroup-root MuiToggleButtonGroup-horizontal css-utyww8" aria-label="Layout"><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root Mui-selected MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton css-1t8b8ll" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton css-1t8b8ll" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div><div class="MuiBox-root css-1fneq9o"><p class="MuiTypography-root MuiTypography-overline css-14zmm4k">button: textTransform 'none', fontWeight 600</p><div class="MuiStack-root css-1k20ios"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-skdaak" role="button" style="text-align: center;">Add task</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-8x2o9k" role="button" style="text-align: center;">Cancel</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-y49rjl" role="button" style="text-align: center;">Small</span><span class="MuiButtonBase-root MuiFab-root MuiFab-extended MuiFab-sizeMedium MuiFab-primary css-1fs9i8d" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-i4693q" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg>New task</span></div><div class="MuiTabs-root css-c7mtrw"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filters" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-1fmon4t" role="tab" aria-selected="true">All tasks</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-1fmon4t" role="tab" aria-selected="false">Mine</span></div><span class="MuiTabs-indicator css-jkmkwa" style="left: 0px; width: 90px;"></span></div></div><div role="group" class="MuiToggleButtonGroup-root MuiToggleButtonGroup-horizontal css-utyww8" aria-label="Layout"><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root Mui-selected MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton css-1b61rzj" aria-pressed="true" role="button" style="text-align: center;">List</span><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton css-1b61rzj" aria-pressed="false" role="button" style="text-align: center;">Board</span></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1sbna68{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1j8db1z{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-1esfaxh{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.css-skdaak{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;font-weight:600;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-size:0.875rem;line-height:1.75;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-8x2o9k{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;font-weight:600;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-size:0.875rem;line-height:1.75;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-y49rjl{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;font-weight:600;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;line-height:1.75;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oqhwv2{display:flex;flex-direction:column;width:100%;max-width:560px}.css-oqhwv2>:not(style):not(style){margin:0}.css-oqhwv2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1fneq9o{padding:16px;border-radius:4px;background-color:#fff;border:1px solid;border-color:rgba(0, 0, 0, 0.12)}.css-14zmm4k{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase}.css-1k20ios{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.css-1sbna68.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1sbna68{color-adjust:exact}}.css-1sbna68:hover{text-decoration:none}.css-1sbna68.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1sbna68:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1sbna68:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1sbna68:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1sbna68.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1sbna68.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1sbna68:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1j8db1z.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1j8db1z{color-adjust:exact}}.css-1j8db1z:hover{text-decoration:none}.css-1j8db1z.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1j8db1z.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1j8db1z:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1esfaxh.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1esfaxh{color-adjust:exact}}.css-1esfaxh:hover{text-decoration:none}.css-1esfaxh.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-1esfaxh:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-138qirk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0, 0, 0, 0.87);background-color:#e0e0e0;width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:#fff;background-color:#1976d2}.css-138qirk.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-138qirk{color-adjust:exact}}.css-138qirk:active{box-shadow:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)}.css-138qirk:hover{background-color:#f5f5f5;text-decoration:none}@media (hover: none){.css-138qirk:hover{background-color:#e0e0e0}}.css-138qirk.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-138qirk:hover{background-color:#1565c0}@media (hover: none){.css-138qirk:hover{background-color:#1976d2}}.css-138qirk.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}.css-i4693q{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;margin-right:8px}.css-c7mtrw{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;margin-bottom:12px}@media (max-width:599.95px){.css-c7mtrw .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-154i0fu{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0, 0, 0, 0.6)}.css-154i0fu.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-154i0fu{color-adjust:exact}}.css-154i0fu.Mui-selected{color:#1976d2}.css-154i0fu.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-jkmkwa{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:#1976d2}.css-utyww8{display:inline-flex;border-radius:4px}.css-utyww8 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.css-utyww8 .MuiToggleButtonGroup-firstButton,.css-utyww8 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-utyww8 .MuiToggleButtonGroup-lastButton,.css-utyww8 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.css-utyww8 .MuiToggleButtonGroup-lastButton.Mui-disabled,.css-utyww8 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.css-1t8b8ll{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:4px;padding:11px;border:1px solid rgba(0, 0, 0, 0.12);color:rgba(0, 0, 0, 0.54);padding:7px;font-size:0.8125rem}.css-1t8b8ll.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1t8b8ll{color-adjust:exact}}.css-1t8b8ll.Mui-disabled{color:rgba(0, 0, 0, 0.26);border:1px solid rgba(0, 0, 0, 0.12)}.css-1t8b8ll:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-1t8b8ll:hover{background-color:transparent}}.css-1t8b8ll.Mui-selected{color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08)}.css-1t8b8ll.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.12)}@media (hover: none){.css-1t8b8ll.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.08)}}.css-skdaak.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-skdaak{color-adjust:exact}}.css-skdaak:hover{text-decoration:none}.css-skdaak.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-skdaak:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-skdaak:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-skdaak:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-skdaak.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-skdaak.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-skdaak:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-8x2o9k.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-8x2o9k{color-adjust:exact}}.css-8x2o9k:hover{text-decoration:none}.css-8x2o9k.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-8x2o9k.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-8x2o9k:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-y49rjl.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-y49rjl{color-adjust:exact}}.css-y49rjl:hover{text-decoration:none}.css-y49rjl.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-y49rjl:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1fs9i8d{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;text-transform:none;font-weight:600;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.875rem;line-height:1.75;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0, 0, 0, 0.87);background-color:#e0e0e0;width:48px;height:48px;border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px;width:auto;padding:0 16px;border-radius:20px;min-width:40px;height:40px;color:#fff;background-color:#1976d2}.css-1fs9i8d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1fs9i8d{color-adjust:exact}}.css-1fs9i8d:active{box-shadow:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)}.css-1fs9i8d:hover{background-color:#f5f5f5;text-decoration:none}@media (hover: none){.css-1fs9i8d:hover{background-color:#e0e0e0}}.css-1fs9i8d.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1fs9i8d:hover{background-color:#1565c0}@media (hover: none){.css-1fs9i8d:hover{background-color:#1976d2}}.css-1fs9i8d.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}.css-1fmon4t{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;text-transform:none;font-weight:600;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.875rem;line-height:1.25;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0, 0, 0, 0.6)}.css-1fmon4t.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1fmon4t{color-adjust:exact}}.css-1fmon4t.Mui-selected{color:#1976d2}.css-1fmon4t.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-1b61rzj{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;text-transform:none;font-weight:600;letter-spacing:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.875rem;line-height:1.75;border-radius:4px;padding:11px;border:1px solid rgba(0, 0, 0, 0.12);color:rgba(0, 0, 0, 0.54);padding:7px;font-size:0.8125rem}.css-1b61rzj.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1b61rzj{color-adjust:exact}}.css-1b61rzj.Mui-disabled{color:rgba(0, 0, 0, 0.26);border:1px solid rgba(0, 0, 0, 0.12)}.css-1b61rzj:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-1b61rzj:hover{background-color:transparent}}.css-1b61rzj.Mui-selected{color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08)}.css-1b61rzj.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.12)}@media (hover: none){.css-1b61rzj.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.08)}}</style>
```

```tsx:ButtonText.tsx
import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';

// buttonのバリアントはButton・Fab・Tab・ToggleButtonの文字に使われる
const customTheme = createTheme({
  typography: {
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', createTheme()],
  ["button: textTransform 'none', fontWeight 600", customTheme],
];

export default function ButtonText() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <Typography variant="overline" component="p" color="text.secondary">
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 1.5 }}>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Cancel</Button>
              <Button size="small">Small</Button>
              <Fab variant="extended" size="medium" color="primary">
                <AddIcon sx={{ mr: 1 }} />
                New task
              </Fab>
            </Stack>
            <Tabs value={0} aria-label="Task filters" sx={{ mb: 1.5 }}>
              <Tab label="All tasks" />
              <Tab label="Mine" />
            </Tabs>
            <ToggleButtonGroup value="list" exclusive size="small" aria-label="Layout">
              <ToggleButton value="list">List</ToggleButton>
              <ToggleButton value="board">Board</ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

### `typography.button.fontFamily`

`button`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.button.fontWeight`

`button`の太さです。既定値は`500`（`fontWeightMedium`）です。

### `typography.button.fontSize`

`button`の大きさです。既定値は`0.875rem`（14px）です。上のとおり、Buttonの`small`と`large`、ToggleButtonの`small`と`large`には効きません。

### `typography.button.lineHeight`

`button`の行の高さです。既定値は`1.75`です。Buttonの高さは、この値と上下の余白（`6px`）で決まります。既定の大きさでは24.5pxの行と12pxの余白で、36.5pxになります。

### `typography.button.letterSpacing`

`button`の字間です。既定値は`0.02857em`（0.4px ÷ 14px）です。`caption`と同じ0.4pxで、`body2`（0.15px）より広い値です。

### `typography.button.textTransform`

`button`の大文字への変換です。既定値は`'uppercase'`で、「Add task」は「ADD TASK」と出ます。CSSの`text-transform`で変えているので、HTMLの中の文字は「Add task」のままです。

英字を大文字にしたくないときは、`'none'`にします。

```ts
const theme = createTheme({
  typography: {
    button: { textTransform: 'none' },
  },
});
```

部品ごとに変えるときは、`components.MuiButton.styleOverrides.root`に`textTransform: 'none'`を書きます。テーマの`button`を変えると、Fab、Tab、ToggleButtonも一緒に変わります。

## `typography.caption`

補足の小さい文字のバリアントです。v9.6.0では、次の部品が使います。

- FormHelperText（TextFieldの`helperText`）が、このバリアントのスタイルをそのまま当てます
- StepIconの丸の中の数字が、`caption.fontSize`だけを使います（書体は`typography.fontFamily`です）

### `typography.caption.fontFamily`

`caption`の書体です。既定値は`typography.fontFamily`と同じです。StepIconの数字は、この値ではなく`typography.fontFamily`を読みます。

### `typography.caption.fontWeight`

`caption`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.caption.fontSize`

`caption`の大きさです。既定値は`0.75rem`（12px）です。FormHelperTextの文字と、StepIconの数字の大きさになります。`typography.fontSize`を小さくすると、この値も同じ割合で小さくなります（`fontSize: 13`で約11.1px）。

### `typography.caption.lineHeight`

`caption`の行の高さです。既定値は`1.66`です。

### `typography.caption.letterSpacing`

`caption`の字間です。既定値は`0.03333em`（0.4px ÷ 12px）です。

## `typography.overline`

項目名やカテゴリーの名前のような、小さい大文字の文字のバリアントです。v9.6.0の部品の中で、`overline`を使うところはありません。Typographyと`sx`の`typography: 'overline'`から使います。

### `typography.overline.fontFamily`

`overline`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.overline.fontWeight`

`overline`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.overline.fontSize`

`overline`の大きさです。既定値は`0.75rem`（12px）です。

### `typography.overline.lineHeight`

`overline`の行の高さです。既定値は`2.66`です。13のバリアントの中でいちばん大きく、1行の高さは約32pxになります。

### `typography.overline.letterSpacing`

`overline`の字間です。既定値は`0.08333em`（1px ÷ 12px）です。

### `typography.overline.textTransform`

`overline`の大文字への変換です。既定値は`'uppercase'`です。
