---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [CSS Layers](https://mui.com/material-ui/customization/css-layers/)
- [Shadow DOM](https://mui.com/material-ui/customization/shadow-dom/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# CSSのレイヤー（CSS Layers）

カスケードレイヤーを使ってMaterial UIのスタイルを生成する方法を説明します。

:::message
【この本の注釈】このページの要点
- 1つのレイヤーにするには、Next.jsでは`enableCssLayer`、Viteなどでは`StyledEngineProvider`の`enableCssLayer` propを使い、Material UIのスタイルを`@layer mui`に入れます
- Tailwind CSS v4と併用するときは、`@layer theme, base, mui, components, utilities;`でレイヤーの順番を決めます
- `createTheme`に`modularCssLayers: true`を渡すと、`mui.global`・`mui.components`・`mui.theme`・`mui.custom`・`mui.sx`の5つのレイヤーに分かれます
- 既存のアプリで`modularCssLayers`を有効にすると、詳細度の扱いが変わり、これまで効いていなかったテーマの上書きが効いて見た目が変わることがあります
:::

## カスケードレイヤーとは（What are cascade layers?）

カスケードレイヤーは、要素にスタイルを当てる順番を制御できるようにする、CSSの高度な機能です。カスケードレイヤーをよく知らない場合は、[MDNのドキュメント](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers)で詳しい概要を確かめてください。

カスケードレイヤーを使う利点は次のとおりです。

- 「詳細度の扱いの改善」：カスケードレイヤーでスタイルの順番を制御できるので、詳細度のぶつかり合いを避けやすくなります。たとえば、スタイルの既定の詳細度に阻まれずに、コンポーネントにテーマを当てられます。
- 「CSSフレームワークとの統合のしやすさ」：カスケードレイヤーを使うと、`!important`の指定なしで、Tailwind CSS v4のユーティリティクラスでMaterial UIのスタイルを上書きできます。
- 「デバッグのしやすさ」：カスケードレイヤーはブラウザの開発者ツールに表示されるので、どのスタイルがどの順番で当たっているかを確かめやすくなります。

## 1つのカスケードレイヤーにする（Implementing a single cascade layer）

この方法では、Material UIのすべてのコンポーネントとグローバルなスタイルを入れる1つのレイヤー、つまり`@layer mui`を作ります。Tailwind CSS v4のように`@layer`の指定を使う、ほかのスタイルの仕組みと統合するのに向いています。

### Next.jsのApp Router（Next.js App Router）

まず、[App Routerとの統合のガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-nextjs#app-router)に沿って、Next.jsでMaterial UIを使えるように設定します。そのあと、次の手順に沿って進めます。

1. ルートのレイアウトで[CSSのレイヤーの機能](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-nextjs#%E3%81%BB%E3%81%8B%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E6%96%B9%E6%B3%95%E3%81%A8%E3%81%AE%E4%BD%B5%E7%94%A8%EF%BC%88using-other-styling-solutions%EF%BC%89)を有効にします。

```tsx:src/app/layout.tsx
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

export default function RootLayout() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          {/* Your app */}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

2. Tailwind CSS v4と一緒に動くように、CSSファイルの先頭でレイヤーの順番を設定します。

```css:src/app/globals.css
@layer theme, base, mui, components, utilities;
```

### Next.jsのPages Router（Next.js Pages Router）

まず、[Pages Routerとの統合のガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-nextjs#pages-router)に沿って、Next.jsでMaterial UIを使えるように設定します。そのあと、次の手順に沿って進めます。

1. 独自の`_document`で[CSSのレイヤーの機能](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-nextjs#%E8%A8%AD%E5%AE%9A%EF%BC%88configuration%EF%BC%89-1)を有効にします。

```tsx:pages/_document.tsx
import {
  createEmotionCache,
  documentGetInitialProps,
} from '@mui/material-nextjs/v15-pagesRouter';

// ...

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const finalProps = await documentGetInitialProps(ctx, {
    emotionCache: createEmotionCache({ enableCssLayer: true }),
  });
  return finalProps;
};
```

2. 独自の`_app`で、クライアント側でも機能を有効にし、Tailwind CSS v4と一緒に動くように`GlobalStyles`コンポーネントでレイヤーの順番を設定します。`GlobalStyles`は`AppCacheProvider`の最初の子にする必要があります。

```tsx:pages/_app.tsx
import {
  AppCacheProvider,
  createEmotionCache,
} from '@mui/material-nextjs/v15-pagesRouter';
import GlobalStyles from '@mui/material/GlobalStyles';

// Used on the client. On the server, `props` carries the cache created in `_document`.
const clientCache = createEmotionCache({ enableCssLayer: true });

export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider emotionCache={clientCache} {...props}>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      <Component {...pageProps} />
    </AppCacheProvider>
  );
}
```

### Viteやそのほかのシングルページアプリケーション（Vite or any other SPA）

`src/main.tsx`に次の変更を加えます。

1. `StyledEngineProvider`コンポーネントに`enableCssLayer` propを渡します。
2. Tailwind CSS v4と一緒に動くように、`GlobalStyles`コンポーネントでレイヤーの順番を設定します。

```tsx:main.tsx
import { StyledEngineProvider } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyledEngineProvider enableCssLayer>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      {/* Your app */}
    </StyledEngineProvider>
  </React.StrictMode>,
);
```

## 複数のカスケードレイヤーにする（Implementing multiple cascade layers）

[1つのカスケードレイヤー](#1%E3%81%A4%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%B1%E3%83%BC%E3%83%89%E3%83%AC%E3%82%A4%E3%83%A4%E3%83%BC%E3%81%AB%E3%81%99%E3%82%8B%EF%BC%88implementing-a-single-cascade-layer%EF%BC%89)を設定したあとは、Material UIの中のスタイルを整理しやすいように、スタイルを複数のレイヤーに分けられます。こうすると、テーマを当てたり、`sx` propでスタイルを上書きしたりするのが簡単になります。

まず、[前の節](#1%E3%81%A4%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%B1%E3%83%BC%E3%83%89%E3%83%AC%E3%82%A4%E3%83%A4%E3%83%BC%E3%81%AB%E3%81%99%E3%82%8B%EF%BC%88implementing-a-single-cascade-layer%EF%BC%89)の手順に沿って、CSSのレイヤーの機能を有効にします。次に、新しいファイルを作り、Material UIの`ThemeProvider`を包むコンポーネントをexportします。最後に、`createTheme`関数に`modularCssLayers: true`のオプションを渡します。

```tsx:src/theme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

