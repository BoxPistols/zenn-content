---
title: "テーマのキー：spacing"
---

`spacing`は余白の大きさの単位を決めるキーです。`sx`の`p`・`m`・`gap`などに数を書くと、その数に`spacing`を掛けた大きさになります。Stackの`spacing`、Gridの`spacing`、いくつかの部品の内側の余白も、この値から計算されます。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `spacing` | 関数 | 関数 | `--mui-spacing` |

`createTheme()`に渡すときは数・配列・関数・文字のどれかですが、作られたテーマの`theme.spacing`は関数です。

## `spacing`

### 何を決める値か

`theme.spacing()`は、渡した数を余白の大きさの文字に変える関数です。既定の単位は`8`で、ライトとダークで同じです。`spacing(2)`は`'16px'`、`spacing(0.5)`は`'4px'`、`spacing(-1)`は`'-8px'`を返します。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-q7hq2y"><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(0.5) = 4px</code><div class="MuiBox-root css-2g2x0x"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(1) = 8px</code><div class="MuiBox-root css-16ml88s"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(2) = 16px</code><div class="MuiBox-root css-1635g17"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(3) = 24px</code><div class="MuiBox-root css-13a5aj"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(4) = 32px</code><div class="MuiBox-root css-wfl1aj"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(6) = 48px</code><div class="MuiBox-root css-2nb0gy"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(8) = 64px</code><div class="MuiBox-root css-qxwyi8"></div></div><div class="MuiStack-root css-6nandl"><code class="MuiTypography-root MuiTypography-body1 css-1vm1lom">spacing(12) = 96px</code><div class="MuiBox-root css-h69pkb"></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-q7hq2y{display:flex;flex-direction:column;width:100%;max-width:520px}.css-q7hq2y>:not(style):not(style){margin:0}.css-q7hq2y>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-6nandl{display:flex;flex-direction:row;align-items:center}.css-6nandl>:not(style):not(style){margin:0}.css-6nandl>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1vm1lom{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;width:150px;flex:none;font-family:monospace;font-size:13px}.css-2g2x0x{height:16px;width:calc(0.5 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-16ml88s{height:16px;width:var(--mui-spacing);background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-1635g17{height:16px;width:calc(2 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-13a5aj{height:16px;width:calc(3 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-wfl1aj{height:16px;width:calc(4 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-2nb0gy{height:16px;width:calc(6 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-qxwyi8{height:16px;width:calc(8 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-h69pkb{height:16px;width:calc(12 * var(--mui-spacing));background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}</style>
```

```tsx:Scale.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

// 表示する文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const FACTORS = [0.5, 1, 2, 3, 4, 6, 8, 12];

