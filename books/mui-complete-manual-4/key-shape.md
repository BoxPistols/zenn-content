---
title: "テーマのキー：shape"
---

`shape`は部品の角の丸みを決めるキーです。v9.6.0の既定のテーマでは、`shape`の下のキーは`borderRadius`の1つだけです。Button、TextField、Paperのように四角い部品の角が、この値で丸くなります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `shape.borderRadius` | `4` | ライトと同じ | `--mui-shape-borderRadius` |

## `shape.borderRadius`

### 何を決める値か

部品の角の半径です。既定値は`4`（4px）で、ライトとダークで同じです。数を渡すと`px`の値として使われます。`'0.5rem'`のように単位の付いた文字も渡せます（型は`number | string`）。

### どの部品の角がこの値で決まるか

v9.6.0の部品のソースで`shape.borderRadius`を読んでいるところは次のとおりです。

| 部品 | 角が丸くなる場所と条件 |
| --- | --- |
| Paper | 外側の角（`square`でないとき）。Paperの上に作られたCard、Alert、Accordion、Menu、Popover、Dialog、SnackbarContent、Autocompleteの候補の一覧も、この角になる |
| Accordion | 最初のAccordionの上の2つの角と、最後のAccordionの下の2つの角。間のAccordionの角は0 |
| Button | 外側の角 |
| ButtonGroup | 外側の角 |
| ToggleButton、ToggleButtonGroup | 外側の角 |
| OutlinedInput | 外側の角と、その枠（`notchedOutline`）。`variant="outlined"`のTextFieldとSelectがこれを使う |
| FilledInput | 上の2つの角。`variant="filled"`のTextFieldとSelectがこれを使う |
| NativeSelect | `variant="outlined"`のときの選択欄の角 |
| Avatar | `variant="rounded"`のときの角 |
| PaginationItem | `shape="rounded"`のときの角 |
| Skeleton | `variant="rounded"`のときの角と、`variant="text"`のときの角（縦に縮めるぶん、縦の半径を`borderRadius / 0.6`にする） |
| Tooltip | 吹き出しの角 |
| SpeedDialAction | `tooltipOpen`のときに並ぶラベルの角 |
| Checkbox、StepButton | `focusVisible`を有効にしたテーマで、キーボードのフォーカスの線を引くときの角 |

AppBar、Drawerの面、`fullScreen`のDialogは`square`か`borderRadius: 0`なので、角は丸くなりません。Chipの角は`32 / 2`（16px）、Badgeの角は固定の値で、`shape.borderRadius`を変えても変わりません。

