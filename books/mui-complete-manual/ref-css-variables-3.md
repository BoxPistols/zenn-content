---
title: "カスタマイズ：CSSテーマ変数（3/3）コントラストの色の関数（Contrast color function）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS theme variables - Native color](https://mui.com/material-ui/customization/css-theme-variables/native-color/)
:::

## コントラストの色の関数（Contrast color function）

`theme.palette.getContrastText()`関数は、コントラストのとれた色を返します。下のデモは、`theme.palette.getContrastText()`関数の結果を示しています。この関数は、選んだ背景をもとに文字の色を返します。

デモ「ContrastTextDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-theme-variables/native-color/#contrast-color-function)）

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
