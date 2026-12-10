---
title: "部品：Stepper・Speed Dial"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stepper](https://mui.com/material-ui/react-stepper/)
- [Speed Dial](https://mui.com/material-ui/react-speed-dial/)
- [MobileStepper API](https://mui.com/material-ui/api/mobile-stepper/)
- [SpeedDial API](https://mui.com/material-ui/api/speed-dial/)
- [SpeedDialAction API](https://mui.com/material-ui/api/speed-dial-action/)
- [SpeedDialIcon API](https://mui.com/material-ui/api/speed-dial-icon/)
- [Step API](https://mui.com/material-ui/api/step/)
- [StepButton API](https://mui.com/material-ui/api/step-button/)
- [StepConnector API](https://mui.com/material-ui/api/step-connector/)
- [StepContent API](https://mui.com/material-ui/api/step-content/)
- [StepIcon API](https://mui.com/material-ui/api/step-icon/)
- [StepLabel API](https://mui.com/material-ui/api/step-label/)
- [Stepper API](https://mui.com/material-ui/api/stepper/)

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

デモ「VerticalLinearStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#vertical-stepper)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-16r9pk3"><ol class="MuiStepper-root MuiStepper-vertical css-so7i44"><li class="MuiStep-root MuiStep-vertical css-1u8qly9"><span class="MuiStepLabel-root MuiStepLabel-vertical css-1jjxnb1"><span class="MuiStepLabel-iconContainer Mui-active css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-active css-2brfpq">Select campaign settings</span></span></span><div class="MuiStepContent-root css-m9t7go"><div class="MuiCollapse-root MuiCollapse-vertical MuiStepContent-transition MuiCollapse-entered css-1src4f9" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.</p><div class="MuiBox-root css-1enmsz8"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1p4euo" role="button" style="text-align: center;">Continue</span></div></div></div></div></div></li><li class="MuiStep-root MuiStep-vertical css-1u8qly9"><div class="MuiStepConnector-root MuiStepConnector-vertical Mui-disabled css-16s61l1"><span class="MuiStepConnector-line css-ttp82m"></span></div><span class="MuiStepLabel-root MuiStepLabel-vertical Mui-disabled css-1jjxnb1"><span class="MuiStepLabel-iconContainer Mui-disabled css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-disabled css-2brfpq">Create an ad group</span></span></span><div class="MuiStepContent-root css-m9t7go"></div></li><li class="MuiStep-root MuiStep-vertical css-1u8qly9"><div class="MuiStepConnector-root MuiStepConnector-vertical Mui-disabled css-16s61l1"><span class="MuiStepConnector-line css-ttp82m"></span></div><span class="MuiStepLabel-root MuiStepLabel-vertical Mui-disabled css-1jjxnb1"><span class="MuiStepLabel-iconContainer Mui-disabled css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-disabled css-2brfpq">Create an ad</span><span class="MuiTypography-root MuiTypography-caption css-htqc2z">Last step</span></span></span><div class="MuiStepContent-root MuiStepContent-last css-1eiuzqt"></div></li></ol></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-StepContent-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);--mui-palette-StepContent-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.css-1p4euo{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-16r9pk3{max-width:400px}.css-so7i44{display:flex;list-style:none;margin:0;padding:0;flex-direction:column}.css-1jjxnb1{display:flex;align-items:center;text-align:left;padding:8px 0}.css-1jjxnb1.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-m9t7go{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border)}.css-1src4f9{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1enmsz8{margin-bottom:calc(2 * var(--mui-spacing))}.css-1p4euo.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1p4euo{color-adjust:exact}}.css-1p4euo:hover{text-decoration:none}.css-1p4euo.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1p4euo:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1p4euo:hover{box-shadow:var(--mui-shadows-2)}}.css-1p4euo:active{box-shadow:var(--mui-shadows-8)}.css-1p4euo.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1p4euo.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1p4euo:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-16s61l1{flex:1 1 auto;margin-left:12px}.css-ttp82m{display:block;border-color:var(--mui-palette-StepConnector-border);border-left-style:solid;border-left-width:1px;min-height:24px}.css-htqc2z{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.css-1eiuzqt{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border);border-left:none}</style>
```

:::details VerticalLinearStepper.tsx（コード、134行）
```tsx:VerticalLinearStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

const steps = [
  {
    label: 'Select campaign settings',
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    label: 'Create an ad group',
    description:
      'An ad group contains one or more ads which target a shared set of keywords.',
  },
  {
    label: 'Create an ad',
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];

export default function VerticalLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const previousActiveStepRef = React.useRef(activeStep);
  const continueButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const resetButtonRef = React.useRef<HTMLButtonElement>(null);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    // The step didn't change, for example on mount. Leave the focus where it is.
    if (previousActiveStep === activeStep) {
      return;
    }

    // If the user is going forward.
    if (previousActiveStep < activeStep) {
      if (activeStep === steps.length) {
        // If the user has completed all steps and hits "Finish", focus the "Reset" button.
        resetButtonRef.current!.focus();
      } else {
        // Focus the "Continue" button otherwise.
        continueButtonRef.current!.focus();
      }
      return;
    }
    // Otherwise, the user is going back.

    if (activeStep === 0) {
      // If the user hit "Back" on the second step, or hit "Reset", focus the "Continue" button.
      continueButtonRef.current!.focus();
      return;
    }

    // Focus the "Back" button otherwise.
    backButtonRef.current!.focus();
  }, [activeStep]);

  return (
    <Box sx={{ maxWidth: 400 }}>
      <Stepper activeStep={activeStep} orientation="vertical">
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              optional={
                index === steps.length - 1 ? (
                  <Typography variant="caption">Last step</Typography>
                ) : null
              }
            >
              {step.label}
            </StepLabel>
            <StepContent>
              <Typography>{step.description}</Typography>
              <Box sx={{ mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ mt: 1, mr: 1 }}
                  ref={continueButtonRef}
                >
                  {index === steps.length - 1 ? 'Finish' : 'Continue'}
                </Button>
                {index !== 0 && (
                  <Button
                    onClick={handleBack}
                    sx={{ mt: 1, mr: 1 }}
                    ref={backButtonRef}
                  >
                    Back
                  </Button>
                )}
              </Box>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }} ref={resetButtonRef}>
            Reset
          </Button>
        </Paper>
      )}
    </Box>
  );
}
```
:::

### ラベルを下に置く（Alternative label）

縦の`Stepper`コンポーネントで`alternativeLabel`のpropを使うと、ラベルと内容の配置を逆にできます。

デモ「VerticalLinearAlternativeLabelStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#alternative-label-2)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-16r9pk3"><ol class="MuiStepper-root MuiStepper-vertical MuiStepper-alternativeLabel css-1mv1xdx"><li class="MuiStep-root MuiStep-vertical MuiStep-alternativeLabel css-11a1tbf"><span class="MuiStepLabel-root MuiStepLabel-vertical MuiStepLabel-alternativeLabel css-1vh7mwg"><span class="MuiStepLabel-iconContainer Mui-active MuiStepLabel-alternativeLabel css-arsu8"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-19u0yi3"><span class="MuiStepLabel-label Mui-active MuiStepLabel-alternativeLabel css-18wem4p">Select campaign settings</span></span></span><div class="MuiStepContent-root css-j19w4l"><div class="MuiCollapse-root MuiCollapse-vertical MuiStepContent-transition MuiCollapse-entered css-1src4f9" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.</p><div class="MuiBox-root css-1enmsz8"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1p4euo" role="button" style="text-align: center;">Continue</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-123sf0m" role="button" style="text-align: center;">Back</span></div></div></div></div></div></li><li class="MuiStep-root MuiStep-vertical MuiStep-alternativeLabel css-11a1tbf"><div class="MuiStepConnector-root MuiStepConnector-vertical MuiStepConnector-alternativeLabel Mui-disabled css-10zmcac"><span class="MuiStepConnector-line css-ttp82m"></span></div><span class="MuiStepLabel-root MuiStepLabel-vertical Mui-disabled MuiStepLabel-alternativeLabel css-1vh7mwg"><span class="MuiStepLabel-iconContainer Mui-disabled MuiStepLabel-alternativeLabel css-arsu8"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-19u0yi3"><span class="MuiStepLabel-label Mui-disabled MuiStepLabel-alternativeLabel css-18wem4p">Create an ad group</span></span></span><div class="MuiStepContent-root css-j19w4l"></div></li><li class="MuiStep-root MuiStep-vertical MuiStep-alternativeLabel css-11a1tbf"><div class="MuiStepConnector-root MuiStepConnector-vertical MuiStepConnector-alternativeLabel Mui-disabled css-10zmcac"><span class="MuiStepConnector-line css-ttp82m"></span></div><span class="MuiStepLabel-root MuiStepLabel-vertical Mui-disabled MuiStepLabel-alternativeLabel css-1vh7mwg"><span class="MuiStepLabel-iconContainer Mui-disabled MuiStepLabel-alternativeLabel css-arsu8"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer MuiStepLabel-alternativeLabel css-19u0yi3"><span class="MuiStepLabel-label Mui-disabled MuiStepLabel-alternativeLabel css-18wem4p">Create an ad</span><span class="MuiTypography-root MuiTypography-caption css-htqc2z">Last step</span></span></span><div class="MuiStepContent-root MuiStepContent-last css-q5x786"></div></li></ol></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-StepContent-border:var(--mui-palette-grey-400, #bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);--mui-palette-StepContent-border:var(--mui-palette-grey-600, #757575);color-scheme:dark}.css-1p4euo{--variant-textColor:var(--mui-palette-primary-main);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.css-123sf0m{--variant-textColor:var(--mui-palette-primary-main);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin-bottom:0px;margin-left:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-16r9pk3{max-width:400px}.css-1mv1xdx{display:flex;list-style:none;margin:0;padding:0;flex-direction:column;align-items:flex-start;align-items:flex-end}.css-11a1tbf{display:flex;flex-direction:column}.css-1vh7mwg{display:flex;align-items:center;text-align:left;padding:8px 0;flex-direction:column;flex-direction:row-reverse}.css-1vh7mwg.Mui-disabled{cursor:default}.css-arsu8{flex-shrink:0;display:flex;padding-right:8px;padding-right:0;padding-left:8px}.css-arsu8.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.css-19u0yi3{width:100%;color:var(--mui-palette-text-secondary)}.css-19u0yi3.MuiStepLabel-alternativeLabel{text-align:center}.css-19u0yi3.MuiStepLabel-alternativeLabel{text-align:right}.css-18wem4p{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-18wem4p.Mui-active,.css-18wem4p.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-18wem4p.MuiStepLabel-alternativeLabel{margin-top:16px}.css-18wem4p.Mui-error{color:var(--mui-palette-error-main)}.css-18wem4p.MuiStepLabel-alternativeLabel{margin-top:0}.css-j19w4l{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border);margin-left:0;margin-right:12px;padding-left:8px;padding-right:20px;border-left:none;border-right:1px solid var(--mui-palette-StepContent-border);text-align:right}.css-1src4f9{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1enmsz8{margin-bottom:calc(2 * var(--mui-spacing))}.css-1p4euo.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1p4euo{color-adjust:exact}}.css-1p4euo:hover{text-decoration:none}.css-1p4euo.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1p4euo:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1p4euo:hover{box-shadow:var(--mui-shadows-2)}}.css-1p4euo:active{box-shadow:var(--mui-shadows-8)}.css-1p4euo.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1p4euo.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1p4euo:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-123sf0m.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-123sf0m{color-adjust:exact}}.css-123sf0m:hover{text-decoration:none}.css-123sf0m.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-123sf0m:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-10zmcac{flex:1 1 auto;margin-left:12px;margin-left:auto;margin-right:12px}.css-ttp82m{display:block;border-color:var(--mui-palette-StepConnector-border);border-left-style:solid;border-left-width:1px;min-height:24px}.css-htqc2z{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.css-q5x786{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border);border-left:none;margin-left:0;margin-right:12px;padding-left:8px;padding-right:20px;border-left:none;border-right:1px solid var(--mui-palette-StepContent-border);border-right:none;text-align:right}</style>
```

:::details VerticalLinearAlternativeLabelStepper.tsx（コード、93行）
```tsx:VerticalLinearAlternativeLabelStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

const steps = [
  {
    label: 'Select campaign settings',
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    label: 'Create an ad group',
    description:
      'An ad group contains one or more ads which target a shared set of keywords.',
  },
  {
    label: 'Create an ad',
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];

export default function VerticalLinearAlternativeLabelStepper() {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <Box sx={{ maxWidth: 400 }}>
      <Stepper activeStep={activeStep} orientation="vertical" alternativeLabel>
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              optional={
                index === steps.length - 1 ? (
                  <Typography variant="caption">Last step</Typography>
                ) : null
              }
            >
              {step.label}
            </StepLabel>
            <StepContent sx={{ textAlign: 'right' }}>
              <Typography>{step.description}</Typography>
              <Box sx={{ mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ mt: 1, mr: 1 }}
                >
                  {index === steps.length - 1 ? 'Finish' : 'Continue'}
                </Button>
                <Button
                  disabled={index === 0}
                  onClick={handleBack}
                  sx={{ mt: 1, mr: 1 }}
                >
                  Back
                </Button>
              </Box>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
            Reset
          </Button>
        </Paper>
      )}
    </Box>
  );
}
```
:::

## トランジション（Transition）

`StepContent`は、既定で[Collapse](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#collapse)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

## 性能（Performance）

ステップの内容は、閉じるとアンマウントされます。内容を検索エンジンに読ませたい場合や、操作への応答の速さを保ちつつ重いコンポーネントのツリーをモーダルの中でレンダーしたい場合は、次のようにしてステップをマウントしたままにするとよいでしょう。

```jsx
<StepContent slotProps={{ transition: { unmountOnExit: false } }} />
```

## モバイルのステッパー（Mobile stepper）

このコンポーネントは、モバイルの端末に合った小さなステッパーを実装します。機能は縦のステッパーより限られています。元になった考え方は、[モバイルのステップ](https://m1.material.io/components/steppers.html#steppers-types-of-steps)を参照してください。

モバイルのステッパーは、ステップの進み具合を表示する3つのバリアントに対応しています。文、点、進捗バーです。

### 文（Text）

いまのステップとステップの総数を文で表示します。

デモ「TextMobileStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#text)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1x1xx5k"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation0 css-15bhts" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Select campaign settings</p></div><div class="MuiBox-root css-lkv2za">For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation0 MuiMobileStepper-root MuiMobileStepper-positionStatic css-1kxf43w" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1ku51w4" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"></path></svg>Back</span>1 / 3<span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1ku51w4" role="button" style="text-align: center;">Next<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"></path></svg></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-overlays-0:none;color-scheme:dark}.css-1ku51w4{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1x1xx5k{max-width:400px;flex-grow:1}.css-15bhts{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;align-items:center;height:50px;padding-left:calc(2 * var(--mui-spacing));background-color:var(--mui-palette-background-default)}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-lkv2za{height:255px;max-width:400px;width:100%;padding:calc(2 * var(--mui-spacing))}.css-1kxf43w{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:row;justify-content:space-between;align-items:center;background:var(--mui-palette-background-default);padding:8px}.css-1ku51w4.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ku51w4{color-adjust:exact}}.css-1ku51w4:hover{text-decoration:none}.css-1ku51w4.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1ku51w4:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

:::details TextMobileStepper.tsx（コード、122行）
```tsx:TextMobileStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

const steps = [
  {
    label: 'Select campaign settings',
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    label: 'Create an ad group',
    description:
      'An ad group contains one or more ads which target a shared set of keywords.',
  },
  {
    label: 'Create an ad',
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];

export default function TextMobileStepper() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = steps.length;

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const nextButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousActiveStepRef = React.useRef(activeStep);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    if (activeStep === 0 && previousActiveStep === 1) {
      // If the user is going back to the first step, focus the "Next" button.
      nextButtonRef.current!.focus();
      return;
    }

    if (activeStep === maxSteps - 1 && previousActiveStep === maxSteps - 2) {
      // If the user is going to the last step, focus the "Back" button.
      backButtonRef.current!.focus();
    }
  }, [activeStep, maxSteps]);

  return (
    <Box sx={{ maxWidth: 400, flexGrow: 1 }}>
      <Paper
        square
        elevation={0}
        sx={{
          display: 'flex',
          alignItems: 'center',
          height: 50,
          pl: 2,
          bgcolor: 'background.default',
        }}
      >
        <Typography>{steps[activeStep].label}</Typography>
      </Paper>
      <Box sx={{ height: 255, maxWidth: 400, width: '100%', p: 2 }}>
        {steps[activeStep].description}
      </Box>
      <MobileStepper
        variant="text"
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        nextButton={
          <Button
            size="small"
            onClick={handleNext}
            disabled={activeStep === maxSteps - 1}
            ref={nextButtonRef}
          >
            Next
            {theme.direction === 'rtl' ? (
              <KeyboardArrowLeft />
            ) : (
              <KeyboardArrowRight />
            )}
          </Button>
        }
        backButton={
          <Button
            size="small"
            onClick={handleBack}
            disabled={activeStep === 0}
            ref={backButtonRef}
          >
            {theme.direction === 'rtl' ? (
              <KeyboardArrowRight />
            ) : (
              <KeyboardArrowLeft />
            )}
            Back
          </Button>
        }
      />
    </Box>
  );
}
```
:::

### 点（Dots）

ステップの数が少ないときは、点を使います。

デモ「DotsMobileStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#dots)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation0 MuiMobileStepper-root MuiMobileStepper-positionStatic css-dahipg" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1ku51w4" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"></path></svg>Back</span><div class="MuiMobileStepper-dots css-172uatj"><div class="MuiMobileStepper-dot MuiMobileStepper-dotActive css-16n5h8w"></div><div class="MuiMobileStepper-dot css-1k77sst"></div><div class="MuiMobileStepper-dot css-1k77sst"></div><div class="MuiMobileStepper-dot css-1k77sst"></div><div class="MuiMobileStepper-dot css-1k77sst"></div><div class="MuiMobileStepper-dot css-1k77sst"></div></div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1ku51w4" role="button" style="text-align: center;">Next<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-overlays-0:none;color-scheme:dark}.css-1ku51w4{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-dahipg{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:row;justify-content:space-between;align-items:center;background:var(--mui-palette-background-default);padding:8px;max-width:400px;flex-grow:1}.css-1ku51w4.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ku51w4{color-adjust:exact}}.css-1ku51w4:hover{text-decoration:none}.css-1ku51w4.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1ku51w4:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-172uatj{display:flex;flex-direction:row}.css-16n5h8w{transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-action-disabled);border-radius:50%;width:8px;height:8px;margin:0 2px;background-color:var(--mui-palette-primary-main)}.css-1k77sst{transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-action-disabled);border-radius:50%;width:8px;height:8px;margin:0 2px}</style>
```

:::details DotsMobileStepper.tsx（コード、86行）
```tsx:DotsMobileStepper.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

const steps = 6;

export default function DotsMobileStepper() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const nextButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousActiveStepRef = React.useRef(activeStep);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    if (activeStep === 0 && previousActiveStep === 1) {
      // If the user is going back to the first step, focus the "Next" button.
      nextButtonRef.current!.focus();
      return;
    }
    if (activeStep === steps - 1 && previousActiveStep === steps - 2) {
      // If the user is going to the last step, focus the "Back" button.
      backButtonRef.current!.focus();
    }
  }, [activeStep]);

  return (
    <MobileStepper
      variant="dots"
      steps={steps}
      position="static"
      activeStep={activeStep}
      sx={{ maxWidth: 400, flexGrow: 1 }}
      slotProps={{
        progress: {
          'aria-label': 'stepper dotted progress',
        },
      }}
      nextButton={
        <Button
          size="small"
          onClick={handleNext}
          disabled={activeStep === 5}
          ref={nextButtonRef}
        >
          Next
          {theme.direction === 'rtl' ? (
            <KeyboardArrowLeft />
          ) : (
            <KeyboardArrowRight />
          )}
        </Button>
      }
      backButton={
        <Button
          size="small"
          onClick={handleBack}
          disabled={activeStep === 0}
          ref={backButtonRef}
        >
          {theme.direction === 'rtl' ? (
            <KeyboardArrowRight />
          ) : (
            <KeyboardArrowLeft />
          )}
          Back
        </Button>
      }
    />
  );
}
```
:::

### 進捗バー（Progress）

ステップの数が多いときや、（前のステップへの答えに応じて）途中でステップを挿し込む必要があるときは、進捗バーを使います。

デモ「ProgressMobileStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#progress)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation0 MuiMobileStepper-root MuiMobileStepper-positionStatic css-dahipg" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1ku51w4" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"></path></svg>Back</span><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate MuiMobileStepper-progress css-17vv9w" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="stepper linear progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-100%);"></span></span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorPrimary css-1ku51w4" role="button" style="text-align: center;">Next<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);--mui-overlays-0:none;color-scheme:dark}.css-1ku51w4{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-dahipg{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:row;justify-content:space-between;align-items:center;background:var(--mui-palette-background-default);padding:8px;max-width:400px;flex-grow:1}.css-1ku51w4.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1ku51w4{color-adjust:exact}}.css-1ku51w4:hover{text-decoration:none}.css-1ku51w4.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1ku51w4:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-17vv9w{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);width:50%}@media print{.css-17vv9w{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}</style>
```

:::details ProgressMobileStepper.tsx（コード、83行）
```tsx:ProgressMobileStepper.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

export default function ProgressMobileStepper() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const nextButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousActiveStepRef = React.useRef(activeStep);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;

    if (activeStep === 0 && previousActiveStep === 1) {
      // If the user is going back to the first step, focus the "Next" button.
      nextButtonRef.current!.focus();
    } else if (activeStep === 5 && previousActiveStep === 4) {
      // If the user is going to the last step, focus the "Back" button.
      backButtonRef.current!.focus();
    }

    previousActiveStepRef.current = activeStep;
  }, [activeStep]);

  return (
    <MobileStepper
      variant="progress"
      steps={6}
      position="static"
      activeStep={activeStep}
      sx={{ maxWidth: 400, flexGrow: 1 }}
      slotProps={{
        progress: {
          'aria-label': 'stepper linear progress',
        },
      }}
      nextButton={
        <Button
          size="small"
          onClick={handleNext}
          disabled={activeStep === 5}
          ref={nextButtonRef}
        >
          Next
          {theme.direction === 'rtl' ? (
            <KeyboardArrowLeft />
          ) : (
            <KeyboardArrowRight />
          )}
        </Button>
      }
      backButton={
        <Button
          size="small"
          onClick={handleBack}
          disabled={activeStep === 0}
          ref={backButtonRef}
        >
          {theme.direction === 'rtl' ? (
            <KeyboardArrowRight />
          ) : (
            <KeyboardArrowLeft />
          )}
          Back
        </Button>
      }
    />
  );
}
```
:::

# スピードダイヤル（Speed Dial）

フローティングアクションボタンは、押されたときに、関連する3〜6個のアクションをスピードダイヤルの形で表示できます。

7個以上のアクションが要る場合は、FAB以外のもので示してください。

:::message
【この本の注釈】このページの要点
- SpeedDialは`SpeedDial`・`SpeedDialAction`・`SpeedDialIcon`を組み合わせて作ります
- 開いた状態は`open`・`onOpen`・`onClose`で制御できます
- アクションのツールチップは`slotProps.tooltip.open`で常に表示でき、位置は`slotProps.tooltip.placement`で変えます
- SpeedDialには`ariaLabel`、各アクションには`slotProps.tooltip.title`を渡します
:::

## 基本のスピードダイヤル（Basic speed dial）

フローティングアクションボタンは、関連するアクションを表示できます。

デモ「BasicSpeedDial」（[公式サイトで動きを見る](https://mui.com/material-ui/react-speed-dial/#basic-speed-dial)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dyuqpd"><div role="presentation" class="MuiSpeedDial-root MuiSpeedDial-directionUp css-pwzds5"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeLarge MuiFab-primary MuiSpeedDial-fab css-7pkl4r" aria-label="SpeedDial basic example" aria-haspopup="true" aria-expanded="false" aria-controls="SpeedDialbasicexample-actions" style="transform: none; transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1); text-align: center;" role="button"><span class="MuiSpeedDialIcon-root css-m9ecv3"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSpeedDialIcon-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg></span></span><div id="SpeedDialbasicexample-actions" role="menu" aria-orientation="vertical" class="MuiSpeedDial-actions MuiSpeedDial-actionsClosed css-1amzfyf"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Copy" style="transition-delay: 120ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm-1 4H8c-1.1 0-1.99.9-1.99 2L6 21c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V11zM8 21V7h6v5h5v9z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Save" style="transition-delay: 90ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Print" style="transition-delay: 60ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Share" style="transition-delay: 30ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92"></path></svg></span></div></div></div></div><style>:root{--mui-shadows-0:none;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-speedDial:1050}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(216, 216, 216);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(53, 53, 53);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dyuqpd{height:320px;transform:translateZ(0px);flex-grow:1}.css-pwzds5{z-index:var(--mui-zIndex-speedDial);display:flex;align-items:center;pointer-events:none;flex-direction:column-reverse;position:absolute;bottom:16px;right:16px}.css-pwzds5 .MuiSpeedDial-actions{flex-direction:column-reverse;margin-bottom:-32px;padding-bottom:48px}.css-7pkl4r{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main);pointer-events:auto}.css-7pkl4r.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7pkl4r{color-adjust:exact}}.css-7pkl4r:active{box-shadow:var(--mui-shadows-12)}.css-7pkl4r:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-grey-300)}}.css-7pkl4r.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-7pkl4r:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-primary-main)}}.css-7pkl4r.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-m9ecv3{height:24px}.css-m9ecv3 .MuiSpeedDialIcon-icon{transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-m9ecv3 .MuiSpeedDialIcon-openIcon{position:absolute;transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0;transform:rotate(-45deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1amzfyf{display:flex;pointer-events:auto;transition:top 0s linear 0.2s;pointer-events:none}.css-1k9wd12{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;margin:8px;color:var(--mui-palette-text-secondary);background-color:var(--mui-palette-background-paper);transition:transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 0.8s;opacity:1;opacity:0;transform:scale(0)}.css-1k9wd12.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k9wd12{color-adjust:exact}}.css-1k9wd12:active{box-shadow:var(--mui-shadows-12)}.css-1k9wd12:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-1k9wd12:hover{background-color:var(--mui-palette-grey-300)}}.css-1k9wd12.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1k9wd12.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-1k9wd12:hover{background-color:var(--mui-palette-SpeedDialAction-fabHoverBg)}</style>
```

```tsx:BasicSpeedDial.tsx
import Box from '@mui/material/Box';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';

const actions = [
  { icon: <FileCopyIcon />, name: 'Copy' },
  { icon: <SaveIcon />, name: 'Save' },
  { icon: <PrintIcon />, name: 'Print' },
  { icon: <ShareIcon />, name: 'Share' },
];

export default function BasicSpeedDial() {
  return (
    <Box sx={{ height: 320, transform: 'translateZ(0px)', flexGrow: 1 }}>
      <SpeedDial
        ariaLabel="SpeedDial basic example"
        sx={{ position: 'absolute', bottom: 16, right: 16 }}
        icon={<SpeedDialIcon />}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            slotProps={{
              tooltip: {
                title: action.name,
              },
            }}
          />
        ))}
      </SpeedDial>
    </Box>
  );
}
```

## 試す（Playground）

デモ「PlaygroundSpeedDial」（[公式サイトで動きを見る](https://mui.com/material-ui/react-speed-dial/#playground)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-15np79d"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Hidden</span></label><fieldset class="MuiFormControl-root css-1pm2ton"><legend class="MuiFormLabel-root MuiFormLabel-colorPrimary css-13w9xl0">Direction</legend><div class="MuiFormGroup-root MuiFormGroup-row MuiRadioGroup-root MuiRadioGroup-row css-bhi5xm" role="radiogroup" aria-label="direction"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary Mui-checked MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" checked="" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-nfs0xh" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Up</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Right</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Down</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-x3g7qp"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><span class="css-1qiat4j"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1nyspg7" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1hq0fuf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Left</span></label></div></fieldset><div class="MuiBox-root css-7hh0sd"><div role="presentation" class="MuiSpeedDial-root MuiSpeedDial-directionUp css-1fbk2e8"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeLarge MuiFab-primary MuiSpeedDial-fab css-7pkl4r" aria-label="SpeedDial playground example" aria-haspopup="true" aria-expanded="false" aria-controls="SpeedDialplaygroundexample-actions" style="transform: none; transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1); text-align: center;" role="button"><span class="MuiSpeedDialIcon-root css-m9ecv3"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSpeedDialIcon-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg></span></span><div id="SpeedDialplaygroundexample-actions" role="menu" aria-orientation="vertical" class="MuiSpeedDial-actions MuiSpeedDial-actionsClosed css-1amzfyf"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Copy" style="transition-delay: 120ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm-1 4H8c-1.1 0-1.99.9-1.99 2L6 21c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V11zM8 21V7h6v5h5v9z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Save" style="transition-delay: 90ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Print" style="transition-delay: 60ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Share" style="transition-delay: 30ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-speedDial:1050}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-error-main:#d32f2f;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-SpeedDialAction-fabHoverBg:rgb(216, 216, 216);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-error-main:#f44336;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-SpeedDialAction-fabHoverBg:rgb(53, 53, 53);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-15np79d{transform:translateZ(0px);flex-grow:1}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1pm2ton{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin-top:var(--mui-spacing);display:flex}.css-13w9xl0{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.css-13w9xl0.Mui-focused{color:var(--mui-palette-primary-main)}.css-13w9xl0.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-13w9xl0.Mui-error{color:var(--mui-palette-error-main)}.css-bhi5xm{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.css-x3g7qp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-x3g7qp.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-x3g7qp{color-adjust:exact}}.css-x3g7qp.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-x3g7qp:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-x3g7qp.Mui-checked{color:var(--mui-palette-primary-main)}@media (hover: none){.css-x3g7qp:hover{background-color:transparent}}.css-1qiat4j{position:relative;display:flex}.css-1nyspg7{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;transform:scale(1)}.css-nfs0xh{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms;transform:scale(1);transition:transform 150ms cubic-bezier(0.0, 0, 0.2, 1) 0ms}.css-1hq0fuf{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;left:0;position:absolute;transform:scale(0);transition:transform 150ms cubic-bezier(0.4, 0, 1, 1) 0ms}.css-7hh0sd{position:relative;margin-top:calc(3 * var(--mui-spacing));height:320px}.css-1fbk2e8{z-index:var(--mui-zIndex-speedDial);display:flex;align-items:center;pointer-events:none;flex-direction:column-reverse;position:absolute}.css-1fbk2e8 .MuiSpeedDial-actions{flex-direction:column-reverse;margin-bottom:-32px;padding-bottom:48px}.css-1fbk2e8.MuiSpeedDial-directionUp,.css-1fbk2e8.MuiSpeedDial-directionLeft{bottom:calc(2 * var(--mui-spacing));right:calc(2 * var(--mui-spacing))}.css-1fbk2e8.MuiSpeedDial-directionDown,.css-1fbk2e8.MuiSpeedDial-directionRight{top:calc(2 * var(--mui-spacing));left:calc(2 * var(--mui-spacing))}.css-7pkl4r{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main);pointer-events:auto}.css-7pkl4r.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7pkl4r{color-adjust:exact}}.css-7pkl4r:active{box-shadow:var(--mui-shadows-12)}.css-7pkl4r:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-grey-300)}}.css-7pkl4r.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-7pkl4r:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-primary-main)}}.css-7pkl4r.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-m9ecv3{height:24px}.css-m9ecv3 .MuiSpeedDialIcon-icon{transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-m9ecv3 .MuiSpeedDialIcon-openIcon{position:absolute;transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0;transform:rotate(-45deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1amzfyf{display:flex;pointer-events:auto;transition:top 0s linear 0.2s;pointer-events:none}.css-1k9wd12{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;margin:8px;color:var(--mui-palette-text-secondary);background-color:var(--mui-palette-background-paper);transition:transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 0.8s;opacity:1;opacity:0;transform:scale(0)}.css-1k9wd12.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k9wd12{color-adjust:exact}}.css-1k9wd12:active{box-shadow:var(--mui-shadows-12)}.css-1k9wd12:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-1k9wd12:hover{background-color:var(--mui-palette-grey-300)}}.css-1k9wd12.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1k9wd12.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-1k9wd12:hover{background-color:var(--mui-palette-SpeedDialAction-fabHoverBg)}</style>
```

:::details PlaygroundSpeedDial.tsx（コード、98行）
```tsx:PlaygroundSpeedDial.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Switch from '@mui/material/Switch';
import type { SpeedDialProps } from '@mui/material/SpeedDial';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';

const StyledSpeedDial = styled(SpeedDial)(({ theme }) => ({
  position: 'absolute',
  '&.MuiSpeedDial-directionUp, &.MuiSpeedDial-directionLeft': {
    bottom: theme.spacing(2),
    right: theme.spacing(2),
  },
  '&.MuiSpeedDial-directionDown, &.MuiSpeedDial-directionRight': {
    top: theme.spacing(2),
    left: theme.spacing(2),
  },
}));

const actions = [
  { icon: <FileCopyIcon />, name: 'Copy' },
  { icon: <SaveIcon />, name: 'Save' },
  { icon: <PrintIcon />, name: 'Print' },
  { icon: <ShareIcon />, name: 'Share' },
];

export default function PlaygroundSpeedDial() {
  const [direction, setDirection] =
    React.useState<SpeedDialProps['direction']>('up');
  const [hidden, setHidden] = React.useState(false);

  const handleDirectionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDirection(
      (event.target as HTMLInputElement).value as SpeedDialProps['direction'],
    );
  };

  const handleHiddenChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setHidden(event.target.checked);
  };

  return (
    <Box sx={{ transform: 'translateZ(0px)', flexGrow: 1 }}>
      <FormControlLabel
        control={
          <Switch checked={hidden} onChange={handleHiddenChange} color="primary" />
        }
        label="Hidden"
      />
      <FormControl component="fieldset" sx={{ mt: 1, display: 'flex' }}>
        <FormLabel component="legend">Direction</FormLabel>
        <RadioGroup
          aria-label="direction"
          name="direction"
          value={direction}
          onChange={handleDirectionChange}
          row
        >
          <FormControlLabel value="up" control={<Radio />} label="Up" />
          <FormControlLabel value="right" control={<Radio />} label="Right" />
          <FormControlLabel value="down" control={<Radio />} label="Down" />
          <FormControlLabel value="left" control={<Radio />} label="Left" />
        </RadioGroup>
      </FormControl>
      <Box sx={{ position: 'relative', mt: 3, height: 320 }}>
        <StyledSpeedDial
          ariaLabel="SpeedDial playground example"
          hidden={hidden}
          icon={<SpeedDialIcon />}
          direction={direction}
        >
          {actions.map((action) => (
            <SpeedDialAction
              key={action.name}
              icon={action.icon}
              slotProps={{
                tooltip: {
                  title: action.name,
                },
              }}
            />
          ))}
        </StyledSpeedDial>
      </Box>
    </Box>
  );
}
```
:::

## 制御されたスピードダイヤル（Controlled speed dial）

コンポーネントの開いた状態は、`open`/`onOpen`/`onClose`のpropsで制御できます。

デモ「ControlledOpenSpeedDial」（[公式サイトで動きを見る](https://mui.com/material-ui/react-speed-dial/#controlled-speed-dial)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dyuqpd"><div role="presentation" class="MuiSpeedDial-root MuiSpeedDial-directionUp css-pwzds5"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeLarge MuiFab-primary MuiSpeedDial-fab css-7pkl4r" aria-label="SpeedDial controlled open example" aria-haspopup="true" aria-expanded="false" aria-controls="SpeedDialcontrolledopenexample-actions" style="transform: none; transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1); text-align: center;" role="button"><span class="MuiSpeedDialIcon-root css-m9ecv3"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSpeedDialIcon-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg></span></span><div id="SpeedDialcontrolledopenexample-actions" role="menu" aria-orientation="vertical" class="MuiSpeedDial-actions MuiSpeedDial-actionsClosed css-1amzfyf"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Copy" style="transition-delay: 120ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm-1 4H8c-1.1 0-1.99.9-1.99 2L6 21c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V11zM8 21V7h6v5h5v9z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Save" style="transition-delay: 90ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Print" style="transition-delay: 60ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Share" style="transition-delay: 30ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92"></path></svg></span></div></div></div></div><style>:root{--mui-shadows-0:none;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-speedDial:1050}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(216, 216, 216);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(53, 53, 53);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dyuqpd{height:320px;transform:translateZ(0px);flex-grow:1}.css-pwzds5{z-index:var(--mui-zIndex-speedDial);display:flex;align-items:center;pointer-events:none;flex-direction:column-reverse;position:absolute;bottom:16px;right:16px}.css-pwzds5 .MuiSpeedDial-actions{flex-direction:column-reverse;margin-bottom:-32px;padding-bottom:48px}.css-7pkl4r{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main);pointer-events:auto}.css-7pkl4r.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7pkl4r{color-adjust:exact}}.css-7pkl4r:active{box-shadow:var(--mui-shadows-12)}.css-7pkl4r:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-grey-300)}}.css-7pkl4r.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-7pkl4r:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-primary-main)}}.css-7pkl4r.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-m9ecv3{height:24px}.css-m9ecv3 .MuiSpeedDialIcon-icon{transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-m9ecv3 .MuiSpeedDialIcon-openIcon{position:absolute;transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0;transform:rotate(-45deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1amzfyf{display:flex;pointer-events:auto;transition:top 0s linear 0.2s;pointer-events:none}.css-1k9wd12{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;margin:8px;color:var(--mui-palette-text-secondary);background-color:var(--mui-palette-background-paper);transition:transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 0.8s;opacity:1;opacity:0;transform:scale(0)}.css-1k9wd12.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k9wd12{color-adjust:exact}}.css-1k9wd12:active{box-shadow:var(--mui-shadows-12)}.css-1k9wd12:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-1k9wd12:hover{background-color:var(--mui-palette-grey-300)}}.css-1k9wd12.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1k9wd12.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-1k9wd12:hover{background-color:var(--mui-palette-SpeedDialAction-fabHoverBg)}</style>
```

```tsx:ControlledOpenSpeedDial.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';

const actions = [
  { icon: <FileCopyIcon />, name: 'Copy' },
  { icon: <SaveIcon />, name: 'Save' },
  { icon: <PrintIcon />, name: 'Print' },
  { icon: <ShareIcon />, name: 'Share' },
];

export default function ControlledOpenSpeedDial() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ height: 320, transform: 'translateZ(0px)', flexGrow: 1 }}>
      <SpeedDial
        ariaLabel="SpeedDial controlled open example"
        sx={{ position: 'absolute', bottom: 16, right: 16 }}
        icon={<SpeedDialIcon />}
        onClose={handleClose}
        onOpen={handleOpen}
        open={open}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            slotProps={{
              tooltip: {
                title: action.name,
              },
            }}
            onClick={handleClose}
          />
        ))}
      </SpeedDial>
    </Box>
  );
}
```

## 閉じるアイコンを変える（Custom close icon）

`SpeedDialIcon`コンポーネントの`icon`と`openIcon`のpropsを使うと、閉じた状態と開いた状態に別のアイコンを指定できます。

デモ「OpenIconSpeedDial」（[公式サイトで動きを見る](https://mui.com/material-ui/react-speed-dial/#custom-close-icon)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dyuqpd"><div role="presentation" class="MuiSpeedDial-root MuiSpeedDial-directionUp css-pwzds5"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeLarge MuiFab-primary MuiSpeedDial-fab css-7pkl4r" aria-label="SpeedDial openIcon example" aria-haspopup="true" aria-expanded="false" aria-controls="SpeedDialopenIconexample-actions" style="transform: none; transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1); text-align: center;" role="button"><span class="MuiSpeedDialIcon-root css-m9ecv3"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSpeedDialIcon-openIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSpeedDialIcon-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg></span></span><div id="SpeedDialopenIconexample-actions" role="menu" aria-orientation="vertical" class="MuiSpeedDial-actions MuiSpeedDial-actionsClosed css-1amzfyf"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Copy" style="transition-delay: 120ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm-1 4H8c-1.1 0-1.99.9-1.99 2L6 21c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V11zM8 21V7h6v5h5v9z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Save" style="transition-delay: 90ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Print" style="transition-delay: 60ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"></path></svg></span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-label="Share" style="transition-delay: 30ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92"></path></svg></span></div></div></div></div><style>:root{--mui-shadows-0:none;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-speedDial:1050}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(216, 216, 216);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(53, 53, 53);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dyuqpd{height:320px;transform:translateZ(0px);flex-grow:1}.css-pwzds5{z-index:var(--mui-zIndex-speedDial);display:flex;align-items:center;pointer-events:none;flex-direction:column-reverse;position:absolute;bottom:16px;right:16px}.css-pwzds5 .MuiSpeedDial-actions{flex-direction:column-reverse;margin-bottom:-32px;padding-bottom:48px}.css-7pkl4r{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main);pointer-events:auto}.css-7pkl4r.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7pkl4r{color-adjust:exact}}.css-7pkl4r:active{box-shadow:var(--mui-shadows-12)}.css-7pkl4r:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-grey-300)}}.css-7pkl4r.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-7pkl4r:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-primary-main)}}.css-7pkl4r.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-m9ecv3{height:24px}.css-m9ecv3 .MuiSpeedDialIcon-icon{transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-m9ecv3 .MuiSpeedDialIcon-openIcon{position:absolute;transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0;transform:rotate(-45deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1amzfyf{display:flex;pointer-events:auto;transition:top 0s linear 0.2s;pointer-events:none}.css-1k9wd12{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;margin:8px;color:var(--mui-palette-text-secondary);background-color:var(--mui-palette-background-paper);transition:transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 0.8s;opacity:1;opacity:0;transform:scale(0)}.css-1k9wd12.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k9wd12{color-adjust:exact}}.css-1k9wd12:active{box-shadow:var(--mui-shadows-12)}.css-1k9wd12:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-1k9wd12:hover{background-color:var(--mui-palette-grey-300)}}.css-1k9wd12.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1k9wd12.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-1k9wd12:hover{background-color:var(--mui-palette-SpeedDialAction-fabHoverBg)}</style>
```

