---
title: "実験的なAPI：クラス名のジェネレーターと密度の強化"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [ClassName generator](https://mui.com/material-ui/experimental-api/classname-generator/)
- [Enhance density](https://mui.com/material-ui/experimental-api/enhance-density/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# クラス名のジェネレーター（ClassName generator）

クラス名の生成をビルド時に設定します。

このAPIは、非推奨になった[`createGenerateClassName`](https://v6.mui.com/system/styles/api/#creategenerateclassname-options-class-name-generator)の代わりとして、`@mui/material`（バージョン5.0.5）で導入されました。

:::message
【この本の注釈】このページの要点
- `ClassNameGenerator.configure`で、Material UIのコンポーネントが生成するグローバルなクラス名をまとめて変えられます
- 接頭辞を足す、`Mui`を外すといった設定ができますが、状態クラスは変えられません
- 設定は、どの`@mui/*`のimportよりも前に読み込む別のファイルに書きます
- テーマで上書きするときは、`[component]Classes`を使って生成されたクラス名を参照します
:::

:::message alert
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 準備（Setup）

既定では、Material UIはコンポーネントのスロットごとにグローバルなクラス名を生成します。たとえば、`<Button>Text</Button>`は次のHTMLを生成します。

```html
<button
  class="MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButtonBase-root css-1ujsas3"
>
  Text
</button>
```

Material UIのコンポーネントが生成するクラス名をすべてカスタマイズするには、別のJavaScriptのファイルを作り、`ClassNameGenerator`のAPIを使います。

```js
// create a new file called `MuiClassNameSetup.js` at the root or src folder.
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(
  // Do something with the componentName
  (componentName) => componentName,
);
```

そして、そのファイルを、エントリーのファイルの先頭で、どの`@mui/*`のimportよりも前に読み込みます。

```js
import './MuiClassNameSetup';
import Button from '@mui/material/Button';
// ...other component imports

function App() {
  return <Button>Text</Button>;
}
```

設定の例をいくつか示します。

### クラス名の接頭辞を変える（Change class name prefix）

```js
// MuiClassNameSetup.js
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure((componentName) => `foo-bar-${componentName}`);
```

その結果、HTMLは次のように変わります。

```html
<button
  class="foo-bar-MuiButton-root foo-bar-MuiButton-text foo-bar-MuiButton-textPrimary foo-bar-MuiButton-sizeMedium foo-bar-MuiButton-textSizeMedium foo-bar-MuiButtonBase-root css-1ujsas3"
>
  Button
</button>
```

### コンポーネントのクラス名を変える（Rename component class name）

Material UIのコンポーネントのクラス名は、どれも`${componentName}-${slot}`の形です。たとえば、[`Chip`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-data-display#%E3%83%81%E3%83%83%E3%83%97%EF%BC%88chip%EF%BC%89)のコンポーネント名は`MuiChip`で、すべての`<Chip />`要素のグローバルなクラス名に使われます。`Mui`の接頭辞は、次のようにして取り除いたり変えたりできます。

```js
// MuiClassNameSetup.js
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure((componentName) => componentName.replace('Mui', ''));
```

これで`Mui`のクラスが無くなります。

```html
<div
  class="Chip-root Chip-filled Chip-sizeMedium Chip-colorDefault Chip-filledDefault css-mttbc0"
>
  Chip
</div>
```

:::message alert
[状態クラス](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E7%8A%B6%E6%85%8B%E3%81%AE%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88state-classes%EF%BC%89)はコンポーネント名ではないため、変えることも取り除くこともできません。
:::

:::message
【この本の注釈】補足：状態クラスは、`Mui-selected`のように、ホバー・フォーカス・無効・選択などの状態を表すグローバルなクラス名です。CSSの疑似クラスと同じ詳細度で当たり、ウェブの仕様に無い状態にスタイルを当てるのに使います（根拠：公式のHow to customizeのページ）。
:::

## 注意点（Caveat）

- `ClassNameGenerator.configure`は、Material UIのコンポーネントをどれか1つでもimportするより前に呼び出す必要があります。
- テーマでのスタイル指定やカスタマイズでは、生成された正しいクラス名を得るために、常に`[component]Classes`を使ってください。

  ```diff
  +import { outlinedInputClasses } from '@mui/material/OutlinedInput';

   const theme = createTheme({
     components: {
       MuiOutlinedInput: {
         styleOverrides: {
           root: {
  -          '& .MuiOutlinedInput-notchedOutline': {
  +          // the result will contain the prefix.
  +          [`& .${outlinedInputClasses.notchedOutline}`]: {
               borderWidth: 1,
             }
           }
         }
       }
     }
   });
  ```

- このAPIはビルド時にだけ使ってください。
- 設定はアプリケーション全体のすべてのコンポーネントに当たります。アプリケーションの特定の部分だけを対象にすることはできません。

## フレームワークごとの例（Framework examples）

`ClassNameGenerator`の呼び出しを先頭に引き上げるため、初期化用のファイルを必ず作ります。

```js
// create a new file called `MuiClassNameSetup.js` at the root or src folder.
'use client'; // remove this line if you are not using React Server Components
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(
  // Do something with the componentName
  (componentName) => componentName,
);

export default null;
```

次に、フレームワークに応じて、メインのJavaScriptのソースでそのファイルを読み込みます。

### Next.js App Router

`/app/page.js`に`'use client'`ディレクティブを足し、初期化用のファイルを読み込みます。

```diff
+'use client';
+import './MuiClassNameSetup';
 import * as React from 'react';
 import Button from '@mui/material/Button';

 export default function Page() {
   return (
     <Button>Text</Button>
   );
 }
```

### Next.js Pages Router

`/pages/_app.js`で初期化用のファイルを読み込みます。

```diff
+import './MuiClassNameSetup';
 import * as React from 'react';
 import PropTypes from 'prop-types';
 import Head from 'next/head';

 export default function MyApp(props) {
   const { Component, pageProps } = props;

   return (
     <Component {...pageProps} />
   );
 }
```

### Create React App

`/src/index.js`で初期化用のファイルを読み込みます。

```diff
+import './MuiClassNameSetup';
 import * as React from 'react';
 import * as ReactDOM from 'react-dom';
 import App from './App';

 ReactDOM.render(<App />);
```

# 密度の強化（Enhance density）

Material UIのコンポーネント全体に、一貫した、調整できるサイズを当てます。

バージョン9.6から、Material UIは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、オプトインのテーマのエンハンサーを提供します。同じサイズのコントロールは同じ大きさの箱に収まり、1つの尺度ですべてをまとめて調整できます。

:::message
【この本の注釈】このページの要点
- `enhanceDensity`をテーマにかけると、コンポーネントの余白と高さが共通の7段階の尺度と`touchTarget`・`iconSize`に従います
- `theme.spacing('small')`のように、段階の名前でスペーシングを指定できます
- CSSテーマ変数のテーマでは、段階と2つのサイズがCSS変数としても出力され、ページの一部だけ密度を変えられます
- 尺度は`enhanceDensity`の2つめの引数で変えられますが、段階を足したり減らしたりはできません
- エンハンサーを使わないテーマの表示は変わりません
:::

:::message alert
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 使い方（Usage）

テーマに`enhanceDensity`をかけ、その結果を`ThemeProvider`に渡すと、プロバイダーの下のコンポーネントが新しい尺度を使い始めます。

```js
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';

const theme = enhanceDensity(createTheme());

function App() {
  return <ThemeProvider theme={theme}>{/* ... */}</ThemeProvider>;
}
```

次のデモは、サイズごとのButtonに`enhanceDensity`がどう効くかを示します。

エンハンサーを使うと、ButtonのCSSの実装は、ピクセルの数値の直書きから、新しいスペーシングの尺度と`touchTarget`のサイズに切り替わります。

デモ「EnhanceDensityDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#usage)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded css-1563cyy"><div class="MuiBox-root css-1rkhyt0"><div class="MuiBox-root css-rx2jjl"><div class="MuiBox-root css-mf6h92"><div class="MuiBox-root css-1obf64m"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1tir6o3" role="button" style="text-align: center;"><span class="MuiButton-icon MuiButton-startIcon css-wz7vvw"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><span>Button</span></span></div></div><svg class="MuiBox-root css-1co0tnf" aria-hidden="true" data-annotations="true"><defs><pattern id="_r_6_" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch" x1="0" y1="0" x2="0" y2="6" stroke-width="3"></line></pattern></defs><g class="pass-lines"><g class="tone-padding"><rect class="padding-box" x="249.34375" y="105" width="16" height="30"></rect><rect class="padding-box" x="352.65625" y="105" width="16" height="30"></rect><line class="leader" x1="257.34375" y1="135" x2="257.34375" y2="158"></line><line class="leader" x1="360.65625" y1="135" x2="360.65625" y2="158"></line><line class="leader" x1="257.34375" y1="158" x2="360.65625" y2="158"></line><line class="leader" x1="309" y1="158" x2="309" y2="168"></line><text x="309" y="184" text-anchor="middle">medium (16px)</text></g><g class="tone-gap"><rect class="gap-box" fill="url(#_r_6_)" x="284.9375" y="105" width="8" height="30"></rect><line class="leader" x1="288.9375" y1="105" x2="288.9375" y2="82"></line><line class="leader" x1="288.9375" y1="82" x2="288.9375" y2="72"></line><text x="288.9375" y="66" text-anchor="middle">xSmall (8px)</text></g><g><rect class="slot-outline" x="266.34375" y="111.203125" width="17.59375" height="17.59375"></rect><line class="leader" x1="265.34375" y1="120" x2="226.34375" y2="120"></line><line class="leader" x1="226.34375" y1="120" x2="216.34375" y2="120"></line><text x="212.34375" y="120" text-anchor="end" dominant-baseline="middle">0.8lh (19.6px)</text></g><g><line class="dim" x1="379.65625" y1="104" x2="379.65625" y2="136"></line><line class="dim" x1="375.65625" y1="104" x2="383.65625" y2="104"></line><line class="dim" x1="375.65625" y1="136" x2="383.65625" y2="136"></line><text x="389.65625" y="120" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g></g><g class="pass-labels"><g class="tone-padding"><rect class="padding-box" x="249.34375" y="105" width="16" height="30"></rect><rect class="padding-box" x="352.65625" y="105" width="16" height="30"></rect><line class="leader" x1="257.34375" y1="135" x2="257.34375" y2="158"></line><line class="leader" x1="360.65625" y1="135" x2="360.65625" y2="158"></line><line class="leader" x1="257.34375" y1="158" x2="360.65625" y2="158"></line><line class="leader" x1="309" y1="158" x2="309" y2="168"></line><text x="309" y="184" text-anchor="middle">medium (16px)</text></g><g class="tone-gap"><rect class="gap-box" fill="url(#_r_6_)" x="284.9375" y="105" width="8" height="30"></rect><line class="leader" x1="288.9375" y1="105" x2="288.9375" y2="82"></line><line class="leader" x1="288.9375" y1="82" x2="288.9375" y2="72"></line><text x="288.9375" y="66" text-anchor="middle">xSmall (8px)</text></g><g><rect class="slot-outline" x="266.34375" y="111.203125" width="17.59375" height="17.59375"></rect><line class="leader" x1="265.34375" y1="120" x2="226.34375" y2="120"></line><line class="leader" x1="226.34375" y1="120" x2="216.34375" y2="120"></line><text x="212.34375" y="120" text-anchor="end" dominant-baseline="middle">0.8lh (19.6px)</text></g><g><line class="dim" x1="379.65625" y1="104" x2="379.65625" y2="136"></line><line class="dim" x1="375.65625" y1="104" x2="383.65625" y2="104"></line><line class="dim" x1="375.65625" y1="136" x2="383.65625" y2="136"></line><text x="389.65625" y="120" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g></g></svg></div></div><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><div class="MuiBox-root css-1dj040h"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked Mui-checked css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Enhance density</span></label><div class="MuiFormControl-root MuiTextField-root css-njermc"><div class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-45yrea" data-shrink="true" id="_r_3_-label">Button size</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall MuiSelect-root css-2dsasy"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_3_-label" id="_r_3_" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-mpvdoh">medium</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Button size</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.css-1tir6o3{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.MuiInputBase-root:has(> .css-mpvdoh){--_endAdornment:0px}.MuiInputBase-root:has(> .css-mpvdoh){--_caret:32px}.MuiInputBase-root:has(> .css-mpvdoh ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1563cyy{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);width:100%}.css-1rkhyt0{overflow-x:auto;padding:calc(2 * var(--mui-spacing))}.css-rx2jjl{position:relative;width:100%;min-width:520px;height:240px;margin-left:auto;margin-right:auto}.css-mf6h92{position:absolute;inset:0;display:grid;place-items:center}.css-1obf64m{display:contents}.css-1tir6o3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1tir6o3{color-adjust:exact}}.css-1tir6o3:hover{text-decoration:none}.css-1tir6o3.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1tir6o3.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1tir6o3:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-wz7vvw{display:inherit;align-items:center;margin-right:8px;margin-left:-4px;margin:0}.css-wz7vvw::before{content:"\200b";width:0;overflow:hidden}.css-wz7vvw>*:nth-of-type(1){font-size:20px}.css-wz7vvw>*:nth-of-type(1){font-size:0.8lh}.css-19pv163{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:16px}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-1dj040h{padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);display:flex;align-items:center;justify-content:center;gap:calc(3 * var(--mui-spacing));flex-wrap:wrap}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-njermc{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;min-width:120px}.css-45yrea{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-45yrea.Mui-focused{color:var(--mui-palette-primary-main)}.css-45yrea.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-45yrea.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-mpvdoh{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.css-mpvdoh:focus{border-radius:0}.css-mpvdoh.Mui-disabled{cursor:default}.css-mpvdoh[multiple]{height:auto}.css-mpvdoh:not([multiple]) option,.css-mpvdoh:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-mpvdoh~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-mpvdoh:focus{border-radius:var(--mui-shape-borderRadius)}.css-mpvdoh.css-mpvdoh.css-mpvdoh{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-mpvdoh.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-mpvdoh::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-mpvdoh:focus{outline:0}.css-mpvdoh:invalid{box-shadow:none}.css-mpvdoh::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-mpvdoh::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-mpvdoh:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-mpvdoh.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-mpvdoh:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-mpvdoh:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-mpvdoh:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-1co0tnf{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:1200;color:var(--mui-palette-text-secondary);font-size:13px}.css-1co0tnf text{fill:currentColor;stroke:var(--mui-palette-background-paper);stroke-width:4;stroke-linejoin:round;paint-order:stroke}.css-1co0tnf .pass-lines text{display:none}.css-1co0tnf .pass-labels line,.css-1co0tnf .pass-labels rect,.css-1co0tnf .pass-labels path{display:none}.css-1co0tnf .dim{stroke:currentColor;fill:none}.css-1co0tnf .leader{stroke:currentColor;fill:none;stroke-dasharray:3 3;opacity:0.6}.css-1co0tnf .padding-box{fill:#c3e5a5;fill-opacity:0.7;stroke:#7ba85a}.css-1co0tnf .margin-box{fill:#f8cb9c;fill-opacity:0.7;stroke:#d99a5b}.css-1co0tnf .slot-outline{fill:none;stroke:currentColor;stroke-dasharray:2 2;opacity:0.6}.css-1co0tnf .gap-box{stroke:#9b6cd9;stroke-dasharray:2 2}.css-1co0tnf .hatch{stroke:#9b6cd9;opacity:0.55}.css-1co0tnf .tone-padding{color:#4f7a35}.css-1co0tnf .tone-margin{color:#a8641c}.css-1co0tnf .tone-gap{color:#6c3fb0}*:where([data-theme="dark"]) .css-1co0tnf .tone-padding{color:#a9d18a}*:where([data-theme="dark"]) .css-1co0tnf .tone-margin{color:#f0b47a}*:where([data-theme="dark"]) .css-1co0tnf .tone-gap{color:#c9adf0}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details EnhanceDensityDemo.tsx（コード、160行）
```tsx:EnhanceDensityDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const colorSchemes = { light: true, dark: true };

const defaultTheme = createTheme({ colorSchemes });
const densityTheme = enhanceDensity(createTheme({ colorSchemes }));

const STAGE_WIDTH = 520;
const STAGE_HEIGHT = 240;

const tokens = {
  gap: 'xSmall',
  icon: '0.8lh',
  bySize: {
    small: {
      height: 'touchTarget - xxSmall',
      padding: 'small',
    },
    medium: { height: 'touchTarget', padding: 'medium' },
    large: {
      height: 'touchTarget + small',
      padding: 'large',
    },
  },
};

type Size = keyof typeof tokens.bySize;

const SIZES = Object.keys(tokens.bySize) as Size[];

function claimsFor(enhanced: boolean, size: Size): Claim[] {
  const named = (token: string) => (enhanced ? token : undefined);
  const claims: Claim[] = [
    {
      on: '.MuiButton-root',
      aspect: 'padding',
      axis: 'inline',
      token: named(tokens.bySize[size].padding),
      route: { gutter: 'bottom' },
    },
    {
      on: '.MuiButton-root',
      aspect: 'gap',
      token: named(tokens.gap),
      route: { gutter: 'top' },
    },
    {
      on: '.MuiButton-startIcon svg',
      aspect: 'icon',
      token: named(tokens.icon),
      route: { gutter: 'left' },
    },
  ];
  if (enhanced) {
    claims.push({
      on: '.MuiButton-root',
      aspect: 'touch-target',
      token: tokens.bySize[size].height,
      route: { gutter: 'right' },
    });
  }
  return claims;
}

export default function EnhanceDensityDemo() {
  // @focus-start @padding 1
  const [enhanced, setEnhanced] = React.useState(true);
  const [size, setSize] = React.useState<Size>('medium');
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, claimsFor(enhanced, size));

  return (
    <Paper variant="outlined" sx={{ width: '100%' }}>
      <Box sx={{ overflowX: 'auto', p: 2 }}>
        <Box
          ref={stageRef}
          sx={{
            position: 'relative',
            width: '100%',
            minWidth: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            mx: 'auto',
          }}
        >
          <ThemeProvider theme={enhanced ? densityTheme : defaultTheme}>
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Box ref={demoRef} sx={{ display: 'contents' }}>
                <Button variant="outlined" size={size} startIcon={<AddIcon />}>
                  <span>Button</span>
                </Button>
              </Box>
            </Box>
          </ThemeProvider>
          {state ? <Annotate items={state.items} bounds={state.bounds} /> : null}
        </Box>
      </Box>
      <Divider />
      <Box
        sx={{
          px: 2,
          py: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          flexWrap: 'wrap',
        }}
      >
        <FormControlLabel
          control={
            <Switch
              checked={enhanced}
              onChange={(event) => setEnhanced(event.target.checked)}
            />
          }
          label="Enhance density"
        />
        <TextField
          select
          size="small"
          label="Button size"
          value={size}
          onChange={(event) => setSize(event.target.value as Size)}
          sx={{ minWidth: 120 }}
        >
          {SIZES.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    </Paper>
  );
  // @focus-end
}
```
:::

エンハンサーは、Buttonのように子要素の間隔をマージンで取るコンポーネントも、代わりに`gap`プロパティを使う形に新しくします。これにより、コンポーネントが崩れにくくなり、カスタマイズもしやすくなります。

ほかの点でも変わるコンポーネントがあります。

- FormControlLabelは、自分ではマージンを足さなくなります。FormGroupはラベルの間隔を`gap`で取るので、ラベルをFormGroupの外に置くときは、間隔を自分で足してください。
- ButtonとToggleButtonは、どのサイズでも`theme.typography.button`を使います。エンハンサーが無いと、smallとlargeのサイズは13pxと15pxの文字を使います。

:::message
`enhanceDensity`は完全にオプトインです。エンハンサーを使わないテーマは、これまでとまったく同じようにレンダーされます。
:::

## 利点（Benefits）

### 一貫したサイズ（Consistent sizing）

エンハンサーでは、サイズの変数を2つ設定できます。

- `touchTarget`（既定値は32px）：中くらいの操作できるコントロールの高さです。ライブラリ全体に当てられ、同じサイズのコントロールが同じ大きさの箱を持ちます。既定では、小さいコントロールは28px、大きいコントロールは44pxです。
- `iconSize`（既定値は16px）：中くらいのアイコンのサイズです。`SvgIcon`と、IconButton・Checkbox・Radio・Chip（削除のアイコンを除く）の中のアイコン、Selectのキャレットに当てられます。既定では、小さいアイコンは12px、大きいアイコンは24pxです。

:::message
エンハンサーが無いと、中くらいのアイコンは24pxです。既定の`iconSize`では、上に挙げたアイコンは16pxでレンダーされます。次のアイコンは自分のサイズを保ちます：Buttonの先頭と末尾のアイコン、Alertのアイコン、StepIcon、Paginationの矢印、Chipの削除のアイコン。
:::

```ts
const theme = enhanceDensity(createTheme(), {
  touchTarget: 40,
  iconSize: 20,
});
```

デモ「TouchTargetDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#consistent-sizing)）

:::details TouchTargetDemo.tsx（コード、158行）
```tsx:TouchTargetDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import SettingsIcon from '@mui/icons-material/Settings';
import StarIcon from '@mui/icons-material/Star';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const TOUCH_STEPS = [32, 36, 40, 44];
const ICON_STEPS = [12, 14, 16, 20, 24];

const ITEMS = [
  { label: 'Inbox', icon: <InboxIcon /> },
  { label: 'Starred', icon: <StarIcon /> },
  { label: 'Drafts', icon: <DraftsIcon /> },
  { label: 'Settings', icon: <SettingsIcon /> },
];

const CLAIMS: Claim[] = [
  {
    on: '.MuiListItemButton-root',
    aspect: 'touch-target',
    token: 'touchTarget',
    route: { gutter: 'right' },
  },
  {
    on: '.MuiListItemIcon-root',
    aspect: 'icon',
    token: 'iconSize',
    route: { gutter: 'left' },
  },
];

function Knob({
  label,
  value,
  steps,
  onChange,
}: {
  label: string;
  value: number;
  steps: number[];
  onChange: (next: number) => void;
}) {
  return (
    <Box sx={{ px: 3, py: 1.5 }}>
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        <code>{label}</code>
      </Typography>
      <Slider
        value={value}
        onChange={(event, next) => onChange(next as number)}
        step={null}
        min={steps[0]}
        max={steps[steps.length - 1]}
        marks={steps.map((step) => ({ value: step, label: `${step}` }))}
        valueLabelDisplay="off"
        aria-label={label}
      />
    </Box>
  );
}

const themes = new Map<string, ReturnType<typeof enhanceDensity>>();
function themeFor(touchTarget: number, iconSize: number) {
  const key = `${touchTarget}:${iconSize}`;
  let theme = themes.get(key);
  if (!theme) {
    theme = enhanceDensity(
      createTheme({ colorSchemes: { light: true, dark: true } }),
      {
        touchTarget,
        iconSize,
      },
    );
    themes.set(key, theme);
  }
  return theme;
}

export default function TouchTargetDemo() {
  // @focus-start @padding 1
  const [touchTarget, setTouchTarget] = React.useState(32);
  const [iconSize, setIconTarget] = React.useState(16);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, CLAIMS);

  const theme = React.useMemo(
    () => themeFor(touchTarget, iconSize),
    [touchTarget, iconSize],
  );

  return (
    <Paper variant="outlined" sx={{ width: '100%' }}>
      <Box sx={{ overflowX: 'auto', py: 2 }}>
        <Box ref={stageRef} sx={{ position: 'relative', minWidth: 440 }}>
          <ThemeProvider theme={theme}>
            <Box
              ref={demoRef}
              component="nav"
              aria-label="mailbox folders"
              sx={{ width: 240, mx: 'auto' }}
            >
              <List disablePadding>
                {ITEMS.map((item, index) => (
                  <React.Fragment key={item.label}>
                    {index > 0 ? <Divider component="li" /> : null}
                    <ListItem disablePadding>
                      <ListItemButton>
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            </Box>
          </ThemeProvider>
          {state ? <Annotate items={state.items} bounds={state.bounds} /> : null}
        </Box>
      </Box>
      <Divider />
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <Knob
          label="iconSize"
          value={iconSize}
          steps={ICON_STEPS}
          onChange={setIconTarget}
        />
        <Box sx={{ borderLeft: '1px solid', borderColor: 'divider' }}>
          <Knob
            label="touchTarget"
            value={touchTarget}
            steps={TOUCH_STEPS}
            onChange={setTouchTarget}
          />
        </Box>
      </Box>
    </Paper>
  );
  // @focus-end
}
```
:::

:::message
サイズが1つしかない操作できるコンポーネントと、`size="medium"`のものは、少なくとも`touchTarget`の大きさを占めます。

`small`のサイズのpropを持つ操作できるコンポーネントは、WCAG 2.2の最小のターゲットサイズである24×24px以上のタッチ領域を保ちます。

- Checkbox、Radio、Switch、グループにしたToggleButton、縦向きのButtonGroupの中のボタンは、24pxまで大きくなります。
- Button、IconButton、ToggleButton、PaginationItem、クリックできるChipは、サイズを保ちます。透明な`::before`がタッチ領域を広げ、マージンでその場所を確保して、近くのコントロールと重ならないようにします。横向きのButtonGroupでは、代わりにグループがその場所を確保します。

密なListItemButtonも24pxまで大きくなります。コンポーネントがすでに24px以上の高さなら、何も変わりません。
:::

### スペーシングの尺度（Spacing scale）

すべてのコンポーネントが、同じ決まった段階の組から余白とサイズを取ります。そのため、コンポーネントをまたいでそろうべき部分は同じ値を共有します。

| 段階 | 値 | 主な用途 |
| :-------- | :---- | :------------------------------------ |
| `xxSmall` | 4px   | アイコンとラベルの間隔、詰めた内側の余白 |
| `xSmall`  | 8px   | 詰めたパディング、小さいコントロールの内側の余白 |
| `small`   | 12px  | 既定の行内のパディング |
| `medium`  | 16px  | コンテナーのパディング |
| `large`   | 24px  | 大きい行内のパディング、ダイアログのマージン |
| `xLarge`  | 32px  | 広い内側の余白 |
| `xxLarge` | 48px  | 大きい面 |

中くらいのコントロールの高さは、上で説明した`touchTarget`です。ほかの高さは、そこに段階を1つ足すか引くかで決まります。小さいコントロールは`touchTarget`から`xxSmall`を引いたもの、大きいコントロールは`touchTarget`に`small`を足したもの、小さい表の行は`touchTarget`に`xxSmall`を足したもの、中くらいの表の行は`touchTarget`に`xxSmall`を2つ足したものです。

これらはテーマのスペーシングの単位の倍数ではなく絶対的な値なので、`spacing`を何に設定しても`small`は12pxです。値を変えるには、[カスタムの尺度](#%E5%B0%BA%E5%BA%A6%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customizing-the-scale%EF%BC%89)を渡します。

この尺度は、すでに使っているスペーシングのAPIの上に載っています。覚える新しい関数も、テーマの新しい項目もありません。[`theme.spacing()`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B7%E3%83%B3%E3%82%B0%EF%BC%88spacing%EF%BC%89)は、これまで受け付けていた数値やCSSの値に加えて段階の名前も解決し、先頭にダッシュを付けると段階の値を負にします。

```js
const theme = enhanceDensity(createTheme());

theme.spacing('small'); // '12px'
theme.spacing('-xSmall'); // '-8px'

<Box sx={{ p: 'small', gap: 'xSmall' }} />;
// .Box-hashed-class { padding: 12px; gap: 8px; }
```

:::message alert
自分の`styleOverrides`は、`enhanceDensity`に渡すテーマのほうに足してください。エンハンサーはあなたの上書きを最後の層として残すので、密度の値より優先されます。あとから`createTheme(enhancedTheme, { components: ... })`で足すと、上書きしたスロットがまるごと置き換わり（配列の値はマージされません）、そのスロットの密度のスタイルが知らないうちに失われます。
:::

テーマでのコンポーネントの上書きでこの尺度を使うには、テーマを受け取って`theme.spacing(<scale>)`を呼ぶコールバックを書きます。

```js
const customTheme = enhanceDensity(
  createTheme({
    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({ padding: theme.spacing('medium') }),
        },
      },
    },
  }),
);
```

### CSS変数への対応（CSS variables support）

[CSSテーマ変数](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-variables#css%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E5%A4%89%E6%95%B0%EF%BC%88css-theme-variables%EF%BC%89)で作ったテーマでは、段階はグローバルなCSS変数としても出力され、`theme.spacing()`はその変数への参照を返します。代わりの値として段階のpxの値が付きます。

```js
const theme = enhanceDensity(createTheme({ cssVariables: true }));

theme.spacing('small'); // 'var(--mui-spacing-small, 12px)'

// A step given an explicit value falls back to that length:
const dense = enhanceDensity(createTheme({ cssVariables: true }), {
  spacing: { small: 8 },
});

dense.spacing('small'); // 'var(--mui-spacing-small, 8px)'
```

段階の変数は`--mui-spacing`の倍数ではなく、ただのpxの値で定義されます。そのため、CSSからスペーシングの単位を上書きすると`theme.spacing(2)`は変わりますが、名前の付いた段階は変わりません。

つまり、この尺度はふつうのCSSから読むことも上書きすることもでき、ページの一部の領域だけを対象にすることもできます。

```css
.dense-region {
  --mui-spacing-medium: 12px;
}
```

サイズの2つの定数も変数として出力されます。

```css
.compact-region {
  --mui-touchTarget: 28px;
  --mui-iconSize: 14px;
}
```

:::message alert
入れ子の`ThemeProvider`は、そのテーマが外側のテーマと同じ`cssVarPrefix`でCSS変数を使っていると、自分の尺度を当てません。入れ子のプロバイダーは自分のスタイルシートを出力しないので、中のコンポーネントは外側のテーマの変数を読みます。ページの一部の密度を変えるには、上に示したようにラッパー要素で変数を上書きするか、内側のテーマに別の`cssVarPrefix`を付けてください。
:::

:::message
【この本の注釈】補足：`cssVarPrefix`は、CSS変数の接頭辞（既定は`--mui`）を変える設定で、`createTheme({ cssVariables: { cssVarPrefix: 'any' } })`のように指定します（根拠：公式のCSS theme variablesのConfigurationのページ）。
:::

これらは箱の間隔ではなく箱の大きさを決めるものなので、スペーシングのキーではありません。代わりにテーマから読み取ります。

```js
const Control = styled('div')(({ theme }) => ({
  height: (theme.vars || theme).touchTarget,
}));
```

CSSテーマ変数のテーマでは、`theme.vars`が変数への参照を返すので、値はCSSでの上書きにも従います。そうでないテーマでは、テーマが長さの値そのものを持っています。

:::message
`theme.spacing()`は`touchTarget`と`iconSize`を解決しません。また、どちらも`enhanceDensity`をかけるまでは`undefined`です。
:::

### TypeScript

`enhanceDensity`が返すテーマには、`touchTarget`と`iconSize`の型が付いています。`styled`や`sx`のコールバックなど、どこでも`Theme`の型にこれらを持たせ、`theme.spacing()`の候補に段階の名前を出すには、アプリで密度の型を一度だけimportします。

```ts
import type {} from '@mui/material/themeDensityAugmentation';
```

これらの型がオプトインなのは、エンハンサーを使わないプロジェクトで、独自の`Theme`の拡張とスペーシングの型を変えずに保つためです。

## すべてのコンポーネント（All components）

コンポーネントを選ぶと、その寸法がスペーシングの尺度にどう対応するかが見られます。パディングの輪、子要素の間隔、コントロールが落ち着く高さを、それぞれレンダーされた要素から測り、それを生んだ段階の名前で示します。

デモ「AllComponentsDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#all-components)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded css-1563cyy"><div class="MuiBox-root css-xc7zo9"><div class="MuiFormControl-root MuiTextField-root css-14lutk2"><div class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-45yrea" data-shrink="true" id="_r_1_-label">Component</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall MuiSelect-root css-2dsasy"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_1_-label" id="_r_1_" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-mpvdoh">Accordion</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1d8uxn3" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Component</span></legend></fieldset></div></div><div class="MuiBox-root css-zdpt2t"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="show the density scale" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8"></path></svg></span></div></div><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><div class="MuiBox-root css-xt50lb"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary css-13b4g0j">Slot annotation</label><div class="MuiFormGroup-root MuiFormGroup-row css-bhi5xm"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-1mmjxjx"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall css-1glot3e"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">All slots</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-1mmjxjx"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall css-1glot3e"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Summary</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-1mmjxjx"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall css-1glot3e"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Summary content</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-1mmjxjx"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeSmall css-1glot3e"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Details</span></label></div></div><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><div class="MuiBox-root css-ayshjd"><div class="MuiBox-root css-1343mmi"><div class="MuiBox-root css-1obf64m" data-density-demo="true"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded Mui-expanded MuiAccordion-gutters css-1g2gk65" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><h3 class="MuiAccordion-heading css-wnfue5"><span class="MuiButtonBase-root MuiAccordionSummary-root Mui-expanded MuiAccordionSummary-gutters css-9a7mkq" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="MuiAccordionSummary-content Mui-expanded css-sp9lw6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5m13.5-9 1.96 2.5H17V9.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5"></path></svg><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Shipping</p></span><span class="MuiAccordionSummary-expandIconWrapper Mui-expanded css-f8wb7g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-entered css-1cbf1l2" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div role="region" class="MuiAccordion-region css-1xdhyk6"><div class="MuiAccordionDetails-root css-1kjhh18"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Free above $50.</p></div></div></div></div></div></div></div><svg class="MuiBox-root css-1co0tnf" aria-hidden="true" data-annotations="true"><defs><pattern id="_r_6_" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch" x1="0" y1="0" x2="0" y2="6" stroke-width="3"></line></pattern></defs><g class="pass-lines"><g><line class="dim" x1="485" y1="115.984375" x2="485" y2="147.984375"></line><line class="dim" x1="481" y1="115.984375" x2="489" y2="115.984375"></line><line class="dim" x1="481" y1="147.984375" x2="489" y2="147.984375"></line><text x="495" y="131.984375" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="115.984375" width="8" height="32"></rect><rect class="padding-box" x="467" y="115.984375" width="8" height="32"></rect><line class="leader" x1="179" y1="115.984375" x2="179" y2="93.984375"></line><line class="leader" x1="471" y1="115.984375" x2="471" y2="93.984375"></line><line class="leader" x1="179" y1="93.984375" x2="471" y2="93.984375"></line><line class="leader" x1="325" y1="93.984375" x2="325" y2="83.984375"></line><text x="325" y="77.984375" text-anchor="middle">xSmall (8px)</text></g><g class="tone-gap"><rect class="gap-box" fill="url(#_r_6_)" x="199" y="119.984375" width="8" height="24"></rect><line class="leader" x1="203" y1="119.984375" x2="203" y2="93.984375"></line><line class="leader" x1="203" y1="93.984375" x2="203" y2="83.984375"></line><text x="203" y="77.984375" text-anchor="middle">xSmall (8px)</text></g><g class="tone-margin"><rect class="margin-box" x="183" y="115.984375" width="268" height="4"></rect><rect class="margin-box" x="183" y="143.984375" width="268" height="4"></rect><line class="leader" x1="183" y1="117.984375" x2="153" y2="117.984375"></line><line class="leader" x1="183" y1="145.984375" x2="153" y2="145.984375"></line><line class="leader" x1="153" y1="117.984375" x2="153" y2="145.984375"></line><line class="leader" x1="153" y1="131.984375" x2="143" y2="131.984375"></line><text x="139" y="131.984375" text-anchor="end" dominant-baseline="middle">xxSmall (4px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="147.984375" width="12" height="36.015625"></rect><rect class="padding-box" x="463" y="147.984375" width="12" height="36.015625"></rect><line class="leader" x1="181" y1="184" x2="181" y2="206"></line><line class="leader" x1="469" y1="184" x2="469" y2="206"></line><line class="leader" x1="181" y1="206" x2="469" y2="206"></line><line class="leader" x1="325" y1="206" x2="325" y2="216"></line><text x="325" y="232" text-anchor="middle">small (12px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="147.984375" width="300" height="4"></rect><line class="leader" x1="175" y1="149.984375" x2="153" y2="149.984375"></line><line class="leader" x1="153" y1="149.984375" x2="143" y2="149.984375"></line><text x="139" y="149.984375" text-anchor="end" dominant-baseline="middle">xxSmall (4px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="172" width="300" height="12"></rect><line class="leader" x1="175" y1="178" x2="153" y2="178"></line><line class="leader" x1="153" y1="178" x2="143" y2="178"></line><text x="139" y="178" text-anchor="end" dominant-baseline="middle">small (12px)</text></g></g><g class="pass-labels"><g><line class="dim" x1="485" y1="115.984375" x2="485" y2="147.984375"></line><line class="dim" x1="481" y1="115.984375" x2="489" y2="115.984375"></line><line class="dim" x1="481" y1="147.984375" x2="489" y2="147.984375"></line><text x="495" y="131.984375" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="115.984375" width="8" height="32"></rect><rect class="padding-box" x="467" y="115.984375" width="8" height="32"></rect><line class="leader" x1="179" y1="115.984375" x2="179" y2="93.984375"></line><line class="leader" x1="471" y1="115.984375" x2="471" y2="93.984375"></line><line class="leader" x1="179" y1="93.984375" x2="471" y2="93.984375"></line><line class="leader" x1="325" y1="93.984375" x2="325" y2="83.984375"></line><text x="325" y="77.984375" text-anchor="middle">xSmall (8px)</text></g><g class="tone-gap"><rect class="gap-box" fill="url(#_r_6_)" x="199" y="119.984375" width="8" height="24"></rect><line class="leader" x1="203" y1="119.984375" x2="203" y2="93.984375"></line><line class="leader" x1="203" y1="93.984375" x2="203" y2="83.984375"></line><text x="203" y="77.984375" text-anchor="middle">xSmall (8px)</text></g><g class="tone-margin"><rect class="margin-box" x="183" y="115.984375" width="268" height="4"></rect><rect class="margin-box" x="183" y="143.984375" width="268" height="4"></rect><line class="leader" x1="183" y1="117.984375" x2="153" y2="117.984375"></line><line class="leader" x1="183" y1="145.984375" x2="153" y2="145.984375"></line><line class="leader" x1="153" y1="117.984375" x2="153" y2="145.984375"></line><line class="leader" x1="153" y1="131.984375" x2="143" y2="131.984375"></line><text x="139" y="131.984375" text-anchor="end" dominant-baseline="middle">xxSmall (4px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="147.984375" width="12" height="36.015625"></rect><rect class="padding-box" x="463" y="147.984375" width="12" height="36.015625"></rect><line class="leader" x1="181" y1="184" x2="181" y2="206"></line><line class="leader" x1="469" y1="184" x2="469" y2="206"></line><line class="leader" x1="181" y1="206" x2="469" y2="206"></line><line class="leader" x1="325" y1="206" x2="325" y2="216"></line><text x="325" y="232" text-anchor="middle">small (12px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="147.984375" width="300" height="4"></rect><line class="leader" x1="175" y1="149.984375" x2="153" y2="149.984375"></line><line class="leader" x1="153" y1="149.984375" x2="143" y2="149.984375"></line><text x="139" y="149.984375" text-anchor="end" dominant-baseline="middle">xxSmall (4px)</text></g><g class="tone-padding"><rect class="padding-box" x="175" y="172" width="300" height="12"></rect><line class="leader" x1="175" y1="178" x2="153" y2="178"></line><line class="leader" x1="153" y1="178" x2="143" y2="178"></line><text x="139" y="178" text-anchor="end" dominant-baseline="middle">small (12px)</text></g></g></svg></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-mpvdoh){--_endAdornment:0px}.MuiInputBase-root:has(> .css-mpvdoh){--_caret:32px}.MuiInputBase-root:has(> .css-mpvdoh ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-jf0jb0{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:5px;font-size:1.125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1563cyy{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);width:100%}.css-xc7zo9{padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing));display:flex;align-items:center;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-14lutk2{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;min-width:180px}.css-45yrea{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, 17px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px, 9px) scale(1);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-45yrea.Mui-focused{color:var(--mui-palette-primary-main)}.css-45yrea.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-45yrea.Mui-error{color:var(--mui-palette-error-main)}.css-2dsasy{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.css-2dsasy.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-2dsasy:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-2dsasy.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-2dsasy.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-2dsasy.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-mpvdoh{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.css-mpvdoh:focus{border-radius:0}.css-mpvdoh.Mui-disabled{cursor:default}.css-mpvdoh[multiple]{height:auto}.css-mpvdoh:not([multiple]) option,.css-mpvdoh:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-mpvdoh~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-mpvdoh:focus{border-radius:var(--mui-shape-borderRadius)}.css-mpvdoh.css-mpvdoh.css-mpvdoh{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-mpvdoh.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-mpvdoh::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-mpvdoh:focus{outline:0}.css-mpvdoh:invalid{box-shadow:none}.css-mpvdoh::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-mpvdoh::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-mpvdoh:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-mpvdoh.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-mpvdoh:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-mpvdoh:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-mpvdoh:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-1d8uxn3{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active);right:7px}.css-1d8uxn3.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-zdpt2t{margin-left:auto}.css-jf0jb0.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-jf0jb0{color-adjust:exact}}.css-jf0jb0:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-jf0jb0:hover{background-color:transparent}}.css-jf0jb0.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-jf0jb0.MuiIconButton-loading{color:transparent}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-xt50lb{padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);display:flex;align-items:center;gap:calc(1.5 * var(--mui-spacing));flex-wrap:wrap}.css-13b4g0j{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;font-size:13px}.css-13b4g0j.Mui-focused{color:var(--mui-palette-primary-main)}.css-13b4g0j.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-13b4g0j.Mui-error{color:var(--mui-palette-error-main)}.css-bhi5xm{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.css-1mmjxjx{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-1mmjxjx.Mui-disabled{cursor:default}.css-1mmjxjx .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1mmjxjx .MuiFormControlLabel-label{font-size:13px}.css-1glot3e{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-1glot3e.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1glot3e{color-adjust:exact}}.css-1glot3e:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-1glot3e.Mui-checked,.css-1glot3e.MuiCheckbox-indeterminate{color:var(--mui-palette-primary-main)}.css-1glot3e.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: none){.css-1glot3e:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-ayshjd{overflow-x:auto}.css-1343mmi{position:relative;min-width:620px;min-height:300px;padding-left:calc(11 * var(--mui-spacing));padding-right:calc(11 * var(--mui-spacing));padding-top:calc(8 * var(--mui-spacing));padding-bottom:calc(8 * var(--mui-spacing));display:grid;place-items:center}.css-1obf64m{display:contents}.css-1g2gk65{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;overflow-anchor:none;border-radius:0;width:300px}.css-1g2gk65::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:rgba(0, 0, 0, 0.12);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1g2gk65:first-of-type::before{display:none}.css-1g2gk65.Mui-expanded::before{opacity:0}.css-1g2gk65.Mui-expanded:first-of-type{margin-top:0}.css-1g2gk65.Mui-expanded:last-of-type{margin-bottom:0}.css-1g2gk65.Mui-expanded+.css-1g2gk65.Mui-expanded::before{display:none}.css-1g2gk65.Mui-disabled{background-color:rgba(0, 0, 0, 0.12)}.css-1g2gk65:first-of-type{border-top-left-radius:4px;border-top-right-radius:4px}.css-1g2gk65:last-of-type{border-bottom-left-radius:4px;border-bottom-right-radius:4px}@supports (-ms-ime-align: auto){.css-1g2gk65:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.css-1g2gk65.Mui-expanded{margin:16px 0}.css-wnfue5{all:unset}.css-9a7mkq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px 16px;font:inherit;transition:min-height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;min-height:32px;padding:0 8px}.css-9a7mkq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-9a7mkq{color-adjust:exact}}.css-9a7mkq.Mui-focusVisible{background-color:rgba(0, 0, 0, 0.12)}.css-9a7mkq.Mui-disabled{opacity:0.38}.css-9a7mkq:hover:not(.Mui-disabled){cursor:pointer}.css-9a7mkq.Mui-expanded{min-height:64px}.css-9a7mkq.Mui-expanded{min-height:32px}.css-sp9lw6{display:flex;text-align:start;flex-grow:1;margin:12px 0;transition:margin 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;margin-block:4px;align-items:center;gap:8px}.css-sp9lw6.Mui-expanded{margin:20px 0}.css-sp9lw6.Mui-expanded{margin-block:4px}.css-19pv163{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:16px}.css-f8wb7g{display:flex;color:rgba(0, 0, 0, 0.54);transform:rotate(0deg);transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-f8wb7g.Mui-expanded{transform:rotate(180deg)}.css-1cbf1l2{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1kjhh18{padding:8px 16px 16px;padding:4px 12px 12px}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1co0tnf{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:1200;color:var(--mui-palette-text-secondary);font-size:13px}.css-1co0tnf text{fill:currentColor;stroke:var(--mui-palette-background-paper);stroke-width:4;stroke-linejoin:round;paint-order:stroke}.css-1co0tnf .pass-lines text{display:none}.css-1co0tnf .pass-labels line,.css-1co0tnf .pass-labels rect,.css-1co0tnf .pass-labels path{display:none}.css-1co0tnf .dim{stroke:currentColor;fill:none}.css-1co0tnf .leader{stroke:currentColor;fill:none;stroke-dasharray:3 3;opacity:0.6}.css-1co0tnf .padding-box{fill:#c3e5a5;fill-opacity:0.7;stroke:#7ba85a}.css-1co0tnf .margin-box{fill:#f8cb9c;fill-opacity:0.7;stroke:#d99a5b}.css-1co0tnf .slot-outline{fill:none;stroke:currentColor;stroke-dasharray:2 2;opacity:0.6}.css-1co0tnf .gap-box{stroke:#9b6cd9;stroke-dasharray:2 2}.css-1co0tnf .hatch{stroke:#9b6cd9;opacity:0.55}.css-1co0tnf .tone-padding{color:#4f7a35}.css-1co0tnf .tone-margin{color:#a8641c}.css-1co0tnf .tone-gap{color:#6c3fb0}*:where([data-theme="dark"]) .css-1co0tnf .tone-padding{color:#a9d18a}*:where([data-theme="dark"]) .css-1co0tnf .tone-margin{color:#f0b47a}*:where([data-theme="dark"]) .css-1co0tnf .tone-gap{color:#c9adf0}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

コードは275行あるので載せていません。[AllComponentsDemo.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/experimental-api/enhance-density/AllComponentsDemo.tsx)

## 尺度のカスタマイズ（Customizing the scale）

既定値を上書きするには、`enhanceDensity`に2つめの引数を渡します。

次の例は、とても密なアプリケーション向けに尺度をすべて上書きしたものです。

```js
const theme = enhanceDensity(
  createTheme({
    typography: {
      body1: { fontSize: '0.75rem', lineHeight: '16px' },
      body2: { fontSize: '0.6875rem', lineHeight: '14px' },
      caption: { fontSize: '0.6875rem', lineHeight: '14px' },
      button: { fontSize: '0.75rem', lineHeight: '16px' },
    },
  }),
  {
    spacing: {
      xxSmall: 2,
      xSmall: 4,
      small: 8,
      medium: 12,
      large: 16,
      xLarge: 24,
      xxLarge: 32,
    },
    touchTarget: 24,
    iconSize: 12,
  },
);
```

コントロールの高さには、その文字1行とパディングが収まる必要があります。既定の文字の大きさの段階では、body1の1行は24pxなので、24pxの`touchTarget`ではパディングの余地がありません。`touchTarget`を下げるときは、上の例のように、文字の大きさの段階も合わせて下げてください。

尺度は7つの段階と2つのサイズからなる閉じた組です。値は数値でなければならず、ピクセルとして解釈されます。省いたものは既定値のままです。

`large`の段階はDialogのマージンを決めます。`scroll="body"`のDialogは、狭い画面でも32pxのマージンの場所を取るので、`large`の段階を32pxより大きくすると、そのDialogは画面より広くなります。

尺度は最初の呼び出しで渡してください。すでに強化されたテーマに`enhanceDensity`を呼ぶと、開発時にはエラーを記録し、そのテーマを変えずに返します。

テーマが最終的に持つ数値は、`theme.unstable_densityScale`（`spacing`、`touchTarget`、`iconSize`）として読み取れます。CSSではなくJavaScriptでサイズを計算するコードのためのものです。

:::message alert
エンハンサーは、新しい段階を足すことにも、既存の段階を取り除くことにも対応していません。7つの段階と2つのサイズは固定です。
:::

## 密度のレシピ（Density recipes）

このレシピは、さまざまな種類のアプリケーションに対応するため、複数の密度を必要とするデザインシステムを示します。密度は低・中・高の3つで定義され、それぞれが独自のスペーシングの値とターゲットのサイズを持ちます。低と高は、ターゲットのサイズに合うように文字の大きさの段階も変えます。中は既定のままです。

上にある密度の選択欄で、密度ごとの違いを見てください。それぞれの密度の実際の値を見るには、「Show code」を押して`./densityRecipes.ts`のファイルを探してください。

デモ「DensityRecipesDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#density-recipes)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiBox-root css-pngedz"><div class="MuiFormControl-root MuiTextField-root css-zdr0uy"><div class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-sizeSmall MuiInputLabel-outlined css-1ux2i9r" data-shrink="true" id="_r_2_-label">Density</div><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-sizeSmall MuiSelect-root css-d4z1ym"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_-label" id="_r_2_" class="MuiSelect-select MuiSelect-outlined MuiInputBase-input MuiOutlinedInput-input css-akrjil">Medium</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon css-1fsa677" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-w1u3ce"><span>Density</span></legend></fieldset></div></div><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-16xxyia"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-159f1bb"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1gpgdtw"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-1yx0i3r"></span></span><span class="MuiSwitch-track css-1eyisj5"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Height measurement</span></label></div><div class="MuiTabs-root css-r1jg1d"><div class="MuiTabs-scroller MuiTabs-fixed css-2xu61f" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="example UI" role="tablist" class="MuiTabs-list css-5zvulx"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-16a9ete" role="tab" aria-selected="true">Pricing</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-16a9ete" role="tab" aria-selected="false">Product</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-16a9ete" role="tab" aria-selected="false">Settings</span></div><span class="MuiTabs-indicator css-jkmkwa" style="left: 191px; width: 90px;"></span></div></div><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><div class="MuiBox-root css-ayshjd"><div class="MuiBox-root css-x7v7mu"><div class="MuiBox-root css-0"><div class="MuiStack-root css-c6p58r"><div class="MuiStack-root css-17ir0w7"><h2 class="MuiTypography-root MuiTypography-h5 css-elr2b6">Pricing</h2><p class="MuiTypography-root MuiTypography-body1 css-t2rycj">Start free. Move up a plan when you need more room.</p></div><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded MuiCard-root css-q0ir39"><div class="MuiCardContent-root css-1cj476q"><div class="MuiStack-root css-1d0v6pm" data-measure="true"><div class="MuiStack-root css-csffzd"><h3 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">Team</h3><div class="MuiChip-root MuiChip-outlined MuiChip-sizeSmall MuiChip-colorPrimary css-1wtnrjj"><span class="MuiChip-label css-eqm157">Recommended</span></div></div><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementStart css-148rr62"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-159f1bb"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked css-7gn27w"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-1yx0i3r"></span></span><span class="MuiSwitch-track css-ku72op"></span></span><span class="MuiTypography-root MuiTypography-caption MuiFormControlLabel-label css-htqc2z">Annual</span></label></div><p class="MuiTypography-root MuiTypography-body2 css-l6pb42">For growing product teams</p><hr class="MuiDivider-root MuiDivider-fullWidth css-1bbbk0i"><div class="MuiStack-root css-ua49jm" data-measure="true"><p class="MuiTypography-root MuiTypography-h6 css-1rl0qlz">$18</p><p class="MuiTypography-root MuiTypography-body2 css-l6pb42">per editor, billed yearly</p></div><hr class="MuiDivider-root MuiDivider-fullWidth css-1bbbk0i"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Includes:</p><ul class="MuiList-root css-1jekf46"><li data-measure="true" class="MuiListItem-root MuiListItem-padding css-1rpqqzk"><div class="MuiListItemIcon-root css-ullou1"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z"></path></svg></div><div class="MuiListItemText-root css-8cndvs"><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Version history and restore</p></div></li><li data-measure="true" class="MuiListItem-root MuiListItem-padding css-1rpqqzk"><div class="MuiListItemIcon-root css-ullou1"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"></path></svg></div><div class="MuiListItemText-root css-8cndvs"><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Shared workspaces</p></div></li><li data-measure="true" class="MuiListItem-root MuiListItem-padding css-1rpqqzk"><div class="MuiListItemIcon-root css-ullou1"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"></path></svg></div><div class="MuiListItemText-root css-8cndvs"><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Unlimited project archive</p></div></li><li data-measure="true" class="MuiListItem-root MuiListItem-padding css-1rpqqzk"><div class="MuiListItemIcon-root css-ullou1"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5z"></path></svg></div><div class="MuiListItemText-root css-8cndvs"><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Scheduled exports</p></div></li><li data-measure="true" class="MuiListItem-root MuiListItem-padding css-1rpqqzk"><div class="MuiListItemIcon-root css-ullou1"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19pv163" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"></path></svg></div><div class="MuiListItemText-root css-8cndvs"><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Extra regions <span class="MuiTypography-root MuiTypography-body2 css-l6pb42">(add-on)</span></p></div></li></ul></div><div class="MuiCardActions-root MuiCardActions-spacing css-1lf9wao"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButton-fullWidth css-3257fg" data-measure="true" role="button" style="text-align: center;">Choose Team</span></div></div><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded MuiCard-root css-1e0lqqz"><div class="MuiCardContent-root css-u51ow2"><h3 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">Organization</h3><p class="MuiTypography-root MuiTypography-body2 css-l6pb42">Volume pricing, audit logs, and onboarding support.</p></div><div class="MuiCardActions-root MuiCardActions-spacing css-1lf9wao"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1axua8m" data-measure="true" role="button" style="text-align: center;">Contact sales</span></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;color-scheme:dark}.css-1ux2i9r{color:rgba(0,0,0,0.6);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;padding:0px;line-height:1.5;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:absolute;left:0px;top:0px;transform-origin:left top;transition:color 200ms cubic-bezier(0,0,0.2,1),transform 200ms cubic-bezier(0,0,0.2,1),max-width 200ms cubic-bezier(0,0,0.2,1);z-index:1;user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px,clamp(-0.475lh,(var(--_labelContentTop,calc((32px - 4px - 1lh) / 2)) - 0.28lh) * 999,-0.375lh)) scale(0.75)}.css-d4z1ym{--_outlinedInputPadBlock:calc((32px - 4px - 1lh) / 2);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;line-height:1.5;gap:4px;position:relative;border-radius:4px}.MuiInputBase-root:has(> .css-akrjil){--_endAdornment:0px}.MuiInputBase-root:has(> .css-akrjil){--_caret:32px}.MuiInputBase-root:has(> .css-akrjil ~ .MuiInputAdornment-root){--_endAdornment:28px}.MuiInputBase-root:has(> .css-akrjil.MuiSelect-select){--_caret:calc(16px + 12px)}.MuiInputBase-root:has(> .css-akrjil.MuiSelect-select ~ .MuiInputAdornment-root){--_endAdornment:16px}.css-159f1bb{--_touchSize:32px;--_thumbWidth:16px;--_thumbHeight:16px;--_trackWidth:calc(var(--_thumbHeight) * 1.7);--_trackHeight:calc(var(--_thumbHeight) * 0.7);--_edgePull:calc((max(var(--_thumbHeight), var(--_trackHeight)) - var(--_touchSize)) / 2);--_defaultPull:calc((16px - 32px) / 2);display:inline-flex;overflow:hidden;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;width:calc(var(--_trackWidth) + var(--_touchSize) - var(--_trackHeight));height:var(--_touchSize);padding:calc((var(--_touchSize) - var(--_trackHeight)) / 2);margin-left:var(--_switchMarginLeft,0px);margin-right:var(--_switchMarginRight,0px)}.MuiFormControlLabel-labelPlacementEnd:has(.css-159f1bb){--_labelMarginLeft:calc((16px - 32px) / 2)}.MuiFormControlLabel-labelPlacementStart:has(.css-159f1bb){--_labelMarginRight:calc((16px - 32px) / 2)}.MuiFormControlLabel-labelPlacementEnd .css-159f1bb{--_switchMarginLeft:calc(var(--_edgePull) - var(--_defaultPull))}.MuiFormControlLabel-labelPlacementStart .css-159f1bb{--_switchMarginRight:calc(var(--_edgePull) - var(--_defaultPull))}.css-1wtnrjj{--_childSize:calc(var(--_height) - 8px);--_offset:calc(var(--_height)/2 - var(--_childSize)/2 - var(--_paddingInline));--_height:calc(32px - 4px);--_paddingInline:8px;max-width:100%;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4,0,0.2,1),box-shadow 300ms cubic-bezier(0.4,0,0.2,1);cursor:unset;outline:0px;text-decoration:none;padding:0px;vertical-align:middle;box-sizing:border-box;background-color:transparent;color:rgb(25,118,210);border:1px solid rgba(25,118,210,0.7);height:var(--_height);padding-inline:var(--_paddingInline);border-radius:var(--_height);gap:4px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.MuiCardContent-root + .css-1lf9wao{--_padTop:0}.css-3257fg{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;width:100%;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.css-1axua8m{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-pngedz{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding-top:8px;padding-bottom:16px}.css-zdr0uy{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;min-width:140px}.css-1ux2i9r.Mui-focused{color:#1976d2}.css-1ux2i9r.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-1ux2i9r.Mui-error{color:#d32f2f}.css-d4z1ym.Mui-disabled{color:rgba(0, 0, 0, 0.38);cursor:default}.css-d4z1ym:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.87)}@media (hover: none){.css-d4z1ym:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-d4z1ym.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-d4z1ym.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-d4z1ym.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#d32f2f}.css-d4z1ym.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-9v19us:where(:not(.MuiSelect-select, .MuiNativeSelect-multiple)){height:1lh}.css-9v19us:where(:not(.MuiSelect-select, .MuiNativeSelect-select)){padding-right:12px}.css-akrjil{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding-block:calc((32px - 1lh) / 2);padding-block:calc((32px - 4px - 1lh) / 2);padding:16.5px 14px;padding:8.5px 14px;padding-block:var(--_outlinedInputPadBlock);padding-left:12px}.css-akrjil:focus{border-radius:0}.css-akrjil.Mui-disabled{cursor:default}.css-akrjil[multiple]{height:auto}.css-akrjil:not([multiple]) option,.css-akrjil:not([multiple]) optgroup{background-color:#fff}.css-akrjil~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-akrjil:focus{border-radius:4px}.css-akrjil.css-akrjil.css-akrjil{padding-right:calc(var(--_caret, 32px) + var(--_endAdornment, 0px))}.css-akrjil.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-akrjil.MuiSelect-select{min-height:auto}.css-akrjil.MuiSelect-select.css-akrjil.MuiSelect-select{padding-right:calc(var(--_caret) + var(--_endAdornment, 0px))}.css-akrjil::-webkit-input-placeholder{color:currentColor;opacity:0.42;transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-akrjil:focus{outline:0}.css-akrjil:invalid{box-shadow:none}.css-akrjil::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-akrjil::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-akrjil:focus::-webkit-input-placeholder{opacity:0.42}.css-akrjil.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0, 0, 0, 0.38)}.css-akrjil:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-akrjil:where(:not(.MuiSelect-select, .MuiNativeSelect-multiple)){height:1lh}.css-akrjil:-webkit-autofill{border-radius:inherit}.css-akrjil:where(:not(.MuiSelect-select, .MuiNativeSelect-select)){padding-right:12px}.css-1fsa677{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:16px;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:rgba(0, 0, 0, 0.54);right:7px;right:8px}.css-1fsa677.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-5v2ak0{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0, 0, 0, 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-16xxyia{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px;margin-left:var(--_labelMarginLeft, 0px);margin-right:var(--_labelMarginRight, 0px);margin-left:auto;margin-right:0px}.css-16xxyia.Mui-disabled{cursor:default}.css-16xxyia .MuiFormControlLabel-label.Mui-disabled{color:rgba(0, 0, 0, 0.38)}@media print{.css-159f1bb{color-adjust:exact}}.css-1gpgdtw{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:#fff;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding:calc((var(--_touchSize) - var(--_thumbHeight)) / 2);border-radius:var(--_touchSize)}.css-1gpgdtw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1gpgdtw{color-adjust:exact}}.css-1gpgdtw.Mui-checked{transform:translateX(20px)}.css-1gpgdtw.Mui-disabled{color:#f5f5f5}.css-1gpgdtw.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1gpgdtw.Mui-disabled+.MuiSwitch-track{opacity:0.12}.css-1gpgdtw .MuiSwitch-input{left:-100%;width:300%}.css-1gpgdtw:hover{background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-1gpgdtw:hover{background-color:transparent}}.css-1gpgdtw.Mui-checked{color:#1976d2}.css-1gpgdtw.Mui-checked:hover{background-color:rgba(25, 118, 210, 0.04)}@media (hover: none){.css-1gpgdtw.Mui-checked:hover{background-color:transparent}}.css-1gpgdtw.Mui-checked.Mui-disabled{color:rgb(167, 202, 237)}.css-1gpgdtw.Mui-checked+.MuiSwitch-track{background-color:#1976d2}.css-1gpgdtw.Mui-checked{transform:translateX(calc(1 * (var(--_trackWidth) - var(--_trackHeight) - (var(--_thumbWidth) - var(--_thumbHeight)))))}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-1yx0i3r{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%;width:var(--_thumbWidth);height:var(--_thumbHeight);border-radius:var(--_touchSize)}.css-1eyisj5{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:#000;opacity:0.38;border-radius:var(--_trackHeight)}@media (forced-colors: active){.css-1eyisj5{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-r1jg1d{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex;min-height:32px}@media (max-width:599.95px){.css-r1jg1d .MuiTabs-scrollButtons{display:none}}.css-2xu61f{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-5zvulx{display:flex;justify-content:center}.css-16a9ete{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0, 0, 0, 0.6);min-height:32px;line-height:1.75;padding-block:0;padding-inline:12px;gap:4px;text-transform:none}.css-16a9ete.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-16a9ete{color-adjust:exact}}.css-16a9ete.Mui-selected{color:#1976d2}.css-16a9ete.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-16a9ete>.MuiTab-icon{margin:0}.css-jkmkwa{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:#1976d2}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-ayshjd{overflow-x:auto}.css-x7v7mu{position:relative;padding-top:calc(4 * var(--mui-spacing));padding-bottom:calc(4 * var(--mui-spacing));padding-left:calc(9 * var(--mui-spacing));padding-right:calc(9 * var(--mui-spacing));min-width:520px}.css-c6p58r{display:flex;flex-direction:column;align-items:center;max-width:420px;margin-left:auto;margin-right:auto}.css-c6p58r>:not(style):not(style){margin:0}.css-c6p58r>:not(style)~:not(style){margin-top:24px}.css-17ir0w7{display:flex;flex-direction:column;text-align:center}.css-17ir0w7>:not(style):not(style){margin:0}.css-17ir0w7>:not(style)~:not(style){margin-top:4px}.css-elr2b6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.5rem;line-height:1.334;letter-spacing:0em}.css-t2rycj{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.6)}.css-q0ir39{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;border:1px solid rgba(0, 0, 0, 0.12);overflow:hidden;width:100%;border-color:#1976d2}.css-1cj476q{padding:16px;padding:16px;display:flex;flex-direction:column;gap:12px}.css-1cj476q:last-child{padding-bottom:24px}.css-1cj476q:last-child{padding-bottom:16px}.css-1d0v6pm{display:flex;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap}.css-1d0v6pm>:not(style):not(style){margin:0}.css-1d0v6pm>:not(style)~:not(style){margin-left:8px}.css-csffzd{display:flex;flex-direction:row;align-items:center}.css-csffzd>:not(style):not(style){margin:0}.css-csffzd>:not(style)~:not(style){margin-left:8px}.css-h6d1vb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.css-1wtnrjj.Mui-disabled{opacity:0.38;pointer-events:none}.css-1wtnrjj .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-1wtnrjj .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1wtnrjj .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1wtnrjj .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-1wtnrjj .MuiChip-avatar{color:#fff;background-color:#1565c0}.css-1wtnrjj .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-1wtnrjj .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-1wtnrjj .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-1wtnrjj .MuiChip-deleteIcon{color:rgba(255, 255, 255, 0.7)}.css-1wtnrjj .MuiChip-deleteIcon:hover,.css-1wtnrjj .MuiChip-deleteIcon:active{color:#fff}.css-1wtnrjj .MuiChip-icon{color:#616161}.css-1wtnrjj .MuiChip-icon{color:inherit}.css-1wtnrjj.MuiChip-clickable:hover{background-color:rgba(0, 0, 0, 0.04)}.css-1wtnrjj .MuiChip-avatar{margin-left:4px}.css-1wtnrjj .MuiChip-icon{margin-left:4px}.css-1wtnrjj .MuiChip-deleteIcon{margin-right:5px}.css-1wtnrjj .MuiChip-avatar{margin-left:2px}.css-1wtnrjj .MuiChip-icon{margin-left:2px}.css-1wtnrjj .MuiChip-deleteIcon{margin-right:3px}.css-1wtnrjj.MuiChip-clickable:hover{background-color:rgba(25, 118, 210, 0.04)}.css-1wtnrjj .MuiChip-deleteIcon{color:rgba(25, 118, 210, 0.7)}.css-1wtnrjj .MuiChip-deleteIcon:hover,.css-1wtnrjj .MuiChip-deleteIcon:active{color:#1976d2}.css-1wtnrjj .MuiChip-avatar{margin:0;width:var(--_childSize);height:var(--_childSize);margin-left:var(--_offset);font-size:0.75rem;font-size:0.625rem}.css-1wtnrjj .MuiChip-icon{margin:0;font-size:16px;font-size:calc(16px - 4px)}.css-1wtnrjj .MuiChip-deleteIcon{position:relative;margin:0;width:var(--_childSize);height:var(--_childSize);margin-right:var(--_offset);font-size:22px;font-size:16px}.css-eqm157{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px;padding-inline:0}.css-148rr62{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px;flex-direction:row-reverse;margin-right:-11px;margin-left:16px;margin-left:var(--_labelMarginLeft, 0px);margin-right:var(--_labelMarginRight, 0px)}.css-148rr62.Mui-disabled{cursor:default}.css-148rr62 .MuiFormControlLabel-label.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-7gn27w{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:#fff;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding:calc((var(--_touchSize) - var(--_thumbHeight)) / 2);border-radius:var(--_touchSize)}.css-7gn27w.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7gn27w{color-adjust:exact}}.css-7gn27w.Mui-checked{transform:translateX(20px)}.css-7gn27w.Mui-disabled{color:#f5f5f5}.css-7gn27w.Mui-focusVisible~.MuiSwitch-track{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-7gn27w.Mui-checked+.MuiSwitch-track{background-color:rgba(0, 0, 0, 0.5)}.css-7gn27w.Mui-disabled+.MuiSwitch-track{background-color:rgba(0, 0, 0, 0.12)}.css-7gn27w .MuiSwitch-input{left:-100%;width:300%}.css-7gn27w:hover{background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-7gn27w:hover{background-color:transparent}}.css-7gn27w.Mui-checked{color:#1976d2}.css-7gn27w.Mui-checked:hover{background-color:rgba(25, 118, 210, 0.04)}@media (hover: none){.css-7gn27w.Mui-checked:hover{background-color:transparent}}.css-7gn27w.Mui-checked.Mui-disabled{color:rgb(167, 202, 237)}.css-7gn27w.Mui-checked+.MuiSwitch-track{background-color:rgba(25, 118, 210, 0.5)}.css-7gn27w.Mui-disabled+.MuiSwitch-track{background-color:rgba(0, 0, 0, 0.12)}.css-7gn27w.Mui-checked.Mui-disabled+.MuiSwitch-track{background-color:rgba(25, 118, 210, 0.12)}.css-7gn27w.Mui-checked{transform:translateX(calc(1 * (var(--_trackWidth) - var(--_trackHeight) - (var(--_thumbWidth) - var(--_thumbHeight)))))}.css-ku72op{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:rgba(0, 0, 0, 0.38);border-radius:var(--_trackHeight)}@media (forced-colors: active){.css-ku72op{box-sizing:border-box;border:1px solid ButtonBorder}}.css-htqc2z{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.css-l6pb42{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0, 0, 0, 0.6)}.css-1bbbk0i{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:rgba(0, 0, 0, 0.12);border-bottom-width:thin}.css-ua49jm{display:flex;flex-direction:row;align-items:baseline}.css-ua49jm>:not(style):not(style){margin:0}.css-ua49jm>:not(style)~:not(style){margin-left:4px}.css-1rl0qlz{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1jekf46{list-style:none;margin:0;padding:0;position:relative}.css-1rpqqzk{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;gap:8px;padding-block:8px}.css-ullou1{min-width:36px;color:rgba(0, 0, 0, 0.54);flex-shrink:0;display:inline-flex;min-width:16px}.css-19pv163{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:16px}.css-8cndvs{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin:0}.MuiTypography-root:where(.css-8cndvs .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-8cndvs .MuiListItemText-secondary){display:block}.css-1lf9wao{display:flex;align-items:center;padding:8px;padding:16px;padding-top:var(--_padTop, 16px);gap:8px}.css-1lf9wao>:not(style)~:not(style){margin-left:8px}.css-1lf9wao>:not(style)~:not(style){margin-left:0}.css-3257fg.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-3257fg{color-adjust:exact}}.css-3257fg.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-3257fg:hover{text-decoration:none}.css-3257fg.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-3257fg:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-3257fg:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-3257fg:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-3257fg.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12),var(--_focusVisible-shadow, 0 0)}.css-3257fg.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-3257fg:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1e0lqqz{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;border:1px solid rgba(0, 0, 0, 0.12);overflow:hidden;width:100%}.css-u51ow2{padding:16px;padding:16px}.css-u51ow2:last-child{padding-bottom:24px}.css-u51ow2:last-child{padding-bottom:16px}.css-1axua8m.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1axua8m{color-adjust:exact}}.css-1axua8m.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-1axua8m:hover{text-decoration:none}.css-1axua8m.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1axua8m.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1axua8m:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details DensityRecipesDemo.tsx（コード、137行）
```tsx:DensityRecipesDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import densityRecipes from './densityRecipes';
import recipeUis from './recipeUis';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const colorSchemes = { light: true, dark: true };

const chromeTheme = enhanceDensity(createTheme({ colorSchemes }));

const CLAIMS: Claim[] = [
  {
    on: '[data-measure]:not([data-measure="left"])',
    aspect: 'touch-target',
    route: { gutter: 'right' },
  },
  {
    on: '[data-measure="left"]',
    aspect: 'touch-target',
    route: { gutter: 'left' },
  },
];

export default function DensityRecipesDemo() {
  // @focus-start @padding 1
  const [recipeId, setRecipeId] = React.useState('medium');
  const [measured, setMeasured] = React.useState(false);
  const [uiIndex, setUiIndex] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, measured ? CLAIMS : []);

  const recipe =
    densityRecipes.find((item) => item.id === recipeId) ?? densityRecipes[1];

  const theme = React.useMemo(
    () =>
      enhanceDensity(
        createTheme({
          colorSchemes,
          focusVisible: true,
          typography: recipe.typography,
        }),
        recipe.scale,
      ),
    [recipe],
  );

  const Ui = recipeUis[uiIndex].Component;

  return (
    <Box sx={{ width: '100%' }}>
      <ThemeProvider theme={chromeTheme}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            pt: 1,
            pb: 2,
          }}
        >
          <TextField
            select
            size="small"
            label="Density"
            value={recipeId}
            onChange={(event) => setRecipeId(event.target.value)}
            sx={{ minWidth: 140 }}
          >
            {densityRecipes.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.label}
              </MenuItem>
            ))}
          </TextField>
          <FormControlLabel
            sx={{ ml: 'auto', mr: 0 }}
            control={
              <Switch
                checked={measured}
                onChange={(event) => setMeasured(event.target.checked)}
              />
            }
            label="Height measurement"
          />
        </Box>
        <Tabs
          value={uiIndex}
          onChange={(event, next) => setUiIndex(next)}
          aria-label="example UI"
          slotProps={{ list: { sx: { justifyContent: 'center' } } }}
        >
          {recipeUis.map((ui) => (
            <Tab key={ui.id} label={ui.label} sx={{ textTransform: 'none' }} />
          ))}
        </Tabs>
      </ThemeProvider>
      <Divider />
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          ref={stageRef}
          sx={{
            position: 'relative',
            py: 4,
            px: 9,
            minWidth: 520,
          }}
        >
          <ThemeProvider theme={theme}>
            <Box ref={demoRef}>
              <Ui />
            </Box>
          </ThemeProvider>
          {measured && state ? (
            <Annotate items={state.items} bounds={state.bounds} />
          ) : null}
        </Box>
      </Box>
    </Box>
  );
  // @focus-end
}
```
:::