次の見本は、既定の`4`と、`12`に変えたテーマで同じ部品を描いたものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-kb1ajn"><div class="MuiStack-root css-1gki2us"><code class="MuiTypography-root MuiTypography-body1 css-e617xe">shape.borderRadius: 4 (default)</code><div class="MuiStack-root css-1ioz616"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1sbna68" role="button" style="text-align: center;">Save</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1j8db1z" role="button" style="text-align: center;">Cancel</span><div class="MuiAvatar-root MuiAvatar-rounded MuiAvatar-colorDefault css-3ym9rb">TL</div></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-phs6im" data-shrink="true" for="_r_4_" id="_r_4_-label">Task name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall css-iz33ar"><span aria-invalid="false" id="_r_4_" class="MuiInputBase-input MuiOutlinedInput-input css-vh619l" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Task name</span></legend></fieldset></div></div><div role="group" class="MuiToggleButtonGroup-root MuiToggleButtonGroup-horizontal css-utyww8" aria-label="Task filter"><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root Mui-selected MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton css-1t8b8ll" aria-pressed="true" role="button" style="text-align: center;">All</span><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton css-1t8b8ll" aria-pressed="false" role="button" style="text-align: center;">Open</span><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton css-1t8b8ll" aria-pressed="false" role="button" style="text-align: center;">Done</span></div><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded css-176sz20">Paper: 3 tasks due today</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorInfo MuiAlert-standard css-1sgnli" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1l6e05h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">Alert: 1 task is overdue</div></div><div class="MuiBox-root css-0"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Chip: not affected</span></div></div></div><div class="MuiStack-root css-1gki2us"><code class="MuiTypography-root MuiTypography-body1 css-e617xe">shape.borderRadius: 12</code><div class="MuiStack-root css-1ioz616"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-nkqi6w" role="button" style="text-align: center;">Save</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-u19x9a" role="button" style="text-align: center;">Cancel</span><div class="MuiAvatar-root MuiAvatar-rounded MuiAvatar-colorDefault css-st3t8s">TL</div></div><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-phs6im" data-shrink="true" for="_r_8_" id="_r_8_-label">Task name</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall css-40j3fp"><span aria-invalid="false" id="_r_8_" class="MuiInputBase-input MuiOutlinedInput-input css-vh619l" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Task name</span></legend></fieldset></div></div><div role="group" class="MuiToggleButtonGroup-root MuiToggleButtonGroup-horizontal css-1ovc9wd" aria-label="Task filter"><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root Mui-selected MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-firstButton css-1kji04h" aria-pressed="true" role="button" style="text-align: center;">All</span><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-middleButton css-1kji04h" aria-pressed="false" role="button" style="text-align: center;">Open</span><span class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButton-root MuiToggleButton-sizeSmall MuiToggleButton-standard MuiToggleButtonGroup-grouped MuiToggleButtonGroup-lastButton css-1kji04h" aria-pressed="false" role="button" style="text-align: center;">Done</span></div><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded css-1dpqu1s">Paper: 3 tasks due today</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorInfo MuiAlert-standard css-35syuq" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1l6e05h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="MuiAlert-message css-127h8j3">Alert: 1 task is overdue</div></div><div class="MuiBox-root css-0"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Chip: not affected</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1sbna68{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1j8db1z{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-nkqi6w{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:12px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-u19x9a{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:12px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-1gki2us{display:flex;flex-direction:column;width:300px;max-width:100%;padding:16px;background-color:#fff}.css-1gki2us>:not(style):not(style){margin:0}.css-1gki2us>:not(style)~:not(style){margin-top:16px}.css-e617xe{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px}.css-1ioz616{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center}.css-1sbna68.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1sbna68{color-adjust:exact}}.css-1sbna68:hover{text-decoration:none}.css-1sbna68.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1sbna68:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-1sbna68:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-1sbna68:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-1sbna68.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-1sbna68.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1sbna68:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1j8db1z.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1j8db1z{color-adjust:exact}}.css-1j8db1z:hover{text-decoration:none}.css-1j8db1z.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1j8db1z.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1j8db1z:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-3ym9rb{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none;border-radius:4px;color:#fff;background-color:#bdbdbd}@media (forced-colors: active){.css-3ym9rb{box-sizing:border-box;border:1px solid ButtonBorder}}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-phs6im{color:rgba(0, 0, 0, 0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-phs6im.Mui-focused{color:#1976d2}.css-phs6im.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-phs6im.Mui-error{color:#d32f2f}.css-iz33ar{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.87);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:4px}.css-iz33ar.Mui-disabled{color:rgba(0, 0, 0, 0.38);cursor:default}.css-iz33ar:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.87)}@media (hover: none){.css-iz33ar:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-iz33ar.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-iz33ar.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-iz33ar.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.css-iz33ar.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-vh619l{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.css-vh619l::-webkit-input-placeholder{color:currentColor;opacity:0.42;transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-vh619l:focus{outline:0}.css-vh619l:invalid{box-shadow:none}.css-vh619l::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-vh619l::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-vh619l:focus::-webkit-input-placeholder{opacity:0.42}.css-vh619l.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0, 0, 0, 0.38)}.css-vh619l:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-vh619l:-webkit-autofill{border-radius:inherit}.css-5v2ak0{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0, 0, 0, 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-utyww8{display:inline-flex;border-radius:4px}.css-utyww8 .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.css-utyww8 .MuiToggleButtonGroup-firstButton,.css-utyww8 .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-utyww8 .MuiToggleButtonGroup-lastButton,.css-utyww8 .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.css-utyww8 .MuiToggleButtonGroup-lastButton.Mui-disabled,.css-utyww8 .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.css-1t8b8ll{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:4px;padding:11px;border:1px solid rgba(0, 0, 0, 0.12);color:rgba(0, 0, 0, 0.54);padding:7px;font-size:0.8125rem}.css-1t8b8ll.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1t8b8ll{color-adjust:exact}}.css-1t8b8ll.Mui-disabled{color:rgba(0, 0, 0, 0.26);border:1px solid rgba(0, 0, 0, 0.12)}.css-1t8b8ll:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-1t8b8ll:hover{background-color:transparent}}.css-1t8b8ll.Mui-selected{color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08)}.css-1t8b8ll.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.12)}@media (hover: none){.css-1t8b8ll.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.08)}}.css-176sz20{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;border:1px solid rgba(0, 0, 0, 0.12);padding:12px}.css-1sgnli{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(1, 67, 97);background-color:rgb(229, 246, 253)}.css-1sgnli .MuiAlert-icon{color:#0288d1}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-1l6e05h{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-qhu6ch{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-qhu6ch.Mui-disabled{opacity:0.38;pointer-events:none}.css-qhu6ch .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-qhu6ch .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-qhu6ch .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-qhu6ch .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-qhu6ch .MuiChip-icon{color:#616161}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-nkqi6w.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-nkqi6w{color-adjust:exact}}.css-nkqi6w:hover{text-decoration:none}.css-nkqi6w.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-nkqi6w:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-nkqi6w:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-nkqi6w:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-nkqi6w.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-nkqi6w.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-nkqi6w:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-u19x9a.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-u19x9a{color-adjust:exact}}.css-u19x9a:hover{text-decoration:none}.css-u19x9a.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-u19x9a.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-u19x9a:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-st3t8s{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none;border-radius:12px;color:#fff;background-color:#bdbdbd}@media (forced-colors: active){.css-st3t8s{box-sizing:border-box;border:1px solid ButtonBorder}}.css-40j3fp{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.87);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:12px}.css-40j3fp.Mui-disabled{color:rgba(0, 0, 0, 0.38);cursor:default}.css-40j3fp:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.87)}@media (hover: none){.css-40j3fp:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-40j3fp.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-40j3fp.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-40j3fp.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.css-40j3fp.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-1ovc9wd{display:inline-flex;border-radius:12px}.css-1ovc9wd .MuiToggleButtonGroup-grouped.Mui-selected+.MuiToggleButtonGroup-grouped.Mui-selected{border-left:0;margin-left:0}.css-1ovc9wd .MuiToggleButtonGroup-firstButton,.css-1ovc9wd .MuiToggleButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-1ovc9wd .MuiToggleButtonGroup-lastButton,.css-1ovc9wd .MuiToggleButtonGroup-middleButton{margin-left:-1px;border-left:1px solid transparent;border-top-left-radius:0;border-bottom-left-radius:0}.css-1ovc9wd .MuiToggleButtonGroup-lastButton.Mui-disabled,.css-1ovc9wd .MuiToggleButtonGroup-middleButton.Mui-disabled{border-left:1px solid transparent}.css-1kji04h{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:12px;padding:11px;border:1px solid rgba(0, 0, 0, 0.12);color:rgba(0, 0, 0, 0.54);padding:7px;font-size:0.8125rem}.css-1kji04h.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kji04h{color-adjust:exact}}.css-1kji04h.Mui-disabled{color:rgba(0, 0, 0, 0.26);border:1px solid rgba(0, 0, 0, 0.12)}.css-1kji04h:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-1kji04h:hover{background-color:transparent}}.css-1kji04h.Mui-selected{color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08)}.css-1kji04h.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.12)}@media (hover: none){.css-1kji04h.Mui-selected:hover{background-color:rgba(0, 0, 0, 0.08)}}.css-1dpqu1s{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:12px;border:1px solid rgba(0, 0, 0, 0.12);padding:12px}.css-35syuq{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:12px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(1, 67, 97);background-color:rgb(229, 246, 253)}.css-35syuq .MuiAlert-icon{color:#0288d1}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:Corners.tsx
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const THEMES = [
  { label: 'shape.borderRadius: 4 (default)', theme: createTheme() },
  { label: 'shape.borderRadius: 12', theme: createTheme({ shape: { borderRadius: 12 } }) },
];

export default function Corners() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ width: 300, maxWidth: '100%', p: 2, bgcolor: 'background.default' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Avatar variant="rounded">TL</Avatar>
            </Stack>
            <TextField size="small" label="Task name" defaultValue="Write report" />
            <ToggleButtonGroup size="small" value="all" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </ToggleButtonGroup>
            <Paper variant="outlined" sx={{ p: 1.5 }}>
              Paper: 3 tasks due today
            </Paper>
            <Alert severity="info">Alert: 1 task is overdue</Alert>
            <Box>
              {/* Chipの角はshape.borderRadiusを使わない（高さの半分の16px） */}
              <Chip label="Chip: not affected" />
            </Box>
          </Stack>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

### `sx`の`borderRadius`は、この値の倍になる

`sx`の`borderRadius`に数を書くと、`shape.borderRadius`を掛けた値になります。既定のテーマでは`borderRadius: 1`が4px、`borderRadius: 2`が8pxです。文字を書くと、そのままCSSの値として使われます。pxで書きたいときは`'4px'`のように文字で書きます。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-kb1ajn"><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-uq6w10"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">0<br>= 0px</code></div><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-3uq8k9"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">1<br>= 4px</code></div><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-1tfur1r"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">2<br>= 8px</code></div><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-1rqxff6"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">3<br>= 12px</code></div><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-39uwsk"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">4<br>= 16px</code></div><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-gjyx46"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">'4px'<br>= 4px</code></div><div class="MuiStack-root css-wcqlsc"><div class="MuiBox-root css-1jzu0wt"></div><code class="MuiTypography-root MuiTypography-body1 css-zvcj2j">'50%'<br>= 50%</code></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-wcqlsc{display:flex;flex-direction:column;align-items:center;width:76px}.css-wcqlsc>:not(style):not(style){margin:0}.css-wcqlsc>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}.css-uq6w10{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:0}.css-zvcj2j{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;text-align:center}.css-3uq8k9{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:var(--mui-shape-borderRadius)}.css-1tfur1r{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:calc(2 * var(--mui-shape-borderRadius))}.css-1rqxff6{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:calc(3 * var(--mui-shape-borderRadius))}.css-39uwsk{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:calc(4 * var(--mui-shape-borderRadius))}.css-gjyx46{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:4px}.css-1jzu0wt{width:64px;height:64px;background-color:var(--mui-palette-primary-main);border-radius:50%}</style>
```

```tsx:SxMultiples.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

const plain = createTheme();
// 数値はshape.borderRadiusの倍数、文字はそのままのCSSの値になる
const VALUES: (number | string)[] = [0, 1, 2, 3, 4, '4px', '50%'];

export default function SxMultiples() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {VALUES.map((value) => {
        const css = plain.unstable_sx({ borderRadius: value }) as { borderRadius?: number | string };
        return (
          <Stack key={String(value)} spacing={0.5} sx={{ alignItems: 'center', width: 76 }}>
            <Box sx={{ width: 64, height: 64, bgcolor: 'primary.main', borderRadius: value }} />
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, textAlign: 'center' }}>
              {typeof value === 'string' ? `'${value}'` : value}
              <br />= {typeof css.borderRadius === 'number' ? `${css.borderRadius}px` : css.borderRadius}
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}
```

`shape.borderRadius`を文字にしたときは、`calc()`で掛け算をした文字になります。

| テーマ | `sx={{ borderRadius: 2 }}`の結果 |
| --- | --- |
| 既定（`4`） | `8`（8px） |
| `shape: { borderRadius: 8 }` | `16`（16px） |
| `shape: { borderRadius: '0.5rem' }` | `calc(2 * 0.5rem)` |
| `cssVariables: true` | `calc(2 * var(--mui-shape-borderRadius, 4px))` |

:::message
`shape.borderRadius`を大きくすると、`sx`で`borderRadius: 2`のように数で書いた角も、同じ割合で大きくなります。角の丸みをテーマから外して固定したいところは、`'8px'`のように文字で書きます。
:::

### 変え方

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: {
    borderRadius: 8,
  },
});
```

特定の部品だけ角を変えるときは、`shape`ではなく`components`で、その部品のスタイルを書きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 20 },
      },
    },
  },
});
```

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、`--mui-shape-borderRadius`というCSS変数が作られます。既定値は`4px`です。部品のスタイルは`theme.vars.shape.borderRadius`（`'var(--mui-shape-borderRadius, 4px)'`）を読むので、CSSの側でこの変数を書き換えると、その要素の中の部品の角がまとめて変わります。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ '--mui-shape-borderRadius': '12px' }}>
  {/* この中の Button や Paper の角は 12px になる */}
</Box>
```

## 型

`@mui/system`で`Shape`と`ShapeOptions`が宣言され、`@mui/material/styles`はそれを広げた同じ名前の型を出しています。

```ts
// @mui/system
interface Shape {
  borderRadius: number | string;
}
type ShapeOptions = Partial<Shape>;

// @mui/material/styles
interface Shape extends SystemShape {}
interface ShapeOptions extends SystemShapeOptions {}
```

ほかのキーを足すときは、`Shape`と`ShapeOptions`の両方の型を広げます。`ShapeOptions`を広げないと、`createTheme()`に渡すところで型の誤りになります。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusLarge: number;
  }
  interface ShapeOptions {
    borderRadiusLarge?: number;
  }
}

const theme = createTheme({
  shape: { borderRadius: 8, borderRadiusLarge: 16 },
});
```
