---
title: "カスタマイズ：CSSテーマ変数（2/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ModernColorSpaces」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#modern-color-spaces)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-aunjs"><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary css-13w9xl0">Main color</label><div class="MuiFormGroup-root MuiRadioGroup-root css-1ytbthu" role="radiogroup"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary Mui-checked MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" checked="" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-nfs0xh" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">color(display-p3 0.7 0.5 0)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">oklch(0.62 0.25 29)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">oklab(0.59 0.1 -0.14)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">hsl(141, 70%, 48%)</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">rgb(25, 118, 210)</span></label></div></div><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeLarge MuiButton-colorPrimary css-4uf47t" role="button" style="text-align: center;">Button</span></div></div><style>:root{--modern-color-spaces-shape-borderRadius:4px;--modern-color-spaces-shadows-0:none;--modern-color-spaces-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--modern-color-spaces-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--modern-color-spaces-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--modern-color-spaces-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root{--modern-color-spaces-palette-primary-main:color(display-p3 0.7 0.5 0);--modern-color-spaces-palette-primary-dark:color-mix(in oklch, color(display-p3 0.7 0.5 0), #000 30%);--modern-color-spaces-palette-primary-contrastText:oklch(from color(display-p3 0.7 0.5 0) var(--__l) 0 h / var(--__a));--modern-color-spaces-palette-action-hoverOpacity:0.04;--modern-color-spaces-palette-action-disabled:rgba(0, 0, 0, 0.26);--modern-color-spaces-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-4uf47t{--variant-containedColor:var(--modern-color-spaces-palette-primary-contrastText);--variant-containedBg:var(--modern-color-spaces-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--modern-color-spaces-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--modern-color-spaces-shadows-2);padding:8px 22px;font-size:0.9375rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-aunjs{display:flex;gap:calc(3 * var(--mui-spacing));align-items:center;flex-wrap:wrap}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-13w9xl0{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.css-13w9xl0.Mui-focused{color:var(--mui-palette-primary-main)}.css-13w9xl0.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-13w9xl0.Mui-error{color:var(--mui-palette-error-main)}.css-1ytbthu{display:flex;flex-direction:column;flex-wrap:wrap}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-x3g7qp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-x3g7qp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-x3g7qp{color-adjust:exact}}.css-x3g7qp.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-x3g7qp:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-x3g7qp.Mui-checked{color:var(--mui-palette-primary-main)}@media (hover: none){.css-x3g7qp:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-1qiat4j{position:relative;display:flex}.css-1nyspg7{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;transform:scale(1)}.css-nfs0xh{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms;transform:scale(1);transition:transform 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1hq0fuf{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms}.css-4uf47t.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-4uf47t{color-adjust:exact}}.css-4uf47t:hover{text-decoration:none}.css-4uf47t.Mui-disabled{color:var(--modern-color-spaces-palette-action-disabled)}.css-4uf47t:hover{box-shadow:var(--modern-color-spaces-shadows-4)}@media (hover: none){.css-4uf47t:hover{box-shadow:var(--modern-color-spaces-shadows-2)}}.css-4uf47t:active{box-shadow:var(--modern-color-spaces-shadows-8)}.css-4uf47t.Mui-focusVisible{box-shadow:var(--modern-color-spaces-shadows-6)}.css-4uf47t.Mui-disabled{color:var(--modern-color-spaces-palette-action-disabled);box-shadow:var(--modern-color-spaces-shadows-0);background-color:var(--modern-color-spaces-palette-action-disabledBackground)}@media (hover: hover){.css-4uf47t:hover{--variant-containedBg:var(--modern-color-spaces-palette-primary-dark);--variant-textBg:oklch(from var(--modern-color-spaces-palette-primary-main) l c h / calc(var(--modern-color-spaces-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--modern-color-spaces-palette-primary-main);--variant-outlinedBg:oklch(from var(--modern-color-spaces-palette-primary-main) l c h / calc(var(--modern-color-spaces-palette-action-hoverOpacity)))}}</style>
```

:::details ModernColorSpaces.tsx（コード、64行）
```tsx:ModernColorSpaces.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