export default function Scale() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 520 }}>
      {FACTORS.map((factor) => (
        <Stack key={factor} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography component="code" sx={{ width: 150, flex: 'none', fontFamily: 'monospace', fontSize: 13 }}>
            spacing({factor}) = {plain.spacing(factor)}
          </Typography>
          {/* 棒の幅にtheme.spacing() の値をそのまま使う */}
          <Box sx={{ height: 16, width: (theme) => theme.spacing(factor), bgcolor: 'primary.main', borderRadius: 0.5 }} />
        </Stack>
      ))}
    </Stack>
  );
}
```

### 引数の数と戻り値

引数は0〜4個です。2個以上のときは、それぞれを変えた値を空白でつないだ文字を返します。CSSの`padding`や`margin`の、まとめて書く形と同じ並びです。

| 呼び方 | 戻り値 | 意味 |
| --- | --- | --- |
| `spacing()` | `'8px'` | 引数が無いときは`spacing(1)`と同じ |
| `spacing(2)` | `'16px'` | 4辺 |
| `spacing(1, 2)` | `'8px 16px'` | 上下、左右 |
| `spacing(1, 2, 3)` | `'8px 16px 24px'` | 上、左右、下 |
| `spacing(1, 2, 3, 4)` | `'8px 16px 24px 32px'` | 上、右、下、左 |
| `spacing('auto', 2)` | `'auto 16px'` | 文字はそのまま使われる |

5個以上を渡すと、開発用のビルドで`MUI: Too many arguments provided`という誤りが出ます。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-kb1ajn"><div class="MuiStack-root css-lwifp5"><code class="MuiTypography-root MuiTypography-body1 css-e617xe">spacing(2)</code><code class="MuiTypography-root MuiTypography-body1 css-1b5aosb">"16px"</code><div class="MuiBox-root css-1cxtjdu"><div class="MuiBox-root css-14pzg23">Task</div></div></div><div class="MuiStack-root css-lwifp5"><code class="MuiTypography-root MuiTypography-body1 css-e617xe">spacing(1, 3)</code><code class="MuiTypography-root MuiTypography-body1 css-1b5aosb">"8px 24px"</code><div class="MuiBox-root css-1mfcg3z"><div class="MuiBox-root css-14pzg23">Task</div></div></div><div class="MuiStack-root css-lwifp5"><code class="MuiTypography-root MuiTypography-body1 css-e617xe">spacing(1, 3, 2)</code><code class="MuiTypography-root MuiTypography-body1 css-1b5aosb">"8px 24px 16px"</code><div class="MuiBox-root css-buselr"><div class="MuiBox-root css-14pzg23">Task</div></div></div><div class="MuiStack-root css-lwifp5"><code class="MuiTypography-root MuiTypography-body1 css-e617xe">spacing(1, 2, 3, 4)</code><code class="MuiTypography-root MuiTypography-body1 css-1b5aosb">"8px 16px 24px 32px"</code><div class="MuiBox-root css-169rt2z"><div class="MuiBox-root css-14pzg23">Task</div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-light:#42a5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-light:#e3f2fd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-lwifp5{display:flex;flex-direction:column;width:150px}.css-lwifp5>:not(style):not(style){margin:0}.css-lwifp5>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}.css-e617xe{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px}.css-1b5aosb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.css-1cxtjdu{align-self:flex-start;padding:16px;background-color:var(--mui-palette-primary-light);border-radius:var(--mui-shape-borderRadius)}.css-14pzg23{padding-left:var(--mui-spacing);padding-right:var(--mui-spacing);padding-top:calc(0.5 * var(--mui-spacing));padding-bottom:calc(0.5 * var(--mui-spacing));background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);font-size:13px}.css-1mfcg3z{align-self:flex-start;padding:8px 24px;background-color:var(--mui-palette-primary-light);border-radius:var(--mui-shape-borderRadius)}.css-buselr{align-self:flex-start;padding:8px 24px 16px;background-color:var(--mui-palette-primary-light);border-radius:var(--mui-shape-borderRadius)}.css-169rt2z{align-self:flex-start;padding:8px 16px 24px 32px;background-color:var(--mui-palette-primary-light);border-radius:var(--mui-shape-borderRadius)}</style>
```

```tsx:Arguments.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';

const plain = createTheme();

// 引数の数ごとに、paddingの値として使ったときの見え方を並べる
const CALLS: { label: string; args: number[] }[] = [
  { label: 'spacing(2)', args: [2] },
  { label: 'spacing(1, 3)', args: [1, 3] },
  { label: 'spacing(1, 3, 2)', args: [1, 3, 2] },
  { label: 'spacing(1, 2, 3, 4)', args: [1, 2, 3, 4] },
];

function call(args: number[]) {
  const [a, b, c, d] = args;
  if (args.length === 1) return plain.spacing(a);
  if (args.length === 2) return plain.spacing(a, b);
  if (args.length === 3) return plain.spacing(a, b, c);
  return plain.spacing(a, b, c, d);
}

export default function Arguments() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {CALLS.map(({ label, args }) => (
        <Stack key={label} spacing={0.5} sx={{ width: 150 }}>
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
            {label}
          </Typography>
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
            &quot;{call(args)}&quot;
          </Typography>
          {/* 外側の色の部分がpadding。中の箱がタスクの行 */}
          <Box sx={{ alignSelf: 'flex-start', p: call(args), bgcolor: 'primary.light', borderRadius: 1 }}>
            <Box sx={{ px: 1, py: 0.5, bgcolor: 'background.paper', color: 'text.primary', fontSize: 13 }}>Task</Box>
          </Box>
        </Stack>
      ))}
    </Stack>
  );
}
```

