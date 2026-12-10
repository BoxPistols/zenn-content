---
title: "ガイド：レスポンシブUI・多言語対応・テスト"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Responsive UI](https://mui.com/material-ui/guides/responsive-ui/)
- [Localization](https://mui.com/material-ui/guides/localization/)
- [Testing](https://mui.com/material-ui/guides/testing/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# レスポンシブなUI（Responsive UI）

Material Designのレイアウトは、統一された要素とスペーシングを使うことで、プラットフォーム、環境、画面の大きさをまたいだ一貫性を促します。

:::message
【この本の注釈】このページの要点
- レスポンシブなUIのための道具として、Grid、Container、ブレークポイント、useMediaQueryの4つがあります
- Gridは画面の大きさと向きに合わせて変わるレイアウトのグリッドです
- Containerは内容を横方向の中央に置く、最も基本のレイアウトの要素です
- ブレークポイントのAPIと`useMediaQuery`フックで、画面の幅に応じた切り替えができます
:::

Material Designの[レスポンシブなレイアウト](https://m2.material.io/design/layout/responsive-layout-grid.html)は、あらゆる画面の大きさに合わせて変わります。UIをレスポンシブにするために、次の道具を用意しています。

- [Grid](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-layout#%E3%82%B0%E3%83%AA%E3%83%83%E3%83%89%EF%BC%88grid%EF%BC%89)：Material Designのレスポンシブなレイアウトのグリッドは、画面の大きさと向きに合わせて変わり、レイアウトの一貫性を保ちます。
- [Container](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-layout#%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%83%BC%EF%BC%88container%EF%BC%89)：Containerは、内容を横方向の中央に置きます。最も基本のレイアウトの要素です。
- [Breakpoints](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-scales#%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88breakpoints%EF%BC%89)：さまざまな場面でブレークポイントを使えるようにするAPIです。
- [useMediaQuery](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-css-baseline#usemediaquery)：React用の、CSSのメディアクエリのフックです。CSSのメディアクエリに一致するかを監視します。

# ローカライズ（Localization）

ローカライズ（「l10n」とも呼ばれます）は、製品やコンテンツを特定のロケールや市場に合わせる作業です。

Material UIの既定のロケールは英語（米国）です。ほかのロケールを使いたい場合は、次の手順に従ってください。

:::message
【この本の注釈】このページの要点
- `@mui/material/locale`からロケールをimportし、`createTheme`の2つめの引数に渡すと、アプリ全体の文言が切り替わります
- 日本語は`jaJP`です
- 対応していない言語や英語の文言の変更は、ロケールのファイルを写して手元で直します
- Data GridなどのMUI Xのコンポーネントには、別のローカライズの仕組みがあります
:::

## ロケールの文言（Locale text）

テーマを使って、ロケールの文言をアプリ全体に設定します。

```jsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { zhCN } from '@mui/material/locale';

const theme = createTheme(
  {
    palette: {
      primary: { main: '#1976d2' },
    },
  },
  zhCN,
);

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

### 例（Example）

デモ「Locales」（[公式サイトで動きを見る](https://mui.com/material-ui/guides/localization/#example)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiAutocomplete-root MuiAutocomplete-hasPopupIcon css-1hdoajr" style="width: 300px;"><div class="MuiFormControl-root MuiFormControl-fullWidth MuiTextField-root css-1vbfw84"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined MuiFormLabel-colorPrimary MuiFormLabel-filled MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiInputLabel-outlined css-1bo7s6z" data-shrink="true" for="_r_2_" id="_r_2_-label">Locale</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd MuiAutocomplete-inputRoot css-1j3ocl3"><span aria-invalid="false" id="_r_2_" class="MuiInputBase-input MuiOutlinedInput-input MuiAutocomplete-input MuiAutocomplete-inputFocused css-153uxmt" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">zh-CN</span><div class="MuiAutocomplete-endAdornment css-iuka1o"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium MuiAutocomplete-popupIndicator css-r3klkp" aria-label="打开" title="打开" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-1bl9ma3"><legend class="css-w1u3ce"><span>Locale</span></legend></fieldset></div></div></div><div class="MuiTablePagination-root css-7lf8ws"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular MuiTablePagination-toolbar css-132752l"><div class="MuiTablePagination-spacer css-1f63zk"></div><p id="_r_6_" class="MuiTablePagination-selectLabel css-wqp0ve">每页行数:</p><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiTablePagination-select MuiSelect-root MuiTablePagination-input css-1a0w3g4"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_6_" id="_r_5_" class="MuiSelect-select MuiTablePagination-select MuiSelect-standard MuiInputBase-input css-1yst1qv">10</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon MuiTablePagination-selectIcon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="MuiTablePagination-displayedRows css-wqp0ve">第 11 条到第 20 条，共 2,000 条</p><div class="MuiTablePaginationActions-root MuiTablePagination-actions css-1xdhyk6"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="上一页" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="下一页" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.css-1j3ocl3{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;cursor:text;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.css-1j3ocl3.MuiSelect-root{--_trailingPad:0px}.css-r3klkp{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -2px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:2px}.MuiInputBase-root:has(> .css-1yst1qv){--_endAdornment:0px}.MuiInputBase-root:has(> .css-1yst1qv){--_caret:24px}.MuiInputBase-root:has(> .css-1yst1qv ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-1pcxq3l{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1hdoajr.Mui-focused .MuiAutocomplete-clearIndicator{visibility:visible}@media (pointer: fine){.css-1hdoajr:hover .MuiAutocomplete-clearIndicator{visibility:visible}}.css-1hdoajr .MuiAutocomplete-tag{margin:3px;max-width:calc(100% - 6px)}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiAutocomplete-inputRoot{padding-right:56px}.css-1hdoajr .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.css-1hdoajr .MuiInput-root{padding-bottom:1px}.css-1hdoajr .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.css-1hdoajr .MuiInput-root.MuiInputBase-sizeSmall .MuiInput-input{padding:2px 4px 3px 0}.css-1hdoajr .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiOutlinedInput-root{padding-right:65px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.css-1hdoajr .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall{padding-top:6px;padding-bottom:6px;padding-left:6px}.css-1hdoajr .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding:2.5px 4px 2.5px 8px}.css-1hdoajr .MuiFilledInput-root{padding-top:19px;padding-left:8px}.MuiAutocomplete-hasPopupIcon.css-1hdoajr .MuiFilledInput-root,.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1hdoajr .MuiFilledInput-root{padding-right:65px}.css-1hdoajr .MuiFilledInput-root .MuiFilledInput-input{padding:7px 4px}.css-1hdoajr .MuiFilledInput-root .MuiAutocomplete-endAdornment{right:9px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall{padding-bottom:1px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-sizeSmall .MuiFilledInput-input{padding:2.5px 4px}.css-1hdoajr .MuiInputBase-hiddenLabel{padding-top:8px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel{padding-top:0;padding-bottom:0}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel .MuiAutocomplete-input{padding-top:16px;padding-bottom:17px}.css-1hdoajr .MuiFilledInput-root.MuiInputBase-hiddenLabel.MuiInputBase-sizeSmall .MuiAutocomplete-input{padding-top:8px;padding-bottom:9px}.css-1hdoajr .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.css-1hdoajr .MuiAutocomplete-input{opacity:1}.css-1vbfw84{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.css-1bo7s6z{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transform:translate(0, -1.5px) scale(0.75);transform-origin:top left;max-width:133%;transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px);user-select:none;pointer-events:auto;max-width:calc(133% - 32px);transform:translate(14px, -9px) scale(0.75)}.css-1bo7s6z.Mui-focused{color:var(--mui-palette-primary-main)}.css-1bo7s6z.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-1bo7s6z.Mui-error{color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-text-primary)}@media (hover: none){.css-1j3ocl3:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1j3ocl3.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-primary-main)}.css-1j3ocl3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.css-1j3ocl3.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-action-disabled)}.css-153uxmt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.css-153uxmt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-153uxmt:focus{outline:0}.css-153uxmt:invalid{box-shadow:none}.css-153uxmt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-153uxmt:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-153uxmt.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-153uxmt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-153uxmt:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .css-153uxmt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.css-iuka1o{position:absolute;right:0;top:50%;transform:translate(0, -50%)}.css-r3klkp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-r3klkp{color-adjust:exact}}.css-r3klkp:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-r3klkp:hover{background-color:transparent}}.css-r3klkp.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-r3klkp.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1bl9ma3{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-w1u3ce{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap;max-width:100%;transition:max-width 100ms cubic-bezier(0.0, 0, 0.2, 1) 50ms}.css-w1u3ce>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-7lf8ws{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.css-7lf8ws:last-child{padding:0}.css-132752l{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}@media (min-width:600px){.css-132752l{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-132752l{min-height:48px}}}@media (min-width:600px){.css-132752l{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.css-132752l{min-height:52px}}@media (min-width:600px){.css-132752l{min-height:52px;padding-right:2px}}.css-132752l .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.css-1f63zk{flex:1 1 100%}.css-wqp0ve{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.css-1a0w3g4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.css-1a0w3g4.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1a0w3g4 .MuiTablePagination-select:focus{background-color:var(--mui-palette-action-focus)}.css-1a0w3g4 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.css-1yst1qv{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1yst1qv:focus{border-radius:0}.css-1yst1qv.Mui-disabled{cursor:default}.css-1yst1qv[multiple]{height:auto}.css-1yst1qv:not([multiple]) option,.css-1yst1qv:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-1yst1qv~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-1yst1qv.css-1yst1qv.css-1yst1qv{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-1yst1qv.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-1yst1qv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yst1qv:focus{outline:0}.css-1yst1qv:invalid{box-shadow:none}.css-1yst1qv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1yst1qv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1yst1qv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pcxq3l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pcxq3l{color-adjust:exact}}.css-1pcxq3l:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1pcxq3l:hover{background-color:transparent}}.css-1pcxq3l.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-1pcxq3l.MuiIconButton-loading{color:transparent}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:Locales.tsx
import * as React from 'react';
import TablePagination from '@mui/material/TablePagination';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import * as locales from '@mui/material/locale';

type SupportedLocales = keyof typeof locales;

export default function Locales() {
  const [locale, setLocale] = React.useState<SupportedLocales>('zhCN');

  const theme = useTheme();

  const themeWithLocale = React.useMemo(
    () => createTheme(theme, locales[locale]),
    [locale, theme],
  );

  return (
    <Box sx={{ width: '100%' }}>
      <ThemeProvider theme={themeWithLocale}>
        <Autocomplete
          options={Object.keys(locales)}
          getOptionLabel={(key) => `${key.substring(0, 2)}-${key.substring(2, 4)}`}
          style={{ width: 300 }}
          value={locale}
          disableClearable
          onChange={(event: any, newValue: string | null) => {
            setLocale(newValue as SupportedLocales);
          }}
          renderInput={(params) => (
            <TextField {...params} label="Locale" fullWidth />
          )}
        />
        <TablePagination
          count={2000}
          rowsPerPage={10}
          page={1}
          component="div"
          onPageChange={() => {}}
        />
      </ThemeProvider>
    </Box>
  );
}
```

:::message alert
[Data GridとData Grid Pro](https://mui.com/x/react-data-grid/)のコンポーネントには、独自の[ローカライズ](https://mui.com/x/react-data-grid/localization/)の仕組みがあります。
:::

### 対応しているロケール（Supported locales）

| ロケール | BCP 47の言語タグ | importする名前 |
| :---------------------- | :------------------ | :---------- |
| アムハラ語 | am-ET | `amET` |
| アラビア語（エジプト） | ar-EG | `arEG` |
| アラビア語（サウジアラビア） | ar-SA | `arSA` |
| アラビア語（スーダン） | ar-SD | `arSD` |
| アルメニア語 | hy-AM | `hyAM` |
| アゼルバイジャン語 | az-AZ | `azAZ` |
| ベンガル語 | bn-BD | `bnBD` |
| ブルガリア語 | bg-BG | `bgBG` |
| カタルーニャ語 | ca-ES | `caES` |
| 中国語（香港） | zh-HK | `zhHK` |
| 中国語（簡体字） | zh-CN | `zhCN` |
| 中国語（台湾） | zh-TW | `zhTW` |
| クロアチア語 | hr-HR | `hrHR` |
| チェコ語 | cs-CZ | `csCZ` |
| デンマーク語 | da-DK | `daDK` |
| オランダ語 | nl-NL | `nlNL` |
| 英語（米国） | en-US | `enUS` |
| エストニア語 | et-EE | `etEE` |
| フィンランド語 | fi-FI | `fiFI` |
| フランス語 | fr-FR | `frFR` |
| ドイツ語 | de-DE | `deDE` |
| ギリシャ語 | el-GR | `elGR` |
| ヘブライ語 | he-IL | `heIL` |
| ヒンディー語 | hi-IN | `hiIN` |
| ハンガリー語 | hu-HU | `huHU` |
| アイスランド語 | is-IS | `isIS` |
| インドネシア語 | id-ID | `idID` |
| イタリア語 | it-IT | `itIT` |
| 日本語 | ja-JP | `jaJP` |
| クメール語 | kh-KH | `khKH` |
| カザフ語 | kk-KZ | `kkKZ` |
| 韓国語 | ko-KR | `koKR` |
| クルド語（中央） | ku-CKB | `kuCKB` |
| マケドニア語 | mk-MK | `mkMK` |
| ミャンマー語 | my-MY | `myMY` |
| マレー語 | ms-MS | `msMS` |
| ネパール語 | ne-NP | `neNP` |
| ノルウェー語（ブークモール） | nb-NO | `nbNO` |
| ノルウェー語（ニーノシュク） | nn-NO | `nnNO` |
| パシュトー語（アフガニスタン） | ps-AF | `psAF` |
| ペルシア語 | fa-IR | `faIR` |
| ポーランド語 | pl-PL | `plPL` |
| ポルトガル語 | pt-PT | `ptPT` |
| ポルトガル語（ブラジル） | pt-BR | `ptBR` |
| ルーマニア語 | ro-RO | `roRO` |
| ロシア語 | ru-RU | `ruRU` |
| セルビア語 | sr-RS | `srRS` |
| シンハラ語 | si-LK | `siLK` |
| スロバキア語 | sk-SK | `skSK` |
| スペイン語 | es-ES | `esES` |
| スウェーデン語 | sv-SE | `svSE` |
| タイ語 | th-TH | `thTH` |
| トルコ語 | tr-TR | `trTR` |
| タガログ語 | tl-TL | `tlTL` |
| ウクライナ語 | uk-UA | `ukUA` |
| ウルドゥー語（パキスタン） | ur-PK | `urPK` |
| ウズベク語 | uz-UZ | `uzUZ` |
| ベトナム語 | vi-VN | `viVN` |

ソースは、GitHubのリポジトリで[見られます](https://github.com/mui/material-ui/blob/v9.x/packages/mui-material/src/locale/index.ts)。

独自の訳を作ったり、英語の文言をカスタマイズしたりするには、このファイルをプロジェクトに写し、必要な変更をして、そこからロケールをimportします。

新しい訳は、ぜひプルリクエストを作ってMaterial UIに寄せることを検討してください。ただし、Material UIは[話者の多い上位100の](https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers)[ロケール](https://www.ethnologue.com/insights/ethnologue200/)への対応を目指しているので、あまり使われないロケールの寄稿は受け入れないことがあります。たとえば、母語話者が「わずか」250万人の`gl-ES`です。

## 右から左に書く言語への対応（RTL Support）

アラビア語、ペルシア語、ヘブライ語、クルド語など、右から左に書く言語に対応しています。使うには[このガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-advanced-2#%E5%8F%B3%E3%81%8B%E3%82%89%E5%B7%A6%E3%81%B8%E3%81%AE%E5%AF%BE%E5%BF%9C%EF%BC%88right-to-left-support%EF%BC%89)に従ってください。

# テスト（Testing）

テストを書いて、リグレッションを防ぎ、よりよいコードを書きます。

:::message
【この本の注釈】このページの要点
- アプリのテストは、Material UIの内部の構造に強く結び付けずに書くことが勧められています
- `@testing-library/react`を使い、`TextField`そのものではなく`input`や`[role="textbox"]`を探します
- スナップショットのテストは勧められていません
- Material UI自身は、Argosによる見た目のリグレッションのテストなど、幅広いテストを持っています
:::

## 利用者のコードでのテスト（Userspace）

一般に、アプリのテストは、Material UIに強く結び付けずに書くことを勧めます。Material UIのコンポーネントも、内部ではこの方法でテストしています。この方法のための第一級のAPIを持つライブラリが、[`@testing-library/react`](https://testing-library.com/docs/react-testing-library/intro/)です。

たとえば、`TextField`をレンダーするとき、テストでは`TextField`のMaterial UIのインスタンスそのものを探す必要はなく、`input`や`[role="textbox"]`を探せば足ります。

Reactのコンポーネントのツリーに頼らないことで、Material UIの内部の変更に対してテストが壊れにくくなります。スナップショットのテストが必要な場合は、コンテキストのプロバイダーのようなラッパーのコンポーネントを足すことに対しても壊れにくくなります。ただし、私たちはスナップショットのテストを勧めません。Kent C. Doddsの[「Effective snapshot testing」](https://kentcdodds.com/blog/effective-snapshot-testing)で、Reactのコンポーネントのテストではスナップショットのテストがなぜ誤解を招きうるかが詳しく説明されています。

## 内部（Internal）

Material UIには幅広いテストがあるので、コンポーネントに安心して手を入れ続けられます。たとえば、[Argos](https://argos-ci.com)による見た目のリグレッションのテストは、とても役に立っています。内部のテストについて詳しくは、[README](https://github.com/mui/material-ui/blob/HEAD/test/README.md)を見てください。
