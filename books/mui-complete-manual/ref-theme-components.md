---
title: "カスタマイズ：テーマでのコンポーネントの設定と、テーマに対応したコンポーネントの作り方"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Themed components](https://mui.com/material-ui/customization/theme-components/)
- [Creating themed components](https://mui.com/material-ui/customization/creating-themed-components/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# テーマでのコンポーネントの設定（Themed components）

テーマの中でコンポーネントのキーを使うと、そのコンポーネントのスタイルや既定のpropsなどをカスタマイズできます。

テーマの`components`のキーは、アプリ全体でスタイルの一貫性を保つのに役立ちます。ただし、テーマはツリーシェイキングできないため、大きくカスタマイズするときは新しいコンポーネントを作るほうを選んでください。

:::message
【この本の注釈】このページの要点
- テーマの`components`の`defaultProps`で、コンポーネントのpropsの既定値をアプリ全体で変えられます
- `styleOverrides`はスロットの名前をキーにして、既定のスタイルを上書きします
- 特定のpropsのときだけスタイルを当てるには、スロットの中の`variants`に`props`と`style`を書きます。`props`はコールバックにもできます
- スロットのコールバックで`ownerState`を読む書き方は非推奨で、`variants`に移します
- テーマで当てたスタイルは、詳細度の高い`sx`のpropで上書きできます
:::

## テーマの既定のprops（Theme default props）

Material UIのすべてのコンポーネントは、propsごとに既定値を持っています。これらの既定値を変えるには、テーマの`components`のキーの中にある`defaultProps`のキーを使います。

```js
const theme = createTheme({
  components: {
    // Name of the component
    MuiButtonBase: {
      defaultProps: {
        // The props to change the default for.
        disableRipple: true, // No more ripple, on the whole application 💣!
      },
    },
  },
});
```

デモ「DefaultProps」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theme-components/#theme-default-props)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1ifl9ym" role="button" style="text-align: center;">This button has disabled ripples.</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1ifl9ym{--variant-textColor:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ifl9ym.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ifl9ym{color-adjust:exact}}.css-1ifl9ym:hover{text-decoration:none}.css-1ifl9ym.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-1ifl9ym:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Button>This button has disabled ripples.</Button>
</ThemeProvider>
```

:::details DefaultProps.tsx（コードの全体、22行）
```tsx:DefaultProps.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({
  components: {
    // Name of the component ⚛️
    MuiButtonBase: {
      defaultProps: {
        // The default props to change
        disableRipple: true, // No more ripple, on the whole application 💣!
      },
    },
  },
});

export default function DefaultProps() {
  return (
    <ThemeProvider theme={theme}>
      <Button>This button has disabled ripples.</Button>
    </ThemeProvider>
  );
}
```
:::

TypeScriptと[ラボのコンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-components#lab%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%EF%BC%88about-the-lab%EF%BC%89)を使っているときは、[それらのスタイルを上書きする方法についてのこの記事](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-components#typescript)を確かめてください。

## テーマのスタイルの上書き（Theme style overrides）

テーマの`styleOverrides`のキーを使うと、Material UIのどのコンポーネントでも既定のスタイルを変えられます。

`styleOverrides`には、キーとしてスロットの名前（いちばん外側の要素を対象にするときは`root`）を、値としてCSSのプロパティを持つオブジェクトを渡す必要があります。値には入れ子のCSSセレクターも使えます。

```js
const theme = createTheme({
  components: {
    // Name of the component
    MuiButton: {
      styleOverrides: {
        // Name of the slot
        root: {
          // Some CSS
          fontSize: '1rem',
        },
      },
    },
  },
});
```

デモ「GlobalThemeOverride」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-10v7pfk" role="button" style="text-align: center;">font-size: 1rem</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-10v7pfk{--variant-textColor:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);font-size:1rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-10v7pfk.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-10v7pfk{color-adjust:exact}}.css-10v7pfk:hover{text-decoration:none}.css-10v7pfk.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-10v7pfk:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Button>font-size: 1rem</Button>
</ThemeProvider>
```

:::details GlobalThemeOverride.tsx（コードの全体、22行）
```tsx:GlobalThemeOverride.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: '1rem',
        },
      },
    },
  },
});

export default function GlobalThemeOverride() {
  return (
    <ThemeProvider theme={theme}>
      <Button>font-size: 1rem</Button>
    </ThemeProvider>
  );
}
```
:::

:::message
【この本の注釈】補足：コンポーネントごとのスロットの名前は、各コンポーネントのAPIドキュメントのスロットの節で確かめられます。スロットの考え方は、公式の「コンポーネントの構造の上書き」のページで説明されています（根拠：公式のOverriding component structureのページ）。
:::

### バリアント（Variants）

ほとんどのコンポーネントには、見た目に影響するデザインに関わるpropsがあります。たとえば、Cardコンポーネントには`variant`のpropがあり、値に`outlined`を選ぶと枠線が付きます。

特定のpropに応じてスタイルを上書きしたいときは、対象のスロットの中で`variants`のキーを使い、`props`と`style`のキーを持つものを書きます。コンポーネントの`props`が一致すると、その`style`が当たります。

上書きの定義は配列で書きます。また、優先させたいスタイルは必ず後ろに並べてください。

#### 既存のpropsに応じてスタイルを上書きする（Overriding styles based on existing props）

次の例は、`outlined`のCardの枠線を太くするものです。

```js
const theme = createTheme({
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: {
                borderWidth: '3px',
              },
            },
          ],
        },
      },
    },
  },
});
```

#### 新しい値に応じてスタイルを足す（Adding styles based on new values）

次の例は、Buttonコンポーネントに新しいバリアント`dashed`を足すものです。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              // `dashed` is an example value, it can be any name.
              props: { variant: 'dashed' },
              style: {
                textTransform: 'none',
                border: `2px dashed ${blue[500]}`,
              },
            },
          ],
        },
      },
    },
  },
});
```

#### 既存のpropsと新しいpropsに応じてスタイルを上書きする（Overriding styles based on existing and new props）

次の例は、Buttonのバリアントが`dashed`（新しいバリアント）で、色が`secondary`（既存の色）のときにスタイルを上書きするものです。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'dashed', color: 'secondary' },
              style: {
                border: `4px dashed ${red[500]}`,
              },
            },
          ],
        },
      },
    },
  },
});
```

