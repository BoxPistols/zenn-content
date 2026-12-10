---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（1/12）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので12章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button](https://mui.com/material-ui/react-button/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ボタン（Button）

ボタンを使うと、利用者は1回のタップで操作を実行したり、選択をしたりできます。

ボタンは、利用者が実行できる操作を伝えます。ボタンは通常、UIのさまざまな場所に置かれます。たとえば次のような場所です。

- モーダルウィンドウ
- フォーム
- カード
- ツールバー

:::message
【この本の注釈】このページの要点
- Buttonには`text`（既定）・`contained`・`outlined`の3つのバリアントがあります
- 大きさは`size`、色は`color`、読み込み中の状態は`loading`で指定します
- アイコンだけのボタンには`IconButton`を使います
- Button、IconButton、Fabはどれも`ButtonBase`の上に作られています
:::

## 基本のボタン（Basic button）

`Button`には、text（既定）、contained、outlinedの3つのバリアントがあります。

デモ「BasicButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#basic-button)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Text</span><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Contained</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-atmome" role="button" style="text-align: center;">Outlined</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.css-1pu77pb{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-atmome{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-atmome.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-atmome{color-adjust:exact}}.css-atmome:hover{text-decoration:none}.css-atmome.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-atmome.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-atmome:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button variant="text">Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
```

:::details BasicButtons.tsx（コードの全体、12行）
```tsx:BasicButtons.tsx
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function BasicButtons() {
  return (
    <Stack spacing={2} direction="row">
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </Stack>
  );
}
```
:::

### テキストボタン（Text button）

[テキストボタン](https://m2.material.io/components/buttons#text-button)は通常、目立たせる必要の少ない操作に使います。ダイアログの中やカードの中に置く操作が、その例です。カードの中では、テキストボタンを使うとカードの内容に重きが置かれたままになります。

デモ「TextButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#text-button)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Primary</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Disabled</span><a class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" tabindex="0">Link</a></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button>Primary</Button>
<Button disabled>Disabled</Button>
<Button href="#text-buttons">Link</Button>
```

:::details TextButtons.tsx（コードの全体、12行）
```tsx:TextButtons.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function TextButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button>Primary</Button>
      <Button disabled>Disabled</Button>
      <Button href="#text-buttons">Link</Button>
    </Stack>
  );
}
```
:::

### 塗りつぶしのボタン（Contained button）

[塗りつぶしのボタン](https://m2.material.io/components/buttons#contained-button)は強調の度合いが高いボタンで、エレベーションと塗りつぶしで見分けられます。アプリの中で主となる操作に使います。

デモ「ContainedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#contained-button)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Contained</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Disabled</span><a class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" tabindex="0">Link</a></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1pu77pb{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button variant="contained">Contained</Button>
<Button variant="contained" disabled>
  Disabled
</Button>
<Button variant="contained" href="#contained-buttons">
  Link
</Button>
```

:::details ContainedButtons.tsx（コードの全体、16行）
```tsx:ContainedButtons.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function ContainedButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="contained">Contained</Button>
      <Button variant="contained" disabled>
        Disabled
      </Button>
      <Button variant="contained" href="#contained-buttons">
        Link
      </Button>
    </Stack>
  );
}
```
:::

`disableElevation` propを使うと、エレベーションをなくせます。

デモ「DisableElevation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#contained-button)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-disableElevation css-g6otzw" role="button" style="text-align: center;">Disable elevation</span></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-g6otzw{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-g6otzw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-g6otzw{color-adjust:exact}}.css-g6otzw:hover{text-decoration:none}.css-g6otzw.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-g6otzw:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-g6otzw:hover{box-shadow:var(--mui-shadows-2)}}.css-g6otzw:active{box-shadow:var(--mui-shadows-8)}.css-g6otzw.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-g6otzw.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-g6otzw:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-g6otzw:hover{box-shadow:none}.css-g6otzw.Mui-focusVisible{box-shadow:none}.css-g6otzw:active{box-shadow:none}.css-g6otzw.Mui-disabled{box-shadow:none}</style>
```

```tsx
<Button variant="contained" disableElevation>
  Disable elevation
</Button>
```

:::details DisableElevation.tsx（コードの全体、9行）
```tsx:DisableElevation.tsx
import Button from '@mui/material/Button';

export default function DisableElevation() {
  return (
    <Button variant="contained" disableElevation>
      Disable elevation
    </Button>
  );
}
```
:::

### 枠線のボタン（Outlined button）

