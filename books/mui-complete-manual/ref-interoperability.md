---
title: "連携：ほかのスタイルの書き方との併用（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Style library interoperability](https://mui.com/material-ui/integrations/interoperability/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スタイルのライブラリとの併用（Style library interoperability）

Material UIが提供するEmotionをもとにしたスタイルの仕組みを使えますが、素のCSSからstyled-componentsまで、すでに使い慣れている方法を使うこともできます。

このガイドでは、よく使われる代わりの方法を説明します。ここで使う考え方は、ほかのライブラリにも応用できます。次のスタイルの方法について例があります。

- [Plain CSS](#%E3%83%97%E3%83%AC%E3%83%BC%E3%83%B3%E3%81%AAcss%EF%BC%88plain-css%EF%BC%89)
- [Global CSS](#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)
- [Styled Components](#styled-components)
- [CSS Modules](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability-2#css-modules)
- [Emotion](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability-2#emotion)
- [Tailwind CSS v3](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability-2#tailwind-css-v3)
- [~~JSS~~ TSS](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability-3#jss-tss)

:::message
【この本の注釈】このページの要点
- 素のCSS、グローバルなCSS、CSS Modules、Tailwind CSS v3では、`StyledEngineProvider`の`injectFirst`でMaterial UIのスタイルを`<head>`の先頭に入れ、!importantなしで上書きできるようにします
- 子の要素（Sliderのthumbなど）は、`.MuiSlider-thumb`のようなクラス名を親のクラス名と組み合わせるか、`slotProps`で自分のクラス名を渡して指定します
- CSS Modulesでは、Material UIのクラス名（`.Mui-selected`など）を`:global`で指定します
- styled-componentsとEmotionでは、Material UIのテーマプロバイダーに渡したテーマを`styled()`の中で使えます
- JSSは使えなくなりました。`makeStyles`の形のAPIを使いたいときは`tss-react`を使います
:::

## プレーンなCSS（Plain CSS）

特別なことはせず、素のCSSだけを使います。

デモ「StyledComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#plain-css)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-19y8crd"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-19y8crd{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#20b2aa}@media print{.css-19y8crd{color-adjust:exact}}.css-19y8crd.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-19y8crd.MuiSlider-dragging .MuiSlider-thumb,.css-19y8crd.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-19y8crd{padding:20px 0}}.css-19y8crd:hover{color:#2e8b57}</style>
```

```tsx
<Slider defaultValue={30} />
<SliderCustomized defaultValue={30} />
```

:::details StyledComponents.tsx（コードの全体、20行）
```tsx:StyledComponents.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const SliderCustomized = styled(Slider)`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }
`;

export default function StyledComponents() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <SliderCustomized defaultValue={30} />
    </Box>
  );
}
```
:::

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/plain-css-fdue7)

```css:PlainCssSlider.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}
```

```jsx:PlainCssSlider.css
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './PlainCssSlider.css';

export default function PlainCssSlider() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className="slider" />
    </div>
  );
}
```

:::message
【この本の注釈】補足：原文では2つめのコードの題が`PlainCssSlider.css`になっていますが、中身はJavaScriptのコンポーネントです。ほかの節の書き方に合わせると`PlainCssSlider.js`のはずです（根拠：このページのGlobal CSSとCSS Modulesの節のコードの題）。
:::

### CSSを差し込む順番（CSS injection order）

注：多くのCSS-in-JSの方法は、スタイルをHTMLの`<head>`の末尾に差し込みます。そのため、自分で書いたスタイルよりMaterial UIのスタイルが優先されます。!importantを使わずに済ませるには、CSSを差し込む順番を変える必要があります。Material UIでの変え方を次の例で示します。

```jsx
import * as React from 'react';
import { StyledEngineProvider } from '@mui/material/styles';

export default function GlobalCssPriority() {
  return (
    <StyledEngineProvider injectFirst>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </StyledEngineProvider>
  );
}
```

:::message
【この本の注釈】補足：`StyledEngineProvider`には`injectFirst`のほかに`enableCssLayer`というpropもあります。これを使うと、Material UIのスタイルをCSSのカスケードレイヤーに入れ、差し込む順番ではなくレイヤーで優先順位を決められます（根拠：公式のCSS Layersのページ、v9.6.0の`StyledEngineProvider`の型）。
:::

注：Emotionを使っていて、アプリに独自のキャッシュを置いている場合は、そのキャッシュがMaterial UIのキャッシュより優先されます。差し込む順番を正しく保つには、prependのオプションを足す必要があります。例を次に示します。

```jsx
import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const cache = createCache({
  key: 'css',
  prepend: true,
});

export default function PlainCssPriority() {
  return (
    <CacheProvider value={cache}>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </CacheProvider>
  );
}
```

注：styled-componentsを使っていて、`StyleSheetManager`に独自の`target`を指定している場合は、そのtargetがHTMLの`<head>`の最初の要素になるようにしてください。どう実装するかを知りたい場合は、`@mui/styled-engine-sc`パッケージにある[`StyledEngineProvider`](https://github.com/mui/material-ui/blob/-/packages/mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.js)の実装を参照してください。

### 内側の要素（Deeper elements）

Sliderにスタイルを当てようとすると、thumbのような、Sliderの子の要素にも手を入れる必要が出てくるはずです。Material UIでは、子の要素はすべて詳細度が2に上がっています（`.parent .child {}`）。上書きを書くときも同じ形にする必要があります。

:::message
【この本の注釈】補足：`.MuiSlider-thumb`のクラス名は、コンポーネントの名前（`Slider`）とスロットの名前（`thumb`）からできています。スタイルを当てるときは、生成されたクラス名（`css-`で始まるもの）ではなく、この固定のクラス名を指定します（根拠：公式のHow to customizeのページ）。
:::

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-fhnqbn"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-fhnqbn{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#20b2aa}@media print{.css-fhnqbn{color-adjust:exact}}.css-fhnqbn.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-fhnqbn.MuiSlider-dragging .MuiSlider-thumb,.css-fhnqbn.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-fhnqbn{padding:20px 0}}.css-fhnqbn:hover{color:#2e8b57}.css-fhnqbn .MuiSlider-thumb{border-radius:1px}</style>
```

```tsx
<Slider defaultValue={30} />
<CustomizedSlider defaultValue={30} />
```

:::details StyledComponentsDeep.tsx（コードの全体、24行）
```tsx:StyledComponentsDeep.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const CustomizedSlider = styled(Slider)`
  color: #20b2aa;

  &:hover {
    color: #2e8b57;
  }

  & .MuiSlider-thumb {
    border-radius: 1px;
  }
`;

export default function StyledComponentsDeep() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <CustomizedSlider defaultValue={30} />
    </Box>
  );
}
```
:::

```css:PlainCssSliderDeep1.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}

.slider .MuiSlider-thumb {
  border-radius: 1px;
}
```

```jsx:PlainCssSliderDeep1.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './PlainCssSliderDeep1.css';

export default function PlainCssSliderDeep1() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className="slider" />
    </div>
  );
}
```

上の例は[既定の`className`の値](https://v6.mui.com/system/styles/advanced/)に頼っていますが、`slotProps`のAPIで自分のクラス名を渡すこともできます。

```css:PlainCssSliderDeep2.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}

.slider .thumb {
  border-radius: 1px;
}
```

```jsx:PlainCssSliderDeep2.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './PlainCssSliderDeep2.css';

export default function PlainCssSliderDeep2() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider
        defaultValue={30}
        className="slider"
        slotProps={{ thumb: { className: 'thumb' } }}
      />
    </div>
  );
}
```

## グローバルなCSS（Global CSS）

コンポーネントにクラス名をいちいち渡すのは手間がかかりすぎる場合は、[Material UIが生成するクラス名を指定できます](https://v6.mui.com/system/styles/advanced/)。

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/global-classnames-dho8k)

```css:GlobalCssSlider.css
.MuiSlider-root {
  color: #20b2aa;
}

.MuiSlider-root:hover {
  color: #2e8b57;
}
```

```jsx:GlobalCssSlider.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './GlobalCssSlider.css';

export default function GlobalCssSlider() {
  return <Slider defaultValue={30} />;
}
```

### CSSを差し込む順番（CSS injection order）

注：多くのCSS-in-JSの方法は、スタイルをHTMLの`<head>`の末尾に差し込みます。そのため、自分で書いたスタイルよりMaterial UIのスタイルが優先されます。!importantを使わずに済ませるには、CSSを差し込む順番を変える必要があります。Material UIでの変え方を次の例で示します。

```jsx
import * as React from 'react';
import { StyledEngineProvider } from '@mui/material/styles';

export default function GlobalCssPriority() {
  return (
    <StyledEngineProvider injectFirst>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </StyledEngineProvider>
  );
}
```

注：Emotionを使っていて、アプリに独自のキャッシュを置いている場合は、そのキャッシュがMaterial UIのキャッシュより優先されます。差し込む順番を正しく保つには、prependのオプションを足す必要があります。例を次に示します。

```jsx
import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const cache = createCache({
  key: 'css',
  prepend: true,
});

export default function GlobalCssPriority() {
  return (
    <CacheProvider value={cache}>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </CacheProvider>
  );
}
```

注：styled-componentsを使っていて、`StyleSheetManager`に独自の`target`を指定している場合は、そのtargetがHTMLの`<head>`の最初の要素になるようにしてください。どう実装するかを知りたい場合は、`@mui/styled-engine-sc`パッケージにある[`StyledEngineProvider`](https://github.com/mui/material-ui/blob/-/packages/mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.js)の実装を参照してください。

### 内側の要素（Deeper elements）

Sliderにスタイルを当てようとすると、thumbのような、Sliderの子の要素にも手を入れる必要が出てくるはずです。Material UIでは、子の要素はすべて詳細度が2に上がっています（`.parent .child {}`）。上書きを書くときも同じ形にする必要があります。

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements-2)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-fhnqbn"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-fhnqbn{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#20b2aa}@media print{.css-fhnqbn{color-adjust:exact}}.css-fhnqbn.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-fhnqbn.MuiSlider-dragging .MuiSlider-thumb,.css-fhnqbn.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-fhnqbn{padding:20px 0}}.css-fhnqbn:hover{color:#2e8b57}.css-fhnqbn .MuiSlider-thumb{border-radius:1px}</style>
```

```tsx
<Slider defaultValue={30} />
<CustomizedSlider defaultValue={30} />
```

:::details StyledComponentsDeep.tsx（コードの全体、24行）
```tsx:StyledComponentsDeep.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const CustomizedSlider = styled(Slider)`
  color: #20b2aa;

  &:hover {
    color: #2e8b57;
  }

  & .MuiSlider-thumb {
    border-radius: 1px;
  }
`;

export default function StyledComponentsDeep() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <CustomizedSlider defaultValue={30} />
    </Box>
  );
}
```
:::

```css:GlobalCssSliderDeep.css
.MuiSlider-root {
  color: #20b2aa;
}

.MuiSlider-root:hover {
  color: #2e8b57;
}

.MuiSlider-root .MuiSlider-thumb {
  border-radius: 1px;
}
```

```jsx:GlobalCssSliderDeep.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './GlobalCssSliderDeep.css';

export default function GlobalCssSliderDeep() {
  return <Slider defaultValue={30} />;
}
```

## Styled Components

![stars](https://img.shields.io/github/stars/styled-components/styled-components.svg?style=social&label=Star)
![npm](https://img.shields.io/npm/dm/styled-components.svg)

### 既定のスタイルエンジンを変える（Change the default styled engine）

Material UIのコンポーネントは、既定ではEmotionをスタイルエンジンとして使います。styled-componentsを使いたい場合は、[styled-componentsのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-routing-2#styled-components%E3%82%92%E4%BD%BF%E3%81%86%EF%BC%88using-styled-components%EF%BC%89)に従ってアプリを設定してください。

この方法を取ると、バンドルの大きさが減り、CSSを差し込む順番を設定する必要もなくなります。

スタイルエンジンを正しく設定したあとは、`@mui/material/styles`の[`styled()`](https://mui.com/system/styled/)ユーティリティを使い、テーマを直接参照できます。

デモ「StyledComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#change-the-default-styled-engine)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-19y8crd"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-19y8crd{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#20b2aa}@media print{.css-19y8crd{color-adjust:exact}}.css-19y8crd.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-19y8crd.MuiSlider-dragging .MuiSlider-thumb,.css-19y8crd.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-19y8crd{padding:20px 0}}.css-19y8crd:hover{color:#2e8b57}</style>
```

```tsx
<Slider defaultValue={30} />
<SliderCustomized defaultValue={30} />
```

:::details StyledComponents.tsx（コードの全体、20行）
```tsx:StyledComponents.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const SliderCustomized = styled(Slider)`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }
`;

export default function StyledComponents() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <SliderCustomized defaultValue={30} />
    </Box>
  );
}
```
:::

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/styled-components-interoperability-w9z9d)