```tsx:OpenIconSpeedDial.tsx
import Box from '@mui/material/Box';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import EditIcon from '@mui/icons-material/Edit';

const actions = [
  { icon: <FileCopyIcon />, name: 'Copy' },
  { icon: <SaveIcon />, name: 'Save' },
  { icon: <PrintIcon />, name: 'Print' },
  { icon: <ShareIcon />, name: 'Share' },
];

export default function OpenIconSpeedDial() {
  return (
    <Box sx={{ height: 320, transform: 'translateZ(0px)', flexGrow: 1 }}>
      <SpeedDial
        ariaLabel="SpeedDial openIcon example"
        sx={{ position: 'absolute', bottom: 16, right: 16 }}
        icon={<SpeedDialIcon openIcon={<EditIcon />} />}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            slotProps={{
              tooltip: {
                title: action.name,
              },
            }}
          />
        ))}
      </SpeedDial>
    </Box>
  );
}
```

## アクションのツールチップを常に表示する（Persistent action tooltips）

`slotProps.tooltip.open`を使うと、SpeedDialActionのツールチップを常に表示できます。こうすると、タッチ操作の端末で、利用者が長押ししなくてもツールチップを見られます。

ここではデモのためにすべての端末で有効にしていますが、実際の製品では`isTouch`の判定を使って、条件に応じて設定できます。