TypeScriptを使っているときは、[モジュール拡張](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation)を使って新しいバリアントや色を宣言する必要があります。

```tsx
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
}
```

デモ「GlobalThemeVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theme-components/#overriding-styles-based-on-existing-and-new-props)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-dashed MuiButton-sizeMedium MuiButton-colorPrimary css-vp9erm" role="button" style="text-align: center;">Dashed</span><span class="MuiButtonBase-root MuiButton-root MuiButton-dashed MuiButton-sizeMedium MuiButton-colorSecondary css-koy974" role="button" style="text-align: center;">Secondary</span><span class="MuiButtonBase-root MuiButton-root MuiButton-dashed MuiButton-sizeLarge MuiButton-colorPrimary css-1mrx1js" role="button" style="text-align: center;">Large</span><span class="MuiButtonBase-root MuiButton-root MuiButton-dashed MuiButton-sizeLarge MuiButton-colorSecondary css-w20h3c" role="button" style="text-align: center;">Secondary large</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-vp9erm{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;min-width:64px;padding:6px 16px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);text-transform:none;border:2px dashed rgb(25,118,210);color:rgb(25,118,210);margin:8px}.css-koy974{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;min-width:64px;padding:6px 16px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);text-transform:none;border:2px dashed rgb(156,39,176);color:rgb(156,39,176);margin:8px}.css-1mrx1js{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;min-width:64px;padding:6px 16px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);text-transform:none;border:4px dashed rgb(25,118,210);color:rgb(25,118,210);margin:8px}.css-w20h3c{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;min-width:64px;padding:6px 16px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);text-transform:none;border:4px dashed rgb(156,39,176);color:rgb(156,39,176);font-size:18px;margin:8px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-vp9erm.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-vp9erm{color-adjust:exact}}.css-vp9erm:hover{text-decoration:none}.css-vp9erm.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-vp9erm:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-koy974.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-koy974{color-adjust:exact}}.css-koy974:hover{text-decoration:none}.css-koy974.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-koy974:hover{--variant-containedBg:#7b1fa2;--variant-textBg:rgba(156, 39, 176, 0.04);--variant-outlinedBorder:#9c27b0;--variant-outlinedBg:rgba(156, 39, 176, 0.04)}}.css-1mrx1js.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1mrx1js{color-adjust:exact}}.css-1mrx1js:hover{text-decoration:none}.css-1mrx1js.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-1mrx1js:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-w20h3c.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-w20h3c{color-adjust:exact}}.css-w20h3c:hover{text-decoration:none}.css-w20h3c.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-w20h3c:hover{--variant-containedBg:#7b1fa2;--variant-textBg:rgba(156, 39, 176, 0.04);--variant-outlinedBorder:#9c27b0;--variant-outlinedBg:rgba(156, 39, 176, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={customTheme}>
  <Button variant="dashed" sx={{ m: 1 }}>
    Dashed
  </Button>
  <Button variant="dashed" color="secondary" sx={{ m: 1 }}>
    Secondary
  </Button>
  <Button variant="dashed" size="large" sx={{ m: 1 }}>
    Large
  </Button>
  <Button variant="dashed" color="secondary" size="large" sx={{ m: 1 }}>
    Secondary large
  </Button>
