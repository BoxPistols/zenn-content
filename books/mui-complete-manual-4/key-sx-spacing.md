---
title: "テーマのキー：sxの余白（m・p・gap）"
---

`unstable_sxConfig`は、`sx`のpropに書いたキーを、どのCSSのプロパティにし、テーマのどの値で読み替えるかを決める表です。この章では、そのうち余白のキー（`m`・`p`で始まる省略形、`margin`・`padding`で始まるプロパティ、`gap`・`rowGap`・`columnGap`）を説明します。どれも数値を渡すと`theme.spacing`で長さに直し、文字を渡すとそのままCSSにします。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `unstable_sxConfig.m.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mt.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mr.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mb.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.ml.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.mx.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.my.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.p.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pt.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pr.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pb.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.pl.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.px.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.py.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.gap.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.rowGap.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.columnGap.style` | 関数 | 関数 | なし |

上の表に出していない`margin`・`padding`で始まる長い名前のキーも、どれも`style`だけを持ちます。`style`は、`@mui/system`の`spacing`のモジュールにある`margin`か`padding`の関数です（`gap`・`rowGap`・`columnGap`は`cssGrid`のモジュールの同じ名前の関数）。`themeKey`と`transform`は持たず、関数の中で`theme.spacing`を読みます。

## 値の読み替えの決まり

この章のキーは、どれも同じ決まりで値を読み替えます。

- 数値は`theme.spacing(数値)`の結果になります。既定のテーマでは1が`8px`なので、`p: 2`は`padding: 16px`、`pl: 0.5`は`padding-left: 4px`です
- 負の数も使えます。`m: -1`は`margin: -8px`です
- 文字はそのままCSSになります。`mx: 'auto'`は`margin-left: auto; margin-right: auto`、`p: '10px'`は`padding: 10px`です
- `{ xs: 1, md: 3 }`のように`breakpoints.values`のキーを持つオブジェクトや、`[1, 2]`のような配列を渡すと、画面の幅ごとの`@media (min-width:…)`に分かれます。`p: { xs: 1, md: 3 }`は、`@media (min-width:0px)`で`padding: 8px`、`@media (min-width:900px)`で`padding: 24px`になります
- CSSテーマ変数を有効にしたとき（`cssVariables: true`）は、長さが`--mui-spacing`の変数で書かれます。`p: 2`は`padding: calc(2 * var(--mui-spacing, 8px))`、`p: 1`は`padding: var(--mui-spacing, 8px)`になります

次の見本は、左が`sx`の省略形、右が同じ長さをCSSで直接書いた箱です。既定のテーマでは、左右が同じ大きさになります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><div class="MuiStack-root css-5ek9w9"><div class="MuiStack-root css-11m0d87"><span class="MuiTypography-root MuiTypography-caption css-4530aq">sx: p: 2</span><div class="MuiBox-root css-1cnnpk8"><div class="MuiBox-root css-1slb5w3">Write report</div></div></div><div class="MuiStack-root css-11m0d87"><span class="MuiTypography-root MuiTypography-caption css-4530aq">CSS: padding: 16px</span><div class="MuiBox-root css-bgxmcx" style="padding: 16px;"><div class="MuiBox-root css-1slb5w3">Write report</div></div></div></div><div class="MuiStack-root css-5ek9w9"><div class="MuiStack-root css-11m0d87"><span class="MuiTypography-root MuiTypography-caption css-4530aq">sx: px: 3, py: 1</span><div class="MuiBox-root css-1ci2t6d"><div class="MuiBox-root css-1slb5w3">Write report</div></div></div><div class="MuiStack-root css-11m0d87"><span class="MuiTypography-root MuiTypography-caption css-4530aq">CSS: padding: 8px 24px</span><div class="MuiBox-root css-bgxmcx" style="padding: 8px 24px;"><div class="MuiBox-root css-1slb5w3">Write report</div></div></div></div><div class="MuiStack-root css-5ek9w9"><div class="MuiStack-root css-11m0d87"><span class="MuiTypography-root MuiTypography-caption css-4530aq">sx: pl: 0.5</span><div class="MuiBox-root css-ug4v72"><div class="MuiBox-root css-1slb5w3">Write report</div></div></div><div class="MuiStack-root css-11m0d87"><span class="MuiTypography-root MuiTypography-caption css-4530aq">CSS: padding-left: 4px</span><div class="MuiBox-root css-bgxmcx" style="padding-left: 4px;"><div class="MuiBox-root css-1slb5w3">Write report</div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-5ek9w9{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:flex-start}.css-11m0d87{display:flex;flex-direction:column;width:140px}.css-11m0d87>:not(style):not(style){margin:0}.css-11m0d87>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}.css-4530aq{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.css-1cnnpk8{border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-action-hover);border-radius:var(--mui-shape-borderRadius);padding:calc(2 * var(--mui-spacing))}.css-1slb5w3{background-color:var(--mui-palette-background-paper);padding-left:var(--mui-spacing);padding-right:var(--mui-spacing);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-bgxmcx{border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-action-hover);border-radius:var(--mui-shape-borderRadius)}.css-1ci2t6d{border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-action-hover);border-radius:var(--mui-shape-borderRadius);padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing)}.css-ug4v72{border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-action-hover);border-radius:var(--mui-shape-borderRadius);padding-left:calc(0.5 * var(--mui-spacing))}</style>
```

```tsx:SpacingEquals.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { CSSProperties } from 'react';

