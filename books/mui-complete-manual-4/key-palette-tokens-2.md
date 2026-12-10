---
title: "テーマのキー：部品ごとの色（LinearProgressからTooltipまで）（1/2）"
---

CSSテーマ変数を有効にしたテーマ（`cssVariables: true`）では、`palette`の下に、部品の名前のキーが作られます。中身はその部品だけが使う色で、部品はこの色をCSS変数（`--mui-palette-Slider-primaryTrack`など）として読みます。この章では、LinearProgress、Skeleton、Slider、SnackbarContent、SpeedDialAction、StepConnector、StepContent、Switch、TableCell、Tooltipの色を1つずつ説明します。AlertからInputまでの色と、部品ごとの色の決まり方は「テーマのキー：部品ごとの色（AlertからInputまで）」の章にあります。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

どのキーも、`cssVariables`を有効にしたときだけ作られます。ダークの値は、`colorSchemes.dark.palette`の下の同じ名前のキーの値です。

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.LinearProgress.primaryBg` | `rgb(167, 202, 237)` | `rgb(72, 101, 124)` | `--mui-palette-LinearProgress-primaryBg` |
| `palette.LinearProgress.secondaryBg` | `rgb(217, 172, 224)` | `rgb(103, 73, 108)` | `--mui-palette-LinearProgress-secondaryBg` |
| `palette.LinearProgress.errorBg` | `rgb(238, 175, 175)` | `rgb(122, 33, 27)` | `--mui-palette-LinearProgress-errorBg` |
| `palette.LinearProgress.infoBg` | `rgb(158, 209, 237)` | `rgb(20, 91, 123)` | `--mui-palette-LinearProgress-infoBg` |
| `palette.LinearProgress.successBg` | `rgb(175, 205, 177)` | `rgb(51, 93, 53)` | `--mui-palette-LinearProgress-successBg` |
| `palette.LinearProgress.warningBg` | `rgb(248, 199, 158)` | `rgb(127, 83, 19)` | `--mui-palette-LinearProgress-warningBg` |
| `palette.Skeleton.bg` | `rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11)` | `rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13)` | `--mui-palette-Skeleton-bg` |
| `palette.Slider.primaryTrack` | `rgb(167, 202, 237)` | `rgb(72, 101, 124)` | `--mui-palette-Slider-primaryTrack` |
| `palette.Slider.secondaryTrack` | `rgb(217, 172, 224)` | `rgb(103, 73, 108)` | `--mui-palette-Slider-secondaryTrack` |
| `palette.Slider.errorTrack` | `rgb(238, 175, 175)` | `rgb(122, 33, 27)` | `--mui-palette-Slider-errorTrack` |
| `palette.Slider.infoTrack` | `rgb(158, 209, 237)` | `rgb(20, 91, 123)` | `--mui-palette-Slider-infoTrack` |
| `palette.Slider.successTrack` | `rgb(175, 205, 177)` | `rgb(51, 93, 53)` | `--mui-palette-Slider-successTrack` |
| `palette.Slider.warningTrack` | `rgb(248, 199, 158)` | `rgb(127, 83, 19)` | `--mui-palette-Slider-warningTrack` |
| `palette.SnackbarContent.bg` | `rgb(50, 50, 50)` | `rgb(250, 250, 250)` | `--mui-palette-SnackbarContent-bg` |
| `palette.SnackbarContent.color` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-SnackbarContent-color` |
| `palette.SpeedDialAction.fabHoverBg` | `rgb(216, 216, 216)` | `rgb(53, 53, 53)` | `--mui-palette-SpeedDialAction-fabHoverBg` |
| `palette.StepConnector.border` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-StepConnector-border` |
| `palette.StepContent.border` | `var(--mui-palette-grey-400, #bdbdbd)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-StepContent-border` |
| `palette.Switch.defaultColor` | `var(--mui-palette-common-white, #fff)` | `var(--mui-palette-grey-300, #e0e0e0)` | `--mui-palette-Switch-defaultColor` |
| `palette.Switch.defaultDisabledColor` | `var(--mui-palette-grey-100, #f5f5f5)` | `var(--mui-palette-grey-600, #757575)` | `--mui-palette-Switch-defaultDisabledColor` |
| `palette.Switch.primaryDisabledColor` | `rgb(167, 202, 237)` | `rgb(64, 90, 112)` | `--mui-palette-Switch-primaryDisabledColor` |
| `palette.Switch.secondaryDisabledColor` | `rgb(217, 172, 224)` | `rgb(92, 66, 97)` | `--mui-palette-Switch-secondaryDisabledColor` |
| `palette.Switch.errorDisabledColor` | `rgb(238, 175, 175)` | `rgb(109, 30, 24)` | `--mui-palette-Switch-errorDisabledColor` |
| `palette.Switch.infoDisabledColor` | `rgb(158, 209, 237)` | `rgb(18, 81, 110)` | `--mui-palette-Switch-infoDisabledColor` |
| `palette.Switch.successDisabledColor` | `rgb(175, 205, 177)` | `rgb(45, 84, 47)` | `--mui-palette-Switch-successDisabledColor` |
| `palette.Switch.warningDisabledColor` | `rgb(248, 199, 158)` | `rgb(114, 75, 17)` | `--mui-palette-Switch-warningDisabledColor` |
| `palette.TableCell.border` | `rgba(224, 224, 224, 1)` | `rgba(81, 81, 81, 1)` | `--mui-palette-TableCell-border` |
| `palette.Tooltip.bg` | `rgba(97, 97, 97, 0.92)` | `rgba(97, 97, 97, 0.92)` | `--mui-palette-Tooltip-bg` |

`LinearProgress`、`Slider`、`Switch`の色の多くは、`palette.<色>.main`から計算した`rgb()`の文字です。計算は`createTheme()`の中で1回だけ行われるので、後から`--mui-palette-primary-main`の変数だけを変えても、これらの色は変わりません。元の色を変えるときは、`createTheme()`に渡します。

## 進み具合と溝の色

次の見本は、6つの色のLinearProgress、`variant="buffer"`のLinearProgress、`track="inverted"`のSlider、無効にしたSwitchです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-15s9mio"><div class="MuiStack-root css-u9jyy2"><div class="MuiStack-root css-6nandl"><p class="MuiTypography-root MuiTypography-body2 css-g75yhi">primary</p><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pgcnka" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="primary progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-60%);"></span></span></div><div class="MuiStack-root css-6nandl"><p class="MuiTypography-root MuiTypography-body2 css-g75yhi">secondary</p><span class="MuiLinearProgress-root MuiLinearProgress-colorSecondary MuiLinearProgress-determinate css-1ctn8dh" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="secondary progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-17ik688" style="transform: translateX(-60%);"></span></span></div><div class="MuiStack-root css-6nandl"><p class="MuiTypography-root MuiTypography-body2 css-g75yhi">error</p><span class="MuiLinearProgress-root MuiLinearProgress-colorError MuiLinearProgress-determinate css-165ug37" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="error progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-1nd3nf" style="transform: translateX(-60%);"></span></span></div><div class="MuiStack-root css-6nandl"><p class="MuiTypography-root MuiTypography-body2 css-g75yhi">info</p><span class="MuiLinearProgress-root MuiLinearProgress-colorInfo MuiLinearProgress-determinate css-rmblu8" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="info progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-1azcp6u" style="transform: translateX(-60%);"></span></span></div><div class="MuiStack-root css-6nandl"><p class="MuiTypography-root MuiTypography-body2 css-g75yhi">success</p><span class="MuiLinearProgress-root MuiLinearProgress-colorSuccess MuiLinearProgress-determinate css-1x59z4n" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="success progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-701cz1" style="transform: translateX(-60%);"></span></span></div><div class="MuiStack-root css-6nandl"><p class="MuiTypography-root MuiTypography-body2 css-g75yhi">warning</p><span class="MuiLinearProgress-root MuiLinearProgress-colorWarning MuiLinearProgress-determinate css-1kphlzn" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="warning progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-y88b7m" style="transform: translateX(-60%);"></span></span></div></div><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-buffer css-1oo8hyv" role="progressbar" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100" aria-label="Uploading attachments"><span class="MuiLinearProgress-dashed css-a9zvmm"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-135spyj" style="transform: translateX(-70%);"></span><span class="MuiLinearProgress-bar MuiLinearProgress-bar2 MuiLinearProgress-colorPrimary css-1fkhm2c" style="transform: translateX(-40%);"></span></span><span class="MuiSlider-root MuiSlider-trackInverted MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-k5n3qq"></span><span class="MuiSlider-track css-1c8we7p" style="left: 0%; width: 35%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 35%;"></span></span><span class="MuiSlider-root MuiSlider-trackInverted MuiSlider-colorWarning MuiSlider-sizeMedium css-roprgj"><span class="MuiSlider-rail css-k5n3qq"></span><span class="MuiSlider-track css-9fgcrw" style="left: 0%; width: 65%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1ts04xv" style="left: 65%;"></span></span><div class="MuiStack-root css-ipv1in"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" aria-label="Off" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled Mui-disabled css-1kb1mni"><input disabled="" role="switch" aria-label="Off and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-disabled Mui-checked Mui-disabled css-1kb1mni"><input disabled="" role="switch" aria-label="On and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorSuccess Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorSuccess Mui-disabled Mui-checked Mui-disabled css-18hk0v6"><input disabled="" role="switch" aria-label="Done and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorError Mui-disabled PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorError Mui-disabled Mui-checked Mui-disabled css-b1nziz"><input disabled="" role="switch" aria-label="Blocked and disabled" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-error-main:#d32f2f;--mui-palette-error-mainChannel:211 47 47;--mui-palette-warning-main:#ed6c02;--mui-palette-warning-mainChannel:237 108 2;--mui-palette-info-main:#0288d1;--mui-palette-success-main:#2e7d32;--mui-palette-success-mainChannel:46 125 50;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);--mui-palette-LinearProgress-secondaryBg:rgb(217, 172, 224);--mui-palette-LinearProgress-errorBg:rgb(238, 175, 175);--mui-palette-LinearProgress-infoBg:rgb(158, 209, 237);--mui-palette-LinearProgress-successBg:rgb(175, 205, 177);--mui-palette-LinearProgress-warningBg:rgb(248, 199, 158);--mui-palette-Slider-primaryTrack:rgb(167, 202, 237);--mui-palette-Slider-warningTrack:rgb(248, 199, 158);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-palette-Switch-errorDisabledColor:rgb(238, 175, 175);--mui-palette-Switch-successDisabledColor:rgb(175, 205, 177);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-error-main:#f44336;--mui-palette-error-mainChannel:244 67 54;--mui-palette-warning-main:#ffa726;--mui-palette-warning-mainChannel:255 167 38;--mui-palette-info-main:#29b6f6;--mui-palette-success-main:#66bb6a;--mui-palette-success-mainChannel:102 187 106;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);--mui-palette-LinearProgress-secondaryBg:rgb(103, 73, 108);--mui-palette-LinearProgress-errorBg:rgb(122, 33, 27);--mui-palette-LinearProgress-infoBg:rgb(20, 91, 123);--mui-palette-LinearProgress-successBg:rgb(51, 93, 53);--mui-palette-LinearProgress-warningBg:rgb(127, 83, 19);--mui-palette-Slider-primaryTrack:rgb(72, 101, 124);--mui-palette-Slider-warningTrack:rgb(127, 83, 19);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-palette-Switch-errorDisabledColor:rgb(109, 30, 24);--mui-palette-Switch-successDisabledColor:rgb(45, 84, 47);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.css-1fkhm2c{width:100%;position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--mui-palette-LinearProgress-primaryBg);transition:transform 0.4s linear}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-15s9mio{display:flex;flex-direction:column;width:100%;max-width:520px}.css-15s9mio>:not(style):not(style){margin:0}.css-15s9mio>:not(style)~:not(style){margin-top:calc(2.5 * var(--mui-spacing))}.css-u9jyy2{display:flex;flex-direction:column}.css-u9jyy2>:not(style):not(style){margin:0}.css-u9jyy2>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.css-6nandl{display:flex;flex-direction:row;align-items:center}.css-6nandl>:not(style):not(style){margin:0}.css-6nandl>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-g75yhi{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;width:80px;flex:none}.css-1pgcnka{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);flex:1}@media print{.css-1pgcnka{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}.css-1ctn8dh{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-secondaryBg);flex:1}@media print{.css-1ctn8dh{color-adjust:exact}}.css-17ik688{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-secondary-main);transition:transform .4s linear 0ms}.css-165ug37{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-errorBg);flex:1}@media print{.css-165ug37{color-adjust:exact}}.css-1nd3nf{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-error-main);transition:transform .4s linear 0ms}.css-rmblu8{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-infoBg);flex:1}@media print{.css-rmblu8{color-adjust:exact}}.css-1azcp6u{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-info-main);transition:transform .4s linear 0ms}.css-1x59z4n{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-successBg);flex:1}@media print{.css-1x59z4n{color-adjust:exact}}.css-701cz1{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-success-main);transition:transform .4s linear 0ms}.css-1kphlzn{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-warningBg);flex:1}@media print{.css-1kphlzn{color-adjust:exact}}.css-y88b7m{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-warning-main);transition:transform .4s linear 0ms}.css-1oo8hyv{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg);background-color:transparent}@media print{.css-1oo8hyv{color-adjust:exact}}.css-a9zvmm{position:absolute;margin-top:0;height:100%;width:100%;background-size:10px 10px;background-position:0 -23px;background-image:radial-gradient(var(--mui-palette-LinearProgress-primaryBg) 0%, var(--mui-palette-LinearProgress-primaryBg) 16%, transparent 42%);animation:animation-1lq7mgo 3s infinite linear}.css-135spyj{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);z-index:1;transition:transform .4s linear 0ms}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-k5n3qq{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%);opacity:1}@media (forced-colors: active){.css-k5n3qq{border:1px solid transparent;box-sizing:border-box}}.css-1c8we7p{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%);background-color:var(--mui-palette-Slider-primaryTrack);border-color:var(--mui-palette-Slider-primaryTrack)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-roprgj{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-warning-main);height:4px;width:100%;padding:13px 0}@media print{.css-roprgj{color-adjust:exact}}.css-roprgj.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-roprgj.MuiSlider-dragging .MuiSlider-thumb,.css-roprgj.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-roprgj{padding:20px 0}}.css-9fgcrw{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%);background-color:var(--mui-palette-Slider-warningTrack);border-color:var(--mui-palette-Slider-warningTrack)}.css-1ts04xv{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1ts04xv{border:1px solid ButtonBorder}}.css-1ts04xv::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1ts04xv::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1ts04xv.Mui-disabled:hover{box-shadow:none}.css-1ts04xv:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-warning-mainChannel) / 0.16)}@media (hover: none){.css-1ts04xv:hover{box-shadow:none}}.css-1ts04xv.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-warning-mainChannel) / 0.16)}@media (hover: none){.css-1ts04xv.Mui-focusVisible{box-shadow:none}}.css-1ts04xv.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-warning-mainChannel) / 0.16)}.css-ipv1in{display:flex;flex-direction:row;gap:var(--mui-spacing);flex-wrap:wrap;align-items:center}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-18hk0v6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-18hk0v6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-18hk0v6{color-adjust:exact}}.css-18hk0v6.Mui-checked{transform:translateX(20px)}.css-18hk0v6.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-18hk0v6.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-18hk0v6.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-18hk0v6 .MuiSwitch-input{left:-100%;width:300%}.css-18hk0v6:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-18hk0v6:hover{background-color:transparent}}.css-18hk0v6.Mui-checked{color:var(--mui-palette-success-main)}.css-18hk0v6.Mui-checked:hover{background-color:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-18hk0v6.Mui-checked:hover{background-color:transparent}}.css-18hk0v6.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-successDisabledColor)}.css-18hk0v6.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-success-main)}.css-b1nziz{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-b1nziz.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-b1nziz{color-adjust:exact}}.css-b1nziz.Mui-checked{transform:translateX(20px)}.css-b1nziz.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-b1nziz.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-b1nziz.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-b1nziz .MuiSwitch-input{left:-100%;width:300%}.css-b1nziz:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-b1nziz:hover{background-color:transparent}}.css-b1nziz.Mui-checked{color:var(--mui-palette-error-main)}.css-b1nziz.Mui-checked:hover{background-color:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-b1nziz.Mui-checked:hover{background-color:transparent}}.css-b1nziz.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-errorDisabledColor)}.css-b1nziz.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-error-main)}@keyframes animation-1lq7mgo{0%{opacity:1;background-position:0px -23px}60%{opacity:0;background-position:0px -23px}100%{opacity:1;background-position:-200px -23px}}</style>
```

```tsx:TrackColors.tsx
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';

const COLORS = ['primary', 'secondary', 'error', 'info', 'success', 'warning'] as const;

export default function TrackColors() {
  return (
    <Stack spacing={2.5} sx={{ width: '100%', maxWidth: 520 }}>
      {/* 進んでいない部分の地がLinearProgress.<色>Bg */}
      <Stack spacing={1.5}>
        {COLORS.map((color) => (
          <Stack key={color} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Typography variant="body2" sx={{ width: 80, flex: 'none' }}>
              {color}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={40}
              color={color}
              aria-label={`${color} progress`}
              sx={{ flex: 1 }}
            />
          </Stack>
        ))}
      </Stack>
      <LinearProgress variant="buffer" value={30} valueBuffer={60} aria-label="Uploading attachments" />
      {/* track="inverted"のとき、つまみより前の部分がSlider.<色>Track */}
      <Slider track="inverted" defaultValue={35} aria-label="Remaining effort" />
      <Slider track="inverted" defaultValue={65} color="warning" aria-label="Remaining budget" />
      {/* 選んだ状態で無効にしたつまみがSwitch.<色>DisabledColor、選んでいないつまみがSwitch.defaultColor */}
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Switch slotProps={{ input: { 'aria-label': 'Off' } }} />
        <Switch disabled slotProps={{ input: { 'aria-label': 'Off and disabled' } }} />
        <Switch defaultChecked disabled slotProps={{ input: { 'aria-label': 'On and disabled' } }} />
        <Switch defaultChecked disabled color="success" slotProps={{ input: { 'aria-label': 'Done and disabled' } }} />
        <Switch defaultChecked disabled color="error" slotProps={{ input: { 'aria-label': 'Blocked and disabled' } }} />
      </Stack>
    </Stack>
  );
}
```

### `palette.LinearProgress.primaryBg`

`color="primary"`（既定値）のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(72, 101, 124)`です。

ライトでは`palette.primary.main`を`0.62`明るくした色、ダークでは`0.5`暗くした色です。`variant="buffer"`では、地には出ず、読み込み済みを表すバー（2本目のバー）と、その先の点線の点に使われます。

### `palette.LinearProgress.secondaryBg`

`color="secondary"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(103, 73, 108)`です。元の色は`palette.secondary.main`です。

### `palette.LinearProgress.errorBg`

`color="error"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(122, 33, 27)`です。元の色は`palette.error.main`です。

### `palette.LinearProgress.infoBg`

`color="info"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(20, 91, 123)`です。元の色は`palette.info.main`です。

### `palette.LinearProgress.successBg`

`color="success"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(51, 93, 53)`です。元の色は`palette.success.main`です。

### `palette.LinearProgress.warningBg`

`color="warning"`のLinearProgressの、進んでいない部分の地の色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(127, 83, 19)`です。元の色は`palette.warning.main`です。

### `palette.Slider.primaryTrack`

`color="primary"`（既定値）で、`track="inverted"`のSliderの、始まりからつまみまでの部分（track）の色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(72, 101, 124)`です。

`track="inverted"`では、つまみより後ろの部分（rail）が`palette.primary.main`の濃い色になり、つまみより前がこの淡い色になります。`track="normal"`（既定値）では、この色は使われません。計算のしかたはLinearProgressと同じで、ライトでは`palette.primary.main`を`0.62`明るく、ダークでは`0.5`暗くした色です。

### `palette.Slider.secondaryTrack`

`color="secondary"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(103, 73, 108)`です。

### `palette.Slider.errorTrack`

`color="error"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(122, 33, 27)`です。

### `palette.Slider.infoTrack`

`color="info"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(20, 91, 123)`です。

### `palette.Slider.successTrack`

`color="success"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(51, 93, 53)`です。

### `palette.Slider.warningTrack`

`color="warning"`で`track="inverted"`のSliderの、trackの色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(127, 83, 19)`です。

### `palette.Switch.defaultColor`

Switchのつまみの、選んでいないときの色です。`color="default"`のSwitchでは、選んだときもこの色です。既定値は、ライトが`var(--mui-palette-common-white, #fff)`、ダークが`var(--mui-palette-grey-300, #e0e0e0)`です。

### `palette.Switch.defaultDisabledColor`

無効にしたSwitchのつまみの色です。選んでいないときと、`color="default"`で選んだときに使われます。既定値は、ライトが`var(--mui-palette-grey-100, #f5f5f5)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.Switch.primaryDisabledColor`

`color="primary"`（既定値）のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(167, 202, 237)`、ダークが`rgb(64, 90, 112)`です。

ライトでは`palette.primary.main`を`0.62`明るくした色、ダークでは`0.55`暗くした色です。

### `palette.Switch.secondaryDisabledColor`

`color="secondary"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(217, 172, 224)`、ダークが`rgb(92, 66, 97)`です。

### `palette.Switch.errorDisabledColor`

`color="error"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(238, 175, 175)`、ダークが`rgb(109, 30, 24)`です。

### `palette.Switch.infoDisabledColor`

`color="info"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(158, 209, 237)`、ダークが`rgb(18, 81, 110)`です。

### `palette.Switch.successDisabledColor`

`color="success"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(175, 205, 177)`、ダークが`rgb(45, 84, 47)`です。

### `palette.Switch.warningDisabledColor`

`color="warning"`のSwitchを、選んだ状態で無効にしたときの、つまみの色です。既定値は、ライトが`rgb(248, 199, 158)`、ダークが`rgb(114, 75, 17)`です。

Switchの溝（track）の濃さは、部品ごとの色ではなく`opacity.switchTrack`と`opacity.switchTrackDisabled`で決まります。この2つは「テーマのキー：colorSchemes・opacity・overlays」の章で説明します。

:::message
LinearProgress、Slider、Switchは`palette`の中の色すべてについてスタイルを作りますが、部品ごとの色は`primary`、`secondary`、`error`、`info`、`success`、`warning`の6つにしか作られません。`palette`に独自の色（たとえば`palette.custom`）を足して`color="custom"`で使うと、CSSテーマ変数を使うテーマでは、LinearProgressの地などが決まりません。`colorSchemes`の`palette.LinearProgress.customBg`のように、キーを自分で足すと変数が作られます（型は`PaletteLinearProgress`を広げます）。
:::