</ThemeProvider>
```

:::details GlobalThemeVariants.tsx（コードの全体、67行）
```tsx:GlobalThemeVariants.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
}

const customTheme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'dashed' },
              style: ({ theme }) => ({
                textTransform: 'none',
                border: `2px dashed ${theme.palette.primary.main}`,
                color: theme.palette.primary.main,
              }),
            },
            {
              props: { variant: 'dashed', color: 'secondary' },
              style: ({ theme }) => ({
                border: `2px dashed ${theme.palette.secondary.main}`,
                color: theme.palette.secondary.main,
              }),
            },
            {
              props: { variant: 'dashed', size: 'large' },
              style: {
                borderWidth: 4,
              },
            },
            {
              props: { variant: 'dashed', color: 'secondary', size: 'large' },
              style: {
                fontSize: 18,
              },
            },
          ],
        },
      },
    },
  },
});

export default function GlobalThemeVariants() {
  return (
    <ThemeProvider theme={customTheme}>
      <Button variant="dashed" sx={{ m: 1 }}>
        Dashed
      </Button>
      <Button variant="dashed" color="secondary" sx={{ m: 1 }}>
        Secondary
      </Button>
      <Button variant="dashed" size="large" sx={{ m: 1 }}>
        Large
      </Button>
      <Button variant="dashed" color="secondary" size="large" sx={{ m: 1 }}>
        Secondary large
      </Button>
    </ThemeProvider>
  );
}
```
:::

バリアントの`props`はコールバックとしても書けます。これを使うと、条件に応じてスタイルを当てられます。プロパティが特定の値を持たないときにスタイルを当てるのに役立ちます。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: (props) =>
                props.variant === 'dashed' && props.color !== 'secondary',
              style: {
                textTransform: 'none',
                border: `2px dashed ${blue[500]}`,
              },
            },
          ],
        },
      },
    },
  },
});
```

### スロットのownerStateのコールバック（非推奨）（Slot ownerState callback (deprecated)）