デモ「CssLayersInput」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-layers/#implementing-multiple-cascade-layers)）

```html-embed
<div class="mui-demo"><div class="MuiFormControl-root css-erpenz"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-i367u5" data-shrink="true" for="css-layers-input">Label</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl css-1slk44x"><span aria-invalid="false" id="css-layers-input" class="MuiInputBase-input MuiOutlinedInput-input css-18ms8tu" style="overflow: hidden; white-space: nowrap; width: 194px; max-width: 100%;"><span style="opacity: 0.42;">Type something</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1ja49h4"><legend class="css-2w30z5"><span class="notranslate" aria-hidden="true">​</span></legend></fieldset></div><p class="MuiFormHelperText-root MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-kriqa6">Helper text goes here</p></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}@layer components{.css-erpenz{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}}@layer components{.css-i367u5{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}}@layer components{.css-i367u5.Mui-focused{color:var(--mui-palette-primary-main)}}@layer components{.css-i367u5.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-i367u5.Mui-error{color:var(--mui-palette-error-main)}}@layer components{.css-i367u5{display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}}@layer components{.css-i367u5{position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1)}}@layer components{.css-i367u5{transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%}}@layer components{.css-i367u5{transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}}@layer components{.css-i367u5{z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}}@layer components{.css-i367u5{user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}}@layer sx{.css-i367u5{width:fit-content;transform:none;position:relative;margin-bottom:calc(0.25 * var(--mui-spacing));font-weight:500;pointer-events:auto}}@layer components{.css-1slk44x{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center}.css-1slk44x.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}}@layer components{.css-1slk44x{position:relative;border-radius:var(--mui-shape-borderRadius)}.css-1slk44x:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1slk44x:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1slk44x.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}}@layer components{.css-1slk44x.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}}@layer components{.css-1slk44x.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1slk44x.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}}@layer components{.css-18ms8tu{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%}.css-18ms8tu::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-18ms8tu::-moz-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-18ms8tu::-ms-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-18ms8tu:focus{outline:0}.css-18ms8tu:invalid{box-shadow:none}.css-18ms8tu::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-18ms8tu::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-18ms8tu::-moz-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-18ms8tu::-ms-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-18ms8tu:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}label[data-shrink=false]+.MuiInputBase-formControl .css-18ms8tu:focus::-moz-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}label[data-shrink=false]+.MuiInputBase-formControl .css-18ms8tu:focus::-ms-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-18ms8tu.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}}@layer components{.css-18ms8tu{animation-name:mui-auto-fill-cancel;animation-duration:10ms}@keyframes mui-auto-fill{from{animation-name:mui-auto-fill}}@keyframes mui-auto-fill-cancel{from{animation-name:mui-auto-fill-cancel}}.css-18ms8tu:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}}@layer components{.css-18ms8tu{padding:16.5px 14px}.css-18ms8tu:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}}@layer sx{.css-18ms8tu{padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing));height:2.5rem;box-sizing:border-box}}@layer components{.css-1ja49h4{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%}}@layer components{.css-1ja49h4{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}@layer components{.css-2w30z5{float:unset;width:auto;overflow:hidden}}@layer components{.css-2w30z5{padding:0;line-height:11px;max-width:0;transition:width 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}}@layer components{.css-kriqa6{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.css-kriqa6.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-kriqa6.Mui-error{color:var(--mui-palette-error-main)}}@layer components{.css-kriqa6{margin-left:14px;margin-right:14px}}@layer sx{.css-kriqa6{margin-left:0}}</style>
```

