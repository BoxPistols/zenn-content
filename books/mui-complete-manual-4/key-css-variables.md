---
title: "テーマのキー：CSSテーマ変数の設定と関数"
---

`createTheme()`に`cssVariables: true`（またはオブジェクト）を渡すと、テーマの値はCSS変数（`--mui-palette-primary-main`など）として書き出され、部品はその変数を参照して描かれます。このとき、テーマには変数の名前や書き出し方を決めるキーと、変数を扱う関数が加わります。この章では、それらのキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

この本のキーの値は、`createTheme({ cssVariables: { colorSchemeSelector: 'data-theme' }, colorSchemes: { light: true, dark: true } })`で作ったテーマから取っています。`colorSchemeSelector`の値は、この設定によるものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `cssVarPrefix` | `mui` | ライトと同じ | なし |
| `colorSchemeSelector` | `data-theme` | ライトと同じ | なし |
| `rootSelector` | `:root` | ライトと同じ | なし |
| `colorSpace` |  | ライトと同じ | なし |
| `getCssVar` | 関数 | 関数 | なし |
| `getColorSchemeSelector` | 関数 | 関数 | なし |
| `generateThemeVars` | 関数 | 関数 | なし |
| `generateStyleSheets` | 関数 | 関数 | なし |
| `generateSpacing` | 関数 | 関数 | なし |
| `shouldSkipGeneratingVar` | 関数 | 関数 | なし |
| `toRuntimeSource` | 関数 | 関数 | なし |