コールバックを使ってスロットの`ownerState`を参照する書き方は非推奨になりました。代わりに[バリアント](#%E3%83%90%E3%83%AA%E3%82%A2%E3%83%B3%E3%83%88%EF%BC%88variants%EF%BC%89)を使ってください。

```diff
 const theme = createTheme({
   components: {
     MuiButton: {
       styleOverrides: {
-        root: ({ ownerState, theme }) => ({ ... }),
+        root: {
+          variants: [...],
         },
       },
     },
   },
 });
```

### `sx`の構文（実験的）（The `sx` syntax (experimental)）

`sx`のpropは、テーマのオブジェクトを参照する独自のスタイルを書くための近道として働きます。このpropを使うと、CSSを拡張した書き方でインラインのスタイルを書けます。詳しくは、[`sx`のpropの考え方](https://mui.com/system/getting-started/the-sx-prop/)と、[`sx`と`styled`のユーティリティの違い](https://mui.com/system/styled/#difference-with-the-sx-prop)を参照してください。

`styleOverrides`のキーの中で`sx`のpropを使うと、CSSの短縮の書き方で、テーマの中のスタイルを変えられます。コンポーネントですでに`sx`のpropを使っているときは特に便利です。テーマでも同じ構文を使えるので、両者の間でスタイルをすばやく移せます。

:::message
`sx`のpropは、Material UI v5からコンポーネントをカスタマイズするための安定した機能ですが、テーマのオブジェクトの中で直接使う場合は、まだ「実験的」とみなされています。
:::

デモ「GlobalThemeOverrideSx」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theme-components/#the-sx-syntax-experimental)）

```html-embed
<div class="mui-demo"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorSuccess css-3gem68"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall MuiChip-icon css-vh810p" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg><span class="MuiChip-label css-14835oh"><span><b>Status:</b> Completed</span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-3gem68{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#2e7d32;color:#fff;padding-left:8px;padding-right:8px;padding-top:2px;padding-bottom:2px;border-radius:4px}.css-3gem68.Mui-disabled{opacity:0.38;pointer-events:none}.css-3gem68 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-3gem68 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-3gem68 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-3gem68 .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-3gem68 .MuiChip-deleteIcon{color:rgba(255, 255, 255, 0.7)}.css-3gem68 .MuiChip-deleteIcon:hover,.css-3gem68 .MuiChip-deleteIcon:active{color:#fff}.css-3gem68 .MuiChip-icon{color:#616161}.css-3gem68 .MuiChip-icon{color:inherit}.css-3gem68 .MuiChip-icon{margin-right:4px;margin-left:-2px}.css-vh810p{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-14835oh{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding:initial}</style>
```

```tsx
<ThemeProvider theme={finalTheme}>
  <Chip
    color="success"
    label={
      <span>
        <b>Status:</b> Completed
      </span>
    }
    icon={<Check fontSize="small" />}
  />
</ThemeProvider>
```

:::details GlobalThemeOverrideSx.tsx（コードの全体、44行）
```tsx:GlobalThemeOverrideSx.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Check from '@mui/icons-material/Check';

const finalTheme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.unstable_sx({
            // https://mui.com/system/getting-started/the-sx-prop/#spacing
            px: 1,
            py: 0.25,
            // https://mui.com/system/borders/#border-radius
            borderRadius: 1, // 4px as default.
          }),
        label: {
          padding: 'initial',
        },
        icon: ({ theme }) =>
          theme.unstable_sx({
            mr: 0.5,
            ml: '-2px',
          }),
      },
    },
  },
});

export default function GlobalThemeOverrideSx() {
  return (
    <ThemeProvider theme={finalTheme}>
      <Chip
        color="success"
        label={
          <span>
            <b>Status:</b> Completed
          </span>
        }
        icon={<Check fontSize="small" />}
      />
    </ThemeProvider>
  );
}
```
:::

```tsx
const finalTheme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) =>
          theme.unstable_sx({
            px: 1,
            py: 0.25,
            borderRadius: 1,
          }),
        label: {
          padding: 'initial',
        },
        icon: ({ theme }) =>
          theme.unstable_sx({
            mr: 0.5,
            ml: '-2px',
          }),
      },
    },
  },
});
```

### 詳細度（Specificity）

テーマでコンポーネントをカスタマイズした場合でも、`sx`のpropでさらに上書きできます。`sx`のpropのほうがCSSの詳細度が高いためです。テーマの中で実験的な`sx`の構文を使っている場合も同じです。

## テーマの変数（Theme variables）

すべてのコンポーネントのインスタンスの見た目を上書きするもう1つの方法は、[テーマの設定の変数](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theming#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E8%A8%AD%E5%AE%9A%E3%81%AE%E5%A4%89%E6%95%B0%EF%BC%88theme-configuration-variables%EF%BC%89)を調整することです。

```js
const theme = createTheme({
  typography: {
    button: {
      fontSize: '1rem',
    },
  },
});
```

デモ「ThemeVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/theme-components/#theme-variables)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-18proo8" role="button" style="text-align: center;">font-size: 1rem</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-18proo8{--variant-textColor:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-size:1rem;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-18proo8.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-18proo8{color-adjust:exact}}.css-18proo8:hover{text-decoration:none}.css-18proo8.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-18proo8:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Button>font-size: 1rem</Button>
</ThemeProvider>
```

:::details ThemeVariables.tsx（コードの全体、18行）
```tsx:ThemeVariables.tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';

const theme = createTheme({
  typography: {
    button: {
      fontSize: '1rem',
    },
  },
});

export default function ThemeVariables() {
  return (
    <ThemeProvider theme={theme}>
      <Button>font-size: 1rem</Button>
    </ThemeProvider>
  );
}
```
:::

# テーマに対応したコンポーネントを作る（Creating themed components）

アプリのテーマを受け付ける、独自のコンポーネントを作る方法を説明します。

:::message
【この本の注釈】このページの要点
- `styled`に`name`と`slot`を渡してスロットを作ると、テーマの`components.<name>.styleOverrides`からスロットごとにスタイルを上書きできます
- propsや内部の状態でスタイルを変えるには、`ownerState`にまとめて各スロットに渡します。`ownerState`は`styled`がDOMに渡しません
- `useThemeProps`を使うと、テーマの`defaultProps`でコンポーネントの既定のpropsを変えられます
- TypeScriptでは、`ComponentNameToClassKey`・`ComponentsPropsList`・`Components`を拡張して、テーマの型にコンポーネントを足します
:::

## はじめに（Introduction）

Material UIのテーマの機能は強力で、独自のコンポーネントをテーマに足し、組み込みのコンポーネントと同じように扱えます。

Material UIの上にコンポーネントライブラリを作っている場合は、下の手順に沿って進めると、複数のプロジェクトをまたいでテーマを当てられる独自のコンポーネントを作れます。

代わりに、用意してある[テンプレート](#%E3%83%86%E3%83%B3%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%EF%BC%88template%EF%BC%89)をコンポーネントの出発点にすることもできます。

:::message
コンポーネントを1つのプロジェクトでしか使わない場合は、コンポーネントをテーマにつなぐ必要はありません。
:::

## 手順（Step-by-step guide）

この手順では、次の統計のコンポーネントを作ります。このコンポーネントは、Material UIの組み込みのコンポーネントと同じように、アプリのテーマを受け付けます。

デモ「StatComponent」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/creating-themed-components/#step-by-step-guide)）

```jsx:StatComponent.jsx
import { styled } from '@mui/material/styles';

const StatRoot = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
}));