export default function ModernColorSpaces() {
  const colorSpaces = [
    'color(display-p3 0.7 0.5 0)', // Mud
    'oklch(0.62 0.25 29)', // Orange
    'oklab(0.59 0.1 -0.14)', // Purple
    'hsl(141, 70%, 48%)', // Green
    'rgb(25, 118, 210)', // Blue
  ];

  const [selectedColor, setSelectedColor] = React.useState(colorSpaces[0]);

  const theme = React.useMemo(
    () =>
      createTheme({
        cssVariables: {
          nativeColor: true,
          cssVarPrefix: 'modern-color-spaces',
        },
        palette: {
          primary: {
            main: selectedColor,
          },
        },
      }),
    [selectedColor],
  );

  return (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
      <FormControl>
        <FormLabel>Main color</FormLabel>
        <RadioGroup
          value={selectedColor}
          onChange={(event) => setSelectedColor(event.target.value)}
        >
          {colorSpaces.map((value) => (
            <FormControlLabel
              key={value}
              value={value}
              control={<Radio />}
              label={value}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <ThemeProvider theme={theme}>
        <Button variant="contained" size="large">
          Button
        </Button>
      </ThemeProvider>
    </Box>
  );
}
```
:::

## 色の変数に別名を付ける（Aliasing color variables）

CSS変数で色を定義している場合は、その値をテーマのパレットのオプションに渡せます。

```js
const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});
```

デモ「AliasColorVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#aliasing-color-variables)）

```html-embed
<div class="mui-demo"><div><div class="MuiBox-root css-jh6fte"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1p6ffbr" role="button" style="text-align: center;">Branded Button</span></div></div></div><style>:root{--colors-brand-primary:oklch(0.85 0.2 83.89)}:root{--alias-spacing:8px;--alias-shape-borderRadius:4px;--alias-shadows-0:none;--alias-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--alias-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--alias-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--alias-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root{--alias-palette-primary-main:var(--colors-brand-primary);--alias-palette-primary-dark:color-mix(in oklch, var(--colors-brand-primary), #000 30%);--alias-palette-primary-contrastText:oklch(from var(--colors-brand-primary) var(--__l) 0 h / var(--__a));--alias-palette-action-hoverOpacity:0.04;--alias-palette-action-disabled:rgba(0, 0, 0, 0.26);--alias-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1p6ffbr{--variant-containedColor:var(--alias-palette-primary-contrastText);--variant-containedBg:var(--alias-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--alias-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--alias-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jh6fte{padding:calc(2 * var(--alias-spacing))}.css-1p6ffbr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1p6ffbr{color-adjust:exact}}.css-1p6ffbr:hover{text-decoration:none}.css-1p6ffbr.Mui-disabled{color:var(--alias-palette-action-disabled)}.css-1p6ffbr:hover{box-shadow:var(--alias-shadows-4)}@media (hover: none){.css-1p6ffbr:hover{box-shadow:var(--alias-shadows-2)}}.css-1p6ffbr:active{box-shadow:var(--alias-shadows-8)}.css-1p6ffbr.Mui-focusVisible{box-shadow:var(--alias-shadows-6)}.css-1p6ffbr.Mui-disabled{color:var(--alias-palette-action-disabled);box-shadow:var(--alias-shadows-0);background-color:var(--alias-palette-action-disabledBackground)}@media (hover: hover){.css-1p6ffbr:hover{--variant-containedBg:var(--alias-palette-primary-dark);--variant-textBg:oklch(from var(--alias-palette-primary-main) l c h / calc(var(--alias-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--alias-palette-primary-main);--variant-outlinedBg:oklch(from var(--alias-palette-primary-main) l c h / calc(var(--alias-palette-action-hoverOpacity)))}}</style>
```

```tsx
{/* This is just a demo to replicate the global CSS file */}
<GlobalStyles
  styles={{
    ':root': {
      '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
    },
  }}
/>

{/* Your App */}
<ThemeProvider theme={theme}>
  <Box sx={{ p: 2 }}>
    <Button variant="contained">Branded Button</Button>
  </Box>
</ThemeProvider>
```

:::details AliasColorVariables.tsx（コードの全体、38行）
```tsx:AliasColorVariables.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'alias', // This is for the demo only, you don't need to set this to use the feature
  },
  palette: {
    primary: {
      main: 'var(--colors-brand-primary)',
    },
  },
});