[枠線のボタン](https://m2.material.io/components/buttons#outlined-button)は、強調の度合いが中くらいのボタンです。重要ではあるものの、アプリの主となる操作ではないものに使います。

枠線のボタンは、塗りつぶしのボタンより強調を弱めたいときや、テキストボタンより強調を強めたいときの代わりにも使えます。

デモ「OutlinedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#outlined-button)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-atmome" role="button" style="text-align: center;">Primary</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-atmome" role="button" style="text-align: center;">Disabled</span><a class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-atmome" tabindex="0">Link</a></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-atmome{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-atmome.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-atmome{color-adjust:exact}}.css-atmome:hover{text-decoration:none}.css-atmome.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-atmome.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-atmome:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button variant="outlined">Primary</Button>
<Button variant="outlined" disabled>
  Disabled
</Button>
<Button variant="outlined" href="#outlined-buttons">
  Link
</Button>
```

:::details OutlinedButtons.tsx（コードの全体、16行）
```tsx:OutlinedButtons.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function OutlinedButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined">Primary</Button>
      <Button variant="outlined" disabled>
        Disabled
      </Button>
      <Button variant="outlined" href="#outlined-buttons">
        Link
      </Button>
    </Stack>
  );
}
```
:::

## クリックを扱う（Handling clicks）

すべてのコンポーネントは`onClick`ハンドラーを受け取り、ルートのDOM要素に設定します。

```jsx
<Button
  onClick={() => {
    alert('clicked');
  }}
>
  Click me
</Button>
```

なお、このドキュメントでは、コンポーネントのAPIの節でネイティブのprops（数が多いため）に触れることを[避けています](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E3%83%8D%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E3%81%AE%E3%83%97%E3%83%AD%E3%83%91%E3%83%86%E3%82%A3%EF%BC%88native-properties%EF%BC%89)。

## 色（Color）

デモ「ColorButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#color)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorSecondary css-l6f8dm" role="button" style="text-align: center;">Secondary</span><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorSuccess css-12g0b4d" role="button" style="text-align: center;">Success</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorError css-vywf51" role="button" style="text-align: center;">Error</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-dark:#7b1fa2;--mui-palette-secondary-contrastText:#fff;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-error-main:#d32f2f;--mui-palette-error-dark:#c62828;--mui-palette-error-contrastText:#fff;--mui-palette-error-mainChannel:211 47 47;--mui-palette-success-main:#2e7d32;--mui-palette-success-dark:#1b5e20;--mui-palette-success-contrastText:#fff;--mui-palette-success-mainChannel:46 125 50;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-dark:#ab47bc;--mui-palette-secondary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-error-main:#f44336;--mui-palette-error-dark:#d32f2f;--mui-palette-error-contrastText:#fff;--mui-palette-error-mainChannel:244 67 54;--mui-palette-success-main:#66bb6a;--mui-palette-success-dark:#388e3c;--mui-palette-success-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-success-mainChannel:102 187 106;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-l6f8dm{--variant-textColor:var(--mui-palette-secondary-main);--variant-outlinedColor:var(--mui-palette-secondary-main);--variant-outlinedBorder:rgba(var(--mui-palette-secondary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-secondary-contrastText);--variant-containedBg:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.css-12g0b4d{--variant-textColor:var(--mui-palette-success-main);--variant-outlinedColor:var(--mui-palette-success-main);--variant-outlinedBorder:rgba(var(--mui-palette-success-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-success-contrastText);--variant-containedBg:var(--mui-palette-success-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-vywf51{--variant-textColor:var(--mui-palette-error-main);--variant-outlinedColor:var(--mui-palette-error-main);--variant-outlinedBorder:rgba(var(--mui-palette-error-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-error-contrastText);--variant-containedBg:var(--mui-palette-error-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-l6f8dm.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-l6f8dm{color-adjust:exact}}.css-l6f8dm:hover{text-decoration:none}.css-l6f8dm.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-l6f8dm:hover{--variant-containedBg:var(--mui-palette-secondary-dark);--variant-textBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-secondary-main);--variant-outlinedBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-12g0b4d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-12g0b4d{color-adjust:exact}}.css-12g0b4d:hover{text-decoration:none}.css-12g0b4d.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-12g0b4d:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-12g0b4d:hover{box-shadow:var(--mui-shadows-2)}}.css-12g0b4d:active{box-shadow:var(--mui-shadows-8)}.css-12g0b4d.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-12g0b4d.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-12g0b4d:hover{--variant-containedBg:var(--mui-palette-success-dark);--variant-textBg:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-success-main);--variant-outlinedBg:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-vywf51.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-vywf51{color-adjust:exact}}.css-vywf51:hover{text-decoration:none}.css-vywf51.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-vywf51.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-vywf51:hover{--variant-containedBg:var(--mui-palette-error-dark);--variant-textBg:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-error-main);--variant-outlinedBg:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button color="secondary">Secondary</Button>
<Button variant="contained" color="success">
  Success
</Button>
<Button variant="outlined" color="error">
  Error
</Button>
```

:::details ColorButtons.tsx（コードの全体、16行）
```tsx:ColorButtons.tsx
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function ColorButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button color="secondary">Secondary</Button>
      <Button variant="contained" color="success">
        Success
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
    </Stack>
  );
}
```
:::

既定のボタンの色を使うほかに、独自の色を足したり、要らない色を無効にしたりできます。詳しくは[新しい色を足す](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-palette-2#%E7%8B%AC%E8%87%AA%E3%81%AE%E8%89%B2%EF%BC%88custom-colors%EF%BC%89)例を見てください。