### 部品のどこに出るか

`sx`で次のキーに数を書くと、`theme.spacing`で変えられます。文字を書いたときは、そのままCSSの値になります。

- `m`、`mt`、`mr`、`mb`、`ml`、`mx`、`my`と、`margin`から始まるキー（`marginInline`などを含む）
- `p`、`pt`、`pr`、`pb`、`pl`、`px`、`py`と、`padding`から始まるキー（`paddingBlock`などを含む）
- `gap`、`rowGap`、`columnGap`

Stackの`spacing`とGridの`spacing`・`rowSpacing`・`columnSpacing`も、数を書くと`theme.spacing`で変えられます。

v9.6.0の部品のスタイルで`theme.spacing()`を呼んでいるところは次のとおりです。

| 部品 | 使っているところ | 既定値での大きさ |
| --- | --- | --- |
| AccordionSummary | 内側の余白`theme.spacing(0, 2)` | 上下0、左右16px |
| AccordionDetails | 内側の余白`theme.spacing(1, 2, 2)` | 上8px、左右16px、下16px |
| Toolbar | 左右の余白（`disableGutters`でないとき） | 16px。幅600px以上で24px |
| ListItemIcon | 最小の幅`theme.spacing(4.5)` | 36px |
| MenuItem | 直後に置いた`Divider`の上下の外側の余白 | 8px |
| Tab | アイコンと文字の間（`iconPosition`が`start`・`end`のとき） | 8px |
| Table | `caption`の内側の余白 | 16px |
| Divider | `variant="middle"`の左右と、縦の`middle`の上下の外側の余白、文字を挟んだときの文字の左右 | 16px、8px、`8px * 1.2` |
| Breadcrumbs | 省略の印（`…`）の左右の外側の余白 | `8px * 0.5` |

`spacing`を変えると、これらの余白と、`sx`やStackで数で書いた余白が、すべて同じ割合で変わります。Buttonの内側の余白やTextFieldの高さのように、数を直接書いているスタイルは変わりません。

### 変え方

数を渡すと、単位が変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: 4,
});

theme.spacing(2); // '8px'
```

配列を渡すと、引数を配列の添字として使います。負の数は符号を付けた値を返します。添字は整数でなければならず、配列の長さを超えると開発用のビルドで誤りが出ます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: [0, 4, 8, 16, 32, 64],
});

theme.spacing(3); // '16px'
theme.spacing(-2); // '-8px'
```

関数を渡すと、引数を受け取って値を返すその関数が使われます。数を返せば`px`が付き、文字を返せばそのまま使われます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: (factor: number) => `${0.25 * factor}rem`,
});

theme.spacing(2); // '0.5rem'
```

文字を渡すと、`calc()`で掛け算をした文字になります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: '0.5rem',
});

theme.spacing(2); // 'calc(2 * 0.5rem)'
```