// 左はsxの省略形、右は同じ値をCSSで直接書いた箱。既定のテーマでは同じ大きさになる
const ROWS: { sx: string; css: string; left: { p?: number; px?: number; py?: number; pl?: number }; right: CSSProperties }[] = [
  { sx: 'p: 2', css: 'padding: 16px', left: { p: 2 }, right: { padding: 16 } },
  { sx: 'px: 3, py: 1', css: 'padding: 8px 24px', left: { px: 3, py: 1 }, right: { padding: '8px 24px' } },
  { sx: 'pl: 0.5', css: 'padding-left: 4px', left: { pl: 0.5 }, right: { paddingLeft: 4 } },
];

const frame = { border: 1, borderColor: 'divider', bgcolor: 'action.hover', borderRadius: 1 } as const;

function Task() {
  // 内側の箱の地を変えて、余白の大きさが見えるようにする
  return <Box sx={{ bgcolor: 'background.paper', px: 1, typography: 'body2' }}>Write report</Box>;
}

export default function SpacingEquals() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <Stack key={row.sx} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Stack spacing={0.5} sx={{ width: 140 }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              sx: {row.sx}
            </Typography>
            <Box sx={{ ...frame, ...row.left }}>
              <Task />
            </Box>
          </Stack>
          <Stack spacing={0.5} sx={{ width: 140 }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
              CSS: {row.css}
            </Typography>
            <Box sx={frame} style={row.right}>
              <Task />
            </Box>
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
```

## `unstable_sxConfig.m.style` `unstable_sxConfig.margin.style`

`m`は`margin`の省略形です。`m: 2`は`margin: 16px`になります。

`margin`は省略しない名前で、`m`と同じく数値が`theme.spacing`で読み替えられます。`margin: 2`も`margin: 16px`です。CSSのプロパティとしての`margin`に数値を書くと`px`の単位が付くだけですが、`sx`の中では`8`倍の長さになります。

## `unstable_sxConfig.mt.style` `unstable_sxConfig.marginTop.style`

`mt`は`margin-top`になります。`mt: 1`は`margin-top: 8px`です。

`marginTop`も`margin-top`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.mr.style` `unstable_sxConfig.marginRight.style`

`mr`は`margin-right`になります。`mr: 1`は`margin-right: 8px`です。

`marginRight`も`margin-right`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.mb.style` `unstable_sxConfig.marginBottom.style`

`mb`は`margin-bottom`になります。`mb: 2`は`margin-bottom: 16px`です。

`marginBottom`も`margin-bottom`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.ml.style` `unstable_sxConfig.marginLeft.style`

`ml`は`margin-left`になります。`ml: 2`は`margin-left: 16px`です。

`marginLeft`も`margin-left`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.mx.style` `unstable_sxConfig.marginX.style`

`mx`は`margin-left`と`margin-right`の2つになります。`mx: 1`は`margin-left: 8px; margin-right: 8px`です。

`marginX`は`mx`と同じ2つのプロパティになります。CSSに`marginX`というプロパティはありません。

## `unstable_sxConfig.my.style` `unstable_sxConfig.marginY.style`

`my`は`margin-top`と`margin-bottom`の2つになります。`my: 1`は`margin-top: 8px; margin-bottom: 8px`です。

`marginY`は`my`と同じ2つのプロパティになります。

## `unstable_sxConfig.marginInline.style` `unstable_sxConfig.marginInlineStart.style` `unstable_sxConfig.marginInlineEnd.style`

論理プロパティです。名前と同じCSSのプロパティになり、数値は`theme.spacing`で読み替えられます。

- `marginInline`は`margin-inline`（行の方向の両端）になります。`marginInline: 2`は`margin-inline: 16px`です
- `marginInlineStart`は`margin-inline-start`（横書きの左から右の文では左）になります
- `marginInlineEnd`は`margin-inline-end`（横書きの左から右の文では右）になります

## `unstable_sxConfig.marginBlock.style` `unstable_sxConfig.marginBlockStart.style` `unstable_sxConfig.marginBlockEnd.style`

ブロックの方向の論理プロパティです。名前と同じCSSのプロパティになります。

- `marginBlock`は`margin-block`（横書きでは上と下）になります
- `marginBlockStart`は`margin-block-start`（横書きでは上）になります
- `marginBlockEnd`は`margin-block-end`（横書きでは下）になります

## `unstable_sxConfig.p.style` `unstable_sxConfig.padding.style`

`p`は`padding`の省略形です。`p: 2`は`padding: 16px`になります。

`padding`は省略しない名前で、`p`と同じく数値が`theme.spacing`で読み替えられます。`padding: 2`も`padding: 16px`です。

## `unstable_sxConfig.pt.style` `unstable_sxConfig.paddingTop.style`

`pt`は`padding-top`になります。`pt: 1`は`padding-top: 8px`です。

`paddingTop`も`padding-top`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.pr.style` `unstable_sxConfig.paddingRight.style`

`pr`は`padding-right`になります。`pr: 1`は`padding-right: 8px`です。

`paddingRight`も`padding-right`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.pb.style` `unstable_sxConfig.paddingBottom.style`

`pb`は`padding-bottom`になります。`pb: 2`は`padding-bottom: 16px`です。

`paddingBottom`も`padding-bottom`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.pl.style` `unstable_sxConfig.paddingLeft.style`

`pl`は`padding-left`になります。`pl: 0.5`は`padding-left: 4px`です。

`paddingLeft`も`padding-left`になり、数値は`theme.spacing`で読み替えられます。

## `unstable_sxConfig.px.style` `unstable_sxConfig.paddingX.style`

`px`は`padding-left`と`padding-right`の2つになります。`px: 3`は`padding-left: 24px; padding-right: 24px`です。`px`はCSSの単位の`px`とは関係がありません。

`paddingX`は`px`と同じ2つのプロパティになります。

## `unstable_sxConfig.py.style` `unstable_sxConfig.paddingY.style`

`py`は`padding-top`と`padding-bottom`の2つになります。`py: 1`は`padding-top: 8px; padding-bottom: 8px`です。

`paddingY`は`py`と同じ2つのプロパティになります。

## `unstable_sxConfig.paddingInline.style` `unstable_sxConfig.paddingInlineStart.style` `unstable_sxConfig.paddingInlineEnd.style`

行の方向の論理プロパティです。名前と同じCSSのプロパティになり、数値は`theme.spacing`で読み替えられます。

- `paddingInline`は`padding-inline`になります。`paddingInline: 2`は`padding-inline: 16px`です
- `paddingInlineStart`は`padding-inline-start`になります
- `paddingInlineEnd`は`padding-inline-end`になります

## `unstable_sxConfig.paddingBlock.style` `unstable_sxConfig.paddingBlockStart.style` `unstable_sxConfig.paddingBlockEnd.style`

ブロックの方向の論理プロパティです。名前と同じCSSのプロパティになります。

- `paddingBlock`は`padding-block`になります
- `paddingBlockStart`は`padding-block-start`になります
- `paddingBlockEnd`は`padding-block-end`になります。`paddingBlockEnd: 1`は`padding-block-end: 8px`です

## `unstable_sxConfig.gap.style`

`gap`になります。数値は、ほかの余白のキーと同じく`theme.spacing`で読み替えられます。`gap: 2`は`gap: 16px`です。`display: 'flex'`か`display: 'grid'`の箱で、子の間の間隔を決めます。

## `unstable_sxConfig.rowGap.style`

`row-gap`（行と行の間）になります。`rowGap: 2`は`row-gap: 16px`です。

## `unstable_sxConfig.columnGap.style`

`column-gap`（列と列の間）になります。`columnGap: 0.5`は`column-gap: 4px`です。

次の見本は、`gap`、`rowGap`と`columnGap`、負の`mt`です。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-wow8ur"><div><div class="MuiTypography-root MuiTypography-caption css-oircmo">sx: display: 'flex', gap: 1  →  gap: 8px</div><div class="MuiBox-root css-1bfbdtz"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-zfan74"><span class="MuiChip-label css-14vsv3w">Write report</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-zfan74"><span class="MuiChip-label css-14vsv3w">Review PR</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-zfan74"><span class="MuiChip-label css-14vsv3w">Plan sprint</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-zfan74"><span class="MuiChip-label css-14vsv3w">Fix login bug</span></div></div></div><div><div class="MuiTypography-root MuiTypography-caption css-oircmo">sx: rowGap: 2, columnGap: 0.5  →  row-gap: 16px; column-gap: 4px</div><div class="MuiBox-root css-12c0mco"><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-bhkawe"><span class="MuiChip-label css-qbwvub">Write report</span></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-bhkawe"><span class="MuiChip-label css-qbwvub">Review PR</span></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-bhkawe"><span class="MuiChip-label css-qbwvub">Plan sprint</span></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-bhkawe"><span class="MuiChip-label css-qbwvub">Fix login bug</span></div></div></div><div><div class="MuiTypography-root MuiTypography-caption css-oircmo">sx: mt: -1  →  margin-top: -8px</div><div class="MuiBox-root css-1gn3f45">Sprint 12</div><div class="MuiBox-root css-1u9z42e">Overlaps by 8px</div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700, #616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-wow8ur{display:flex;flex-direction:column}.css-wow8ur>:not(style):not(style){margin:0}.css-wow8ur>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.css-oircmo{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace;margin-bottom:calc(0.5 * var(--mui-spacing))}.css-1bfbdtz{display:flex;flex-wrap:wrap;gap:var(--mui-spacing)}.css-zfan74{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-zfan74.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-zfan74 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-zfan74 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-zfan74 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-zfan74 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-zfan74 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-12c0mco{display:flex;flex-wrap:wrap;row-gap:calc(2 * var(--mui-spacing));column-gap:calc(0.5 * var(--mui-spacing))}.css-bhkawe{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.css-bhkawe.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-bhkawe .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-bhkawe .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-bhkawe .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-bhkawe .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-bhkawe .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-bhkawe.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-bhkawe.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-bhkawe .MuiChip-avatar{margin-left:4px}.css-bhkawe .MuiChip-icon{margin-left:4px}.css-bhkawe .MuiChip-deleteIcon{margin-right:5px}.css-qbwvub{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.css-1gn3f45{border:1px solid;border-color:var(--mui-palette-divider);padding:var(--mui-spacing);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1u9z42e{margin-top:calc(-1 * var(--mui-spacing));margin-left:calc(2 * var(--mui-spacing));width:160px;padding:var(--mui-spacing);background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}</style>
```

```tsx:GapAndMargin.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const TASKS = ['Write report', 'Review PR', 'Plan sprint', 'Fix login bug'];

function Label({ children }: { children: string }) {
  return (
    <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace', mb: 0.5 }}>
      {children}
    </Typography>
  );
}

export default function GapAndMargin() {
  return (
    <Stack spacing={3}>
      <div>
        {/* gapもspacingを通る。gap: 1は8px */}
        <Label>{"sx: display: 'flex', gap: 1  →  gap: 8px"}</Label>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} />
          ))}
        </Box>
      </div>
      <div>
        {/* rowGapとcolumnGapを別の値にする */}
        <Label>{'sx: rowGap: 2, columnGap: 0.5  →  row-gap: 16px; column-gap: 4px'}</Label>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', rowGap: 2, columnGap: 0.5 }}>
          {TASKS.map((task) => (
            <Chip key={task} label={task} variant="outlined" />
          ))}
        </Box>
      </div>
      <div>
        {/* 負の数は、spacingの値に負の符号を付けた値になる */}
        <Label>{'sx: mt: -1  →  margin-top: -8px'}</Label>
        <Box sx={{ border: 1, borderColor: 'divider', p: 1, typography: 'body2' }}>Sprint 12</Box>
        <Box sx={{ mt: -1, ml: 2, width: 160, p: 1, bgcolor: 'primary.main', color: 'primary.contrastText', typography: 'body2' }}>
          Overlaps by 8px
        </Box>
      </div>
    </Stack>
  );
}
```

## 表に無い長さのキー

`top`、`right`、`bottom`、`left`も表に載っていますが、中身の無い項目（`{}`）です。`theme.spacing`は読まないので、`top: 2`は`top: 2px`になります。`width`や`height`は、長さを`theme.spacing`ではなく別の決まりで読み替えます（「テーマのキー：sxの大きさと表示」の章）。`borderWidth`、`inset`、`translate`のように表に無いプロパティは、書いた値がそのままCSSになります。

## 変え方

余白のキーの長さは`theme.spacing`で決まるので、`createTheme()`の`spacing`を変えると、`sx`の全部の余白が変わります。

```ts
import { createTheme } from '@mui/material/styles';