`toRuntimeSource`のほかは、`cssVariables`を有効にしたときだけ作られます。`cssVarPrefix`、`colorSchemeSelector`、`rootSelector`は、`createTheme()`の`cssVariables`のオブジェクトに入れて渡します。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    cssVarPrefix: 'app',
    colorSchemeSelector: 'class',
    rootSelector: ':root',
  },
  colorSchemes: { light: true, dark: true },
});
```

## 設定のキー

### `cssVarPrefix`

CSS変数の名前の先頭に付ける文字です。既定値は`mui`で、変数の名前は`--mui-palette-primary-main`のようになります。

`cssVarPrefix: 'app'`にすると`--app-palette-primary-main`に、空の文字（`''`）にすると`--palette-primary-main`になります。部品は`theme.vars`を通して変数を参照するので、接頭辞を変えても部品のスタイルはそのまま動きます。CSSの中で`var(--mui-…)`と直接書いたところは、合わせて書き換えます。

接頭辞は、入れ子の`ThemeProvider`にも関わります。外のテーマと同じ接頭辞のテーマを中の`ThemeProvider`に渡すと、中の`ThemeProvider`はCSS変数を書き出さず、外の変数をそのまま使います（`@mui/system/cssVars/createCssVarsProvider.js`）。中だけ別の色にしたいときは、接頭辞を変えます。

次の見本の下の段は、接頭辞を`task`にして`primary`の色を変えたテーマを、中の`ThemeProvider`に渡したものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-h0rpk0"><div class="MuiStack-root css-1pqda0y"><p class="MuiTypography-root MuiTypography-body2 css-16jkfjy">mui</p><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Save</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorPrimary css-7kn0bj"><span class="MuiChip-label css-14vsv3w">In progress</span></div></div><div class="MuiBox-root css-17cqtj2"><div class="MuiStack-root css-13ydxi9"><p class="MuiTypography-root MuiTypography-body2 css-16jkfjy">task</p><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-sir3fp" role="button" style="text-align: center;">Save</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorPrimary css-1m6mt22"><span class="MuiChip-label css-14vsv3w">In progress</span></div></div><code class="MuiTypography-root MuiTypography-body2 css-1m7npla">var(--task-palette-primary-main, #00695c)</code></div></div></div><style>:root{--task-spacing:8px;--task-shape-borderRadius:4px;--task-shadows-0:none;--task-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--task-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--task-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--task-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--task-palette-primary-main:#00695c;--task-palette-primary-dark:rgb(0, 73, 64);--task-palette-primary-contrastText:#fff;--task-palette-primary-mainChannel:0 105 92;--task-palette-primary-contrastTextChannel:255 255 255;--task-palette-common-black:#000;--task-palette-common-white:#fff;--task-palette-grey-300:#e0e0e0;--task-palette-grey-700:#616161;--task-palette-text-primary:rgba(0, 0, 0, 0.87);--task-palette-text-primaryChannel:0 0 0;--task-palette-background-default:#fff;--task-palette-action-hoverOpacity:0.04;--task-palette-action-selected:rgba(0, 0, 0, 0.08);--task-palette-action-disabled:rgba(0, 0, 0, 0.26);--task-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--task-palette-action-disabledOpacity:0.38;--task-palette-Chip-defaultAvatarColor:var(--task-palette-common-black, #000);--task-palette-Chip-defaultIconColor:var(--task-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--task-palette-common-black:#000;--task-palette-common-white:#fff;--task-palette-primary-main:#80cbc4;--task-palette-primary-dark:rgb(89, 142, 137);--task-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--task-palette-primary-mainChannel:128 203 196;--task-palette-primary-contrastTextChannel:0 0 0;--task-palette-grey-300:#e0e0e0;--task-palette-grey-700:#616161;--task-palette-text-primary:#fff;--task-palette-text-primaryChannel:255 255 255;--task-palette-background-default:#121212;--task-palette-action-hoverOpacity:0.08;--task-palette-action-selected:rgba(255, 255, 255, 0.16);--task-palette-action-disabled:rgba(255, 255, 255, 0.3);--task-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--task-palette-action-disabledOpacity:0.38;--task-palette-Chip-defaultAvatarColor:var(--task-palette-common-white, #fff);--task-palette-Chip-defaultIconColor:var(--task-palette-grey-300, #e0e0e0);color-scheme:dark}:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-primary-contrastTextChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-primary-contrastTextChannel:0 0 0;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.css-1pu77pb{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-sir3fp{--variant-containedColor:var(--task-palette-primary-contrastText);--variant-containedBg:var(--task-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--task-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--task-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-h0rpk0{display:flex;flex-direction:column;width:100%;max-width:520px}.css-h0rpk0>:not(style):not(style){margin:0}.css-h0rpk0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1pqda0y{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.css-16jkfjy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;width:64px}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-7kn0bj{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.css-7kn0bj.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-7kn0bj .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-7kn0bj .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-7kn0bj .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-7kn0bj .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-7kn0bj .MuiChip-avatar{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-dark)}.css-7kn0bj .MuiChip-deleteIcon{color:rgba(var(--mui-palette-primary-contrastTextChannel) / 0.7)}.css-7kn0bj .MuiChip-deleteIcon:hover,.css-7kn0bj .MuiChip-deleteIcon:active{color:var(--mui-palette-primary-contrastText)}.css-7kn0bj .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-7kn0bj .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-17cqtj2{padding:calc(2 * var(--task-spacing));border-radius:var(--task-shape-borderRadius);background-color:var(--task-palette-background-default)}.css-13ydxi9{display:flex;flex-direction:row;gap:calc(2 * var(--task-spacing));flex-wrap:wrap;align-items:center}.css-sir3fp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-sir3fp{color-adjust:exact}}.css-sir3fp:hover{text-decoration:none}.css-sir3fp.Mui-disabled{color:var(--task-palette-action-disabled)}.css-sir3fp:hover{box-shadow:var(--task-shadows-4)}@media (hover: none){.css-sir3fp:hover{box-shadow:var(--task-shadows-2)}}.css-sir3fp:active{box-shadow:var(--task-shadows-8)}.css-sir3fp.Mui-focusVisible{box-shadow:var(--task-shadows-6)}.css-sir3fp.Mui-disabled{color:var(--task-palette-action-disabled);box-shadow:var(--task-shadows-0);background-color:var(--task-palette-action-disabledBackground)}@media (hover: hover){.css-sir3fp:hover{--variant-containedBg:var(--task-palette-primary-dark);--variant-textBg:rgba(var(--task-palette-primary-mainChannel) / calc(var(--task-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--task-palette-primary-main);--variant-outlinedBg:rgba(var(--task-palette-primary-mainChannel) / calc(var(--task-palette-action-hoverOpacity)))}}.css-1m6mt22{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--task-palette-text-primary);background-color:var(--task-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--task-palette-primary-main);color:var(--task-palette-primary-contrastText)}.css-1m6mt22.Mui-disabled{opacity:var(--task-palette-action-disabledOpacity);pointer-events:none}.css-1m6mt22 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--task-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1m6mt22 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1m6mt22 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--task-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1m6mt22 .MuiChip-deleteIcon:hover{color:rgba(var(--task-palette-text-primaryChannel) / 0.4)}.css-1m6mt22 .MuiChip-avatar{color:var(--task-palette-primary-contrastText);background-color:var(--task-palette-primary-dark)}.css-1m6mt22 .MuiChip-deleteIcon{color:rgba(var(--task-palette-primary-contrastTextChannel) / 0.7)}.css-1m6mt22 .MuiChip-deleteIcon:hover,.css-1m6mt22 .MuiChip-deleteIcon:active{color:var(--task-palette-primary-contrastText)}.css-1m6mt22 .MuiChip-icon{color:var(--task-palette-Chip-defaultIconColor)}.css-1m6mt22 .MuiChip-icon{color:inherit}.css-1m7npla{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;margin-top:var(--task-spacing);font-family:monospace}</style>
```

