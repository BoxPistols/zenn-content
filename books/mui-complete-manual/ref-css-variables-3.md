---
title: "カスタマイズ：CSSテーマ変数（3/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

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

## コントラストの色の関数（Contrast color function）

`theme.palette.getContrastText()`関数は、コントラストのとれた色を返します。下のデモは、`theme.palette.getContrastText()`関数の結果を示しています。この関数は、選んだ背景をもとに文字の色を返します。

デモ「ContrastTextDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#contrast-color-function)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-ay562t"><div class="MuiBox-root css-1p8lkj9"><p class="MuiTypography-root MuiTypography-body2 css-10lbnji">oklch(0.65 0.3 29)</p></div><div class="MuiBox-root css-wzcmbb"><h6 class="MuiTypography-root MuiTypography-h6 MuiTypography-gutterBottom css-izz7ci">OKLCH</h6><div><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Lightness: 0.65</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-dhaob3"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 65%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1rp0ija" style="left: 65%;"><span class="MuiSlider-valueLabel css-rqtf2s" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">0.65</span></span></span></span></span></div><div><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Chroma: 0.3</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-dhaob3"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 75%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1rp0ija" style="left: 75%;"><span class="MuiSlider-valueLabel css-rqtf2s" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">0.3</span></span></span></span></span></div><div><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Hue: 29°</p><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-dhaob3"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 8.05556%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1rp0ija" style="left: 8.05556%;"><span class="MuiSlider-valueLabel css-rqtf2s" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">29</span></span></span></span></span></div></div><div class="MuiBox-root css-7kyx1t"><p class="MuiTypography-root MuiTypography-body2 css-10lbnji"><b>Text color:</b> oklch(from oklch(0.65 0.3 29) var(--__l) 0 h / var(--__a))</p></div></div></div><style>:root{--contrast-spacing:8px;--contrast-shape-borderRadius:4px;--contrast-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root{--contrast-palette-common-white:#fff;--contrast-palette-primary-main:#1976d2;--contrast-palette-grey-400:#bdbdbd;--contrast-palette-grey-600:#757575;--contrast-palette-divider:rgba(0, 0, 0, 0.12);color-scheme:light}:root{--__l-threshold:0.7;--__l:clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1);--__a:clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ay562t{padding:calc(2 * var(--contrast-spacing));display:flex;gap:calc(5 * var(--contrast-spacing));align-items:flex-start;justify-content:center;width:100%;flex-wrap:wrap}.css-1p8lkj9{margin-top:calc(2 * var(--contrast-spacing));width:200px;height:200px;background-color:oklch(0.65 0.3 29);color:oklch(from oklch(0.65 0.3 29) var(--__l) 0 h / var(--__a));display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border-radius:var(--contrast-shape-borderRadius);border:1px solid;border-color:var(--contrast-palette-divider);flex-shrink:0}.css-10lbnji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;font-family:monospace}.css-wzcmbb{flex:1 1 300px;max-width:400px}.css-izz7ci{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:0.35em}.css-11i2tn2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:0.35em}.css-dhaob3{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--contrast-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-dhaob3{color-adjust:exact}}.css-dhaob3.Mui-disabled{pointer-events:none;cursor:default;color:var(--contrast-palette-grey-400)}.css-dhaob3.MuiSlider-dragging .MuiSlider-thumb,.css-dhaob3.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-dhaob3{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-rqtf2s{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:var(--contrast-palette-grey-600);border-radius:2px;color:var(--contrast-palette-common-white);display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-rqtf2s::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-rqtf2s.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-1rp0ija{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1rp0ija{border:1px solid ButtonBorder}}.css-1rp0ija::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--contrast-shadows-2)}.css-1rp0ija::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1rp0ija.Mui-disabled:hover{box-shadow:none}.css-1rp0ija:hover{box-shadow:0px 0px 0px 8px oklch(from var(--contrast-palette-primary-main) l c h / 0.16)}@media (hover: none){.css-1rp0ija:hover{box-shadow:none}}.css-1rp0ija.Mui-focusVisible{box-shadow:0px 0px 0px 8px oklch(from var(--contrast-palette-primary-main) l c h / 0.16)}@media (hover: none){.css-1rp0ija.Mui-focusVisible{box-shadow:none}}.css-1rp0ija.Mui-active{box-shadow:0px 0px 0px 14px oklch(from var(--contrast-palette-primary-main) l c h / 0.16)}.css-7kyx1t{padding:calc(2 * var(--contrast-spacing));display:flex;gap:calc(3 * var(--contrast-spacing))}</style>
```

:::details ContrastTextDemo.tsx（コード、122行）
```tsx:ContrastTextDemo.tsx
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
    cssVarPrefix: 'contrast', // This is for the demo only, you don't need to set this to use the feature
  },
});

export default function ContrastTextDemo() {
  const [lightness, setLightness] = React.useState(0.65);
  const [chroma, setChroma] = React.useState(0.3);
  const [hue, setHue] = React.useState(29);

  // Create OKLCH color from slider values
  const backgroundColor = `oklch(${lightness} ${chroma} ${hue})`;

  // Get contrast text using theme function
  const contrastText = theme.palette.getContrastText(backgroundColor);

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          p: 2,
          display: 'flex',
          gap: 5,
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        {/* Live Preview Square */}
        <Box
          sx={{
            mt: 2,
            width: 200,
            height: 200,
            bgcolor: backgroundColor,
            color: contrastText,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'divider',
            flexShrink: 0,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            {backgroundColor}
          </Typography>
        </Box>
        {/* Sliders */}
        <Box sx={{ flex: '1 1 300px', maxWidth: 400 }}>
          <Typography variant="h6" gutterBottom>
            OKLCH
          </Typography>
          <div>
            <Typography variant="body2" gutterBottom>
              Lightness: {lightness}
            </Typography>
            <Slider
              value={lightness}
              onChange={(_, value) => setLightness(value)}
              min={0}
              max={1}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Chroma: {chroma}
            </Typography>
            <Slider
              value={chroma}
              onChange={(_, value) => setChroma(value)}
              min={0}
              max={0.4}
              step={0.01}
              valueLabelDisplay="auto"
            />
          </div>

          <div>
            <Typography variant="body2" gutterBottom>
              Hue: {hue}°
            </Typography>
            <Slider
              value={hue}
              onChange={(_, value) => setHue(value)}
              min={0}
              max={360}
              step={1}
              valueLabelDisplay="auto"
            />
          </div>
        </Box>
        <Box
          sx={{
            p: 2,
            display: 'flex',
            gap: 3,
          }}
        >
          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
            <b>Text color:</b> {contrastText}
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
```
:::

:::message
CSS変数の`--__l`と`--__a`は、Material UIがグローバルに設定する内部の変数です。

使っている計算式について詳しくは、[Lea Verouによる色のコントラストについての記事](https://lea.verou.me/blog/2024/contrast-color/)を見てください。
:::

## 注意点（Caveats）

- CSSとJavaScriptではコントラストの計算方法が違うため、CSSで得られる色が、置き換え前のJavaScriptで得られる色と完全には一致しないことがあります。
- 将来、ブラウザの対応が進んだら、相対カラー構文によるコントラストの計算は、ネイティブの[CSSの`contrast-color()`関数](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color)に置き換わる予定です。
- 相対カラー構文によるコントラストの計算では、内部で色空間が自動的に`oklch`に設定されます。いまはこれを変えられませんが、変える必要がある用途があれば[issueを作成](https://github.com/mui/material-ui/issues/new/)してください。
