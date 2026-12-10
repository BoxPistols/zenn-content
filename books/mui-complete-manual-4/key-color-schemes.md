---
title: "テーマのキー：colorSchemes・opacity・overlays"
---

CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）は、ライトとダークのように、複数の配色を1つのテーマに持てます。配色ごとの値を入れておくのが`colorSchemes`で、配色によって変わる値は`palette`、`opacity`、`overlays`の3つです。この章では、`colorSchemes`と、`opacity`、`overlays`、`defaultColorScheme`を説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

この本のキーの値は、`createTheme({ cssVariables: { colorSchemeSelector: 'data-theme' }, colorSchemes: { light: true, dark: true } })`で作ったテーマから取っています。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `colorSchemes` | `light`と`dark`の2つの配色 | ライトと同じ | なし |
| `opacity.inputPlaceholder` | `0.42` | `0.5` | `--mui-opacity-inputPlaceholder` |
| `opacity.inputUnderline` | `0.42` | `0.7` | `--mui-opacity-inputUnderline` |
| `opacity.switchTrack` | `0.38` | `0.3` | `--mui-opacity-switchTrack` |
| `opacity.switchTrackDisabled` | `0.12` | `0.2` | `--mui-opacity-switchTrackDisabled` |
| `overlays` | `[]` | 25個のグラデーション | `--mui-overlays-0`から`--mui-overlays-24` |
| `defaultColorScheme` | `light` | ライトと同じ | なし |

どのキーも、`cssVariables`を有効にしたときだけ作られます（`colorSchemes`と`defaultColorScheme`は、`cssVariables`を付けずに`colorSchemes`を渡したときも作られます）。ダークの値は、`colorSchemes.dark`の下の同じ名前のキーの値です。

## `colorSchemes`

配色の名前（`light`、`dark`）ごとに、その配色の`palette`、`opacity`、`overlays`を入れたオブジェクトです。

```js
theme.colorSchemes.light; // { palette, opacity, overlays }
theme.colorSchemes.dark; // { palette, opacity, overlays }
```

`createTheme()`には、作りたい配色を`colorSchemes`で渡します。`true`を渡すと、その配色の既定の値で作られます。オブジェクトを渡すと、その中の値が既定の値に重なります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { primary: { main: '#00695c' } } },
    dark: true,
  },
});
```

`colorSchemes`を渡さず、`palette`も渡さないときは、`{ light: true }`として扱われ、ライトだけのテーマになります。`palette`を渡したときは、その`palette`が`defaultColorScheme`の配色になります。

`colorSchemes`の`palette`は、配色ごとに`createPalette()`で作り直されます。そのため、`palette.primary.light`や部品ごとの色（`palette.Alert.errorColor`など）は、配色ごとに、その配色の`mode`に合わせて計算されます。

### 中身は`palette`・`opacity`・`overlays`の写し

`colorSchemes.light`と`colorSchemes.dark`の下のキーは、テーマの`palette`、`opacity`、`overlays`と同じ形です。`createTheme()`は最後に、`defaultColorScheme`の配色の中身を、テーマの直下にそのまま置きます。既定の`defaultColorScheme`は`light`なので、次の関係になります。

- `theme.palette`は`theme.colorSchemes.light.palette`と同じオブジェクトです。`theme.opacity`と`theme.overlays`も同じです
- `theme.colorSchemes.dark`の下のキーの値は、ほかの章の表の「既定値（ダーク）」の列の値です。たとえば`colorSchemes.dark.palette.primary.main`は`#90caf9`です

キーの意味は、`palette`の各キーの章と、この章の`opacity`と`overlays`の説明を見てください。ここでは、写しにならないキーだけを説明します。