```tsx:PrefixTheme.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 外のテーマ（接頭辞mui）の中に置くので、接頭辞を変える。
// 同じ接頭辞のままだと、中のThemeProviderはCSS変数を書き出さない
const theme = createTheme({
  cssVariables: { cssVarPrefix: 'task', colorSchemeSelector: 'data-theme' },
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: { palette: { primary: { main: '#80cbc4' } } },
  },
});

export default function PrefixTheme() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Typography variant="body2" sx={{ width: 64 }}>
          mui
        </Typography>
        <Button variant="contained">Save</Button>
        <Chip label="In progress" color="primary" />
      </Stack>
      <ThemeProvider theme={theme}>
        <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ width: 64 }}>
              task
            </Typography>
            <Button variant="contained">Save</Button>
            <Chip label="In progress" color="primary" />
          </Stack>
          <Typography variant="body2" component="code" sx={{ display: 'block', mt: 1, fontFamily: 'monospace' }}>
            {theme.vars?.palette.primary.main}
          </Typography>
        </Box>
      </ThemeProvider>
    </Stack>
  );
}
```

### `colorSchemeSelector`

ライトとダークの変数を、どのCSSセレクターに書くかを決める値です。この値で、配色の切り替え方が決まります。

| 値 | ダークの変数を書くところ | 切り替え方 |
| --- | --- | --- |
| `media` | `@media (prefers-color-scheme: dark)`の中の`:root` | OSの設定に従う。`useColorScheme()`の`setMode`は効かない |
| `class` | `.dark` | `<html>`に`dark`のクラスを付ける |
| `data` | `[data-dark]` | `<html>`に`data-dark`の属性を付ける |
| `data-theme`のように`data-`で始まる名前 | `[data-theme="dark"]` | `<html>`に`data-theme="dark"`を付ける |
| `.theme-%s`のように`%s`を含む文字 | `.theme-dark`（`%s`が配色の名前に置き換わる） | その文字のとおり |

既定値は`colorSchemes`に`light`と`dark`の両方を渡したときは`media`、配色が1つだけのときは`undefined`です。`undefined`のときは、変数はすべて`:root`に書かれます。

`class`や`data`などを選ぶと、`ThemeProvider`は今の配色に合わせて、`<html>`にクラスや属性を付けます。`useColorScheme()`の`setMode('dark')`で切り替えられるのは、この場合だけです。

`colorSchemeSelector`は、`theme.getColorSchemeSelector()`と`theme.applyStyles()`が返すセレクターにも使われます。

### `rootSelector`

配色に関わらない変数（`--mui-spacing`、`--mui-shadows-1`、`--mui-font-h1`など）と、`defaultColorScheme`の配色の変数を書くセレクターです。既定値は`:root`です。

Shadow DOMの中で部品を使うときは、`:host`にします。スタイルをShadow DOMの中に書き出すと、その中の`:root`の規則はどの要素にも当たらないためです。公式のShadow DOMの説明では、あわせて`colorSchemeSelector: 'class'`と、`ThemeProvider`の`colorSchemeNode`（クラスを付ける要素）を指定します。

```ts
const theme = createTheme({
  cssVariables: { rootSelector: ':host', colorSchemeSelector: 'class' },
});
```

### `colorSpace`

色を混ぜる計算を、CSSで行うときの色空間です。既定値は`undefined`です。

`createTheme()`の`cssVariables`に`nativeColor: true`を渡すと`oklch`になります。このとき、次のように変わります。

- `theme.alpha()`、`theme.lighten()`、`theme.darken()`が、計算した色ではなく、CSSの式を返します。たとえば`theme.lighten(color, 0.62)`は`color-mix(in oklch, <color>, #fff 62%)`になります
- 部品ごとの色（`palette.LinearProgress.primaryBg`など）が、`color-mix(in oklch, var(--mui-palette-primary-main), #fff 62%)`のような、変数を参照する式になります。CSS変数の`--mui-palette-primary-main`だけを変えても、これらの色が追って変わります
- `mainChannel`などの、赤・緑・青の値のキーは作られません

`colorSpace`は`createTheme()`に直接渡すキーとしては型に入っていません。ソースのコメントでも内部のキーとされています。使うときは`nativeColor: true`を渡します。

```js
const theme = createTheme({
  cssVariables: { nativeColor: true },
});

theme.colorSpace; // 'oklch'
```

## `vars`

テーマの値を、CSS変数の参照に置き換えた写しです。形はテーマの`palette`などと同じで、値だけが`var(--mui-…)`になっています。

```js
theme.palette.primary.main; // '#1976d2'
theme.vars.palette.primary.main; // 'var(--mui-palette-primary-main, #1976d2)'
```

`theme.vars`の下にあるのは、`spacing`、`shape`、`shadows`、`zIndex`、`font`、`palette`、`opacity`、`overlays`です。`typography`、`breakpoints`、`transitions`や`palette.mode`のように、`shouldSkipGeneratingVar`が外したキーは入りません。`zIndex`のような数も、`var(--mui-zIndex-appBar, 1100)`のような文字になります。

