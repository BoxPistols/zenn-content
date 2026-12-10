---
title: "カスタマイズ：カスタマイズの方法とコンポーネントの構造の上書き（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [Overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
- [GlobalStyles API](https://mui.com/material-ui/api/global-styles/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 3. テーマでの全体の上書き（3. Global theme overrides）

Material UIには、ユーザーインターフェースのすべてのコンポーネントの間でスタイルの一貫性を保つためのテーマの道具があります。詳しくは、[コンポーネントのテーマのカスタマイズ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%A7%E3%81%AE%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%E3%81%AE%E8%A8%AD%E5%AE%9A%EF%BC%88themed-components%EF%BC%89)のページを見てください。

## 4. CSSでの全体の上書き（4. Global CSS override）

一部のHTMLの要素に全体の基本のスタイルを加えるには、`GlobalStyles`コンポーネントを使います。次は、`h1`要素のスタイルを上書きする例です。

デモ「GlobalCssOverride」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>Grey h1 element</h1></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}h1{color:grey}</style>
```

```tsx
<React.Fragment>
  <GlobalStyles styles={{ h1: { color: 'grey' } }} />
  <h1>Grey h1 element</h1>
</React.Fragment>
```

:::details GlobalCssOverride.tsx（コードの全体、11行）
```tsx:GlobalCssOverride.tsx
import * as React from 'react';
import GlobalStyles from '@mui/material/GlobalStyles';

export default function GlobalCssOverride() {
  return (
    <React.Fragment>
      <GlobalStyles styles={{ h1: { color: 'grey' } }} />
      <h1>Grey h1 element</h1>
    </React.Fragment>
  );
}
```
:::

`GlobalStyles`コンポーネントの`styles` propは、テーマを参照する必要がある場合のために、コールバックにも対応しています。

デモ「GlobalCssOverrideTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>Grey h1 element</h1></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}h1{color:#1976d2}</style>
```

```tsx
<React.Fragment>
  <GlobalStyles
    styles={(theme) => ({
      h1: { color: theme.palette.primary.main },
    })}
  />
  <h1>Grey h1 element</h1>
</React.Fragment>
```

:::details GlobalCssOverrideTheme.tsx（コードの全体、15行）
```tsx:GlobalCssOverrideTheme.tsx
import * as React from 'react';
import GlobalStyles from '@mui/material/GlobalStyles';

export default function GlobalCssOverrideTheme() {
  return (
    <React.Fragment>
      <GlobalStyles
        styles={(theme) => ({
          h1: { color: theme.palette.primary.main },
        })}
      />
      <h1>Grey h1 element</h1>
    </React.Fragment>
  );
}
```
:::

:::message alert
`GlobalStyles`の値は、そのままスタイルシートに書き込まれます。値が利用者の入力から来る場合は、先に検証してください。[`sx`の動的な値](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)を見てください。
:::

基本のスタイルを設定するのにすでに[CssBaseline](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-css-baseline#css%E3%81%AE%E5%9F%BA%E6%BA%96%EF%BC%88css-baseline%EF%BC%89)コンポーネントを使っている場合は、これらのグローバルなスタイルを、このコンポーネントへの上書きとして加えることもできます。この方法で同じことをするには、次のようにします。

デモ「OverrideCssBaseline」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>Grey h1 element</h1></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:rgba(0, 0, 0, 0.87);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:#fff}@media print{body{background-color:#fff}}body::backdrop{background-color:#fff}h1{color:grey}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <CssBaseline />
  <h1>Grey h1 element</h1>
</ThemeProvider>
```

:::details OverrideCssBaseline.tsx（コードの全体、23行）
```tsx:OverrideCssBaseline.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        h1 {
          color: grey;
        }
      `,
    },
  },
});

export default function OverrideCssBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <h1>Grey h1 element</h1>
    </ThemeProvider>
  );
}
```
:::

`MuiCssBaseline`コンポーネントのスロットの`styleOverrides`のキーも、テーマを参照できるコールバックに対応しています。この方法で同じことをするには、次のようにします。

デモ「OverrideCallbackCssBaseline」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>h1 element</h1></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:rgba(0, 0, 0, 0.87);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:#fff}@media print{body{background-color:#fff}}body::backdrop{background-color:#fff}h1{color:#ff0000}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <CssBaseline />
  <h1>h1 element</h1>
</ThemeProvider>
```

:::details OverrideCallbackCssBaseline.tsx（コードの全体、28行）
```tsx:OverrideCallbackCssBaseline.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    success: {
      main: '#ff0000',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => `
        h1 {
          color: ${themeParam.palette.success.main};
        }
      `,
    },
  },
});