ラベルは、`up`と`down`の向きではアクションの左に、`left`と`right`ではアクションの上に置かれます。反対の側へ動かすには、`slotProps.tooltip.placement`を使います。縦のスピードダイヤルなら`right`、横のスピードダイヤルなら`bottom`です。`top-start`のような組み合わせの配置は、`top`と同じく中央に置かれます。

横のスピードダイヤルでは、ラベルが重ならないように、各アクションの幅をラベルと同じにします。スピードダイヤルが閉じている間も、アクションはその幅を保ちます。

デモ「SpeedDialTooltipOpen」（[公式サイトで動きを見る](https://mui.com/material-ui/react-speed-dial/#persistent-action-tooltips)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-2v6tvw"><div class="MuiBackdrop-root css-11m57ox" style="opacity: 0; visibility: hidden;"></div><div role="presentation" class="MuiSpeedDial-root MuiSpeedDial-directionUp css-pwzds5"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeLarge MuiFab-primary MuiSpeedDial-fab css-7pkl4r" aria-label="SpeedDial tooltip example" aria-haspopup="true" aria-expanded="false" aria-controls="SpeedDialtooltipexample-actions" style="transform: none; transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1); text-align: center;" role="button"><span class="MuiSpeedDialIcon-root css-m9ecv3"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSpeedDialIcon-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg></span></span><div id="SpeedDialtooltipexample-actions" role="menu" aria-orientation="vertical" class="MuiSpeedDial-actions MuiSpeedDial-actionsClosed css-1amzfyf"><span id="SpeedDialtooltipexample-action-0" class="MuiSpeedDialAction-staticTooltip MuiSpeedDialAction-tooltipPlacementLeft MuiSpeedDialAction-staticTooltipClosed css-z3z351"><span id="SpeedDialtooltipexample-action-0-label" class="MuiSpeedDialAction-staticTooltipLabel css-1sr1c8i" style="transition-delay: 120ms;">Copy</span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-labelledby="SpeedDialtooltipexample-action-0-label" style="transition-delay: 120ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm-1 4H8c-1.1 0-1.99.9-1.99 2L6 21c0 1.1.89 2 1.99 2H19c1.1 0 2-.9 2-2V11zM8 21V7h6v5h5v9z"></path></svg></span></span><span id="SpeedDialtooltipexample-action-1" class="MuiSpeedDialAction-staticTooltip MuiSpeedDialAction-tooltipPlacementLeft MuiSpeedDialAction-staticTooltipClosed css-z3z351"><span id="SpeedDialtooltipexample-action-1-label" class="MuiSpeedDialAction-staticTooltipLabel css-1sr1c8i" style="transition-delay: 90ms;">Save</span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-labelledby="SpeedDialtooltipexample-action-1-label" style="transition-delay: 90ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span></span><span id="SpeedDialtooltipexample-action-2" class="MuiSpeedDialAction-staticTooltip MuiSpeedDialAction-tooltipPlacementLeft MuiSpeedDialAction-staticTooltipClosed css-z3z351"><span id="SpeedDialtooltipexample-action-2-label" class="MuiSpeedDialAction-staticTooltipLabel css-1sr1c8i" style="transition-delay: 60ms;">Print</span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-labelledby="SpeedDialtooltipexample-action-2-label" style="transition-delay: 60ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"></path></svg></span></span><span id="SpeedDialtooltipexample-action-3" class="MuiSpeedDialAction-staticTooltip MuiSpeedDialAction-tooltipPlacementLeft MuiSpeedDialAction-staticTooltipClosed css-z3z351"><span id="SpeedDialtooltipexample-action-3-label" class="MuiSpeedDialAction-staticTooltipLabel css-1sr1c8i" style="transition-delay: 30ms;">Share</span><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default MuiSpeedDialAction-fab MuiSpeedDialAction-fabClosed css-1k9wd12" role="menuitem" aria-labelledby="SpeedDialtooltipexample-action-3-label" style="transition-delay: 30ms; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92"></path></svg></span></span></div></div></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-speedDial:1050}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(216, 216, 216);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-grey-A100:#f5f5f5;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-SpeedDialAction-fabHoverBg:rgb(53, 53, 53);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-2v6tvw{height:330px;transform:translateZ(0px);flex-grow:1}.css-11m57ox{position:fixed;display:flex;align-items:center;justify-content:center;right:0;bottom:0;top:0;left:0;background-color:rgba(0, 0, 0, 0.5);-webkit-tap-highlight-color:transparent}.css-pwzds5{z-index:var(--mui-zIndex-speedDial);display:flex;align-items:center;pointer-events:none;flex-direction:column-reverse;position:absolute;bottom:16px;right:16px}.css-pwzds5 .MuiSpeedDial-actions{flex-direction:column-reverse;margin-bottom:-32px;padding-bottom:48px}.css-7pkl4r{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main);pointer-events:auto}.css-7pkl4r.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-7pkl4r{color-adjust:exact}}.css-7pkl4r:active{box-shadow:var(--mui-shadows-12)}.css-7pkl4r:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-grey-300)}}.css-7pkl4r.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-7pkl4r:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-7pkl4r:hover{background-color:var(--mui-palette-primary-main)}}.css-7pkl4r.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-m9ecv3{height:24px}.css-m9ecv3 .MuiSpeedDialIcon-icon{transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-m9ecv3 .MuiSpeedDialIcon-openIcon{position:absolute;transition:transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:0;transform:rotate(-45deg)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1amzfyf{display:flex;pointer-events:auto;transition:top 0s linear 0.2s;pointer-events:none}.css-z3z351{position:relative;display:flex;align-items:center}.css-z3z351 .MuiSpeedDialAction-staticTooltipLabel{transition:transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;opacity:1}.css-z3z351 .MuiSpeedDialAction-staticTooltipLabel{opacity:0;transform:scale(0.5)}.css-z3z351 .MuiSpeedDialAction-staticTooltipLabel{transform-origin:100% 50%;right:100%;margin-right:8px}.css-1sr1c8i{position:absolute;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-paper);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-1);color:var(--mui-palette-text-secondary);padding:4px 16px;word-break:keep-all}.css-1k9wd12{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:40px;height:40px;margin:8px;color:var(--mui-palette-text-secondary);background-color:var(--mui-palette-background-paper);transition:transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,opacity 0.8s;opacity:1;opacity:0;transform:scale(0)}.css-1k9wd12.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1k9wd12{color-adjust:exact}}.css-1k9wd12:active{box-shadow:var(--mui-shadows-12)}.css-1k9wd12:hover{background-color:var(--mui-palette-grey-A100);text-decoration:none}@media (hover: none){.css-1k9wd12:hover{background-color:var(--mui-palette-grey-300)}}.css-1k9wd12.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1k9wd12.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.css-1k9wd12:hover{background-color:var(--mui-palette-SpeedDialAction-fabHoverBg)}</style>
```

:::details SpeedDialTooltipOpen.tsx（コード、51行）
```tsx:SpeedDialTooltipOpen.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Backdrop from '@mui/material/Backdrop';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';

const actions = [
  { icon: <FileCopyIcon />, name: 'Copy' },
  { icon: <SaveIcon />, name: 'Save' },
  { icon: <PrintIcon />, name: 'Print' },
  { icon: <ShareIcon />, name: 'Share' },
];

export default function SpeedDialTooltipOpen() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ height: 330, transform: 'translateZ(0px)', flexGrow: 1 }}>
      <Backdrop open={open} />
      <SpeedDial
        ariaLabel="SpeedDial tooltip example"
        sx={{ position: 'absolute', bottom: 16, right: 16 }}
        icon={<SpeedDialIcon />}
        onClose={handleClose}
        onOpen={handleOpen}
        open={open}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            slotProps={{
              tooltip: {
                open: true,
                title: action.name,
              },
            }}
            onClick={handleClose}
          />
        ))}
      </SpeedDial>
    </Box>
  );
}
```
:::

## トランジション（Transitions）

Speed Dialは、既定で[Zoom](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#zoom)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。時間の長さは`transitionDuration`で決めます。

## アクセシビリティ（Accessibility）

### ARIA

#### 必須のもの（Required）

- スピードダイヤルのコンポーネントには、`ariaLabel`を渡します。
- スピードダイヤルの各アクションには、`slotProps.tooltip.title`でツールチップの題を渡します。

#### 用意されているもの（Provided）

- Fabには`aria-haspopup`、`aria-expanded`、`aria-controls`の属性が付きます。
- スピードダイヤルのアクションを入れるコンテナーには、`role="menu"`と、向きに応じた`aria-orientation`が付きます。
- スピードダイヤルのアクションには`role="menuitem"`が付き、ツールチップの題がラベルになります。

### キーボード（Keyboard）

- スピードダイヤルは、フォーカスを受けると開きます。
- SpaceキーとEnterキーは、選ばれたスピードダイヤルのアクションを実行し、スピードダイヤルの開いた状態を切り替えます。
- 矢印キーは、フォーカスを次または前のスピードダイヤルのアクションへ動かします。（最初にスピードダイヤルを開くときは、どの向きの矢印キーでも使えます。これにより、スピードダイヤルの実際の向きや、利用者が受け取る向きに合った動きになります。たとえば、スピードダイヤルをドロップダウンメニューとして受け取るスクリーンリーダーの利用者に合います。）
- Escapeキーはスピードダイヤルを閉じます。スピードダイヤルのアクションにフォーカスがあった場合は、フォーカスをFabに戻します。

# APIリファレンス

## MobileStepper API

ReactのMobileStepperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import MobileStepper from '@mui/material/MobileStepper';
// or
import { MobileStepper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#paper-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| steps\* | integer | \- | ステップの総数です。 |
| activeStep | integer | 0 | アクティブなステップ（0から始まるインデックス）を設定します。variantが'dots'のときに、どの点を強調するかを決めます。 |
| backButton | node | \- | 戻るボタンの要素です。たとえばButtonやIconButtonです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| nextButton | node | \- | 次へボタンの要素です。たとえばButtonやIconButtonです。 |
| position | 'bottom'\| 'static'\| 'top' | 'bottom' | 位置の決め方の種類を設定します。 |
| slotProps | { dot?: func\| object, dots?: func\| object, progress?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { dot?: elementType, dots?: elementType, progress?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'dots'\| 'progress'\| 'text' | 'dots' | 使用するバリアントです。 |

このコンポーネントはrefを保持できません。

#### 継承（Inheritance）
上には明記していませんが、MobileStepperでも[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#paper-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiMobileStepper`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiMobileStepper-root | Paper | ルートのスロットをレンダーするコンポーネントです。 |
| progress | .MuiMobileStepper-progress | LinearProgress | progressスロットを描画するコンポーネントです。 |
| dots | .MuiMobileStepper-dots | 'div' | dotsスロットを描画するコンポーネントです。 |
| dot | .MuiMobileStepper-dot | 'div' | dotスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMobileStepper-dotActive | dotActive | variant="dots"で、かつアクティブなステップの場合に、点に適用されるスタイルです。 |
| .MuiMobileStepper-positionBottom | positionBottom | position="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiMobileStepper-positionStatic | positionStatic | position="static"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiMobileStepper-positionTop | positionTop | position="top"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/MobileStepper/MobileStepper.js)を見ることを検討してください。