const StatValue = styled('div')(({ theme }) => ({
  ...theme.typography.h3,
}));

const StatUnit = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
  ...theme.applyStyles('dark', {
    color: 'inherit',
  }),
}));

export default function StatComponent() {
  return (
    <StatRoot>
      <StatValue>19,267</StatValue>
      <StatUnit>Active users / month</StatUnit>
    </StatRoot>
  );
}
```

### 1. コンポーネントのスロットを作る（1. Create the component slots）

スロットを使うと、[テーマのstyleOverrides](#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)と[テーマのvariants](#%E3%83%90%E3%83%AA%E3%82%A2%E3%83%B3%E3%83%88%EF%BC%88variants%EF%BC%89)でそれぞれの名前を指定して、コンポーネントの個々の要素をカスタマイズできます。

この統計のコンポーネントは、3つのスロットでできています。

- `root`：コンポーネントのコンテナ
- `value`：統計の数値
- `unit`：統計の単位または説明

:::message
スロットには好きな名前を付けられますが、ライブラリのほかの部分とそろえるために、いちばん外側のコンテナの要素には`root`を使うことを勧めます。
:::

デモ「StatSlots」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/creating-themed-components/#1-create-the-component-slots)）

:::details StatSlots.jsx（コード、57行）
```jsx:StatSlots.jsx
import { styled } from '@mui/material/styles';

