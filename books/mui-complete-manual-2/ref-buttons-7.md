---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（7/12）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので12章に分けています（これは7章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button Group](https://mui.com/material-ui/react-button-group/)
- [Floating Action Button](https://mui.com/material-ui/react-floating-action-button/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 縦のグループ（Vertical group）

`orientation` propを使うと、ボタングループを縦に表示できます。

デモ「GroupOrientation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#vertical-group)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1egfs3m"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-outlined MuiButtonGroup-vertical MuiButtonGroup-colorPrimary css-9s2r4u" aria-label="Vertical button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-atmome" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-atmome" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-atmome" role="button" style="text-align: center;">Three</span></div><div role="group" class="MuiButtonGroup-root MuiButtonGroup-contained MuiButtonGroup-vertical MuiButtonGroup-colorPrimary css-x5k0y2" aria-label="Vertical button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-1pu77pb" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-1pu77pb" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-1pu77pb" role="button" style="text-align: center;">Three</span></div><div role="group" class="MuiButtonGroup-root MuiButtonGroup-text MuiButtonGroup-vertical MuiButtonGroup-colorPrimary css-1p0xfn9" aria-label="Vertical button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-1hwjjrv" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-1hwjjrv" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-1hwjjrv" role="button" style="text-align: center;">Three</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-atmome{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-1pu77pb{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1egfs3m{display:flex}.css-1egfs3m>*{margin:var(--mui-spacing)}.css-9s2r4u{display:inline-flex;border-radius:var(--mui-shape-borderRadius);flex-direction:column}.css-9s2r4u .MuiButtonGroup-grouped{min-width:40px}.css-9s2r4u .MuiButtonGroup-lastButton,.css-9s2r4u .MuiButtonGroup-middleButton{border-top-right-radius:0;border-top-left-radius:0}.css-9s2r4u .MuiButtonGroup-firstButton,.css-9s2r4u .MuiButtonGroup-middleButton{border-bottom-right-radius:0;border-bottom-left-radius:0}.css-9s2r4u .MuiButtonGroup-firstButton,.css-9s2r4u .MuiButtonGroup-middleButton{border-bottom-color:transparent}@media (hover: hover){.css-9s2r4u .MuiButtonGroup-firstButton:hover,.css-9s2r4u .MuiButtonGroup-middleButton:hover{border-bottom-color:currentColor}}.css-9s2r4u .MuiButtonGroup-lastButton,.css-9s2r4u .MuiButtonGroup-middleButton{margin-top:-1px}.css-atmome.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-atmome{color-adjust:exact}}.css-atmome:hover{text-decoration:none}.css-atmome.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-atmome.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-atmome:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-x5k0y2{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2);flex-direction:column}.css-x5k0y2 .MuiButtonGroup-grouped{min-width:40px}.css-x5k0y2 .MuiButtonGroup-grouped{box-shadow:none}.css-x5k0y2 .MuiButtonGroup-grouped:hover{box-shadow:none}.css-x5k0y2 .MuiButtonGroup-lastButton,.css-x5k0y2 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-top-left-radius:0}.css-x5k0y2 .MuiButtonGroup-firstButton,.css-x5k0y2 .MuiButtonGroup-middleButton{border-bottom-right-radius:0;border-bottom-left-radius:0}.css-x5k0y2 .MuiButtonGroup-firstButton,.css-x5k0y2 .MuiButtonGroup-middleButton{border-bottom:1px solid var(--mui-palette-grey-400)}.css-x5k0y2 .MuiButtonGroup-firstButton.Mui-disabled,.css-x5k0y2 .MuiButtonGroup-middleButton.Mui-disabled{border-bottom:1px solid var(--mui-palette-action-disabled)}.css-x5k0y2 .MuiButtonGroup-firstButton,.css-x5k0y2 .MuiButtonGroup-middleButton{border-color:var(--mui-palette-primary-dark)}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1p0xfn9{display:inline-flex;border-radius:var(--mui-shape-borderRadius);flex-direction:column}.css-1p0xfn9 .MuiButtonGroup-grouped{min-width:40px}.css-1p0xfn9 .MuiButtonGroup-lastButton,.css-1p0xfn9 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-top-left-radius:0}.css-1p0xfn9 .MuiButtonGroup-firstButton,.css-1p0xfn9 .MuiButtonGroup-middleButton{border-bottom-right-radius:0;border-bottom-left-radius:0}.css-1p0xfn9 .MuiButtonGroup-firstButton,.css-1p0xfn9 .MuiButtonGroup-middleButton{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-1p0xfn9 .MuiButtonGroup-firstButton.Mui-disabled,.css-1p0xfn9 .MuiButtonGroup-middleButton.Mui-disabled{border-bottom:1px solid var(--mui-palette-action-disabled)}.css-1p0xfn9 .MuiButtonGroup-firstButton,.css-1p0xfn9 .MuiButtonGroup-middleButton{border-color:rgba(var(--mui-palette-primary-mainChannel) / 0.5)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx:GroupOrientation.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';

const buttons = [
  <Button key="one">One</Button>,
  <Button key="two">Two</Button>,
  <Button key="three">Three</Button>,
];

export default function GroupOrientation() {
  return (
    <Box
      sx={{
        display: 'flex',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup orientation="vertical" aria-label="Vertical button group">
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label="Vertical button group"
        variant="contained"
      >
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label="Vertical button group"
        variant="text"
      >
        {buttons}
      </ButtonGroup>
    </Box>
  );
}
```

## 分割ボタン（Split button）

`ButtonGroup`を使って、分割ボタンも作れます。ドロップダウンでは、（この例のように）ボタンの操作を変えたり、関連する操作をすぐに実行したりできます。

デモ「SplitButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#split-button)）

```html-embed
<div class="mui-demo"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-contained MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-1oxpyyo" aria-label="Button group with a nested menu"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-1pu77pb" role="button" style="text-align: center;">Squash and merge</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeSmall MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-s93fdl" aria-label="select merge strategy" aria-haspopup="menu" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1pu77pb{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-s93fdl{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1oxpyyo{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2)}.css-1oxpyyo .MuiButtonGroup-grouped{min-width:40px}.css-1oxpyyo .MuiButtonGroup-grouped{box-shadow:none}.css-1oxpyyo .MuiButtonGroup-grouped:hover{box-shadow:none}.css-1oxpyyo .MuiButtonGroup-firstButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-1oxpyyo .MuiButtonGroup-lastButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-1oxpyyo .MuiButtonGroup-firstButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-right:1px solid var(--mui-palette-grey-400)}.css-1oxpyyo .MuiButtonGroup-firstButton.Mui-disabled,.css-1oxpyyo .MuiButtonGroup-middleButton.Mui-disabled{border-right:1px solid var(--mui-palette-action-disabled)}.css-1oxpyyo .MuiButtonGroup-firstButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-color:var(--mui-palette-primary-dark)}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-s93fdl.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-s93fdl{color-adjust:exact}}.css-s93fdl:hover{text-decoration:none}.css-s93fdl.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-s93fdl:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-s93fdl:hover{box-shadow:var(--mui-shadows-2)}}.css-s93fdl:active{box-shadow:var(--mui-shadows-8)}.css-s93fdl.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-s93fdl.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-s93fdl:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

:::details SplitButton.tsx（コード、102行）
```tsx:SplitButton.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';

const options = ['Create a merge commit', 'Squash and merge', 'Rebase and merge'];

export default function SplitButton() {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);

  const handleClick = () => {
    console.info(`You clicked ${options[selectedIndex]}`);
  };

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLLIElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  return (
    <React.Fragment>
      <ButtonGroup
        variant="contained"
        ref={anchorRef}
        aria-label="Button group with a nested menu"
      >
        <Button onClick={handleClick}>{options[selectedIndex]}</Button>
        <Button
          size="small"
          aria-controls={open ? 'split-button-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-label="select merge strategy"
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          <ArrowDropDownIcon />
        </Button>
      </ButtonGroup>
      <Popper
        sx={{ zIndex: 1 }}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom' ? 'center top' : 'center bottom',
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="split-button-menu" autoFocusItem>
                  {options.map((option, index) => (
                    <MenuItem
                      key={option}
                      disabled={index === 2}
                      selected={index === selectedIndex}
                      onClick={(event) => handleMenuItemClick(event, index)}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </React.Fragment>
  );
}
```
:::

## エレベーションを無くす（Disabled elevation）

`disableElevation` propで、エレベーションを無くせます。

デモ「DisableElevation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#disabled-elevation)）

```html-embed
<div class="mui-demo"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-contained MuiButtonGroup-horizontal MuiButtonGroup-disableElevation MuiButtonGroup-colorPrimary css-1qe1t03" aria-label="Disabled button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-disableElevation MuiButtonGroup-grouped MuiButtonGroup-firstButton css-g6otzw" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-disableElevation MuiButtonGroup-grouped MuiButtonGroup-lastButton css-g6otzw" role="button" style="text-align: center;">Two</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-g6otzw{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1qe1t03{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2);box-shadow:none}.css-1qe1t03 .MuiButtonGroup-grouped{min-width:40px}.css-1qe1t03 .MuiButtonGroup-grouped{box-shadow:none}.css-1qe1t03 .MuiButtonGroup-grouped:hover{box-shadow:none}.css-1qe1t03 .MuiButtonGroup-firstButton,.css-1qe1t03 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-1qe1t03 .MuiButtonGroup-lastButton,.css-1qe1t03 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-1qe1t03 .MuiButtonGroup-firstButton,.css-1qe1t03 .MuiButtonGroup-middleButton{border-right:1px solid var(--mui-palette-grey-400)}.css-1qe1t03 .MuiButtonGroup-firstButton.Mui-disabled,.css-1qe1t03 .MuiButtonGroup-middleButton.Mui-disabled{border-right:1px solid var(--mui-palette-action-disabled)}.css-1qe1t03 .MuiButtonGroup-firstButton,.css-1qe1t03 .MuiButtonGroup-middleButton{border-color:var(--mui-palette-primary-dark)}.css-g6otzw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-g6otzw{color-adjust:exact}}.css-g6otzw:hover{text-decoration:none}.css-g6otzw.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-g6otzw:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-g6otzw:hover{box-shadow:var(--mui-shadows-2)}}.css-g6otzw:active{box-shadow:var(--mui-shadows-8)}.css-g6otzw.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-g6otzw.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-g6otzw:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-g6otzw:hover{box-shadow:none}.css-g6otzw.Mui-focusVisible{box-shadow:none}.css-g6otzw:active{box-shadow:none}.css-g6otzw.Mui-disabled{box-shadow:none}</style>
```

```tsx
<ButtonGroup
  disableElevation
  variant="contained"
  aria-label="Disabled button group"
>
  <Button>One</Button>
  <Button>Two</Button>
</ButtonGroup>
```

:::details DisableElevation.tsx（コードの全体、15行）
```tsx:DisableElevation.tsx
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';

export default function DisableElevation() {
  return (
    <ButtonGroup
      disableElevation
      variant="contained"
      aria-label="Disabled button group"
    >
      <Button>One</Button>
      <Button>Two</Button>
    </ButtonGroup>
  );
}
```
:::

## 読み込み中（Loading）

`Button`の`loading` propを使うと、ボタンを読み込み中の状態にして、操作できないようにできます。

デモ「LoadingButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#loading)）

```html-embed
<div class="mui-demo"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-outlined MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-uq6qo1" aria-label="Loading button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-atmome" role="button" style="text-align: center;">Submit</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-atmome" role="button" style="text-align: center;">Fetch data</span><span class="MuiButtonBase-root Mui-disabled MuiButtonGroup-grouped MuiButton-root MuiButton-loading MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-loadingPositionStart MuiButtonGroup-grouped MuiButtonGroup-lastButton css-atmome" id="_r_3_" role="button" style="text-align: center;"><span class="MuiButton-icon MuiButton-startIcon css-1cbggzd"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButton-loadingWrapper" style="display: contents;"><span class="MuiButton-loadingIndicator css-jtz20s"><span class="MuiCircularProgress-root MuiCircularProgress-indeterminate MuiCircularProgress-colorInherit css-1ydh0tu" role="progressbar" aria-labelledby="_r_3_" style="width: 16px; height: 16px;"><svg class="MuiCircularProgress-svg css-4ejps8" viewBox="22 22 44 44"><circle class="MuiCircularProgress-circle css-13odlrs" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Save</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-atmome{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-uq6qo1{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}.css-uq6qo1 .MuiButtonGroup-grouped{min-width:40px}.css-uq6qo1 .MuiButtonGroup-firstButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-uq6qo1 .MuiButtonGroup-lastButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-uq6qo1 .MuiButtonGroup-firstButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-right-color:transparent}@media (hover: hover){.css-uq6qo1 .MuiButtonGroup-firstButton:hover,.css-uq6qo1 .MuiButtonGroup-middleButton:hover{border-right-color:currentColor}}.css-uq6qo1 .MuiButtonGroup-lastButton,.css-uq6qo1 .MuiButtonGroup-middleButton{margin-left:-1px}.css-atmome.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-atmome{color-adjust:exact}}.css-atmome:hover{text-decoration:none}.css-atmome.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-atmome.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-atmome:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1cbggzd{display:inherit;align-items:center;margin-right:8px;margin-left:-4px;transition:opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0}.css-1cbggzd::before{content:"\200b";width:0;overflow:hidden}.css-1cbggzd>*:nth-of-type(1){font-size:20px}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-jtz20s{display:none;position:absolute;visibility:visible;display:flex;left:14px}.css-1ydh0tu{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}.css-4ejps8{display:block}.css-13odlrs{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<ButtonGroup variant="outlined" aria-label="Loading button group">
  <Button>Submit</Button>
  <Button>Fetch data</Button>
  <Button loading loadingPosition="start" startIcon={<SaveIcon />}>
    Save
  </Button>
</ButtonGroup>
```

:::details LoadingButtonGroup.tsx（コードの全体、15行）
```tsx:LoadingButtonGroup.tsx
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import SaveIcon from '@mui/icons-material/Save';

export default function LoadingButtonGroup() {
  return (
    <ButtonGroup variant="outlined" aria-label="Loading button group">
      <Button>Submit</Button>
      <Button>Fetch data</Button>
      <Button loading loadingPosition="start" startIcon={<SaveIcon />}>
        Save
      </Button>
    </ButtonGroup>
  );
}
```
:::

# フローティングアクションボタン（Floating Action Button）

フローティングアクションボタン（FAB）は、画面の主となる操作、または最もよく使う操作を実行します。

フローティングアクションボタンは、画面のすべての内容の手前に表示され、通常は中央にアイコンを持つ円の形をしています。FABには、通常のものと横に伸ばしたもの（extended）の2つの種類があります。

FABは、画面の主となる操作を示すのに最も適した方法である場合にだけ使ってください。最もよく使う操作を示すために、1つの画面に置くのは1つだけにすることを勧めます。

:::message
【この本の注釈】このページの要点
- FABは`Fab`コンポーネントで作り、`variant="extended"`で文字を添えた横長の形にできます
- 既定の大きさは`large`で、`size`で小さくできます
- 画面を切り替えたときに操作が変わるFABは、Zoomのトランジションでいったん消してから出し直します
:::