## SpeedDial API

ReactのSpeedDialコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](#%E3%82%B9%E3%83%94%E3%83%BC%E3%83%89%E3%83%80%E3%82%A4%E3%83%A4%E3%83%AB%EF%BC%88speed-dial%EF%BC%89)

### インポート（Import）
```jsx
import SpeedDial from '@mui/material/SpeedDial';
// or
import { SpeedDial } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| ariaLabel\* | string | \- | button要素のaria-labelです。SpeedDial要素とその子のidを与えるのにも使われます。 |
| children | node | \- | SpeedDialが開いているときに表示するSpeedDialActionです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| direction | 'down'\| 'left'\| 'right'\| 'up' | 'up' | フローティングアクションボタンを基準にして、アクションが開く向きです。 |
| FabProps | object | {} | [Fab](https://mui.com/material-ui/api/fab/)要素に適用されるpropsです。 |
| hidden | bool | false | trueの場合、SpeedDialを隠します。 |
| icon | node | \- | SpeedDialのFabに表示するアイコンです。SpeedDialIconコンポーネントは、アニメーションつきの既定のアイコンを用意しています。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"toggle"、"blur"、"mouseLeave"、"escapeKeyDown"のいずれかです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"toggle"、"focus"、"mouseEnter"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| openIcon | node | \- | SpeedDialが開いているときに、SpeedDialのFabに表示するアイコンです。 |
| slotProps | { root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSpeedDial`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSpeedDial-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| transition |  | Zoom | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88transition-slots%EF%BC%89)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSpeedDial-actions | actions | actions（子要素のラッパー）要素に適用されるスタイルです。 |
| .MuiSpeedDial-actionsClosed | actionsClosed | open={false}の場合に、actions（子要素のラッパー）要素に適用されるスタイルです。 |
| .MuiSpeedDial-directionDown | directionDown | direction="down"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-directionLeft | directionLeft | direction="left"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-directionRight | directionRight | direction="right"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-directionUp | directionUp | direction="up"の場合に、ルート要素に適用されるスタイルです |
| .MuiSpeedDial-fab | fab | Fabコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDial/SpeedDial.js)を見ることを検討してください。