export default function OverrideCallbackCssBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <h1>h1 element</h1>
    </ThemeProvider>
  );
}
```
:::

:::message
再レンダーを避けるために、`<GlobalStyles />`を静的な定数に引き上げておくのがよい方法です。こうすると、生成される`<style>`タグがレンダーのたびに計算し直されなくなります。
:::

```diff
 import * as React from 'react';
 import GlobalStyles from '@mui/material/GlobalStyles';

+const inputGlobalStyles = <GlobalStyles styles={...} />;

 function Input(props) {
   return (
     <React.Fragment>
-      <GlobalStyles styles={...} />
+      {inputGlobalStyles}
       <input {...props} />
     </React.Fragment>
   )
 }
```

# コンポーネントの構造の上書き（Overriding component structure）

Material UIのコンポーネントの既定のDOM構造を上書きする方法を説明します。

Material UIのコンポーネントはできるだけ多くの用途に合うように作られていますが、コンポーネントの構造がDOMにどうレンダーされるかを変えたい場面がときどきあります。

その方法を理解するには、APIの設計がこれまでどう移り変わってきたかを少し知り、コンポーネントそのものについて正確なメンタルモデルを持っておくと役に立ちます。

:::message
【この本の注釈】このページの要点
- コンポーネントの構造は、スロットを埋める要素で決まります。どのコンポーネントにもルートのスロットがあります
- ルートの要素だけを替えるときは`component`、内側のスロットまで替えるときは`slots`を使います
- 内側のスロットへpropsを渡すときは`slotProps`を使い、`ownerState`を受け取るコールバックも渡せます
- 独自のスロットに替えたとき、`slotProps`の型は自動では変わらないので、型の変換と`satisfies`を使います
:::

## 経緯（Context）

Material UI v6より前は、ライブラリのほとんどのコンポーネントで構造を上書きできませんでした。一部のコンポーネントには、特定のスロットへpropsを渡すための`*Props`というpropsがありましたが、この形は一貫して使われてはいませんでした。

v6では、これらのpropsは非推奨になり、`slots`と`slotProps`のpropsに置き換わりました。この2つのpropsで、コンポーネントの構造をより細かく制御でき、ライブラリ全体でAPIの一貫性も高まります。

## メンタルモデル（The mental model）

コンポーネントの構造は、そのコンポーネントの「スロット」を埋める要素で決まります。スロットを埋めるのはHTMLのタグであることが最も多いですが、Reactのコンポーネントで埋めることもできます。

どのコンポーネントにも、DOMツリーでの主なノードを決めるルートのスロットがあります。より複雑なコンポーネントには、そのほかに内側のスロットがあり、それぞれが表す要素にちなんだ名前が付いています。

:::message
コンポーネントで使えるスロットは、各コンポーネントのAPIドキュメントのスロットの節で確かめてください。
:::

ユーティリティを除くすべてのMaterial UIのコンポーネントは、レンダーされるHTMLの構造を上書きするための2つのpropsを受け取ります。

- `component`：ルートのスロットを上書きします
- `slots`：内側のスロット（ある場合）とルートを置き換えます

さらに、`slotProps`を使うと、内側のスロットへ独自のpropsを渡せます。

## ルートのスロット（The root slot）

ルートのスロットは、コンポーネントのいちばん外側の要素を表します。ここには、適切なHTML要素を持つスタイル付きのコンポーネントが入ります。

たとえば、[Button](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons#%E3%83%9C%E3%82%BF%E3%83%B3%EF%BC%88button%EF%BC%89)のルートのスロットは`<button>`要素です。このコンポーネントにはルートのスロットしかありません。より複雑なコンポーネントには、ほかに[内側のスロット](#%E5%86%85%E5%81%B4%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88interior-slots%EF%BC%89)があることもあります。

### componentのprop（The component prop）

コンポーネントのルートのスロットを上書きするには、`component`のpropを使います。次のデモは、Buttonの`<button>`タグを`<a>`に置き換え、リンクのボタンを作る例です。

デモ「OverridingRootSlot」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/overriding-component-structure/#the-component-prop)）

```html-embed
<div class="mui-demo"><a class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" tabindex="0" target="_blank">About us</a></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button component="a" href="https://mui.com/about/" target="_blank">
  About us
</Button>
```

:::details OverridingRootSlot.tsx（コードの全体、9行）
```tsx:OverridingRootSlot.tsx
import Button from '@mui/material/Button';