すべての配色の変数が1つにまとめられているので、ダークだけにあるキー（`palette.AppBar.darkBg`など）も`theme.vars`にあります。値は配色ごとに変わらず、どの配色でも同じ`var()`の文字です。今の配色の値は、CSSが変数を解決するときに決まります。そのため、スタイルの中で`theme.vars`を使うと、ライトとダークのスタイルを分けて書かなくて済みます。

```ts
import { styled } from '@mui/material/styles';

const TaskCard = styled('div')(({ theme }) => ({
  // CSSテーマ変数を使わないテーマでも動くように、varsが無ければpaletteを使う
  backgroundColor: (theme.vars || theme).palette.background.paper,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
}));
```

`createTheme()`が返すテーマの`vars`には、`var(--mui-palette-primary-main, #1976d2)`のように予備の値が付いています。`ThemeProvider`は、`generateThemeVars()`の結果で`vars`を置き換えるので、部品が受け取る`theme.vars`には予備の値が付きません（`var(--mui-palette-primary-main)`）。

次の見本は、部品の中で`useTheme()`から読んだ値と、それを使って描いた箱です。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-oqhwv2"><div class="MuiStack-root css-11ats39"><div class="MuiBox-root css-0"><div class="MuiTypography-root MuiTypography-caption css-sxa7gz">theme.vars.palette.primary.main</div><code class="MuiTypography-root MuiTypography-body2 css-1ljk5qh">var(--mui-palette-primary-main)</code></div><div class="MuiBox-root css-0"><div class="MuiTypography-root MuiTypography-caption css-sxa7gz">theme.getCssVar('palette-primary-main')</div><code class="MuiTypography-root MuiTypography-body2 css-1ljk5qh">var(--mui-palette-primary-main)</code></div><div class="MuiBox-root css-0"><div class="MuiTypography-root MuiTypography-caption css-sxa7gz">theme.getColorSchemeSelector('dark')</div><code class="MuiTypography-root MuiTypography-body2 css-1ljk5qh">[data-theme="dark"] &amp;</code></div><div class="MuiBox-root css-0"><div class="MuiTypography-root MuiTypography-caption css-sxa7gz">theme.spacing(2)</div><code class="MuiTypography-root MuiTypography-body2 css-1ljk5qh">calc(2 * var(--mui-spacing))</code></div><div class="MuiBox-root css-0"><div class="MuiTypography-root MuiTypography-caption css-sxa7gz">theme.vars.font.body2</div><code class="MuiTypography-root MuiTypography-body2 css-1ljk5qh">var(--mui-font-body2)</code></div></div><div class="MuiBox-root css-yvpfwj">Styled with theme.vars</div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-font-body2:400 0.875rem/1.43 "Roboto","Helvetica","Arial",sans-serif}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-light:#42a5f5;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-light:#e3f2fd;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oqhwv2{display:flex;flex-direction:column;width:100%;max-width:560px}.css-oqhwv2>:not(style):not(style){margin:0}.css-oqhwv2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-11ats39{display:flex;flex-direction:column}.css-11ats39>:not(style):not(style){margin:0}.css-11ats39>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-sxa7gz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-text-secondary)}.css-1ljk5qh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;font-family:monospace;overflow-wrap:anywhere}.css-yvpfwj{padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);font:var(--mui-font-body2)}[data-theme="dark"] .css-yvpfwj{outline:1px solid var(--mui-palette-primary-light)}</style>
```

```tsx:ReadVars.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme, type CssVarsTheme } from '@mui/material/styles';

export default function ReadVars() {
  const theme = useTheme<CssVarsTheme>();
  const rows = [
    ['theme.vars.palette.primary.main', theme.vars.palette.primary.main],
    ["theme.getCssVar('palette-primary-main')", theme.getCssVar('palette-primary-main')],
    ["theme.getColorSchemeSelector('dark')", theme.getColorSchemeSelector('dark')],
    ['theme.spacing(2)', theme.spacing(2)],
    ['theme.vars.font.body2', theme.vars.font.body2],
  ];
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      <Stack spacing={1}>
        {rows.map(([label, value]) => (
          <Box key={label}>
            <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
              {label}
            </Typography>
            <Typography variant="body2" component="code" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
              {value}
            </Typography>
          </Box>
        ))}
      </Stack>
      {/* 文字にしたCSS変数は、そのままスタイルの値に書ける */}
      <Box
        sx={{
          p: theme.spacing(2),
          borderRadius: 1,
          bgcolor: theme.vars.palette.primary.main,
          color: theme.vars.palette.primary.contrastText,
          font: theme.vars.font.body2,
          [theme.getColorSchemeSelector('dark')]: {
            outline: `1px solid ${theme.vars.palette.primary.light}`,
          },
        }}
      >
        Styled with theme.vars
      </Box>
    </Stack>
  );
}
```

## 関数のキー

### `getCssVar`

変数の名前の一部から、`var()`の文字を作る関数です。接頭辞は自動で付きます。

```js
theme.getCssVar('palette-primary-main');
// 'var(--mui-palette-primary-main)'

