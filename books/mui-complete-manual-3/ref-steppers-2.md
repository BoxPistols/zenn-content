---
title: "部品：Stepper・Speed Dial（2/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stepper](https://mui.com/material-ui/react-stepper/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「HorizontalLinearAlternativeLabelStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#alternative-label)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><ol class="MuiStepper-root MuiStepper-horizontal MuiStepper-alternativeLabel css-1ji4vc9"><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel Mui-completed css-10oaqdv"><span class="MuiStepLabel-root MuiStepLabel-horizontal MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-completed MuiStepLabel-alternativeLabel css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-completed css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-completed MuiStepLabel-alternativeLabel css-2brfpq">Select master blaster campaign settings</span></span></span></li><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel css-10oaqdv"><div class="MuiStepConnector-root MuiStepConnector-horizontal MuiStepConnector-alternativeLabel Mui-active css-1ssdz5r"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-active MuiStepLabel-alternativeLabel css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-active MuiStepLabel-alternativeLabel css-2brfpq">Create an ad group</span></span></span></li><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel css-10oaqdv"><div class="MuiStepConnector-root MuiStepConnector-horizontal MuiStepConnector-alternativeLabel Mui-disabled css-1ssdz5r"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-disabled MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-disabled MuiStepLabel-alternativeLabel css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-disabled MuiStepLabel-alternativeLabel css-2brfpq">Create an ad</span></span></span></li></ol></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1ji4vc9{display:flex;list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;align-items:flex-start}.css-10oaqdv{flex:1;position:relative}.css-190asdv{display:flex;align-items:center;flex-direction:column}.css-190asdv.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-1ssdz5r{flex:1 1 auto;position:absolute;top:12px;left:calc(-50% + 20px);right:calc(50% + 20px)}.css-mvc7ld{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}</style>
```

```tsx
<Stepper activeStep={1} alternativeLabel>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
```

:::details HorizontalLinearAlternativeLabelStepper.tsx（コードの全体、24行）
```tsx:HorizontalLinearAlternativeLabelStepper.tsx
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

const steps = [
  'Select master blaster campaign settings',
  'Create an ad group',
  'Create an ad',
];

