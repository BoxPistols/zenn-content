---
title: "カスタマイズ：カスタマイズの方法とコンポーネントの構造の上書き"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [Overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
- [GlobalStyles API](https://mui.com/material-ui/api/global-styles/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# カスタマイズの方法（How to customize）

用途に合わせたいくつかの方法を使い分けて、Material UIのコンポーネントをカスタマイズする方法を説明します。

Material UIには、コンポーネントのスタイルをカスタマイズする方法がいくつかあります。どれが最適かは、それぞれの状況によって決まります。対象の狭いものから広いものの順に、次の選択肢があります。

1. [一度だけのカスタマイズ](#1.-%E4%B8%80%E5%BA%A6%E3%81%A0%E3%81%91%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%881.-one-off-customization%EF%BC%89)
1. [再利用できるコンポーネント](#2.-%E5%86%8D%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%82%8B%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%882.-reusable-component%EF%BC%89)
1. [テーマでの全体の上書き](#3.-%E3%83%86%E3%83%BC%E3%83%9E%E3%81%A7%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%883.-global-theme-overrides%EF%BC%89)
1. [CSSでの全体の上書き](#4.-css%E3%81%A7%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%884.-global-css-override%EF%BC%89)

:::message
【この本の注釈】このページの要点
- 1つのインスタンスだけを変えるなら`sx` prop、何か所でも同じ上書きを使うなら`styled()`で作ったコンポーネントを使います
- コンポーネントの一部分は`.MuiSlider-thumb`のような`Mui[コンポーネント名]-[スロット名]`のクラス名で指定します
- `.Mui-selected`などの状態のクラスは、必ずコンポーネントのクラスと組み合わせて指定します
- アプリ全体のそろえ方はテーマの上書き、HTMLの要素への全体のスタイルは`GlobalStyles`か`MuiCssBaseline`の上書きで当てます
:::

:::message
[Material UIのスタイルのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-styling)を使うと、`sx`、`styled()`、テーマの上書き、グローバルなCSSのどれを選ぶかについての手引きを、AIのコーディングアシスタントに渡せます。
:::

## 1. 一度だけのカスタマイズ（1. One-off customization）

コンポーネントの1つのインスタンスだけのスタイルを変えるには、次の方法のどれかを使えます。

### `sx` prop（The `sx` prop）

ほとんどの場合、コンポーネントの1つのインスタンスにスタイルの上書きを加えるには、[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)が最適です。Material UIのすべてのコンポーネントで使えます。

デモ「SxProp」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)）

```html-embed
<div class="mui-demo"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-rw8jpk"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-success-main:#2e7d32;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-success-main:#66bb6a;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-rw8jpk{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:var(--mui-palette-success-main)}@media print{.css-rw8jpk{color-adjust:exact}}.css-rw8jpk.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-rw8jpk.MuiSlider-dragging .MuiSlider-thumb,.css-rw8jpk.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-rw8jpk{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider defaultValue={30} sx={{ width: 300, color: 'success.main' }} />
```

:::details SxProp.tsx（コードの全体、5行）
```tsx:SxProp.tsx
import Slider from '@mui/material/Slider';

export default function SxProp() {
  return <Slider defaultValue={30} sx={{ width: 300, color: 'success.main' }} />;
}
```
:::

### 入れ子のコンポーネントのスタイルを上書きする（Overriding nested component styles）

コンポーネントの特定の部分をカスタマイズするには、`sx` propの中で、Material UIが付けるクラス名を使えます。例として、`Slider`コンポーネントのつまみを円から四角に変えたいとします。

まず、ブラウザの開発者ツールで、上書きしたいコンポーネントのスロットのクラスを調べます。

Material UIがDOMに挿入するスタイルは、すべて[決まった形に従う](https://v6.mui.com/system/styles/advanced/#class-names)クラス名に基づいています。その形は`[hash]-Mui[Component name]-[name of the slot]`です。

この例では、スタイルは`.css-ae2u5c-MuiSlider-thumb`で当てられていますが、実際に対象にする必要があるのは`.MuiSlider-thumb`だけです。ここで`Slider`はコンポーネント、`thumb`はスロットです。このクラス名を使って`sx` propの中にCSSのセレクター（`& .MuiSlider-thumb`）を書き、上書きを加えます。

![dev-tools](https://mui.com/static/images/customization/dev-tools.png)

デモ「DevTools」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#overriding-nested-component-styles)）

```html-embed
<div class="mui-demo"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-creuwq"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-success-main:#2e7d32;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-success-main:#66bb6a;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-creuwq{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:var(--mui-palette-success-main)}@media print{.css-creuwq{color-adjust:exact}}.css-creuwq.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-creuwq.MuiSlider-dragging .MuiSlider-thumb,.css-creuwq.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-creuwq{padding:20px 0}}.css-creuwq .MuiSlider-thumb{border-radius:1px}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<Slider
  defaultValue={30}
  sx={{
    width: 300,
    color: 'success.main',
    '& .MuiSlider-thumb': {
      borderRadius: '1px',
    },
  }}
/>
```

:::details DevTools.tsx（コードの全体、16行）
```tsx:DevTools.tsx
import Slider from '@mui/material/Slider';

export default function DevTools() {
  return (
    <Slider
      defaultValue={30}
      sx={{
        width: 300,
        color: 'success.main',
        '& .MuiSlider-thumb': {
          borderRadius: '1px',
        },
      }}
    />
  );
}
```
:::

:::message alert
これらのクラス名は安定していないので、CSSのセレクターとしては使えません。
:::

:::message
【この本の注釈】補足：上の注意書きが指しているのは、`css-ae2u5c`のようなハッシュを含むクラス名です。前の段落のとおり、対象にするのはハッシュを除いた`.MuiSlider-thumb`のほうです。各コンポーネントは、これらのクラス名を`sliderClasses`のようなオブジェクトとしても公開していて、`sliderClasses.thumb`のように参照できます（根拠：MUI v9.6.0の型`@mui/material/Slider`の`sliderClasses`）。
:::

### クラス名でスタイルを上書きする（Overriding styles with class names）

独自のクラスでコンポーネントのスタイルを上書きしたい場合は、どのコンポーネントにもある`className` propを使えます。コンポーネントの特定の部分のスタイルを上書きするには、[`sx` propの節](#sx-prop%EF%BC%88the-sx-prop%EF%BC%89)の中の前の節「入れ子のコンポーネントのスタイルを上書きする」で説明したように、Material UIが付けるグローバルなクラスを使います。

いろいろなスタイルのライブラリでこの方法を使う例は、[スタイルのライブラリとの相互運用](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E3%83%A9%E3%82%A4%E3%83%96%E3%83%A9%E3%83%AA%E3%81%A8%E3%81%AE%E4%BD%B5%E7%94%A8%EF%BC%88style-library-interoperability%EF%BC%89)のガイドを見てください。

### 状態のクラス（State classes）

ホバー、フォーカス、無効、選択などの状態は、高いCSSの詳細度でスタイルが当てられています。これらをカスタマイズするには、詳細度を上げる必要があります。

次は、無効の状態と`Button`コンポーネントで、疑似クラス（`:disabled`）を使う例です。

```css
.Button {
  color: black;
}

/* Increase the specificity */
.Button:disabled {
  color: white;
}
```

```jsx
<Button disabled className="Button">
```

状態がWebの仕様に存在しないため、CSSの疑似クラスをいつも使えるとは限りません。`MenuItem`コンポーネントとその選択の状態を例にとります。この場合は、CSSの疑似クラスと同じように働く、Material UIの「状態のクラス」を使えます。`MenuItem`コンポーネントの特別な状態をカスタマイズするには、グローバルなクラス名`.Mui-selected`を対象にします。

```css
.MenuItem {
  color: black;
}

/* Increase the specificity */
.MenuItem.Mui-selected {
  color: blue;
}
```

```jsx
<MenuItem selected className="MenuItem">
```

この話題について詳しく知りたい場合は、[CSSの詳細度についてのMDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)を見ることを勧めます。

#### コンポーネントの1つの状態を上書きするのに、なぜ詳細度を上げる必要があるのか（Why do I need to increase specificity to override one component state?）

CSSの疑似クラスは詳細度が高くなっています。ネイティブの要素とそろえるために、Material UIの状態のクラスはCSSの疑似クラスと同じ詳細度を持ち、個々のコンポーネントの状態を対象にできるようにしています。

#### Material UIで使える独自の状態のクラスは何か（What custom state classes are available in Material UI?）

Material UIが生成する、次の[グローバルなクラス名](https://v6.mui.com/system/styles/advanced/#class-names)を使えます。

| 状態 | グローバルなクラス名 |
| :------------ | :------------------ |
| active | `.Mui-active` |
| checked | `.Mui-checked` |
| completed | `.Mui-completed` |
| disabled | `.Mui-disabled` |
| error | `.Mui-error` |
| expanded | `.Mui-expanded` |
| focus visible | `.Mui-focusVisible` |
| focused | `.Mui-focused` |
| readOnly | `.Mui-readOnly` |
| required | `.Mui-required` |
| selected | `.Mui-selected` |

:::message alert
状態のクラス名に直接スタイルを当てないでください。すべてのコンポーネントに影響し、どんな副作用が出るか分かりません。状態のクラスは、必ずコンポーネントと組み合わせて対象にしてください。
:::

```css
/* ❌ NOT OK */
.Mui-error {
  color: red;
}

/* ✅ OK */
.MuiOutlinedInput-root.Mui-error {
  color: red;
}
```

## 2. 再利用できるコンポーネント（2. Reusable component）

アプリケーションのいろいろな場所で同じ上書きを使い回すには、[`styled()`](https://mui.com/system/styled/)ユーティリティーで再利用できるコンポーネントを作ります。

デモ「StyledCustomization」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)）

```html-embed
<div class="mui-demo"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1a0h7kl"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1a0h7kl{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:#2e7d32}@media print{.css-1a0h7kl{color-adjust:exact}}.css-1a0h7kl.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1a0h7kl.MuiSlider-dragging .MuiSlider-thumb,.css-1a0h7kl.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1a0h7kl{padding:20px 0}}.css-1a0h7kl .MuiSlider-thumb:hover,.css-1a0h7kl .MuiSlider-thumb.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(46, 125, 50, 0.16)}.css-1a0h7kl .MuiSlider-thumb.Mui-active{box-shadow:0px 0px 0px 14px rgba(46, 125, 50, 0.16)}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<SuccessSlider defaultValue={30} />
```

:::details StyledCustomization.tsx（コードの全体、20行）
```tsx:StyledCustomization.tsx
import type { SliderProps } from '@mui/material/Slider';
import Slider from '@mui/material/Slider';
import { alpha, styled } from '@mui/material/styles';

const SuccessSlider = styled(Slider)<SliderProps>(({ theme }) => ({
  width: 300,
  color: theme.palette.success.main,
  '& .MuiSlider-thumb': {
    '&:hover, &.Mui-focusVisible': {
      boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`,
    },
    '&.Mui-active': {
      boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`,
    },
  },
}));

export default function StyledCustomization() {
  return <SuccessSlider defaultValue={30} />;
}
```
:::

### 動的な上書き（Dynamic overrides）

`styled()`ユーティリティーを使うと、コンポーネントのpropsに基づく動的なスタイルを加えられます。これは「動的なCSS」か「CSS変数」で行えます。

#### 動的なCSS（Dynamic CSS）

:::message alert
TypeScriptを使っている場合は、新しいコンポーネントのpropの型を更新する必要があります。
:::

デモ「DynamicCSS」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#dynamic-css)）

```html-embed
<div class="mui-demo"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Success</span></label><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-134vba9"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-134vba9{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-top:var(--mui-spacing);width:300px;margin-top:var(--mui-spacing)}@media print{.css-134vba9{color-adjust:exact}}.css-134vba9.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-134vba9.MuiSlider-dragging .MuiSlider-thumb,.css-134vba9.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-134vba9{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<React.Fragment>
  <FormControlLabel
    control={
      <Switch
        checked={success}
        onChange={handleChange}
        color="primary"
        value="dynamic-class-name"
      />
    }
    label="Success"
  />
  <StyledSlider success={success} defaultValue={30} sx={{ mt: 1 }} />
</React.Fragment>
```

:::details DynamicCSS.tsx（コードの全体、57行）
```tsx:DynamicCSS.tsx
import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import type { SliderProps } from '@mui/material/Slider';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

interface StyledSliderProps extends SliderProps {
  success?: boolean;
}

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'success',
})<StyledSliderProps>(({ theme }) => ({
  width: 300,
  variants: [
    {
      props: ({ success }) => success,
      style: {
        color: theme.palette.success.main,
        '& .MuiSlider-thumb': {
          [`&:hover, &.Mui-focusVisible`]: {
            boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`,
          },
          [`&.Mui-active`]: {
            boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`,
          },
        },
      },
    },
  ],
}));

export default function DynamicCSS() {
  const [success, setSuccess] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSuccess(event.target.checked);
  };

  return (
    <React.Fragment>
      <FormControlLabel
        control={
          <Switch
            checked={success}
            onChange={handleChange}
            color="primary"
            value="dynamic-class-name"
          />
        }
        label="Success"
      />
      <StyledSlider success={success} defaultValue={30} sx={{ mt: 1 }} />
    </React.Fragment>
  );
}
```
:::

```tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider, { SliderProps } from '@mui/material/Slider';

interface StyledSliderProps extends SliderProps {
  success?: boolean;
}

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'success',
})<StyledSliderProps>(({ success, theme }) => ({
  ...(success &&
    {
      // the overrides added when the new prop is used
    }),
}));
```

#### CSS変数（CSS variables）

デモ「DynamicCSSVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#css-variables)）

```html-embed
<div class="mui-demo"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Success</span></label><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1nm8zfe" style="--color: #1976d2; --box-shadow: rgb(25, 118, 210, .16);"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 30%;"></span></span></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1nm8zfe{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:var(--color);margin-top:var(--mui-spacing)}@media print{.css-1nm8zfe{color-adjust:exact}}.css-1nm8zfe.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1nm8zfe.MuiSlider-dragging .MuiSlider-thumb,.css-1nm8zfe.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1nm8zfe{padding:20px 0}}.css-1nm8zfe .MuiSlider-thumb:hover,.css-1nm8zfe .MuiSlider-thumb.Mui-focusVisible{box-shadow:0px 0px 0px 8px var(--box-shadow)}.css-1nm8zfe .MuiSlider-thumb.Mui-active{box-shadow:0px 0px 0px 14px var(--box-shadow)}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}</style>
```

```tsx
<React.Fragment>
  <FormControlLabel
    control={
      <Switch
        checked={vars === successVars}
        onChange={handleChange}
        color="primary"
        value="dynamic-class-name"
      />
    }
    label="Success"
  />
  <CustomSlider style={vars} defaultValue={30} sx={{ mt: 1 }} />
</React.Fragment>
```

:::details DynamicCSSVariables.tsx（コードの全体、53行）
```tsx:DynamicCSSVariables.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

const CustomSlider = styled(Slider)({
  width: 300,
  color: 'var(--color)',
  '& .MuiSlider-thumb': {
    [`&:hover, &.Mui-focusVisible`]: {
      boxShadow: '0px 0px 0px 8px var(--box-shadow)',
    },
    [`&.Mui-active`]: {
      boxShadow: '0px 0px 0px 14px var(--box-shadow)',
    },
  },
});

const successVars = {
  '--color': '#4caf50',
  '--box-shadow': 'rgb(76, 175, 80, .16)',
} as React.CSSProperties;

const defaultVars = {
  '--color': '#1976d2',
  '--box-shadow': 'rgb(25, 118, 210, .16)',
} as React.CSSProperties;

export default function DynamicCSSVariables() {
  const [vars, setVars] = React.useState<React.CSSProperties>(defaultVars);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVars(event.target.checked ? successVars : defaultVars);
  };

  return (
    <React.Fragment>
      <FormControlLabel
        control={
          <Switch
            checked={vars === successVars}
            onChange={handleChange}
            color="primary"
            value="dynamic-class-name"
          />
        }
        label="Success"
      />
      <CustomSlider style={vars} defaultValue={30} sx={{ mt: 1 }} />
    </React.Fragment>
  );
}
```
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

基本のスタイルを設定するのにすでに[CssBaseline](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-baseline#css%E3%81%AE%E5%9F%BA%E6%BA%96%EF%BC%88css-baseline%EF%BC%89)コンポーネントを使っている場合は、これらのグローバルなスタイルを、このコンポーネントへの上書きとして加えることもできます。この方法で同じことをするには、次のようにします。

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

たとえば、[Button](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#%E3%83%9C%E3%82%BF%E3%83%B3%EF%BC%88button%EF%BC%89)のルートのスロットは`<button>`要素です。このコンポーネントにはルートのスロットしかありません。より複雑なコンポーネントには、ほかに[内側のスロット](#%E5%86%85%E5%81%B4%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88interior-slots%EF%BC%89)があることもあります。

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

たとえば、[Autocomplete](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)は、ルートの`<div>`と、その中のいくつもの内側のスロットで構成されます。内側のスロットには、input、startDecorator、endDecorator、clearIndicator、popupIndicatorなど、それぞれが表す要素にちなんだ名前が付いています。

:::message
【この本の注釈】補足：v9.6.0のAutocompleteのスロットは、型では`root`・`chip`・`clearIndicator`・`popupIndicator`・`listbox`・`status`・`paper`・`popper`の8つで、`input`・`startDecorator`・`endDecorator`はありません（根拠：MUI v9.6.0の型の`AutocompleteSlots`）。
:::

### slotsのprop（The slots prop）

コンポーネントの内側のスロットを置き換えるには、`slots`のpropを使います。次の例は、[Autocomplete](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)コンポーネントのpopperのスロットを置き換え、ポップアップの機能を取り除くものです。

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

たとえば、次のコードは、[Autocomplete](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)コンポーネントのpopperのスロットに独自の`data-testid`を足す例です。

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

次の例は、[Avatar](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-data-display#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)コンポーネントの`img`のスロットを、[Next.jsのImage](https://nextjs.org/docs/app/api-reference/components/image)コンポーネントに替える例です。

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

- [カスタマイズの方法](#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)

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