export default function OverridingRootSlot() {
  return (
    <Button component="a" href="https://mui.com/about/" target="_blank">
      About us
    </Button>
  );
}
```
:::

:::message
`href`・`target`・`rel`のpropsは、`<a>`タグに固有のものです。`component`のpropを使うときは、差し込む要素に合った属性を必ず足してください。
:::

## 内側のスロット（Interior slots）

複雑なコンポーネントは、ルートのほかに1つ以上の内側のスロットで構成されます。これらのスロットは、ルートの中に入れ子になっていることが多いですが、必ずそうとは限りません。

たとえば、[Autocomplete](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)は、ルートの`<div>`と、その中のいくつもの内側のスロットで構成されます。内側のスロットには、input、startDecorator、endDecorator、clearIndicator、popupIndicatorなど、それぞれが表す要素にちなんだ名前が付いています。

:::message
【この本の注釈】補足：v9.6.0のAutocompleteのスロットは、型では`root`・`chip`・`clearIndicator`・`popupIndicator`・`listbox`・`status`・`paper`・`popper`の8つで、`input`・`startDecorator`・`endDecorator`はありません（根拠：MUI v9.6.0の型の`AutocompleteSlots`）。
:::

### slotsのprop（The slots prop）

コンポーネントの内側のスロットを置き換えるには、`slots`のpropを使います。次の例は、[Autocomplete](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)コンポーネントのpopperのスロットを置き換え、ポップアップの機能を取り除くものです。

デモ「OverridingInternalSlot」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/overriding-component-structure/#the-slots-prop)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-wjwk27"><div class="MuiAutocomplete-root Mui-expanded MuiAutocomplete-hasPopupIcon css-1hdoajr"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_1_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-controls="_r_1_-listbox" aria-expanded="true" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator MuiAutocomplete-popupIndicatorOpen css-nwvj0h" aria-label="Close" title="Close" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-r2tnc2"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div></div></div><div role="presentation" class="MuiAutocomplete-popper css-1ezf8xe" style="width: 320px;"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAutocomplete-paper css-2vw798" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div role="status" aria-live="polite" aria-atomic="true" class="MuiAutocomplete-status css-1xdhyk6"></div><ul role="listbox" id="_r_1_-listbox" aria-labelledby="_r_1_-label" class="MuiAutocomplete-listbox css-1qq5s86"><li tabindex="-1" role="option" id="_r_1_-option-0" data-option-index="0" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">🆘 Need help</li><li tabindex="-1" role="option" id="_r_1_-option-1" data-option-index="1" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">✨ Improvement</li><li tabindex="-1" role="option" id="_r_1_-option-2" data-option-index="2" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">🚀 New feature</li><li tabindex="-1" role="option" id="_r_1_-option-3" data-option-index="3" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">🐛 Bug fix</li></ul></div></div></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-zIndex-modal:1300}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-nwvj0h{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px;transform:rotate(180deg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-wjwk27{display:flex;flex-direction:column;width:320px;min-height:220px}.css-1hdoajr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1hdoajr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1hdoajr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:56px}.css-1hdoajr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1hdoajr .MuiInput-root{padding-bottom:1px}.css-1hdoajr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1hdoajr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1hdoajr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:65px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1hdoajr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:65px}.css-1hdoajr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1hdoajr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1hdoajr .MuiInputBase-hiddenLabel{padding-top:8px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1hdoajr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1hdoajr .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-nwvj0h.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-nwvj0h{color-adjust:exact}}.css-nwvj0h:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-nwvj0h:hover{background-color:transparent}}.css-nwvj0h.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-nwvj0h.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-r2tnc2{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0;transition:width 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-1ezf8xe{z-index:var(--mui-zIndex-modal)}.css-2vw798{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:auto}.css-1qq5s86{list-style:none;margin:0;padding:8px 0;max-height:40vh;overflow:auto;isolation:isolate;position:relative}.css-1qq5s86 .MuiAutocomplete-option{min-height:48px;display:flex;overflow:hidden;justify-content:flex-start;align-items:center;cursor:pointer;padding-top:6px;box-sizing:border-box;outline:0;-webkit-tap-highlight-color:transparent;padding-bottom:6px;padding-left:16px;padding-right:16px}@media (min-width:600px){.css-1qq5s86 .MuiAutocomplete-option{min-height:auto}}.css-1qq5s86 .MuiAutocomplete-option.Mui-focused{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1qq5s86 .MuiAutocomplete-option.Mui-focused{background-color:transparent}}.css-1qq5s86 .MuiAutocomplete-option[aria-disabled="true"]{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1qq5s86 .MuiAutocomplete-option.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1qq5s86 .MuiAutocomplete-option[aria-selected="true"]{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1qq5s86 .MuiAutocomplete-option[aria-selected="true"].Mui-focused{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1qq5s86 .MuiAutocomplete-option[aria-selected="true"].Mui-focused{background-color:var(--mui-palette-action-selected)}}.css-1qq5s86 .MuiAutocomplete-option[aria-selected="true"].Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<Autocomplete
  open
  options={['🆘 Need help', '✨ Improvement', '🚀 New feature', '🐛 Bug fix']}
  renderInput={(params) => <TextField {...params} />}
  slots={{
    popper: PopperComponent,
  }}
/>
```