export default function HorizontalLinearAlternativeLabelStepper() {
  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={1} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
```
:::

### エラーのあるステップ（Error step）

デモ「HorizontalStepperWithError」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#error-step)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><ol class="MuiStepper-root MuiStepper-horizontal css-1ljusek"><li class="MuiStep-root MuiStep-horizontal Mui-completed css-1mpe3oq"><span class="MuiStepLabel-root MuiStepLabel-horizontal css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-completed css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-completed css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-completed css-2brfpq">Select campaign settings</span></span></span></li><li class="MuiStep-root MuiStep-horizontal css-1bf99ip"><div class="MuiStepConnector-root MuiStepConnector-horizontal Mui-active css-xnsvr3"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-error css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-active Mui-error css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active Mui-error css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-active Mui-error css-2brfpq">Create an ad group</span><span class="MuiTypography-root MuiTypography-caption css-1moqa4e">Alert message</span></span></span></li><li class="MuiStep-root MuiStep-horizontal css-uygpy"><div class="MuiStepConnector-root MuiStepConnector-horizontal Mui-disabled css-xnsvr3"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-disabled css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-disabled css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-disabled css-2brfpq">Create an ad</span></span></span></li></ol></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1ljusek{display:flex;list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.css-1mpe3oq{padding-left:8px}.css-1rpwit6{display:flex;align-items:center}.css-1rpwit6.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-1bf99ip{flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.css-xnsvr3{flex:1 1 auto}.css-mvc7ld{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.css-1moqa4e{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-error-main)}.css-uygpy{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}</style>
```

```tsx:HorizontalStepperWithError.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Typography from '@mui/material/Typography';

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function HorizontalStepperWithError() {
  const isStepFailed = (step: number) => {
    return step === 1;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={1}>
        {steps.map((label, index) => {
          const labelProps: {
            optional?: React.ReactNode;
            error?: boolean;
          } = {};
          if (isStepFailed(index)) {
            labelProps.optional = (
              <Typography variant="caption" color="error">
                Alert message
              </Typography>
            );
            labelProps.error = true;
          }

          return (
            <Step key={label}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
    </Box>
  );
}
```

### 横のステッパーをカスタマイズする（Customized horizontal stepper）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedSteppers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#customized-horizontal-stepper)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-10pwqzs"><ol class="MuiStepper-root MuiStepper-horizontal MuiStepper-alternativeLabel css-1ji4vc9"><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel Mui-completed css-10oaqdv"><span class="MuiStepLabel-root MuiStepLabel-horizontal MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-completed MuiStepLabel-alternativeLabel css-y60zf6"><div class="css-u6gx95"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium QontoStepIcon-completedIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></div></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-completed MuiStepLabel-alternativeLabel css-2brfpq">Select campaign settings</span></span></span></li><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel css-10oaqdv"><div class="MuiStepConnector-root MuiStepConnector-horizontal MuiStepConnector-alternativeLabel Mui-active css-1m77b7z"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-active MuiStepLabel-alternativeLabel css-y60zf6"><div class="css-ky5owr"><div class="QontoStepIcon-circle"></div></div></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-active MuiStepLabel-alternativeLabel css-2brfpq">Create an ad group</span></span></span></li><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel css-10oaqdv"><div class="MuiStepConnector-root MuiStepConnector-horizontal MuiStepConnector-alternativeLabel Mui-disabled css-1m77b7z"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-disabled MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-disabled MuiStepLabel-alternativeLabel css-y60zf6"><div class="css-u6gx95"><div class="QontoStepIcon-circle"></div></div></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-disabled MuiStepLabel-alternativeLabel css-2brfpq">Create an ad</span></span></span></li></ol><ol class="MuiStepper-root MuiStepper-horizontal MuiStepper-alternativeLabel css-1ji4vc9"><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel Mui-completed css-10oaqdv"><span class="MuiStepLabel-root MuiStepLabel-horizontal MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-completed MuiStepLabel-alternativeLabel css-y60zf6"><div class="css-1fske78"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"></path></svg></div></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-completed MuiStepLabel-alternativeLabel css-2brfpq">Select campaign settings</span></span></span></li><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel css-10oaqdv"><div class="MuiStepConnector-root MuiStepConnector-horizontal MuiStepConnector-alternativeLabel Mui-active css-1p7727s"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-active MuiStepLabel-alternativeLabel css-y60zf6"><div class="css-pemedv"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9V7h-2v2h-2v2h2v2h2v-2h2V9zM8 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 1c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4m4.51-8.95C13.43 5.11 14 6.49 14 8s-.57 2.89-1.49 3.95C14.47 11.7 16 10.04 16 8s-1.53-3.7-3.49-3.95m4.02 9.78C17.42 14.66 18 15.7 18 17v3h2v-3c0-1.45-1.59-2.51-3.47-3.17"></path></svg></div></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-active MuiStepLabel-alternativeLabel css-2brfpq">Create an ad group</span></span></span></li><li class="MuiStep-root MuiStep-horizontal MuiStep-alternativeLabel css-10oaqdv"><div class="MuiStepConnector-root MuiStepConnector-horizontal MuiStepConnector-alternativeLabel Mui-disabled css-1p7727s"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-disabled MuiStepLabel-alternativeLabel css-190asdv"><span class="MuiStepLabel-iconContainer Mui-disabled MuiStepLabel-alternativeLabel css-y60zf6"><div class="css-1qwb4ox"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 13H3V5h18z"></path></svg></div></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-n26x4x"><span class="MuiStepLabel-label Mui-disabled MuiStepLabel-alternativeLabel css-2brfpq">Create an ad</span></span></span></li></ol></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-10pwqzs{display:flex;flex-direction:column;width:100%}.css-10pwqzs>:not(style):not(style){margin:0}.css-10pwqzs>:not(style)~:not(style){margin-top:calc(4 * var(--mui-spacing))}.css-1ji4vc9{display:flex;list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;align-items:flex-start}.css-10oaqdv{flex:1;position:relative}.css-190asdv{display:flex;align-items:center;flex-direction:column}.css-190asdv.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-u6gx95{color:#eaeaf0;display:flex;height:22px;align-items:center}.css-u6gx95 .QontoStepIcon-completedIcon{color:#784af4;z-index:1;font-size:18px}.css-u6gx95 .QontoStepIcon-circle{width:8px;height:8px;border-radius:50%;background-color:currentColor}*:where([data-theme="dark"]) .css-u6gx95{color:#616161}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-1m77b7z{flex:1 1 auto;position:absolute;top:12px;left:calc(-50% + 20px);right:calc(50% + 20px)}.css-1m77b7z.MuiStepConnector-alternativeLabel{top:10px;left:calc(-50% + 16px);right:calc(50% + 16px)}.css-1m77b7z.Mui-active .MuiStepConnector-line{border-color:#784af4}.css-1m77b7z.Mui-completed .MuiStepConnector-line{border-color:#784af4}.css-1m77b7z .MuiStepConnector-line{border-color:#eaeaf0;border-top-width:3px;border-radius:1px}*:where([data-theme="dark"]) .css-1m77b7z .MuiStepConnector-line{border-color:#424242}.css-mvc7ld{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.css-ky5owr{color:#eaeaf0;display:flex;height:22px;align-items:center;color:#784af4}.css-ky5owr .QontoStepIcon-completedIcon{color:#784af4;z-index:1;font-size:18px}.css-ky5owr .QontoStepIcon-circle{width:8px;height:8px;border-radius:50%;background-color:currentColor}*:where([data-theme="dark"]) .css-ky5owr{color:#616161}.css-1fske78{background-color:#ccc;z-index:1;color:#fff;width:50px;height:50px;display:flex;border-radius:50%;justify-content:center;align-items:center;background-image:linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)}*:where([data-theme="dark"]) .css-1fske78{background-color:#616161}.css-1p7727s{flex:1 1 auto;position:absolute;top:12px;left:calc(-50% + 20px);right:calc(50% + 20px)}.css-1p7727s.MuiStepConnector-alternativeLabel{top:22px}.css-1p7727s.Mui-active .MuiStepConnector-line{background-image:linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)}.css-1p7727s.Mui-completed .MuiStepConnector-line{background-image:linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)}.css-1p7727s .MuiStepConnector-line{height:3px;border:0;background-color:#eaeaf0;border-radius:1px}*:where([data-theme="dark"]) .css-1p7727s .MuiStepConnector-line{background-color:#424242}.css-pemedv{background-color:#ccc;z-index:1;color:#fff;width:50px;height:50px;display:flex;border-radius:50%;justify-content:center;align-items:center;background-image:linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%);box-shadow:0 4px 10px 0 rgba(0,0,0,.25)}*:where([data-theme="dark"]) .css-pemedv{background-color:#616161}.css-1qwb4ox{background-color:#ccc;z-index:1;color:#fff;width:50px;height:50px;display:flex;border-radius:50%;justify-content:center;align-items:center}*:where([data-theme="dark"]) .css-1qwb4ox{background-color:#616161}</style>
```

```tsx
<Stepper alternativeLabel activeStep={1} connector={<QontoConnector />}>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel slots={{ stepIcon: QontoStepIcon }}>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
<Stepper alternativeLabel activeStep={1} connector={<ColorlibConnector />}>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel slots={{ stepIcon: ColorlibStepIcon }}>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
```

:::details CustomizedSteppers.tsx（コードの全体、183行）
```tsx:CustomizedSteppers.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Check from '@mui/icons-material/Check';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import VideoLabelIcon from '@mui/icons-material/VideoLabel';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import type { StepIconProps } from '@mui/material/StepIcon';

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: '#eaeaf0',
    borderTopWidth: 3,
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      borderColor: theme.palette.grey[800],
    }),
  },
}));

