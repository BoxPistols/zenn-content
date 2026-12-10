---
title: "部品：Stepper・Speed Dial（1/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stepper](https://mui.com/material-ui/react-stepper/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ステッパー（Stepper）

ステッパーは、番号の付いたステップで進み具合を伝えます。ウィザードのような作業の流れを作れます。

ステッパーは、論理的に並んだ番号つきのステップで進み具合を表示します。ナビゲーションに使うこともできます。ステップが保存されたあとに、一時的なフィードバックのメッセージを表示することもあります。

- ステップの種類：編集できる、編集できない、モバイル、任意
- ステッパーの種類：横、縦、線形、非線形

:::message
【この本の注釈】このページの要点
- ステッパーは`Stepper`・`Step`・`StepLabel`を基本に、`StepContent`・`StepButton`などを組み合わせて作ります
- いまのステップは`activeStep`（0から数える）で渡し、向きは`orientation`で決めます
- 非線形のステッパーでは、どのステップが完了したかを自分で管理します
- 小さな画面向けには、文・点・進捗バーで進み具合を示す`MobileStepper`があります
:::

:::message
このコンポーネントは、[Material Designのガイドライン](https://m2.material.io/)には載らなくなりましたが、Material UIは今後も対応を続けます。
:::

## はじめに（Introduction）

Stepperコンポーネントは、論理的に並んだ番号つきのステップで進み具合を表示します。デスクトップとモバイルの表示領域に合わせて、横と縦の向きに対応しています。

ステッパーは、関連するコンポーネントの集まりで作られています。

- Stepper：ステップを入れるコンテナー。
- Step：並びの中の1つのステップ。
- Step Label：Stepのラベル。
- Step Content：Stepの任意の内容。
- Step Button：Stepの任意のボタン。
- Step Icon：Stepの任意のアイコン。
- Step Connector：Stepの間をつなぐ、任意でカスタマイズできる線。

## 基本（Basics）

```jsx
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
```

## 横のステッパー（Horizontal stepper）

横のステッパーは、あるステップの内容が前のステップに依存するときに向いています。

横のステッパーでは、長いステップの名前を使わないでください。

### 線形（Linear）

線形のステッパーでは、利用者は順番どおりにステップを完了します。

`Stepper`は、いまのステップの番号（0から数える）を`activeStep`のpropに渡して制御できます。`Stepper`の向きは`orientation`のpropで決めます。

この例では、2つめの`Step`コンポーネントに`optional`のpropを付けて、任意のステップの使い方も示しています。任意のステップがいつ飛ばされたかは、自分で管理する点に注意してください。あるステップについてそれを判断したら、`completed={false}`を設定し、いまのステップの番号が任意のステップを過ぎていても、実際には完了していないことを示す必要があります。

デモ「HorizontalLinearStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#linear)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><ol class="MuiStepper-root MuiStepper-horizontal css-1ljusek"><li class="MuiStep-root MuiStep-horizontal css-1mpe3oq"><span class="MuiStepLabel-root MuiStepLabel-horizontal css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-active css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-active css-2brfpq">Select campaign settings</span></span></span></li><li class="MuiStep-root MuiStep-horizontal css-1bf99ip"><div class="MuiStepConnector-root MuiStepConnector-horizontal Mui-disabled css-xnsvr3"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-disabled css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-disabled css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-disabled css-2brfpq">Create an ad group</span><span class="MuiTypography-root MuiTypography-caption css-htqc2z">Optional</span></span></span></li><li class="MuiStep-root MuiStep-horizontal css-uygpy"><div class="MuiStepConnector-root MuiStepConnector-horizontal Mui-disabled css-xnsvr3"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiStepLabel-root MuiStepLabel-horizontal Mui-disabled css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-disabled css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-disabled css-2brfpq">Create an ad</span></span></span></li></ol><p class="MuiTypography-root MuiTypography-body1 css-132bl14">Step 1</p><div class="MuiBox-root css-1eqs1om"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorInherit css-19ugzk7" role="button" style="text-align: center;">Back</span><div class="MuiBox-root css-11qjisw"></div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Next</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Button-inheritContainedHoverBg:var(--mui-palette-grey-A100, #f5f5f5);--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Button-inheritContainedHoverBg:var(--mui-palette-grey-700, #616161);--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.css-19ugzk7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-top:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;background-color:var(--variant-textBg);color:inherit;margin-right:var(--mui-spacing)}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1ljusek{display:flex;list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.css-1mpe3oq{padding-left:8px}.css-1rpwit6{display:flex;align-items:center}.css-1rpwit6.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-1bf99ip{flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.css-xnsvr3{flex:1 1 auto}.css-mvc7ld{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.css-htqc2z{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.css-uygpy{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.css-132bl14{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-top:calc(2 * var(--mui-spacing));margin-bottom:var(--mui-spacing)}.css-1eqs1om{display:flex;flex-direction:row;padding-top:calc(2 * var(--mui-spacing))}.css-19ugzk7.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-19ugzk7{color-adjust:exact}}.css-19ugzk7:hover{text-decoration:none}.css-19ugzk7.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-19ugzk7:hover{--variant-containedBg:var(--mui-palette-Button-inheritContainedHoverBg);--variant-textBg:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBg:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-11qjisw{flex:1 1 auto}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details HorizontalLinearStepper.tsx（コード、143行）
```tsx:HorizontalLinearStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function HorizontalLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set<number>());

  const isStepOptional = React.useCallback((step: number) => {
    return step === 1;
  }, []);

  const isStepSkipped = (step: number) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const previousActiveStepRef = React.useRef(activeStep);
  const resetButtonRef = React.useRef<HTMLButtonElement>(null);
  const nextButtonRef = React.useRef<HTMLButtonElement>(null);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    if (activeStep === steps.length) {
      // If the user has completed all steps and hits "Finish", focus the "Reset" button.
      resetButtonRef.current!.focus();
      return;
    }
    if (activeStep === 0 && previousActiveStep === steps.length) {
      // If the user has completed all steps and hits "Reset", focus the "Next" button.
      nextButtonRef.current!.focus();
      return;
    }
    if (isStepOptional(previousActiveStep) && !isStepOptional(activeStep)) {
      // If the user hits "Skip" and the next step is not optional, focus the "Next" button.
      nextButtonRef.current!.focus();
    }
  }, [activeStep, isStepOptional]);

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps: { completed?: boolean } = {};
          const labelProps: {
            optional?: React.ReactNode;
          } = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset} ref={resetButtonRef}>
              Reset
            </Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button onClick={handleNext} ref={nextButtonRef}>
              {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}
```
:::

### 非線形（Non-linear）

非線形のステッパーでは、利用者は複数のステップの流れのどこからでも入れます。

この例は通常の横のステッパーに似ていますが、`activeStep`のpropに応じてステップが自動で`disabled={true}`になることはありません。

ここでの`StepButton`は、クリックできるステップのラベルと、`completed`のフラグの設定を示しています。ただし、ステップには順番に関係なく入れるので、すべてのステップがいつ完了したか（そもそも完了する必要があるか）は、自分の実装で判断します。

操作できるステップは、ある区画の内容の更新を制御します。アクセシビリティの観点では、各`StepButton`に、内容の区画の要素を指す`aria-controls`の属性が要るということです。

デモ「HorizontalNonLinearStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#non-linear)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><ol class="MuiStepper-root MuiStepper-horizontal MuiStepper-nonLinear css-1ljusek" role="tablist" aria-orientation="horizontal"><li class="MuiStep-root MuiStep-horizontal css-1mpe3oq" role="presentation"><span class="MuiButtonBase-root MuiStepButton-root MuiStepButton-horizontal css-mgv73l" aria-selected="true" aria-posinset="1" aria-setsize="3" role="tab" aria-controls="stepper-content" color="inherit" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><span class="MuiStepLabel-root MuiStepLabel-horizontal css-1rpwit6"><span class="MuiStepLabel-iconContainer Mui-active css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-active css-2brfpq">Select campaign settings</span></span></span></span></li><li class="MuiStep-root MuiStep-horizontal css-1bf99ip" role="presentation"><div class="MuiStepConnector-root MuiStepConnector-horizontal css-xnsvr3"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiButtonBase-root MuiStepButton-root MuiStepButton-horizontal css-mgv73l" aria-selected="false" aria-posinset="2" aria-setsize="3" role="tab" aria-controls="stepper-content" color="inherit" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><span class="MuiStepLabel-root MuiStepLabel-horizontal css-1rpwit6"><span class="MuiStepLabel-iconContainer css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label css-2brfpq">Create an ad group</span></span></span></span></li><li class="MuiStep-root MuiStep-horizontal css-uygpy" role="presentation"><div class="MuiStepConnector-root MuiStepConnector-horizontal css-xnsvr3"><span class="MuiStepConnector-line css-mvc7ld"></span></div><span class="MuiButtonBase-root MuiStepButton-root MuiStepButton-horizontal css-mgv73l" aria-selected="false" aria-posinset="3" aria-setsize="3" role="tab" aria-controls="stepper-content" color="inherit" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><span class="MuiStepLabel-root MuiStepLabel-horizontal css-1rpwit6"><span class="MuiStepLabel-iconContainer css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label css-2brfpq">Create an ad</span></span></span></span></li></ol><div id="stepper-content"><p class="MuiTypography-root MuiTypography-body1 css-1v15bio">Step 1</p><div class="MuiBox-root css-1eqs1om"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorInherit css-19ugzk7" role="button" style="text-align: center;">Back</span><div class="MuiBox-root css-11qjisw"></div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-rpzsbb" role="button" style="text-align: center;">Next</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Complete Step</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Button-inheritContainedHoverBg:var(--mui-palette-grey-A100, #f5f5f5);--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Button-inheritContainedHoverBg:var(--mui-palette-grey-700, #616161);--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.css-19ugzk7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-top:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;background-color:var(--variant-textBg);color:inherit;margin-right:var(--mui-spacing)}.css-rpzsbb{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-top:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin-right:var(--mui-spacing)}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-1ljusek{display:flex;list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.css-1mpe3oq{padding-left:8px}.css-mgv73l{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;width:100%;padding:24px 16px;margin:-24px -16px;box-sizing:content-box}.css-mgv73l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-mgv73l{color-adjust:exact}}.css-mgv73l .MuiStepButton-touchRipple{color:rgba(0, 0, 0, 0.3)}*:where([data-theme="dark"]) .css-mgv73l .MuiStepButton-touchRipple{color:rgba(255, 255, 255, 0.3)}.css-1rpwit6{display:flex;align-items:center}.css-1rpwit6.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-1bf99ip{flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.css-xnsvr3{flex:1 1 auto}.css-mvc7ld{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.css-uygpy{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.css-1v15bio{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-top:calc(2 * var(--mui-spacing));margin-bottom:var(--mui-spacing);padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing)}.css-1eqs1om{display:flex;flex-direction:row;padding-top:calc(2 * var(--mui-spacing))}.css-19ugzk7.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-19ugzk7{color-adjust:exact}}.css-19ugzk7:hover{text-decoration:none}.css-19ugzk7.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-19ugzk7:hover{--variant-containedBg:var(--mui-palette-Button-inheritContainedHoverBg);--variant-textBg:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBg:rgba(var(--mui-palette-text-primaryChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-11qjisw{flex:1 1 auto}.css-rpzsbb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-rpzsbb{color-adjust:exact}}.css-rpzsbb:hover{text-decoration:none}.css-rpzsbb.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-rpzsbb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details HorizontalNonLinearStepper.tsx（コード、150行）
```tsx:HorizontalNonLinearStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function HorizontalNonLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState<{
    [k: number]: boolean;
  }>({});

  const totalSteps = steps.length;
  const completedSteps = Object.keys(completed).length;
  const isLastStep = activeStep === totalSteps - 1;
  const allStepsCompleted = completedSteps === totalSteps;

  const handleNext = () => {
    const newActiveStep =
      isLastStep && !allStepsCompleted
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has not been completed
          steps.findIndex((_step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step: number) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    setCompleted({
      ...completed,
      [activeStep]: true,
    });
    handleNext();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const resetButtonRef = React.useRef<HTMLButtonElement>(null);
  const nextButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousActiveStepRef = React.useRef(activeStep);
  const previousCompletedRef = React.useRef(completed);

  // Manage focus when the completed steps change.
  React.useEffect(() => {
    const previousCompleted = previousCompletedRef.current;
    previousCompletedRef.current = completed;

    if (allStepsCompleted) {
      // If the user has completed all steps and hits "Finish", focus the "Reset" button.
      resetButtonRef.current!.focus();
      return;
    }

    if (
      Object.keys(completed).length === 0 &&
      Object.keys(previousCompleted).length !== 0
    ) {
      // If the user has completed all steps and hits "Reset", focus the "Next" button.
      nextButtonRef.current!.focus();
    }
  }, [completed, allStepsCompleted]);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    if (activeStep === 0 && previousActiveStepRef.current === 1) {
      // If the user navigated to first step via "Back" button, focus the "Next" button.
      nextButtonRef.current!.focus();
    }

    previousActiveStepRef.current = activeStep;
  }, [activeStep]);

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper nonLinear activeStep={activeStep}>
        {steps.map((label, index) => (
          <Step key={label} completed={completed[index]}>
            <StepButton
              aria-controls="stepper-content"
              color="inherit"
              onClick={handleStep(index)}
            >
              {label}
            </StepButton>
          </Step>
        ))}
      </Stepper>
      <div id="stepper-content">
        {allStepsCompleted ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset} ref={resetButtonRef}>
                Reset
              </Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1, py: 1 }}>
              Step {activeStep + 1}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleNext} sx={{ mr: 1 }} ref={nextButtonRef}>
                Next
              </Button>
              {activeStep !== steps.length &&
                (completed[activeStep] ? (
                  <Typography variant="caption" sx={{ display: 'inline-block' }}>
                    Step {activeStep + 1} already completed
                  </Typography>
                ) : (
                  <Button onClick={handleComplete}>
                    {completedSteps === totalSteps - 1 ? 'Finish' : 'Complete Step'}
                  </Button>
                ))}
            </Box>
          </React.Fragment>
        )}
      </div>
    </Box>
  );
}
```
:::

### ラベルを下に置く（Alternative label）

`Stepper`コンポーネントに`alternativeLabel`のpropを設定すると、ラベルをステップのアイコンの下に置けます。