const StatRoot = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
}));

const StatValue = styled('div')(({ theme }) => ({
  ...theme.typography.h3,
}));

const StatUnit = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
  ...theme.applyStyles('dark', {
    color: 'inherit',
  }),
}));

const Label = styled('div')(({ theme }) => ({
  borderRadius: '2px',
  padding: theme.spacing(0, 1),
  color: 'white',
  position: 'absolute',
  ...theme.typography.body2,
  fontSize: '0.75rem',
  fontWeight: 500,
  backgroundColor: '#ff5252',
}));

export default function StatSlots() {
  return (
    <StatRoot
      sx={{ outline: '1px solid #ff5252', outlineOffset: 4, position: 'relative' }}
    >
      <StatValue sx={{ outline: '1px solid #ff5252', position: 'relative' }}>
        19,267
        <Label sx={{ right: 0, top: 4, transform: 'translateX(100%)' }}>value</Label>
      </StatValue>
      <StatUnit sx={{ outline: '1px solid #ff5252', position: 'relative' }}>
        Active users / month
        <Label sx={{ right: 0, top: 2, transform: 'translateX(100%)' }}>unit</Label>
      </StatUnit>
      <Label sx={{ left: -4, top: 4, transform: 'translateX(-100%)' }}>root</Label>
    </StatRoot>
  );
}
```
:::

次のように、`styled` APIに`name`と`slot`の引数を渡してスロットを作ります。

```js
import * as React from 'react';
import { styled } from '@mui/material/styles';

const StatRoot = styled('div', {
  name: 'MuiStat', // The component name
  slot: 'root', // The slot name
})(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
}));

const StatValue = styled('div', {
  name: 'MuiStat',
  slot: 'value',
})(({ theme }) => ({
  ...theme.typography.h3,
}));

const StatUnit = styled('div', {
  name: 'MuiStat',
  slot: 'unit',
})(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
}));
```

### 2. コンポーネントを作る（2. Create the component）

前の手順で作ったスロットを使って、コンポーネントを組み立てます。

```js
// /path/to/Stat.js
import * as React from 'react';

const StatRoot = styled('div', {
  name: 'MuiStat',
  slot: 'root',
})(…);

const StatValue = styled('div', {
  name: 'MuiStat',
  slot: 'value',
})(…);

const StatUnit = styled('div', {
  name: 'MuiStat',
  slot: 'unit',
})(…);

const Stat = React.forwardRef(function Stat(props, ref) {
  const { value, unit, ...other } = props;

  return (
    <StatRoot ref={ref} {...other}>
      <StatValue>{value}</StatValue>
      <StatUnit>{unit}</StatUnit>
    </StatRoot>
  );
});

export default Stat;
```

この時点で、次のように`Stat`コンポーネントにテーマを当てられます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    // the component name defined in the `name` parameter
    // of the `styled` API
    MuiStat: {
      styleOverrides: {
        // the slot name defined in the `slot` and `overridesResolver` parameters
        // of the `styled` API
        root: {
          backgroundColor: '#121212',
        },
        value: {
          color: '#fff',
        },
        unit: {
          color: '#888',
        },
      },
    },
  },
});
```

### 3. ownerStateでスロットにスタイルを当てる（3. Style the slot with ownerState）

スロットに渡すpropsや内部の状態をもとにスタイルを当てるときは、それらを`ownerState`オブジェクトにまとめ、各スロットにpropとして渡します。`ownerState`は特別な名前で、`styled` APIを通してDOMに展開されることはありません。