export default function AliasColorVariables() {
  return (
    <div>
      {/* This is just a demo to replicate the global CSS file */}
      <GlobalStyles
        styles={{
          ':root': {
            '--colors-brand-primary': 'oklch(0.85 0.2 83.89)',
          },
        }}
      />

      {/* Your App */}
      <ThemeProvider theme={theme}>
        <Box sx={{ p: 2 }}>
          <Button variant="contained">Branded Button</Button>
        </Box>
      </ThemeProvider>
    </div>
  );
}
```
:::

## テーマの色の関数（Theme color functions）

テーマのオブジェクトには、`alpha()`、`lighten()`、`darken()`という色のユーティリティがあります。

ネイティブの色を有効にすると、これらの関数は、JavaScriptで色を操作する代わりに、CSSの`color-mix()`と相対カラー構文を使います。

デモ「ThemeColorFunctions」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#theme-color-functions)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-je9he8"><div class="MuiBox-root css-1pq7iod"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1v42smq" role="button" style="text-align: center;">#2196f3</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-3rnsvn" role="button" style="text-align: center;">#9c27b0</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-169lprq" role="button" style="text-align: center;">#f44336</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1k8hfkd" role="button" style="text-align: center;">#6d4c41</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1gp2p1n" role="button" style="text-align: center;">#43a047</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1mf1qxw" role="button" style="text-align: center;">#ff9800</span></div><div class="MuiBox-root css-e5ut9o"><div><h6 class="MuiTypography-root MuiTypography-subtitle2 MuiTypography-gutterBottom css-1pkrcsi">theme.alpha(color, 0.5)</h6><div class="MuiBox-root css-t6pj9s"><div class="MuiBox-root css-kyrt7"></div><span class="MuiTypography-root MuiTypography-caption css-1jcjmfv">oklch(from #2196f3 l c h / 0.5)</span></div></div><div><h6 class="MuiTypography-root MuiTypography-subtitle2 MuiTypography-gutterBottom css-1pkrcsi">theme.lighten(color, 0.5)</h6><div class="MuiBox-root css-t6pj9s"><div class="MuiBox-root css-1bptczz"></div><span class="MuiTypography-root MuiTypography-caption css-1jcjmfv">color-mix(in oklch, #2196f3, #fff 50%)</span></div></div><div><h6 class="MuiTypography-root MuiTypography-subtitle2 MuiTypography-gutterBottom css-1pkrcsi">theme.darken(color, 0.5)</h6><div class="MuiBox-root css-t6pj9s"><div class="MuiBox-root css-14tuisl"></div><span class="MuiTypography-root MuiTypography-caption css-1jcjmfv">color-mix(in oklch, #2196f3, #000 50%)</span></div></div></div></div></div><style>:root{--demo-spacing:8px;--demo-shape-borderRadius:4px;--demo-shadows-0:none;--demo-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--demo-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--demo-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--demo-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-light]{--demo-palette-primary-main:#1976d2;--demo-palette-primary-dark:#1565c0;--demo-palette-text-secondary:rgba(0, 0, 0, 0.6);--demo-palette-divider:rgba(0, 0, 0, 0.12);--demo-palette-action-hoverOpacity:0.04;--demo-palette-action-disabled:rgba(0, 0, 0, 0.26);--demo-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-dark]{--demo-palette-primary-main:#90caf9;--demo-palette-primary-dark:#42a5f5;--demo-palette-text-secondary:rgba(255, 255, 255, 0.7);--demo-palette-divider:rgba(255, 255, 255, 0.12);--demo-palette-action-hoverOpacity:0.08;--demo-palette-action-disabled:rgba(255, 255, 255, 0.3);--demo-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1v42smq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border:0px transparent;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);box-shadow:var(--demo-shadows-2);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:rgb(33,150,243);color:oklch(from #2196f3 var(--__l) 0 h / var(--__a))}.css-3rnsvn{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(156,39,176);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(156,39,176)}.css-169lprq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(244,67,54);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(244,67,54)}.css-1k8hfkd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(109,76,65);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(109,76,65)}.css-1gp2p1n{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(67,160,71);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(67,160,71)}.css-1mf1qxw{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;border-radius:var(--demo-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border:1px solid rgb(255,152,0);width:56px;height:56px;min-width:56px;padding:0px;font-size:0.625rem;font-family:monospace;background-color:transparent;color:rgb(255,152,0)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-je9he8{padding:calc(2 * var(--demo-spacing))}.css-1pq7iod{display:flex;gap:var(--demo-spacing);margin-bottom:calc(3 * var(--demo-spacing));flex-wrap:wrap}.css-1v42smq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1v42smq{color-adjust:exact}}.css-1v42smq:hover{text-decoration:none}.css-1v42smq.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1v42smq:hover{box-shadow:var(--demo-shadows-4)}@media (hover: none){.css-1v42smq:hover{box-shadow:var(--demo-shadows-2)}}.css-1v42smq:active{box-shadow:var(--demo-shadows-8)}.css-1v42smq.Mui-focusVisible{box-shadow:var(--demo-shadows-6)}.css-1v42smq.Mui-disabled{color:var(--demo-palette-action-disabled);box-shadow:var(--demo-shadows-0);background-color:var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1v42smq:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-3rnsvn.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-3rnsvn{color-adjust:exact}}.css-3rnsvn:hover{text-decoration:none}.css-3rnsvn.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-3rnsvn.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-3rnsvn:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-169lprq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-169lprq{color-adjust:exact}}.css-169lprq:hover{text-decoration:none}.css-169lprq.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-169lprq.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-169lprq:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-1k8hfkd.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k8hfkd{color-adjust:exact}}.css-1k8hfkd:hover{text-decoration:none}.css-1k8hfkd.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1k8hfkd.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1k8hfkd:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-1gp2p1n.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1gp2p1n{color-adjust:exact}}.css-1gp2p1n:hover{text-decoration:none}.css-1gp2p1n.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1gp2p1n.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1gp2p1n:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-1mf1qxw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1mf1qxw{color-adjust:exact}}.css-1mf1qxw:hover{text-decoration:none}.css-1mf1qxw.Mui-disabled{color:var(--demo-palette-action-disabled)}.css-1mf1qxw.Mui-disabled{border:1px solid var(--demo-palette-action-disabledBackground)}@media (hover: hover){.css-1mf1qxw:hover{--variant-containedBg:var(--demo-palette-primary-dark);--variant-textBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--demo-palette-primary-main);--variant-outlinedBg:oklch(from var(--demo-palette-primary-main) l c h / calc(var(--demo-palette-action-hoverOpacity)))}}.css-e5ut9o{display:grid;gap:calc(2 * var(--demo-spacing));grid-template-columns:repeat(auto-fit, minmax(280px, 1fr))}.css-1pkrcsi{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;margin-bottom:0.35em;font-weight:500}.css-t6pj9s{display:flex;align-items:center;gap:calc(2 * var(--demo-spacing))}.css-kyrt7{width:48px;height:48px;background-color:oklch(from #2196f3 l c h / 0.5);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}.css-1jcjmfv{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--demo-palette-text-secondary);font-family:monospace;word-break:break-all}.css-1bptczz{width:48px;height:48px;background-color:color-mix(in oklch, #2196f3, #fff 50%);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}.css-14tuisl{width:48px;height:48px;background-color:color-mix(in oklch, #2196f3, #000 50%);border-radius:var(--demo-shape-borderRadius);border:1px solid;border-color:var(--demo-palette-divider)}</style>
```