```tsx:CssLayersInput.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormHelperText from '@mui/material/FormHelperText';

const theme = createTheme({
  modularCssLayers: true,
  cssVariables: true,
});

export default function CssLayersInput() {
  return (
    <ThemeProvider theme={theme}>
      <FormControl variant="outlined">
        <InputLabel
          shrink
          htmlFor="css-layers-input"
          sx={{
            width: 'fit-content',
            transform: 'none',
            position: 'relative',
            mb: 0.25,
            fontWeight: 'medium',
            pointerEvents: 'auto',
          }}
        >
          Label
        </InputLabel>
        <OutlinedInput
          id="css-layers-input"
          placeholder="Type something"
          slotProps={{
            input: {
              sx: { py: 1.5, height: '2.5rem', boxSizing: 'border-box' },
            },
          }}
        />
        <FormHelperText sx={{ marginLeft: 0 }}>Helper text goes here</FormHelperText>
      </FormControl>
    </ThemeProvider>
  );
}
```

この機能を有効にすると、Material UIは次のレイヤーを生成します。

- `@layer mui.global`：`GlobalStyles`と`CssBaseline`コンポーネントによるグローバルなスタイル。
- `@layer mui.components`：Material UIのすべてのコンポーネントの基本のスタイル。
- `@layer mui.theme`：Material UIのすべてのコンポーネントに対するテーマのスタイル。
- `@layer mui.custom`：Material UIのものではない、styledで作ったコンポーネントの独自のスタイル。
- `@layer mui.sx`：`sx` propによるスタイル。

下の節では、よく使われるReactのフレームワークで、Material UIに複数のカスケードレイヤーを設定する方法を示します。

### Next.jsのApp Router（Next.js App Router）