theme.getCssVar('palette-primary-main', '#000');
// 'var(--mui-palette-primary-main, #000)'

theme.getCssVar('palette-primary-main', 'palette-grey-500');
// 'var(--mui-palette-primary-main, var(--mui-palette-grey-500))'
```

2つめからの引数は予備の値です。色や大きさ（`#`、括弧、単位の付いた数、数だけ）に見える値はそのまま、それ以外は変数の名前として`var()`に包まれます。引数の型（`ThemeCssVar`）は、テーマにある変数の名前のどれかです。

### `getColorSchemeSelector`

配色の名前を受け取って、その配色のときだけ効くスタイルのキーを返す関数です。返す値は`colorSchemeSelector`で決まります。

| `colorSchemeSelector` | `getColorSchemeSelector('dark')`の値 |
| --- | --- |
| `media` | `@media (prefers-color-scheme: dark)` |
| `class` | `.dark &` |
| `data` | `[data-dark] &` |
| `data-theme` | `[data-theme="dark"] &` |
| `undefined` | `&` |

`styled`や`sx`の中で、キーとして使います。

```ts
import { styled } from '@mui/material/styles';

// getColorSchemeSelectorを型のうえで使うために、CSSテーマ変数を使うことを宣言する
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}

const TaskCard = styled('div')(({ theme }) => ({
  border: '1px solid #e0e0e0',
  [theme.getColorSchemeSelector('dark')]: {
    border: '1px solid #424242',
  },
}));
```

同じことは`theme.applyStyles('dark', { … })`でも書けます。`applyStyles()`は、中で`getColorSchemeSelector()`を呼び、`*:where([data-theme="dark"]) &`のように詳細度を上げない形に包みます。v9.6.0の型では、`getColorSchemeSelector`は`CssThemeVariables`を広げたときだけ`Theme`に入るので、型を広げない場合は`applyStyles()`を使うのが簡単です。

### `generateThemeVars`

`theme.vars`と同じ形の、予備の値の付かない変数の参照を返す関数です。`ThemeProvider`は、この結果を`theme.vars`に入れます。

```js
theme.generateThemeVars().palette.primary.main;
// 'var(--mui-palette-primary-main)'
```

### `generateStyleSheets`

CSS変数を書いた規則の配列を返す関数です。`ThemeProvider`は、この配列を`GlobalStyles`に渡して、ページに書き出します。

この本の設定（`colorSchemeSelector: 'data-theme'`、ライトとダーク）では、次の3つの規則が返ります。

```js
theme.generateStyleSheets();
// [
//   { ':root': { '--mui-spacing': '8px', '--mui-shadows-1': '…', … } },
//   { ':root, [data-theme="light"]': { colorScheme: 'light', '--mui-palette-primary-main': '#1976d2', … } },
//   { '[data-theme="dark"]': { colorScheme: 'dark', '--mui-palette-primary-main': '#90caf9', … } },
// ]
```

1つめは配色に関わらない変数、2つめは`defaultColorScheme`の配色、3つめはほかの配色です。

### `generateSpacing`

CSS変数`--mui-spacing`を使う`spacing`の関数を作る関数です。CSSテーマ変数を使うテーマでは、`theme.spacing`はこの関数で作られます。

```js
theme.spacing(2); // 'calc(2 * var(--mui-spacing, 8px))'
```

CSSテーマ変数を使わないテーマでは`theme.spacing(2)`は`'16px'`ですが、使うテーマでは`calc()`の式になります。`theme.spacing()`の値を数として計算に使っているコードは、文字が変わるので見直しが要ります。`generateSpacing`は中で`this`を使うので、`theme.generateSpacing()`のようにテーマから呼びます。

### `shouldSkipGeneratingVar`

テーマのキーを1つずつ受け取り、CSS変数を作らないキーなら`true`を返す関数です。引数の`keys`は、キーの道筋の配列（`palette.primary.main`なら`['palette', 'primary', 'main']`）です。

既定の関数（`@mui/material/styles/shouldSkipGeneratingVar.js`）は、次のキーを外します。

- `motion`、`focusVisible`、`unstable_focusVisibleInsetOverrides`
- 名前に`cssVarPrefix`、`colorSchemeSelector`、`modularCssLayers`、`rootSelector`、`typography`、`mixins`、`breakpoints`、`direction`、`transitions`を含むもの
- 名前が`sxConfig`で終わるもの
- `palette.mode`、`palette.contrastThreshold`、`palette.tonalOffset`

`createTheme()`の`cssVariables`に関数を渡すと、既定の関数と置き換わります。既定のキーも外したいときは、`@mui/material/styles`の`shouldSkipGeneratingVar`を中で呼びます。外したキーは、CSS変数にも`theme.vars`にも入りません。