:::details ThemeColorFunctions.tsx（コード、137行）
```tsx:ThemeColorFunctions.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { blue, purple, red, green, orange, brown } from '@mui/material/colors';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    // This is for the demo only, you don't need to set this to use the feature
    cssVarPrefix: 'demo',
    colorSchemeSelector: 'data',
  },
  colorSchemes: {
    light: true,
    dark: true,
  },
});

const colorSwatches = [
  { color: blue[500] },
  { color: purple[500] },
  { color: red[500] },
  { color: brown[600] },
  { color: green[600] },
  { color: orange[500] },
];

function ColorDisplay({ color }: { color: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          width: 48,
          height: 48,
          bgcolor: color,
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
        }}
      />
      <Typography
        variant="caption"
        sx={{
          color: 'text.secondary',
          fontFamily: 'monospace',
          wordBreak: 'break-all',
        }}
      >
        {color}
      </Typography>
    </Box>
  );
}

export default function ThemeColorFunctions() {
  const [selectedColor, setSelectedColor] = React.useState(colorSwatches[0]);

  const colorValues = {
    alpha: theme.alpha(selectedColor.color, 0.5),
    lighten: theme.lighten(selectedColor.color, 0.5),
    darken: theme.darken(selectedColor.color, 0.5),
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          {colorSwatches.map((swatch) => {
            const isSelected = selectedColor.color === swatch.color;
            return (
              <Button
                key={swatch.color}
                variant={isSelected ? 'contained' : 'outlined'}
                onClick={() => setSelectedColor(swatch)}
                sx={(t) => ({
                  width: 56,
                  height: 56,
                  minWidth: 56,
                  p: 0,
                  fontSize: '0.625rem',
                  fontFamily: 'monospace',
                  borderColor: isSelected ? 'transparent' : swatch.color,
                  bgcolor: isSelected ? swatch.color : 'transparent',
                  color: isSelected
                    ? t.palette.getContrastText(swatch.color)
                    : swatch.color,
                })}
              >
                {swatch.color}
              </Button>
            );
          })}
        </Box>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.alpha(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.alpha} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.lighten(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.lighten} />
          </div>
          <div>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 'medium' }}
            >
              theme.darken(color, 0.5)
            </Typography>
            <ColorDisplay color={colorValues.darken} />
          </div>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
テーマの色の関数には後方互換性があります。ネイティブの色を有効にしていない場合は、JavaScriptで色を操作する方法に戻ります。
:::