## SpeedDialAction API

ReactのSpeedDialActionコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](#%E3%82%B9%E3%83%94%E3%83%BC%E3%83%89%E3%83%80%E3%82%A4%E3%83%A4%E3%83%AB%EF%BC%88speed-dial%EF%BC%89)

### インポート（Import）
```jsx
import SpeedDialAction from '@mui/material/SpeedDialAction';
// or
import { SpeedDialAction } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Tooltip](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#tooltip-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| delay | number | 0 | トランジションの遅延を加え、一連のSpeedDialActionsを順にアニメーションさせられるようにします。 |
| icon | node | \- | SpeedDialのFabに表示するアイコンです。 |
| id | string | \- | このpropはアクセシビリティのロジックの実装に使います。このpropを指定しない場合は、ランダムに生成したidを使います。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| slotProps | { fab?: func\| object, staticTooltip?: func\| object, staticTooltipLabel?: func\| object, tooltip?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fab?: elementType, staticTooltip?: elementType, staticTooltipLabel?: elementType, tooltip?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SpeedDialActionでも[Tooltip](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#tooltip-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiSpeedDialAction`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| fab | .MuiSpeedDialAction-fab | Fab | fabを描画するコンポーネントです。 |
| tooltip |  | Tooltip | ツールチップを描画するコンポーネントです。 |
| staticTooltip | .MuiSpeedDialAction-staticTooltip | 'span' | 常に表示するツールチップを描画するコンポーネントです。 |
| staticTooltipLabel | .MuiSpeedDialAction-staticTooltipLabel | 'span' | 常に表示するツールチップのラベルを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSpeedDialAction-fabClosed | fabClosed | open={false}の場合に、Fabコンポーネントに適用されるスタイルです。 |
| .MuiSpeedDialAction-staticTooltipClosed | staticTooltipClosed | slotProps.tooltip.openがtrueで、openがfalseの場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementBottom | tooltipPlacementBottom | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"bottom"を含む場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementLeft | tooltipPlacementLeft | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"left"を含む場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementRight | tooltipPlacementRight | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"right"を含む場合に、ルート要素に適用されるスタイルです。 |
| .MuiSpeedDialAction-tooltipPlacementTop | tooltipPlacementTop | slotProps.tooltip.openがtrueで、slotProps.tooltip.placementが"top"を含む場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDialAction/SpeedDialAction.js)を見ることを検討してください。