```ts
import { createTheme, shouldSkipGeneratingVar } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    // 影の変数（--mui-shadows-0から24）を書き出さない
    shouldSkipGeneratingVar: (keys) => shouldSkipGeneratingVar(keys) || keys[0] === 'shadows',
  },
});

theme.vars?.shadows; // undefined
```

### `toRuntimeSource`

テーマを受け取り、そのテーマを作るJavaScriptのモジュールの文字を返す関数です。ソースのコメントでは、Pigment CSSとの連携のための関数とされています。CSSテーマ変数を使わないテーマにもあります。

関数や`unstable_`、`internal_`で始まるキーは、文字にできないので外されます。外した`breakpoints`と`transitions`の関数は、モジュールの中で作り直されます。引数を省くと空のテーマ（`const theme = {};`）の文字になるので、テーマを渡して呼びます。

```js
const source = theme.toRuntimeSource(theme);
// "import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';\n\nconst theme = { … };\n…"
```

## `font`

`typography`の各バリアントを、CSSの`font`のまとめ書き（太さ、大きさ/行の高さ、書体）にした文字です。CSS変数は`--mui-font-<バリアント>`です。`cssVariables`を有効にしたときだけ作られます。

文字は`[fontStyle] [fontVariant] fontWeight [fontStretch] fontSize/lineHeight fontFamily`の順に、値のあるものを並べて作ります（`@mui/system/cssVars/prepareTypographyVars.js`）。`font`のまとめ書きに入らない`letterSpacing`と`textTransform`は含まれません。たとえば`font.button`には大文字にする指定（`textTransform: 'uppercase'`）が入らないので、`--mui-font-button`だけを当てた文字は大文字になりません。

v9.6.0の部品は、この変数を使っていません。自分のスタイルで`typography`と同じ大きさと太さを使いたいときに、`font: theme.vars.font.body2`や`font: 'var(--mui-font-body2)'`と書きます。

```html-embed
<div class="tk"><div class="t"><span class="meta">h1　6rem / 太さ 300 / 行の高さ 1.167 / 字間 -0.01562em</span><span class="s" style="font-size:6rem;font-weight:300;line-height:1.167;letter-spacing:-0.01562em">Heading h1 見出し</span></div><div class="t"><span class="meta">h2　3.75rem / 太さ 300 / 行の高さ 1.2 / 字間 -0.00833em</span><span class="s" style="font-size:3.75rem;font-weight:300;line-height:1.2;letter-spacing:-0.00833em">Heading h2 見出し</span></div><div class="t"><span class="meta">h3　3rem / 太さ 400 / 行の高さ 1.167 / 字間 0em</span><span class="s" style="font-size:3rem;font-weight:400;line-height:1.167;letter-spacing:0em">Heading h3 見出し</span></div><div class="t"><span class="meta">h4　2.125rem / 太さ 400 / 行の高さ 1.235 / 字間 0.00735em</span><span class="s" style="font-size:2.125rem;font-weight:400;line-height:1.235;letter-spacing:0.00735em">Heading h4 見出し</span></div><div class="t"><span class="meta">h5　1.5rem / 太さ 400 / 行の高さ 1.334 / 字間 0em</span><span class="s" style="font-size:1.5rem;font-weight:400;line-height:1.334;letter-spacing:0em">Heading h5 見出し</span></div><div class="t"><span class="meta">h6　1.25rem / 太さ 500 / 行の高さ 1.6 / 字間 0.0075em</span><span class="s" style="font-size:1.25rem;font-weight:500;line-height:1.6;letter-spacing:0.0075em">Heading h6 見出し</span></div><div class="t"><span class="meta">subtitle1　1rem / 太さ 400 / 行の高さ 1.75 / 字間 0.00938em</span><span class="s" style="font-size:1rem;font-weight:400;line-height:1.75;letter-spacing:0.00938em">Heading subtitle1 見出し</span></div><div class="t"><span class="meta">subtitle2　0.875rem / 太さ 500 / 行の高さ 1.57 / 字間 0.00714em</span><span class="s" style="font-size:0.875rem;font-weight:500;line-height:1.57;letter-spacing:0.00714em">Heading subtitle2 見出し</span></div><div class="t"><span class="meta">body1　1rem / 太さ 400 / 行の高さ 1.5 / 字間 0.00938em</span><span class="s" style="font-size:1rem;font-weight:400;line-height:1.5;letter-spacing:0.00938em">Heading body1 見出し</span></div><div class="t"><span class="meta">body2　0.875rem / 太さ 400 / 行の高さ 1.43 / 字間 0.01071em</span><span class="s" style="font-size:0.875rem;font-weight:400;line-height:1.43;letter-spacing:0.01071em">Heading body2 見出し</span></div><div class="t"><span class="meta">button　0.875rem / 太さ 500 / 行の高さ 1.75 / 字間 0.02857em</span><span class="s" style="font-size:0.875rem;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase">Heading button 見出し</span></div><div class="t"><span class="meta">caption　0.75rem / 太さ 400 / 行の高さ 1.66 / 字間 0.03333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:1.66;letter-spacing:0.03333em">Heading caption 見出し</span></div><div class="t"><span class="meta">overline　0.75rem / 太さ 400 / 行の高さ 2.66 / 字間 0.08333em</span><span class="s" style="font-size:0.75rem;font-weight:400;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase">Heading overline 見出し</span></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .t{padding:12px 0;border-bottom:1px solid #d5dae1;overflow:hidden}[data-theme="dark"] .tk .t{border-color:#3a414b}.tk .t:last-child{border-bottom:0}.tk .meta{display:block;font-size:12px;margin-bottom:4px;opacity:.82}.tk .s{display:block;font-family:Roboto,Helvetica,Arial,sans-serif;overflow-wrap:anywhere}</style>
```