```tsx:src/theme.tsx
'use client';
import React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx:src/app/layout.tsx
import AppTheme from '../theme';

export default function RootLayout() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <AppTheme>{/* Your app */}</AppTheme>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

### Next.jsのPages Router（Next.js Pages Router）

```tsx:src/theme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx:pages/_app.tsx
import {
  AppCacheProvider,
  createEmotionCache,
} from '@mui/material-nextjs/v15-pagesRouter';
import AppTheme from '../src/theme';

// Used on the client. On the server, `props` carries the cache created in `_document`.
const clientCache = createEmotionCache({ enableCssLayer: true });

export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider emotionCache={clientCache} {...props}>
      <AppTheme>
        <Component {...pageProps} />
      </AppTheme>
    </AppCacheProvider>
  );
}
```

```tsx:pages/_document.tsx
import {
  createEmotionCache,
  documentGetInitialProps,
} from '@mui/material-nextjs/v15-pagesRouter';

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const finalProps = await documentGetInitialProps(ctx, {
    emotionCache: createEmotionCache({ enableCssLayer: true }),
  });
  return finalProps;
};
```

### Viteやそのほかのシングルページアプリケーション（Vite or any other SPA）

```tsx:src/theme.tsx
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  modularCssLayers: true,
});

export default function AppTheme({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

```tsx:src/main.tsx
import AppTheme from './theme';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyledEngineProvider enableCssLayer>
      <AppTheme>{/* Your app */}</AppTheme>
    </StyledEngineProvider>
  </React.StrictMode>,
);
```

### ほかのスタイルの仕組みと一緒に使う（Usage with other styling solutions）

Tailwind CSS v4のような、ほかのスタイルの仕組みと統合するには、`modularCssLayers`の真偽値を、レイヤーの順番を書いた文字列に置き換えます。Material UIは`mui`という識別子を探し、正しい順番でレイヤーを生成します。

```diff:src/theme.tsx
 const theme = createTheme({
-  modularCssLayers: true,
+  modularCssLayers: '@layer theme, base, mui, components, utilities;',
 });
```

生成されるCSSは次のようになります。

```css
@layer theme, base, mui.global, mui.components, mui.theme, mui.custom, mui.sx, components, utilities;
```

### 注意点（Caveats）

独自のスタイルやテーマの上書きをすでに当てているアプリで`modularCssLayers`を有効にすると、有効にする前とあとで詳細度の扱いが違うため、UIの見た目が思いがけず変わることがあります。

たとえば、[Accordion](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-accordion#accordion)コンポーネントに次の[テーマのスタイルの上書き](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)を書いているとします。

```js
const theme = createTheme({
  components: {
    MuiAccordion: {
      styleOverrides: {
        root: {
          margin: 0,
        },
      },
    },
  },
});
```

既定では、アコーディオンが開いているときのmarginは、テーマで指定したものではなく既定のスタイルのものが使われます。既定のスタイルのほうがテーマのスタイルより詳細度が高いためです。そのため、このコードは効果がありません。

`modularCssLayers`のオプションを有効にすると、カスケードの順番でthemeのレイヤーがcomponentsのレイヤーより後ろにくるので、テーマで指定したmarginが優先されます。そのため、スタイルの上書きが当たり、アコーディオンは開いたときにmarginが無くなります。

デモ「CssLayersCaveat」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/css-layers/#caveats)）

```html-embed
<div class="mui-demo"><div><div class="MuiBox-root css-15qltjq"><span class="MuiTypography-root MuiTypography-body1 css-3g1kea">No CSS Layers</span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 css-1tc6ayg">With CSS Layers</span></div><div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded Mui-expanded MuiAccordion-gutters css-15bnkps" style="--Paper-shadow: var(--mui-shadows-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root Mui-expanded MuiAccordionSummary-gutters css-30k42" aria-expanded="true" aria-controls="panel1-content" id="panel1-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content Mui-expanded css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 1</span></span><span class="MuiAccordionSummary-expandIconWrapper Mui-expanded css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-entered css-1cbf1l2" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="panel1-header" id="panel1-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters css-15bnkps" style="--Paper-shadow: var(--mui-shadows-1);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root MuiAccordionSummary-gutters css-30k42" aria-expanded="false" aria-controls="panel2-content" id="panel2-header" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content css-1b8uc0m"><span class="MuiTypography-root MuiTypography-body1 css-fyswvn">Accordion 2</span></span><span class="MuiAccordionSummary-expandIconWrapper css-qk7dun"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div aria-labelledby="panel2-header" id="panel2-content" role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1bqocta">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</div></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-15qltjq{display:flex;align-items:center;justify-content:center;margin-bottom:16px}.css-3g1kea{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-right:8px;font-size:14px;color:var(--mui-palette-text-secondary)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-1tc6ayg{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-left:8px;font-size:14px;color:var(--mui-palette-text-secondary)}.css-15bnkps{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0;margin:0}.css-15bnkps::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:var(--mui-palette-divider);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-15bnkps:first-of-type::before{display:none}.css-15bnkps.Mui-expanded::before{opacity:0}.css-15bnkps.Mui-expanded:first-of-type{margin-top:0}.css-15bnkps.Mui-expanded:last-of-type{margin-bottom:0}.css-15bnkps.Mui-expanded+.css-15bnkps.Mui-expanded::before{display:none}.css-15bnkps.Mui-disabled{background-color:var(--mui-palette-action-disabledBackground)}.css-15bnkps:first-of-type{border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.css-15bnkps:last-of-type{border-bottom-left-radius:var(--mui-shape-borderRadius);border-bottom-right-radius:var(--mui-shape-borderRadius)}@supports (-ms-ime-align: auto){.css-15bnkps:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-15bnkps.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-30k42{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px calc(2 * var(--mui-spacing));font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-30k42.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-30k42{color-adjust:exact}}.css-30k42.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-30k42.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-30k42:hover:not(.Mui-disabled){cursor:pointer}.css-30k42.Mui-expanded{min-height:64px}.css-1b8uc0m{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1b8uc0m.Mui-expanded{margin:20px 0}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-qk7dun{display:flex;color:var(--mui-palette-action-active);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-qk7dun.Mui-expanded{transform:rotate(180deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1cbf1l2{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1bqocta{padding:var(--mui-spacing) calc(2 * var(--mui-spacing)) calc(2 * var(--mui-spacing))}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}</style>
```

:::details CssLayersCaveat.tsx（コード、84行）
```tsx:CssLayersCaveat.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';

export default function CssLayersCaveat() {
  const [cssLayers, setCssLayers] = React.useState(false);
  const theme = React.useMemo(() => {
    return createTheme({
      modularCssLayers: cssLayers,
      cssVariables: true,
      components: {
        MuiAccordion: {
          styleOverrides: {
            root: {
              margin: 0,
            },
          },
        },
      },
    });
  }, [cssLayers]);
  return (
    <div>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
        }}
      >
        <Typography
          component="span"
          sx={{ marginRight: '8px', fontSize: '14px', color: 'text.secondary' }}
        >
          No CSS Layers
        </Typography>
        <Switch checked={cssLayers} onChange={() => setCssLayers(!cssLayers)} />
        <Typography
          component="span"
          sx={{ marginLeft: '8px', fontSize: '14px', color: 'text.secondary' }}
        >
          With CSS Layers
        </Typography>
      </Box>
      <ThemeProvider theme={theme}>
        <div>
          <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography component="span">Accordion 1</Typography>
            </AccordionSummary>
            <AccordionDetails>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography component="span">Accordion 2</Typography>
            </AccordionSummary>
            <AccordionDetails>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </AccordionDetails>
          </Accordion>
        </div>
      </ThemeProvider>
    </div>
  );
}
```
:::

# シャドウDOM（Shadow DOM）

シャドウDOMを使うと、アプリの一部をカプセル化し、通常のDOMツリーに向けたグローバルなスタイルから切り離せます。

:::message
【この本の注釈】このページの要点
- シャドウDOMの中でスタイルを効かせるには、Emotionのキャッシュの`container`にシャドウルートを渡し、`CacheProvider`で包みます
- ポータルの出力先を`shadowRootElement`にするため、テーマで`MuiPopover`・`MuiPopper`・`MuiModal`の`container`の既定値を決めます
- Dialog・Menu・Tooltipなどは内部でこの3つを使うので、`container`を個別に渡す必要はありません
- CSSのテーマ変数を使うときは、`rootSelector: ':host'`と`colorSchemeNode`を設定します
:::

## Material UIでシャドウDOMを使う方法（How to use the shadow DOM with Material UI）

### 1. スタイル（1. Styles）

シャドウDOMは、要素に隠れた別のDOMを付けるための仕組みを持つAPIです。異なるコンポーネントの構造・スタイル・振る舞いを、ページのほかのコードから切り離し、衝突を防ぎたいときに役立ちます。詳しくは、[シャドウDOMについてのMDNのドキュメント](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)を参照してください。次のコードは、シャドウDOMの中でスタイルを当てる方法を示しています。

```tsx
const container = document.querySelector('#root');
const shadowContainer = container.attachShadow({ mode: 'open' });
const shadowRootElement = document.createElement('div');
shadowContainer.appendChild(shadowRootElement);

const cache = createCache({
  key: 'css',
  prepend: true,
  container: shadowContainer,
});

ReactDOM.createRoot(shadowRootElement).render(
  <CacheProvider value={cache}>
    <App />
  </CacheProvider>,
);
```

### 2. テーマ（2. Theme）

Menu、Dialog、PopoverなどのMaterial UIのコンポーネントは、[Portal](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-2#%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%AB%EF%BC%88portal%EF%BC%89)コンポーネントを使い、いまのDOMの階層の外にあるコンテナーへ新しい「サブツリー」をレンダーします。既定では、このコンテナーは`document.body`です。しかし、スタイルはシャドウDOMの中にしか当たらないため、ポータルもシャドウDOMのコンテナーの中にレンダーする必要があります。

```tsx
const theme = createTheme({
  components: {
    MuiPopover: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
    MuiPopper: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
    MuiModal: {
      defaultProps: {
        container: shadowRootElement,
      },
    },
  },
});

// ...

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

`container`のpropは、`Portal`を通して直接レンダーする基礎のコンポーネント（`Modal`・`Popover`・`Popper`）にだけ設定すれば足ります。より上位のコンポーネント（`Dialog`・`Menu`・`Tooltip`など）は、内部でこれらの基礎のコンポーネントをレンダーし、`container`のpropを自動で受け継ぎます。

### 3. CSSのテーマ変数（任意）（3. CSS theme variables (optional)）

:::message
TypeScriptを使っているときは、先に[テーマのインターフェースを拡張する](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-variables#typescript)必要があります。
:::

シャドウDOMの中で[CSSのテーマ変数](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-variables#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%EF%BC%88css-theme-variables%EF%BC%89)を使うには、CSS変数を作るためのセレクターを設定する必要があります。

```diff
 const theme = createTheme({
+  cssVariables: {
+    rootSelector: ':host',
+    colorSchemeSelector: 'class',
+  },
   components: {
     // ...same as above steps
   }
 })
```

最後に、`colorSchemeNode`のpropに、手順1の`shadowRootElement`を値として渡します。

```diff
 <ThemeProvider
   theme={theme}
+  colorSchemeNode={shadowRootElement}
 >
```

## デモ（Demo）

次の例では、シャドウDOMの外のコンポーネントはグローバルなスタイルの影響を受け、シャドウDOMの中のコンポーネントは受けないことがわかります。

デモ「ShadowDOMDemoNoSnap」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/shadow-dom/#demo)）

```jsx:ShadowDOMDemoNoSnap.jsx
export default function ShadowDOMDemoNoSnap() {
  return (
    <iframe
      title="codesandbox"
      src="https://codesandbox.io/embed/6vcl2f?view=Editor+%2B+Preview&module=%2Findex.tsx"
      style={{
        width: '100%',
        height: 350,
        border: 0,
      }}
      sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
    />
  );
}
```