次のように、`Stat`コンポーネントに`variant` propを足し、それを使って`root`スロットにスタイルを当てます。

```diff
  const Stat = React.forwardRef(function Stat(props, ref) {
+   const { value, unit, variant, ...other } = props;
+
+   const ownerState = { ...props, variant };

    return (
-      <StatRoot ref={ref} {...other}>
-        <StatValue>{value}</StatValue>
-        <StatUnit>{unit}</StatUnit>
-      </StatRoot>
+      <StatRoot ref={ref} ownerState={ownerState} {...other}>
+        <StatValue ownerState={ownerState}>{value}</StatValue>
+        <StatUnit ownerState={ownerState}>{unit}</StatUnit>
+      </StatRoot>
    );
  });
```

これで、スロットの中で`ownerState`を読み、`variant` propに応じてスタイルを当てられます。

```diff
  const StatRoot = styled('div', {
    name: 'MuiStat',
    slot: 'root',
-  })(({ theme }) => ({
+  })(({ theme, ownerState }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    padding: theme.spacing(3, 4),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[2],
    letterSpacing: '-0.025em',
    fontWeight: 600,
    ...theme.applyStyles('dark', {
      backgroundColor: 'inherit',
    }),
+   ...ownerState.variant === 'outlined' && {
+    border: `2px solid ${theme.palette.divider}`,
+   },
  }));
```

### 4. テーマの既定のpropsに対応する（4. Support theme default props）

プロジェクトごとにコンポーネントの既定のpropsをカスタマイズできるようにするには、`useThemeProps` APIを使う必要があります。

```diff
+ import { useThemeProps } from '@mui/material/styles';

- const Stat = React.forwardRef(function Stat(props, ref) {
+ const Stat = React.forwardRef(function Stat(inProps, ref) {
+   const props = useThemeProps({ props: inProps, name: 'MuiStat' });
    const { value, unit, ...other } = props;

    return (
      <StatRoot ref={ref} {...other}>
        <StatValue>{value}</StatValue>
        <StatUnit>{unit}</StatUnit>
      </StatRoot>
    );
  });
```

これで、次のようにコンポーネントの既定のpropsをカスタマイズできます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiStat: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  },
});
```

## TypeScript

TypeScriptを使う場合は、コンポーネントのpropsとownerStateのインターフェースを作る必要があります。

```js
interface StatProps {
  value: number | string;
  unit: string;
  variant?: 'outlined';
}

interface StatOwnerState extends StatProps {
  // …key value pairs for the internal state that you want to style the slot
  // but don't want to expose to the users
}
```

次に、それらをコンポーネントとスロットで使います。

```js
const StatRoot = styled('div', {
  name: 'MuiStat',
  slot: 'root',
})<{ ownerState: StatOwnerState }>(({ theme, ownerState }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
  // typed-safe access to the `variant` prop
  ...(ownerState.variant === 'outlined' && {
    border: `2px solid ${theme.palette.divider}`,
    boxShadow: 'none',
  }),
}));

// …do the same for other slots

const Stat = React.forwardRef<HTMLDivElement, StatProps>(function Stat(inProps, ref) {
  const props = useThemeProps({ props: inProps, name: 'MuiStat' });
  const { value, unit, variant, ...other } = props;

  const ownerState = { ...props, variant };

  return (
    <StatRoot ref={ref} ownerState={ownerState} {...other}>
      <StatValue ownerState={ownerState}>{value}</StatValue>
      <StatUnit ownerState={ownerState}>{unit}</StatUnit>
    </StatRoot>
  );
});
```

最後に、Statコンポーネントをテーマの型に足します。

```ts
import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from '@mui/material/styles';
import { StatProps } from 'path/to/Stat';