次の見本の左は`font: var(--mui-font-<バリアント>)`を当てた文字、右は同じバリアントのTypographyです。`button`と`overline`は、`textTransform`と`letterSpacing`が入らないぶん、左右で見た目が違います。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-oqhwv2"><div class="MuiStack-root css-2i62a5"><div class="MuiBox-root css-1q5192s">Review tasks</div><h5 class="MuiTypography-root MuiTypography-h5 css-18e6oxe">Review tasks</h5></div><div class="MuiStack-root css-2i62a5"><div class="MuiBox-root css-h38ud4">Review tasks</div><h6 class="MuiTypography-root MuiTypography-subtitle1 css-nrv2od">Review tasks</h6></div><div class="MuiStack-root css-2i62a5"><div class="MuiBox-root css-ude3ru">Review tasks</div><p class="MuiTypography-root MuiTypography-body2 css-qtenm3">Review tasks</p></div><div class="MuiStack-root css-2i62a5"><div class="MuiBox-root css-1mvcynm">Review tasks</div><span class="MuiTypography-root MuiTypography-button css-12ueqtt">Review tasks</span></div><div class="MuiStack-root css-2i62a5"><div class="MuiBox-root css-1p6fsi7">Review tasks</div><span class="MuiTypography-root MuiTypography-overline css-tghuni">Review tasks</span></div></div></div><style>:root{--mui-spacing:8px;--mui-font-h5:400 1.5rem/1.334 "Roboto","Helvetica","Arial",sans-serif;--mui-font-subtitle1:400 1rem/1.75 "Roboto","Helvetica","Arial",sans-serif;--mui-font-body2:400 0.875rem/1.43 "Roboto","Helvetica","Arial",sans-serif;--mui-font-button:500 0.875rem/1.75 "Roboto","Helvetica","Arial",sans-serif;--mui-font-overline:400 0.75rem/2.66 "Roboto","Helvetica","Arial",sans-serif}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oqhwv2{display:flex;flex-direction:column;width:100%;max-width:560px}.css-oqhwv2>:not(style):not(style){margin:0}.css-oqhwv2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-2i62a5{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:baseline}.css-1q5192s{font:var(--mui-font-h5);min-width:200px}.css-18e6oxe{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.5rem;line-height:1.334;letter-spacing:0em;min-width:200px}.css-h38ud4{font:var(--mui-font-subtitle1);min-width:200px}.css-nrv2od{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.75;letter-spacing:0.00938em;min-width:200px}.css-ude3ru{font:var(--mui-font-body2);min-width:200px}.css-qtenm3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;min-width:200px}.css-1mvcynm{font:var(--mui-font-button);min-width:200px}.css-12ueqtt{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:200px}.css-1p6fsi7{font:var(--mui-font-overline);min-width:200px}.css-tghuni{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;min-width:200px}</style>
```

```tsx:FontVars.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const VARIANTS = ['h5', 'subtitle1', 'body2', 'button', 'overline'] as const;