次の見本は、`theme.colorSchemes`の`light`と`dark`から、`palette.mode`と`palette.primary.main`を読んで描いたものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-h0rpk0"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">defaultColorScheme: <code>light</code></p><div class="MuiStack-root css-kb1ajn"><div class="MuiBox-root css-wfxi53"><h6 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">colorSchemes.light</h6><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">palette.mode: light</p><div class="MuiStack-root css-1edba58"><div class="MuiBox-root css-1j64lho"></div><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">primary.main #1976d2</p></div></div><div class="MuiBox-root css-1i3w088"><h6 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">colorSchemes.dark</h6><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">palette.mode: dark</p><div class="MuiStack-root css-1edba58"><div class="MuiBox-root css-1nn156k"></div><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">primary.main #90caf9</p></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-h0rpk0{display:flex;flex-direction:column;width:100%;max-width:520px}.css-h0rpk0>:not(style):not(style){margin:0}.css-h0rpk0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-wfxi53{flex:1 1 200px;padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);border:1px solid;border-color:rgba(0, 0, 0, 0.12);background-color:#fff;color:rgba(0, 0, 0, 0.87)}.css-h6d1vb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.css-1edba58{display:flex;flex-direction:row;align-items:center;margin-top:var(--mui-spacing)}.css-1edba58>:not(style):not(style){margin:0}.css-1edba58>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-1j64lho{width:24px;height:24px;border-radius:calc(0.5 * var(--mui-shape-borderRadius));background-color:#1976d2}.css-1i3w088{flex:1 1 200px;padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);border:1px solid;border-color:rgba(255, 255, 255, 0.12);background-color:#121212;color:#fff}.css-1nn156k{width:24px;height:24px;border-radius:calc(0.5 * var(--mui-shape-borderRadius));background-color:#90caf9}</style>
```

```tsx:SchemeValues.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme, type CssVarsTheme } from '@mui/material/styles';

const SCHEMES = ['light', 'dark'] as const;