:::details OverridingInternalSlot.tsx（コードの全体、31行）
```tsx:OverridingInternalSlot.tsx
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

interface PopperComponentProps {
  anchorEl?: any;
  disablePortal?: boolean;
  open: boolean;
}

function PopperComponent(props: PopperComponentProps) {
  const { disablePortal, anchorEl, open, ...other } = props;
  return <div {...other} />;
}

export default function OverridingInternalSlot() {
  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', width: 320, minHeight: 220 }}
    >
      <Autocomplete
        open
        options={['🆘 Need help', '✨ Improvement', '🚀 New feature', '🐛 Bug fix']}
        renderInput={(params) => <TextField {...params} />}
        slots={{
          popper: PopperComponent,
        }}
      />
    </Box>
  );
}
```
:::

### slotPropsのprop（The slotProps prop）

`slotProps`のpropは、コンポーネントの中のすべてのスロットのpropsを持つオブジェクトです。これを使うと、コンポーネントの内側のスロットへ渡す独自のpropsを決められます。

たとえば、次のコードは、[Autocomplete](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)コンポーネントのpopperのスロットに独自の`data-testid`を足す例です。

```jsx
<Autocomplete slotProps={{ popper: { 'data-testid': 'my-popper' } }} />
```

スロットごとのpropsには、コンポーネントの`ownerState`を受け取ってそのスロットのpropsを返すコールバックも渡せます。スロットのpropsをコンポーネントのpropsや内部の状態に合わせて変えたいときに使います。

```jsx
<Popover
  open={open}
  slotProps={{
    paper: (ownerState) => ({
      elevation: ownerState.open ? 8 : 0,
    }),
  }}
/>
```

主のコンポーネントに付けたそのほかのpropsも、すべてルートのスロットへ渡されます（`slotProps.root`に付けた場合と同じです）。次の2つの例は同じ結果になります。

```jsx
<Badge id="badge1">
```

```jsx
<Badge slotProps={{ root: { id: 'badge1' } }}>
```

:::message alert
`slotProps.root`とそのほかのpropsに同じキーがあり、値が違うときは、`slotProps.root`のpropsが優先されます。classesと`style`のpropはこの限りではなく、両方が合わせられます。
:::

### 型の安全性（Type safety）

`slotProps`のpropの型は、独自に渡した`slots`のpropに合わせて動的に変わりません。そのため、独自のスロットの型が既定のスロットと違うときは、TypeScriptのエラーを避けるために型を変換し、独自のスロットの型が正しいことを`satisfies`（TypeScript 4.9から使えます）で確かめる必要があります。

次の例は、[Avatar](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-data-display#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)コンポーネントの`img`のスロットを、[Next.jsのImage](https://nextjs.org/docs/app/api-reference/components/image)コンポーネントに替える例です。

```tsx
import Image, { ImageProps } from 'next/image';
import Avatar, { AvatarProps } from '@mui/material/Avatar';

<Avatar
  slots={{
    img: Image,
  }}
  slotProps={
    {
      img: {
        src: 'https://example.com/image.jpg',
        alt: 'Image',
        width: 40,
        height: 40,
        blurDataURL: 'data:image/png;base64',
      } satisfies ImageProps,
    } as AvatarProps['slotProps']
  }
/>;
```

## 推奨される使い方（Best practices）

スロットのスタイルを保ったまま要素だけを替えたいときは、`component`または`slotProps.{slot}.component`のpropを使います。

スロットのスタイルと機能を独自のコンポーネントに置き換えたいときは、`slots`のpropを使います。

`component`で上書きすると、その要素の属性をルートに直接付けられます。たとえば、Buttonのルートを`<li>`タグに替えた場合、`<li>`の属性である`value`をコンポーネントに直接付けられます。同じことを`slots.root`で行った場合は、TypeScriptのエラーを避けるために、この属性を`slotProps.root`のオブジェクトに書く必要があります。

複雑なコンポーネントのスロットを上書きするときは、レンダーされるDOM構造に気を付けてください。既定の構造から大きく離れると、意味のあるアクセシブルなHTMLの決まりを簡単に破ってしまいます。たとえば、インライン要素の中にブロックレベルの要素をうっかり入れ子にしてしまう場合です。

# APIリファレンス

## GlobalStyles API

ReactのGlobalStylesコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [カスタマイズの方法](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)

### インポート（Import）
```jsx
import GlobalStyles from '@mui/material/GlobalStyles';
// or
import { GlobalStyles } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| styles | array\| func\| number\| object\| string\| bool | グローバルに適用したいスタイルです。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/GlobalStyles/GlobalStyles.js)を見ることを検討してください。