次の見本は、同じ`p: 2`と同じ`<Stack spacing={2}>`を、`spacing`の違う3つのテーマで描いたものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><div class="MuiBox-root css-1fneq9o"><code class="MuiTypography-root MuiTypography-body1 css-12r9g6c">spacing: 8 (default) / p: 2 = 16px</code><div class="MuiStack-root css-1eybjch"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Write report</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Review PR</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Plan sprint</span></div></div></div><div class="MuiBox-root css-8mv9xp"><code class="MuiTypography-root MuiTypography-body1 css-1r97fvu">spacing: 4 / p: 2 = 8px</code><div class="MuiStack-root css-kvb41a"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Write report</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Review PR</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Plan sprint</span></div></div></div><div class="MuiBox-root css-qr2yel"><code class="MuiTypography-root MuiTypography-body1 css-1r97fvu">spacing: [0, 4, 12, 24] / p: 2 = 12px</code><div class="MuiStack-root css-1umns1k"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Write report</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Review PR</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-qhu6ch"><span class="MuiChip-label css-14vsv3w">Plan sprint</span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1fneq9o{padding:16px;border-radius:4px;background-color:#fff;border:1px solid;border-color:rgba(0, 0, 0, 0.12)}.css-12r9g6c{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:8px;font-family:monospace;font-size:13px}.css-1eybjch{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap}.css-qhu6ch{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-qhu6ch.Mui-disabled{opacity:0.38;pointer-events:none}.css-qhu6ch .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-qhu6ch .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-qhu6ch .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-qhu6ch .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-qhu6ch .MuiChip-icon{color:#616161}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-8mv9xp{padding:8px;border-radius:4px;background-color:#fff;border:1px solid;border-color:rgba(0, 0, 0, 0.12)}.css-1r97fvu{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:4px;font-family:monospace;font-size:13px}.css-kvb41a{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap}.css-qr2yel{padding:12px;border-radius:4px;background-color:#fff;border:1px solid;border-color:rgba(0, 0, 0, 0.12)}.css-1umns1k{display:flex;flex-direction:row;gap:12px;flex-wrap:wrap}</style>
```

```tsx:CustomSpacing.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 同じsx（p: 2）と同じStack（spacing={2}）を、spacingの違う3つのテーマで描く
const THEMES = [
  { label: 'spacing: 8 (default)', theme: createTheme() },
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
  { label: 'spacing: [0, 4, 12, 24]', theme: createTheme({ spacing: [0, 4, 12, 24] }) },
];

export default function CustomSpacing() {
  return (
    <Stack spacing={2}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', border: 1, borderColor: 'divider' }}>
            <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 13 }}>
              {label} / p: 2 = {theme.spacing(2)}
            </Typography>
            <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Chip label="Write report" />
              <Chip label="Review PR" />
              <Chip label="Plan sprint" />
            </Stack>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、単位が`--mui-spacing`というCSS変数になります。既定値は`8px`です。`theme.spacing()`の戻り値も、この変数を使う形に変わります。

| 呼び方 | 戻り値 |
| --- | --- |
| `spacing()`、`spacing(1)` | `'var(--mui-spacing, 8px)'` |
| `spacing(2)` | `'calc(2 * var(--mui-spacing, 8px))'` |
| `spacing(0)` | `'0px'` |
| `sx`の`mt: -1` | `'calc(-1 * var(--mui-spacing, 8px))'` |

`theme.vars.spacing`は`'var(--mui-spacing, 8px)'`という文字です。関数ではありません。`createTheme()`に数を渡したときは、`--mui-spacing`の値が`4px`のように`px`の付いた値になります。

CSSの側で`--mui-spacing`を書き換えると、その要素の中の余白がまとめて変わります。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ '--mui-spacing': '4px' }}>
  {/* この中の p: 2 は 8px になる */}
</Box>
```

## 型

`createTheme()`に渡すときの型は`SpacingOptions`、作られたテーマの`theme.spacing`の型は`Spacing`です。どちらも`@mui/system`で宣言されています。

```ts
type SpacingOptions =
  | number
  | string
  | Spacing
  | ((abs: number) => number | string)
  | ((abs: number | string) => number | string)
  | ReadonlyArray<string | number>;

type SpacingArgument = number | SpacingKey | (string & {});

interface Spacing {
  (): string;
  (value: SpacingArgument): string;
  (topBottom: SpacingArgument, rightLeft: SpacingArgument): string;
  (top: SpacingArgument, rightLeft: SpacingArgument, bottom: SpacingArgument): string;
  (top: SpacingArgument, right: SpacingArgument, bottom: SpacingArgument, left: SpacingArgument): string;
}
```