const QontoStepIconRoot = styled('div')<{ ownerState: { active?: boolean } }>(
  ({ theme }) => ({
    color: '#eaeaf0',
    display: 'flex',
    height: 22,
    alignItems: 'center',
    '& .QontoStepIcon-completedIcon': {
      color: '#784af4',
      zIndex: 1,
      fontSize: 18,
    },
    '& .QontoStepIcon-circle': {
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: 'currentColor',
    },
    ...theme.applyStyles('dark', {
      color: theme.palette.grey[700],
    }),
    variants: [
      {
        props: ({ ownerState }) => ownerState.active,
        style: {
          color: '#784af4',
        },
      },
    ],
  }),
);

function QontoStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Check className="QontoStepIcon-completedIcon" />
      ) : (
        <div className="QontoStepIcon-circle" />
      )}
    </QontoStepIconRoot>
  );
}

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: '#eaeaf0',
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  },
}));

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme }) => ({
  backgroundColor: '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...theme.applyStyles('dark', {
    backgroundColor: theme.palette.grey[700],
  }),
  variants: [
    {
      props: ({ ownerState }) => ownerState.active,
      style: {
        backgroundImage:
          'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
        boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
      },
    },
    {
      props: ({ ownerState }) => ownerState.completed,
      style: {
        backgroundImage:
          'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
      },
    },
  ],
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  const icons: { [index: string]: React.ReactElement<unknown> } = {
    1: <SettingsIcon />,
    2: <GroupAddIcon />,
    3: <VideoLabelIcon />,
  };

  return (
    <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function CustomizedSteppers() {
  return (
    <Stack sx={{ width: '100%' }} spacing={4}>
      <Stepper alternativeLabel activeStep={1} connector={<QontoConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel slots={{ stepIcon: QontoStepIcon }}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Stepper alternativeLabel activeStep={1} connector={<ColorlibConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel slots={{ stepIcon: ColorlibStepIcon }}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Stack>
  );
}
```
:::

## 縦のステッパー（Vertical stepper）

縦のステッパーは、幅の狭い画面に向けて作られていて、モバイルに向いています。横のステッパーの機能はすべて実装できます。