```jsx
import * as React from 'react';
import Slider from '@mui/material/Slider';
import { styled } from '@mui/material/styles';

const CustomizedSlider = styled(Slider)`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }
`;

export default function StyledComponents() {
  return <CustomizedSlider defaultValue={30} />;
}
```

### 内側の要素（Deeper elements）

Sliderにスタイルを当てようとすると、thumbのような、Sliderの子の要素にも手を入れる必要が出てくるはずです。Material UIでは、子の要素はすべて詳細度が2に上がっています（`.parent .child {}`）。上書きを書くときも同じ形にする必要があります。

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements-3)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1v5z18m"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-fhnqbn"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1v5z18m{width:300px}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-fhnqbn{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;color:#20b2aa}@media print{.css-fhnqbn{color-adjust:exact}}.css-fhnqbn.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-fhnqbn.MuiSlider-dragging .MuiSlider-thumb,.css-fhnqbn.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-fhnqbn{padding:20px 0}}.css-fhnqbn:hover{color:#2e8b57}.css-fhnqbn .MuiSlider-thumb{border-radius:1px}</style>
```

```tsx
<Slider defaultValue={30} />
<CustomizedSlider defaultValue={30} />
```

:::details StyledComponentsDeep.tsx（コードの全体、24行）
```tsx:StyledComponentsDeep.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const CustomizedSlider = styled(Slider)`
  color: #20b2aa;

  &:hover {
    color: #2e8b57;
  }

  & .MuiSlider-thumb {
    border-radius: 1px;
  }
`;

export default function StyledComponentsDeep() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <CustomizedSlider defaultValue={30} />
    </Box>
  );
}
```
:::

上の例は[既定の`className`の値](https://v6.mui.com/system/styles/advanced/)に頼っていますが、`slotProps`のAPIで自分のクラス名を渡すこともできます。

```jsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';

const CustomizedSlider = styled((props) => (
  <Slider slotProps={{ thumb: { className: 'thumb' } }} {...props} />
))`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }

  & .thumb {
    border-radius: 1px;
  }
`;

export default function StyledComponentsDeep2() {
  return (
    <div>
      <Slider defaultValue={30} />
      <CustomizedSlider defaultValue={30} />
    </div>
  );
}
```