// 1を4pxにする。p: 2はpadding: 8pxになる
const theme = createTheme({ spacing: 4 });
```

配列を渡すと、数値が配列の番号になります。負の数は、その番号の値に負の符号を付けた値です。

```ts
// p: 2はpadding: 8px、m: -3はmargin: -16pxになる
const theme = createTheme({ spacing: [0, 4, 8, 16, 32] });
```

関数を渡すと、関数の結果がそのまま長さになります。

```ts
// p: 2はpadding: 0.5remになる
const theme = createTheme({ spacing: (factor: number) => `${factor * 0.25}rem` });
```

`unstable_sxConfig`の項目を書き換えて、余白のキーの読み替えそのものを変えることもできますが、書き換えた項目は既定の項目と入れ替わります（項目の中身は混ぜられません）。たとえば`p: {}`と書くと、`p: 2`は`p: 2`のまま出て、CSSのプロパティになりません。

## 型

余白の省略形の型は、`@mui/system`の`AliasesCSSProperties`にあります。`m`は`margin`、`mx`は`margin-left`の型を使います。`marginX`や`paddingY`も同じ宣言にあります。

```ts
interface AliasesCSSProperties {
  m?: StandardCSSProperties['margin'] | undefined;
  mx?: StandardCSSProperties['marginLeft'] | undefined;
  marginX?: StandardCSSProperties['marginLeft'] | undefined;
  p?: StandardCSSProperties['padding'] | undefined;
  py?: StandardCSSProperties['paddingTop'] | undefined;
  paddingY?: StandardCSSProperties['paddingTop'] | undefined;
  // mt・mr・mb・ml・my・pt・pr・pb・pl・px・paddingXも同じ形
}
```

`createTheme()`の`spacing`の型は`SpacingOptions`で、数値、文字、配列、関数を受け取ります。