type Theme = Omit<MuiTheme, 'components'>;

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiStat: 'root' | 'value' | 'unit';
  }

  interface ComponentsPropsList {
    MuiStat: Partial<StatProps>;
  }

  interface Components {
    MuiStat?: {
      defaultProps?: ComponentsPropsList['MuiStat'];
      styleOverrides?: ComponentsOverrides<Theme>['MuiStat'];
      variants?: ComponentsVariants['MuiStat'];
    };
  }
}
```

---

## テンプレート（Template）

このテンプレートは、上の手順を最後まで進めた完成形です。組み込みのコンポーネントと同じようにテーマでスタイルを当てられる独自のコンポーネントの作り方を示しています。

デモ「StatFullTemplate」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/creating-themed-components/#template)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-4rwrqm"><div class="css-1rvyepb"><div class="css-1mfyasc">1.9M</div><div class="css-1a3eg4u">Favorites</div></div><div class="css-1od93a2"><div class="css-1mfyasc">5.1M</div><div class="css-1a3eg4u">Views</div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4rwrqm{display:flex;flex-direction:row}.css-4rwrqm>:not(style):not(style){margin:0}.css-4rwrqm>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-1rvyepb{display:flex;flex-direction:column;gap:calc(0.5 * var(--mui-spacing));padding:calc(3 * var(--mui-spacing)) calc(4 * var(--mui-spacing));background-color:#fff;border-radius:4px;box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);letter-spacing:-0.025em;font-weight:600}*:where([data-theme="dark"]) .css-1rvyepb{background-color:inherit}.css-1mfyasc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:3rem;line-height:1.167;letter-spacing:0em}.css-1a3eg4u{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0, 0, 0, 0.6)}*:where([data-theme="dark"]) .css-1a3eg4u{color:inherit}.css-1od93a2{display:flex;flex-direction:column;gap:calc(0.5 * var(--mui-spacing));padding:calc(3 * var(--mui-spacing)) calc(4 * var(--mui-spacing));background-color:#fff;border-radius:4px;box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);letter-spacing:-0.025em;font-weight:600;border:2px solid rgba(0, 0, 0, 0.12);box-shadow:none}*:where([data-theme="dark"]) .css-1od93a2{background-color:inherit}</style>
```

```tsx
<Stat value="1.9M" unit="Favorites" />
<Stat value="5.1M" unit="Views" variant="outlined" />
```

:::details StatFullTemplate.tsx（コードの全体、86行）
```tsx:StatFullTemplate.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import { styled, useThemeProps } from '@mui/material/styles';

export interface StatProps {
  value: number | string;
  unit: string;
  variant?: 'outlined';
}

interface StatOwnerState extends StatProps {
  // …key value pairs for the internal state that you want to style the slot
  // but don't want to expose to the users
}

const StatRoot = styled('div', {
  name: 'MuiStat',
  slot: 'root',
})<{ ownerState: StatOwnerState }>(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  letterSpacing: '-0.025em',
  fontWeight: 600,
  variants: [
    {
      props: {
        variant: 'outlined',
      },
      style: {
        border: `2px solid ${theme.palette.divider}`,
        boxShadow: 'none',
      },
    },
  ],
  ...theme.applyStyles('dark', {
    backgroundColor: 'inherit',
  }),
}));

const StatValue = styled('div', {
  name: 'MuiStat',
  slot: 'value',
})<{ ownerState: StatOwnerState }>(({ theme }) => ({
  ...theme.typography.h3,
}));

const StatUnit = styled('div', {
  name: 'MuiStat',
  slot: 'unit',
})<{ ownerState: StatOwnerState }>(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
  ...theme.applyStyles('dark', {
    color: 'inherit',
  }),
}));

const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  function Stat(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: 'MuiStat' });
    const { value, unit, variant, ...other } = props;

    const ownerState = { ...props, variant };

    return (
      <StatRoot ref={ref} ownerState={ownerState} {...other}>
        <StatValue ownerState={ownerState}>{value}</StatValue>
        <StatUnit ownerState={ownerState}>{unit}</StatUnit>
      </StatRoot>
    );
  },
);

export default function StatFullTemplate() {
  return (
    <Stack direction="row" spacing={2}>
      <Stat value="1.9M" unit="Favorites" />
      <Stat value="5.1M" unit="Views" variant="outlined" />
    </Stack>
  );
}
```
:::