export default function SchemeValues() {
  // CSSテーマ変数を有効にしたテーマ。colorSchemesの型はCssVarsThemeにある
  const theme = useTheme<CssVarsTheme>();
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      <Typography variant="body2">
        defaultColorScheme: <code>{theme.defaultColorScheme}</code>
      </Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {SCHEMES.map((scheme) => {
          const palette = theme.colorSchemes[scheme]?.palette;
          if (!palette) return null;
          return (
            // 見本の地と文字は、その配色の値をそのまま使う（読んでいる画面の配色に関係なく同じに見える）
            <Box
              key={scheme}
              sx={{
                flex: '1 1 200px',
                p: 2,
                borderRadius: 1,
                border: 1,
                borderColor: palette.divider,
                bgcolor: palette.background.default,
                color: palette.text.primary,
              }}
            >
              <Typography variant="subtitle2">colorSchemes.{scheme}</Typography>
              <Typography variant="body2">palette.mode: {palette.mode}</Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
                <Box sx={{ width: 24, height: 24, borderRadius: 0.5, bgcolor: palette.primary.main }} />
                <Typography variant="body2">primary.main {palette.primary.main}</Typography>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Stack>
  );
}
```

:::message
CSSテーマ変数を使うテーマでは、画面をダークに切り替えても、`ThemeProvider`はテーマを作り直しません（`forceThemeRerender`を付けた場合を除く）。部品の`sx`や`styled`で受け取る`theme.palette`は、`defaultColorScheme`の配色（既定ではライト）の値のままです。`theme.palette.mode === 'dark'`で分けるスタイルはダークで働かないので、`theme.applyStyles('dark', { … })`か`theme.vars`を使います。
:::

### `colorSchemes.light.palette.mode`

ライトの配色の`palette.mode`で、値は`light`です。`colorSchemes.dark.palette.mode`は`dark`です。

`mode`はその配色の`palette`を作るときに、どちらの既定の色（`text`、`background`、`action`など）を使うかと、部品ごとの色をどちらの計算で作るかを決めます。CSS変数にはなりません（`shouldSkipGeneratingVar`が`palette.mode`を外します）。代わりに、配色ごとのCSSの規則にCSSの`color-scheme`（`color-scheme: dark`など）が入ります。`cssVariables`の`disableCssColorScheme`を`true`にすると、`color-scheme`は入りません。

### `colorSchemes.dark.palette.mode`

ダークの配色の`palette.mode`で、値は`dark`です。決めることは`colorSchemes.light.palette.mode`と同じです。

### `colorSchemes.dark.palette.text.icon`

ダークの配色だけにあるキーで、値は`rgba(255, 255, 255, 0.5)`です。ダークの既定の色（`@mui/material/styles/createPalette.js`）に入っていて、ライトの既定の色には無いので、ライトの配色にはありません。CSS変数`--mui-palette-text-icon`は、ダークの配色の規則にだけ書き出されます。v9.6.0の部品のソースに、このキーを読むところはありません。型（`TypeText`）にも入っていません。

### `colorSchemes.dark.palette.AppBar.darkBg`

ダークの配色だけにあるキーで、値は`var(--mui-palette-background-paper, #121212)`です。CSS変数は`--mui-palette-AppBar-darkBg`です。

AppBarの`enableColorOnDark`が`false`（既定値）のとき、ダークではAppBarの地がこの色になります。`color="primary"`などの指定より優先されるので、ダークのAppBarは既定では`palette.background.paper`の暗い地になります。`enableColorOnDark`を付けると使われず、`color`の色で描かれます。`color="inherit"`と`color="transparent"`のAppBarでも使われません。

ライトの配色にはこの変数が無いので、ライトではAppBarの`color`の色がそのまま出ます。

### `colorSchemes.dark.palette.AppBar.darkColor`

ダークの配色だけにあるキーで、値は`var(--mui-palette-text-primary, #fff)`です。CSS変数は`--mui-palette-AppBar-darkColor`です。`darkBg`と同じ条件で、ダークのAppBarの文字の色になります。

:::message
`defaultColorScheme`を`dark`にすると、`--mui-palette-AppBar-darkBg`、`--mui-palette-AppBar-darkColor`と、`--mui-overlays-0`から`--mui-overlays-24`までの変数は、`:root`の規則には書かれず、ダークの規則（`[data-theme="dark"]`など）にだけ書かれます（`@mui/material/styles/excludeVariablesFromRoot.js`）。ライトの配色はこれらの変数を持たないので、`:root`に書くと、ライトの範囲にも値が受け継がれてしまうためです。
:::

### `colorSchemes.light.overlays`

ライトの配色の`overlays`で、既定値は空の配列（`[]`）です。ライトのPaperには、重ねる色がありません。

### `colorSchemes.dark.overlays`

ダークの配色の`overlays`で、既定値は25個の値の配列です。0番目が`none`、1番目からは`linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051))`のように、白をごく薄く重ねるグラデーションです。番号が大きいほど白が濃くなり、24番目は`0.165`です。意味は下の`overlays`の説明を見てください。

## `opacity`

部品の一部を半透明にするときの濃さです。CSSテーマ変数を使うテーマだけが持つキーで、配色ごとに値が違います。部品はCSS変数（`--mui-opacity-switchTrack`など）として読みます。

| キー | ライト | ダーク | CSS変数 |
| --- | --- | --- | --- |
| `opacity.inputPlaceholder` | `0.42` | `0.5` | `--mui-opacity-inputPlaceholder` |
| `opacity.inputUnderline` | `0.42` | `0.7` | `--mui-opacity-inputUnderline` |
| `opacity.switchTrack` | `0.38` | `0.3` | `--mui-opacity-switchTrack` |
| `opacity.switchTrackDisabled` | `0.12` | `0.2` | `--mui-opacity-switchTrackDisabled` |

CSSテーマ変数を使わないテーマでは、部品は同じ値をスタイルの中に直接書いています。

次の見本の左は既定の値、右は囲んだ要素で4つの変数を上書きしたものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-g1zsr4"><div class="MuiStack-root css-wyo14x"><div class="MuiStack-root css-u9jyy2"><h6 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">Default</h6><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl css-180jeg1"><span aria-invalid="false" aria-label="Default new task" id="_r_1_" class="MuiInputBase-input MuiInput-input css-1t28bpd" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">Add a task</span></span></div></div><div class="MuiStack-root css-1rs5ghr"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" aria-label="Default off" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled Mui-disabled css-1kb1mni"><input disabled="" role="switch" aria-label="Default off and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled Mui-checked Mui-disabled css-1kb1mni"><input disabled="" role="switch" aria-label="Default on and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span></div></div></div><div class="MuiStack-root css-rlkm87"><div class="MuiStack-root css-u9jyy2"><h6 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">Stronger</h6><div class="MuiFormControl-root MuiTextField-root css-1pv2xcc"><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl css-180jeg1"><span aria-invalid="false" aria-label="Stronger new task" id="_r_2_" class="MuiInputBase-input MuiInput-input css-1t28bpd" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.7;">Add a task</span></span></div></div><div class="MuiStack-root css-1rs5ghr"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" aria-label="Stronger off" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled Mui-disabled css-1kb1mni"><input disabled="" role="switch" aria-label="Stronger off and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled Mui-checked Mui-disabled css-1kb1mni"><input disabled="" role="switch" aria-label="Stronger on and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.css-rlkm87{--mui-opacity-inputPlaceholder:0.7;--mui-opacity-inputUnderline:0.9;--mui-opacity-switchTrack:0.6;--mui-opacity-switchTrackDisabled:0.3;display:flex;flex-direction:column;flex:1 1 220px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-g1zsr4{display:flex;flex-direction:row;gap:calc(4 * var(--mui-spacing));flex-wrap:wrap;width:100%}.css-wyo14x{display:flex;flex-direction:column;flex:1 1 220px}.css-u9jyy2{display:flex;flex-direction:column}.css-u9jyy2>:not(style):not(style){margin:0}.css-u9jyy2>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.css-h6d1vb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.css-1pv2xcc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-180jeg1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative}.css-180jeg1.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}label+.css-180jeg1,.MuiInputLabel-root+.css-180jeg1{margin-top:16px}.css-180jeg1::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0);transition:transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;pointer-events:none}.css-180jeg1.Mui-focused:after{transform:scaleX(1) translateX(0)}.css-180jeg1.Mui-error::before,.css-180jeg1.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.css-180jeg1::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0;transition:border-bottom-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;pointer-events:none}.css-180jeg1:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:2px solid var(--mui-palette-text-primary)}@media (hover: none){.css-180jeg1:hover:not(.Mui-disabled, .Mui-error):before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)))}}.css-180jeg1.Mui-disabled:before{border-bottom-style:dotted}.css-180jeg1::after{border-bottom:2px solid var(--mui-palette-primary-main)}.css-1t28bpd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1t28bpd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1t28bpd:focus{outline:0}.css-1t28bpd:invalid{box-shadow:none}.css-1t28bpd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1t28bpd:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1t28bpd.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1t28bpd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1rs5ghr{display:flex;flex-direction:row}.css-1rs5ghr>:not(style):not(style){margin:0}.css-1rs5ghr>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:OpacityTokens.tsx
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2">{title}</Typography>
      {/* プレースホルダーの濃さがopacity.inputPlaceholder、下線の濃さがopacity.inputUnderline */}
      <TextField
        variant="standard"
        placeholder="Add a task"
        slotProps={{ htmlInput: { 'aria-label': `${title} new task` } }}
      />
      {/* 溝の濃さがopacity.switchTrack、無効のときがopacity.switchTrackDisabled */}
      <Stack direction="row" spacing={1}>
        <Switch slotProps={{ input: { 'aria-label': `${title} off` } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': `${title} off and disabled` } }} />
        <Switch disabled defaultChecked slotProps={{ input: { 'aria-label': `${title} on and disabled` } }} />
      </Stack>
    </Stack>
  );
}

export default function OpacityTokens() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack sx={{ flex: '1 1 220px' }}>
        <Sample title="Default" />
      </Stack>
      {/* opacityの値もCSS変数なので、囲んだ要素で上書きできる */}
      <Stack
        sx={{
          flex: '1 1 220px',
          '--mui-opacity-inputPlaceholder': '0.7',
          '--mui-opacity-inputUnderline': '0.9',
          '--mui-opacity-switchTrack': '0.6',
          '--mui-opacity-switchTrackDisabled': '0.3',
        }}
      >
        <Sample title="Stronger" />
      </Stack>
    </Stack>
  );
}
```

### `opacity.inputPlaceholder`

入力欄のプレースホルダーの濃さです。TextFieldのどの`variant`でも使われます（InputBaseの`::placeholder`の`opacity`）。既定値は、ライトが`0.42`、ダークが`0.5`です。

ラベルが入力欄の中に重なっている（縮んでいない）ときは、プレースホルダーは隠れ、フォーカスしたときにこの濃さで出ます。

### `opacity.inputUnderline`

`variant="standard"`と`variant="filled"`の入力欄の、下線の濃さです。下線は`palette.common.onBackground`（ライトは黒、ダークは白）をこの濃さにした色の、1pxの線です。既定値は、ライトが`0.42`、ダークが`0.7`です。ポインターを乗せたときの2pxの線と、フォーカスしたときの線は、この値を使いません。

### `opacity.switchTrack`

Switchの溝（track）の濃さです。既定値は、ライトが`0.38`、ダークが`0.3`です。選んでいないときの溝は、`palette.common.onBackground`をこの濃さで描きます。

既定では、溝の`opacity`にこの値を入れます。テーマの`focusVisible`を有効にしたときは、`opacity`を使わず、溝の色にこの濃さを掛けます。

### `opacity.switchTrackDisabled`

無効にしたSwitchの溝の濃さです。既定値は、ライトが`0.12`、ダークが`0.2`です。選んだ状態で無効にしたときも、この濃さです。

### 変え方

`colorSchemes`の配色ごとに、`opacity`を渡します。渡したキーだけが置き換わります。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { opacity: { inputPlaceholder: 0.6, switchTrack: 0.5 } },
    dark: { opacity: { inputPlaceholder: 0.7 } },
  },
});
```

## `overlays`

Paperに重ねる色の配列です。番号はPaperの`elevation`（0から24）です。CSSテーマ変数を使うテーマだけが持つキーで、既定値は、ライトが空の配列、ダークが25個のグラデーションです（上の`colorSchemes.dark.overlays`）。CSS変数は`--mui-overlays-0`から`--mui-overlays-24`です。

Paperは、`variant="elevation"`（既定値）のとき、`theme.vars.overlays[elevation]`をCSS変数`--Paper-overlay`に入れ、`background-image`に使います。ダークでは、`elevation`が高いPaperほど白が多く重なり、明るく見えます。Paperを土台にした部品（Card、AppBar、Menuの面、Dialogの面など）も同じです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4jsjrf"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 css-jk93ru" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">elevation 0</p></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-jk93ru" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">elevation 1</p></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation4 css-jk93ru" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">elevation 4</p></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation8 css-jk93ru" style="--Paper-shadow: var(--mui-shadows-8); --Paper-overlay: var(--mui-overlays-8);"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">elevation 8</p></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation16 css-jk93ru" style="--Paper-shadow: var(--mui-shadows-16); --Paper-overlay: var(--mui-overlays-16);"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">elevation 16</p></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation24 css-jk93ru" style="--Paper-shadow: var(--mui-shadows-24); --Paper-overlay: var(--mui-overlays-24);"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">elevation 24</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);--mui-shadows-16:0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12);--mui-shadows-24:0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-0:none;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092), rgba(255 255 255 / 0.092));--mui-overlays-8:linear-gradient(rgba(255 255 255 / 0.119), rgba(255 255 255 / 0.119));--mui-overlays-16:linear-gradient(rgba(255 255 255 / 0.147), rgba(255 255 255 / 0.147));--mui-overlays-24:linear-gradient(rgba(255 255 255 / 0.165), rgba(255 255 255 / 0.165));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4jsjrf{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;padding:var(--mui-spacing)}.css-jk93ru{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:120px;padding:calc(2 * var(--mui-spacing))}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}</style>
```

```tsx:Overlays.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const ELEVATIONS = [0, 1, 4, 8, 16, 24];

export default function Overlays() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', p: 1 }}>
      {/* ダークではoverlays[elevation]が地に重なり、高いPaperほど明るくなる */}
      {ELEVATIONS.map((elevation) => (
        <Paper key={elevation} elevation={elevation} sx={{ width: 120, p: 2 }}>
          <Typography variant="body2">elevation {elevation}</Typography>
        </Paper>
      ))}
    </Stack>
  );
}
```

ライトの見本では、どの`elevation`でも地は白で、影だけが変わります。ダークの見本では、地の明るさも変わります。

グラデーションの濃さは、`elevation`から次の式で計算されます（`@mui/material/styles/getOverlayAlpha.js`）。`elevation`が1以上なら`4.5 × ln(elevation + 1) + 2`（`ln`は自然対数）を100で割り、小数第3位で丸めた値です。

### 変え方

配列を丸ごと渡します。型（`Overlays`）は、25個の要素の組です。

```ts
import { createTheme, type Overlays } from '@mui/material/styles';