export default function FontVars() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {VARIANTS.map((variant) => (
        <Stack key={variant} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'baseline' }}>
          {/* fontのまとめ書きの変数。太さ・大きさ・行の高さ・書体だけが入る */}
          <Box sx={{ font: `var(--mui-font-${variant})`, minWidth: 200 }}>Review tasks</Box>
          {/* 比べるためのTypography。letterSpacingとtextTransformも当たる */}
          <Typography variant={variant} sx={{ minWidth: 200 }}>
            Review tasks
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
```

### `font.h1`

`typography.h1`のまとめ書きです。既定値は`300 6rem/1.167 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-h1`です。`typography.h1`の字間（`-0.01562em`）は入りません。

### `font.h2`

`typography.h2`のまとめ書きです。既定値は`300 3.75rem/1.2 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-h2`です。

### `font.h3`

`typography.h3`のまとめ書きです。既定値は`400 3rem/1.167 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-h3`です。

### `font.h4`

`typography.h4`のまとめ書きです。既定値は`400 2.125rem/1.235 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-h4`です。

### `font.h5`

`typography.h5`のまとめ書きです。既定値は`400 1.5rem/1.334 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-h5`です。

### `font.h6`

`typography.h6`のまとめ書きです。既定値は`500 1.25rem/1.6 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-h6`です。

### `font.subtitle1`

`typography.subtitle1`のまとめ書きです。既定値は`400 1rem/1.75 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-subtitle1`です。

### `font.subtitle2`

`typography.subtitle2`のまとめ書きです。既定値は`500 0.875rem/1.57 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-subtitle2`です。

### `font.body1`

`typography.body1`のまとめ書きです。既定値は`400 1rem/1.5 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-body1`です。

### `font.body2`

`typography.body2`のまとめ書きです。既定値は`400 0.875rem/1.43 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-body2`です。

### `font.button`

`typography.button`のまとめ書きです。既定値は`500 0.875rem/1.75 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-button`です。大文字にする指定と字間は入りません。

### `font.caption`

`typography.caption`のまとめ書きです。既定値は`400 0.75rem/1.66 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-caption`です。

### `font.overline`

`typography.overline`のまとめ書きです。既定値は`400 0.75rem/2.66 "Roboto", "Helvetica", "Arial", sans-serif`、CSS変数は`--mui-font-overline`です。大文字にする指定と字間は入りません。

### `font.inherit`

`typography.inherit`のまとめ書きです。既定値は`inherit inherit/inherit inherit`、CSS変数は`--mui-font-inherit`です。`typography.inherit`は太さ・大きさ・行の高さ・書体のどれも`inherit`なので、それを並べた文字になります。CSSの`font`のまとめ書きでは、`inherit`は単独でしか書けないため、この変数を`font`に当てても無効になります。

`font`の値は`typography`から作られます。`typography`を変えると、`font`も合わせて変わります。

## 型

`cssVariables`に渡すオブジェクトの型です。

```ts
interface CssVarsThemeOptions {
  colorSchemeSelector?: 'media' | 'class' | 'data' | string;
  cssVarPrefix?: string; // 既定値は'mui'
  disableCssColorScheme?: boolean;
  nativeColor?: boolean;
  rootSelector?: string; // 既定値は':root'
  shouldSkipGeneratingVar?: (keys: string[], value: string | number) => boolean;
  defaultColorScheme?: SupportedColorScheme;
  // …
}
```

`createTheme()`の`cssVariables`には、このうち`colorSchemeSelector`、`rootSelector`、`disableCssColorScheme`、`cssVarPrefix`、`shouldSkipGeneratingVar`、`nativeColor`を渡せます。`defaultColorScheme`は`createTheme()`の直下に渡します。

テーマに加わるキーの型は`CssVarsTheme`にあります。

```ts
interface CssVarsTheme {
  rootSelector: string;
  colorSchemeSelector: 'media' | 'class' | 'data' | string;
  cssVarPrefix: string;
  vars: ThemeVars;
  getCssVar: (field: ThemeCssVar, ...vars: ThemeCssVar[]) => string;
  getColorSchemeSelector: (colorScheme: SupportedColorScheme) => string;
  generateThemeVars: () => ThemeVars;
  generateStyleSheets: () => Array<Record<string, any>>;
  generateSpacing: () => Theme['spacing'];
  shouldSkipGeneratingVar: (keys: string[], value: string | number) => boolean;
  // …
}

interface ThemeVars {
  font: ExtractTypographyTokens<TypographyVariants>;
  // paletteからmode、contrastThreshold、tonalOffsetなどを除いたもの。actionの濃さ（hoverOpacityなど）は文字になる
  palette: Omit<ColorSystem['palette'], 'colorScheme' | 'mode' | 'contrastThreshold' | 'tonalOffset' | 'getContrastText' | 'augmentColor' | 'action'> & {
    action: Omit<ColorSystem['palette']['action'], ActionOpacityKey> & { [K in ActionOpacityKey]: string };
  };
  opacity: { [K in keyof Opacity]: string };
  overlays: Overlays;
  shadows: Shadows;
  shape: Shape;
  spacing: string;
  zIndex: { [K in keyof ZIndex]: string };
}
```

`Theme`の型には、`CssThemeVariables`を広げたときだけ、これらのキーが入ります。広げないときは、`theme.vars`だけが省ける形（`theme.vars?.palette`）で入ります。

```ts
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}
```

`colorSpace`、`font`、`toRuntimeSource`は、v9.6.0の`Theme`と`CssVarsTheme`の型に入っていません。部品の中で`useTheme<CssVarsTheme>()`のように型を指定すると、`getCssVar`などを型のうえで使えます。
