---
title: "部品：Stepper・Speed Dial（3/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stepper](https://mui.com/material-ui/react-stepper/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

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

`StepContent`は、既定で[Collapse](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-2#collapse)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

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