// ダークでもPaperに色を重ねない
const noOverlays = Array.from({ length: 25 }, () => 'none') as Overlays;

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: true,
    dark: { overlays: noOverlays },
  },
});
```

ライトの配色に`overlays`を渡すと、ライトのPaperにもその色が重なります。

## `defaultColorScheme`

既定の配色の名前です。既定値は`light`です。

`createTheme()`は、この配色の`palette`、`opacity`、`overlays`をテーマの直下に置きます。CSSの規則では、この配色の変数が`:root`（`rootSelector`）にも書かれ、配色を示す属性やクラスが無い要素にも効きます。ほかの配色の変数は、その配色のセレクター（`[data-theme="dark"]`など）にだけ書かれます。

次のように決まります。

- `defaultColorScheme`を渡したときは、その値です
- 渡さず、`palette.mode`を渡したときは、その値です。`createTheme({ cssVariables: true, palette: { mode: 'dark' } })`は、ダークだけのテーマになります
- どちらも渡さないときは`light`です

```ts
const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: { light: true, dark: true },
  defaultColorScheme: 'dark',
});

theme.palette.mode; // 'dark'
```

`defaultColorScheme`に渡した配色が`colorSchemes`に無いときは、`light`と`dark`ならその既定の値で作られます。

## CSSテーマ変数を使わないテーマの`colorSchemes`

`cssVariables`を付けずに`colorSchemes`を渡すと、テーマは`colorSchemes`と`defaultColorScheme`を持ちますが、中身は`palette`だけで、`opacity`と`overlays`はありません。部品ごとの色（`palette.Alert`など）も作られません。CSS変数も作られないので、配色の切り替えはテーマを作り直して行います。

## 型

```ts
interface ColorSystem {
  palette: Palette & CssVarsPalette;
  opacity: Opacity;
  overlays: Overlays;
}

interface Opacity {
  inputPlaceholder: number;
  inputUnderline: number;
  switchTrackDisabled: number;
  switchTrack: number;
}

// string | undefinedを25個並べた組（elevationの0から24）
type Overlays = [string | undefined, string | undefined, string | undefined, /* … */];

interface CssVarsTheme extends ColorSystem {
  colorSchemes: Partial<Record<SupportedColorScheme, ColorSystem>>;
  defaultColorScheme: SupportedColorScheme;
  // …
}
```

`createTheme()`の`colorSchemes`に渡す型は`ColorSystemOptions`で、`palette`、`opacity`、`overlays`のどれも省けます。`opacity`は`Partial<Opacity>`なので、キーを1つだけ渡せます。

`theme.colorSchemes`や`theme.opacity`を型のうえで読むには、`CssThemeVariables`を広げて、CSSテーマ変数を使うことを宣言します。

```ts
declare module '@mui/material/styles' {
  interface CssThemeVariables {
    enabled: true;
  }
}
```