## SpeedDialIcon API

ReactのSpeedDialIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Speed Dial](#%E3%82%B9%E3%83%94%E3%83%BC%E3%83%89%E3%83%80%E3%82%A4%E3%83%A4%E3%83%AB%EF%BC%88speed-dial%EF%BC%89)

### インポート（Import）
```jsx
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
// or
import { SpeedDialIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| icon | node | 表示するアイコンです。 |
| openIcon | node | SpeedDialが開いているときに、SpeedDialのフローティングアクションボタンに表示するアイコンです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSpeedDialIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSpeedDialIcon-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSpeedDialIcon-iconOpen | iconOpen | open={true}の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSpeedDialIcon-iconWithOpenIconOpen | iconWithOpenIconOpen | openIconが渡され、かつopen={true}の場合に、アイコンに適用されるスタイルです。 |
| .MuiSpeedDialIcon-openIcon | openIcon | openIconが渡された場合に、openIconに適用されるスタイルです。 |
| .MuiSpeedDialIcon-openIconOpen | openIconOpen | openIconが渡され、かつopen={true}の場合に、openIconに適用されるスタイルです。 |
| .MuiSpeedDialIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SpeedDialIcon/SpeedDialIcon.js)を見ることを検討してください。

## Step API

ReactのStepコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import Step from '@mui/material/Step';
// or
import { Step } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | \- | ステップをアクティブにします。子のコンポーネントに渡されます。 |
| children | node | \- | StepLabel、StepContentのような、Stepのサブコンポーネントにしてください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| completed | bool | \- | ステップを完了として示します。子のコンポーネントに渡されます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | \- | trueの場合、ステップを無効にします。StepButtonがStepの子要素なら、そのボタンも無効になります。子のコンポーネントに渡されます。 |
| expanded | bool | false | ステップを展開します。 |
| index | integer | \- | ステップの位置です。既定では、親のStepperコンポーネントから受け継いだ値になります。 |
| last | bool | \- | trueの場合、Stepを最後のステップとして表示します。このpropの既定値は、親のStepperコンポーネントから引き継いだ値です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStep`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-completed |  | completed={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiStep-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStep-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStep-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStep-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Step/Step.js)を見ることを検討してください。

## StepButton API

ReactのStepButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import StepButton from '@mui/material/StepButton';
// or
import { StepButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | StepLabel、またはStepLabelの子要素として中に置くノードを指定できます。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| icon | node | ステップのラベルが表示するアイコンです。 |
| optional | node | 表示する任意のノードです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、StepButtonでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiStepButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepButton-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepButton-touchRipple | touchRipple | ButtonBaseのtouch-rippleに適用されるスタイルです。 |
| .MuiStepButton-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepButton/StepButton.js)を見ることを検討してください。

## StepConnector API

ReactのStepConnectorコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import StepConnector from '@mui/material/StepConnector';
// or
import { StepConnector } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepConnector`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiStepConnector-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepConnector-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepConnector-line | line | line要素に適用されるスタイルです。 |
| .MuiStepConnector-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepConnector-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepConnector/StepConnector.js)を見ることを検討してください。

## StepContent API

ReactのStepContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import StepContent from '@mui/material/StepContent';
// or
import { StepContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-7)を参照してください。 |
| slotProps | { transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | 内容が展開するトランジションの長さを調整します。トランジションのコンポーネントにpropとして渡されます。'auto'にすると、高さに応じてトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| transition | .MuiStepContent-transition | Collapse | transitionスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88transition-slots%EF%BC%89)を参照してください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepContent-last | last | last={true}の場合（Stepが制御します）に、ルート要素に適用されるスタイルです。 |
| .MuiStepContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepContent/StepContent.js)を見ることを検討してください。

## StepIcon API

ReactのStepIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import StepIcon from '@mui/material/StepIcon';
// or
import { StepIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[SvgIcon](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-icons#svgicon-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | false | このステップがアクティブかどうかです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-8)を参照してください。 |
| completed | bool | false | ステップを完了として示します。子のコンポーネントに渡されます。 |
| error | bool | false | trueの場合、ステップを失敗として示します。 |
| icon | node | \- | ステップのアイコンに表示するラベルです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、StepIconでも[SvgIcon](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-icons#svgicon-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiStepIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiStepIcon-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepIcon-text | text | SVGのtext要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepIcon/StepIcon.js)を見ることを検討してください。

## StepLabel API

ReactのStepLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import StepLabel from '@mui/material/StepLabel';
// or
import { StepLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ほとんどの場合は、ラベルの題を入れた文字列になります。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-9)を参照してください。 |
| error | bool | false | trueの場合、ステップを失敗として示します。 |
| icon | node | \- | ステップのアイコンの既定のラベルを上書きします。 |
| optional | node | \- | 表示する任意のノードです。 |
| slotProps | { label?: func\| object, root?: func\| object, stepIcon?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType, stepIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiStepLabel-root | span | ルートをレンダーするコンポーネントです。 |
| label | .MuiStepLabel-label | span | ラベルをレンダーするコンポーネントです。 |
| stepIcon |  |  | [StepIcon](https://mui.com/material-ui/api/step-icon/)の代わりに描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、label要素に適用される状態のクラスです。 |
| .Mui-completed |  | completed={true}の場合に、label要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素とlabel要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素とlabel要素に適用される状態のクラスです。 |
| .MuiStepLabel-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルートとアイコンのコンテナとラベルに適用される状態のクラスです。 |
| .MuiStepLabel-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepLabel-iconContainer | iconContainer | アイコンのコンテナの要素に適用されるスタイルです。 |
| .MuiStepLabel-labelContainer | labelContainer | ラベルと任意の表示（optional）を包むコンテナの要素に適用されるスタイルです。 |
| .MuiStepLabel-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/StepLabel/StepLabel.js)を見ることを検討してください。

## Stepper API

ReactのStepperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Stepper](#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import Stepper from '@mui/material/Stepper';
// or
import { Stepper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| activeStep | integer | 0 | アクティブなステップ（0から始まるインデックス）を設定します。-1にするとすべてのステップを無効にします。 |
| alternativeLabel | bool | false | 'true'にしてorientationがhorizontalのときは、ステップのラベルがアイコンの下に置かれます。'true'にしてorientationがverticalのときは、ラベルと内容の位置が入れ替わります。 |
| children | node | \- | 2つ以上の<Step />コンポーネントです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-10)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| connector | element | <StepConnector /> | 各ステップの間に置く要素です。 |
| nonLinear | bool | false | 指定すると、Stepperは順番どおりに進める流れの制御を手伝わなくなります。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiStepper`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiStepper-alternativeLabel | alternativeLabel | alternativeLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-nonLinear | nonLinear | nonLinear={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiStepper-root | root | ルート要素に適用されるスタイルです。 |
| .MuiStepper-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Stepper/Stepper.js)を見ることを検討してください。
