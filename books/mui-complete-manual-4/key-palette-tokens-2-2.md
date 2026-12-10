---
title: "テーマのキー：部品ごとの色（LinearProgressからTooltipまで）（2/2）面と線の色"
---

## 面と線の色

次の見本は、Skeleton、SnackbarContent、縦のStepper、Tableです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-rex5qf"><div class="MuiStack-root css-11ats39"><span class="MuiSkeleton-root MuiSkeleton-text MuiSkeleton-pulse css-1tv65b"></span><span class="MuiSkeleton-root MuiSkeleton-rounded MuiSkeleton-pulse css-1r1yivp" style="height: 40px;"></span></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation6 MuiSnackbarContent-root css-166uc5c" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="MuiSnackbarContent-message css-1o19295">Task archived.</div><div class="MuiSnackbarContent-action css-ob5ufo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorSecondary css-1wd6mj" role="button" style="text-align: center;">Undo</span></div></div><ol class="MuiStepper-root MuiStepper-vertical css-so7i44"><li class="MuiStep-root MuiStep-vertical Mui-completed css-1u8qly9"><span class="MuiStepLabel-root MuiStepLabel-vertical css-1jjxnb1"><span class="MuiStepLabel-iconContainer Mui-completed css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-completed css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-completed css-2brfpq">Draft</span></span></span><div class="MuiStepContent-root css-m9t7go"></div></li><li class="MuiStep-root MuiStep-vertical css-1u8qly9"><div class="MuiStepConnector-root MuiStepConnector-vertical Mui-active css-16s61l1"><span class="MuiStepConnector-line css-ttp82m"></span></div><span class="MuiStepLabel-root MuiStepLabel-vertical css-1jjxnb1"><span class="MuiStepLabel-iconContainer Mui-active css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root Mui-active css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-active css-2brfpq">Review</span></span></span><div class="MuiStepContent-root css-m9t7go"><div class="MuiCollapse-root MuiCollapse-vertical MuiStepContent-transition MuiCollapse-entered css-1src4f9" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Ask a teammate to check the task.</p></div></div></div></div></li><li class="MuiStep-root MuiStep-vertical css-1u8qly9"><div class="MuiStepConnector-root MuiStepConnector-vertical Mui-disabled css-16s61l1"><span class="MuiStepConnector-line css-ttp82m"></span></div><span class="MuiStepLabel-root MuiStepLabel-vertical Mui-disabled css-1jjxnb1"><span class="MuiStepLabel-iconContainer Mui-disabled css-y60zf6"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiStepIcon-root css-m2njby" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="MuiStepIcon-text css-1bwcqui" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-labelContainer css-n26x4x"><span class="MuiStepLabel-label Mui-disabled css-2brfpq">Done</span></span></span></li></ol><table class="MuiTable-root css-g9gpk9" aria-label="Tasks"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeSmall css-10e6lqb" scope="col">Task</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeSmall css-10e6lqb" scope="col">Owner</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Write release notes</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Mina</td></tr><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Review pull request</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Ken</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-dark:#7b1fa2;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11);--mui-palette-SnackbarContent-bg:rgb(50, 50, 50);--mui-palette-SnackbarContent-color:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-StepContent-border:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-dark:#ab47bc;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13);--mui-palette-SnackbarContent-bg:rgb(250, 250, 250);--mui-palette-SnackbarContent-color:rgba(0, 0, 0, 0.87);--mui-palette-StepConnector-border:var(--mui-palette-grey-600, #757575);--mui-palette-StepContent-border:var(--mui-palette-grey-600, #757575);--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108), rgba(255 255 255 / 0.108));color-scheme:dark}.css-1wd6mj{--variant-textColor:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-rex5qf{display:flex;flex-direction:column;width:100%;max-width:520px}.css-rex5qf>:not(style):not(style){margin:0}.css-rex5qf>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.css-11ats39{display:flex;flex-direction:column}.css-11ats39>:not(style):not(style){margin:0}.css-11ats39>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1tv65b{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1, 0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite;font-size:1rem;max-width:240px}.css-1tv65b:empty:before{content:"\00a0"}.css-1r1yivp{display:block;background-color:var(--mui-palette-Skeleton-bg);height:1.2em;border-radius:var(--mui-shape-borderRadius);animation:animation-c7515d 2s ease-in-out 0.5s infinite}.css-166uc5c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}@media (min-width:600px){.css-166uc5c{flex-grow:initial;min-width:288px}}.css-1o19295{padding:8px 0}.css-ob5ufo{display:flex;align-items:center;margin-left:auto;padding-left:16px;margin-right:-8px}.css-1wd6mj.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1wd6mj{color-adjust:exact}}.css-1wd6mj:hover{text-decoration:none}.css-1wd6mj.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1wd6mj:hover{--variant-containedBg:var(--mui-palette-secondary-dark);--variant-textBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-secondary-main);--variant-outlinedBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-so7i44{display:flex;list-style:none;margin:0;padding:0;flex-direction:column}.css-1jjxnb1{display:flex;align-items:center;text-align:left;padding:8px 0}.css-1jjxnb1.Mui-disabled{cursor:default}.css-y60zf6{flex-shrink:0;display:flex;padding-right:8px}.css-y60zf6.MuiStepLabel-alternativeLabel{padding-right:0}.css-m2njby{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;color:var(--mui-palette-text-disabled)}.css-m2njby.Mui-completed,.css-m2njby.Mui-active{color:var(--mui-palette-primary-main)}.css-m2njby.Mui-error{color:var(--mui-palette-error-main)}.css-n26x4x{width:100%;color:var(--mui-palette-text-secondary)}.css-n26x4x.MuiStepLabel-alternativeLabel{text-align:center}.css-2brfpq{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-2brfpq.Mui-active,.css-2brfpq.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.css-2brfpq.MuiStepLabel-alternativeLabel{margin-top:16px}.css-2brfpq.Mui-error{color:var(--mui-palette-error-main)}.css-m9t7go{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border)}.css-16s61l1{flex:1 1 auto;margin-left:12px}.css-ttp82m{display:block;border-color:var(--mui-palette-StepConnector-border);border-left-style:solid;border-left-width:1px;min-height:24px}.css-1bwcqui{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.css-1src4f9{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-g9gpk9{display:table;width:100%;border-collapse:collapse;border-spacing:0}.css-g9gpk9 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-10e6lqb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;padding:6px 16px}.css-10e6lqb.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-10e6lqb.MuiTableCell-paddingCheckbox>*{padding:0}.css-y6j1my{display:table-row-group}.css-e8w4f{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);padding:6px 16px}.css-e8w4f.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-e8w4f.MuiTableCell-paddingCheckbox>*{padding:0}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}</style>
```

```tsx:Surfaces.tsx
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

const TASKS = [
  { title: 'Write release notes', owner: 'Mina' },
  { title: 'Review pull request', owner: 'Ken' },
];

export default function Surfaces() {
  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
      {/* 地がSkeleton.bg */}
      <Stack spacing={1}>
        <Skeleton variant="text" sx={{ fontSize: '1rem', maxWidth: 240 }} />
        <Skeleton variant="rounded" height={40} />
      </Stack>
      {/* 地がSnackbarContent.bg、文字がSnackbarContent.color */}
      <SnackbarContent
        message="Task archived."
        action={
          <Button color="secondary" size="small">
            Undo
          </Button>
        }
      />
      {/* ステップの間の線がStepConnector.border、縦のときの内容の左の線がStepContent.border */}
      <Stepper activeStep={1} orientation="vertical">
        <Step>
          <StepLabel>Draft</StepLabel>
          <StepContent>
            <Typography variant="body2">Write the first version.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Review</StepLabel>
          <StepContent>
            <Typography variant="body2">Ask a teammate to check the task.</Typography>
          </StepContent>
        </Step>
        <Step>
          <StepLabel>Done</StepLabel>
        </Step>
      </Stepper>
      {/* セルの下の線がTableCell.border */}
      <Table size="small" aria-label="Tasks">
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Owner</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.title}>
              <TableCell>{task.title}</TableCell>
              <TableCell>{task.owner}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}
```

### `palette.Skeleton.bg`

Skeletonの地の色です。既定値は、ライトが`rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.11)`、ダークが`rgba(var(--mui-palette-text-primaryChannel, 255 255 255) / 0.13)`です。

`palette.text.primary`の赤・緑・青の値（`palette.text.primaryChannel`）に、ライトは`0.11`、ダークは`0.13`の濃さを掛けた色です。変数を参照しているので、`palette.text.primary`を変えると、この色も変わります。

### `palette.SnackbarContent.bg`

SnackbarContent（Snackbarの中の、文字とボタンが並ぶ面）の地の色です。既定値は、ライトが`rgb(50, 50, 50)`、ダークが`rgb(250, 250, 250)`です。

`palette.background.default`を強調した色です。ライトは`0.8`暗く、ダークは`0.98`明るくします。画面の地と反対の明るさにして、通知を目立たせます。

### `palette.SnackbarContent.color`

SnackbarContentの文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。`palette.SnackbarContent.bg`の色に対して、`palette.getContrastText()`で決めた色です。

### `palette.SpeedDialAction.fabHoverBg`

SpeedDialActionのボタン（SpeedDialを開くと並ぶ小さい丸いボタン）に、ポインターを乗せたときの地の色です。既定値は、ライトが`rgb(216, 216, 216)`、ダークが`rgb(53, 53, 53)`です。

ふだんの地は`palette.background.paper`で、この色はそれを`0.15`強調した色です（ライトは暗く、ダークは明るくします）。ポインターを乗せたときだけ出るので、上の見本には入っていません。

### `palette.StepConnector.border`

Stepperのステップの間を結ぶ線の色です。横のStepperでも縦のStepperでも使われます。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.StepContent.border`

縦のStepperで、StepContent（ステップの下に開く内容）の左に引く線の色です。最後のステップの内容には線を引きません。既定値は、ライトが`var(--mui-palette-grey-400, #bdbdbd)`、ダークが`var(--mui-palette-grey-600, #757575)`です。

### `palette.TableCell.border`

TableCellの下の線の色です。既定値は、ライトが`rgba(224, 224, 224, 1)`、ダークが`rgba(81, 81, 81, 1)`です。

`palette.divider`（ライトは`rgba(0, 0, 0, 0.12)`）の濃さを`1`にした色を、ライトでは`0.88`明るく、ダークでは`0.68`暗くした色です。ソースの説明では、半透明の線は結合したセルでChromeの描画に不具合が出るため、不透明の色にしています。

### `palette.Tooltip.bg`

Tooltipの地の色と、`arrow`を付けたときの矢印の色です。既定値は、ライトもダークも`rgba(97, 97, 97, 0.92)`です。`palette.grey[700]`（`#616161`）を`0.92`の濃さにした色です。文字の色は`palette.common.white`です。

Tooltipは別の場所（`document.body`の下）に描かれるので、上の見本には入っていません。

## 変え方

部品ごとの色は、`createTheme()`の`colorSchemes`の下に、配色ごとに渡します。渡したキーだけが置き換わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        LinearProgress: { primaryBg: '#e0e0e0' },
        Slider: { primaryTrack: '#e0e0e0' },
        TableCell: { border: '#90caf9' },
        Tooltip: { bg: 'rgba(33, 33, 33, 0.92)' },
      },
    },
    dark: {
      palette: {
        LinearProgress: { primaryBg: '#424242' },
        Slider: { primaryTrack: '#424242' },
        TableCell: { border: '#1565c0' },
      },
    },
  },
});
```

画面の一部だけ変えるときは、囲んだ要素でCSS変数を上書きします。次の見本の右側は、`--mui-palette-LinearProgress-primaryBg`、`--mui-palette-Slider-primaryTrack`、`--mui-palette-TableCell-border`を上書きしたものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-g1zsr4"><div class="MuiStack-root css-wyo14x"><div class="MuiStack-root css-npyunk"><h6 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">Default</h6><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pn9nr4" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="Default progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-60%);"></span></span><span class="MuiSlider-root MuiSlider-trackInverted MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-k5n3qq"></span><span class="MuiSlider-track css-1c8we7p" style="left: 0%; width: 40%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 40%;"></span></span><table class="MuiTable-root css-g9gpk9" aria-label="Default tasks"><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Write release notes</td></tr><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Review pull request</td></tr></tbody></table></div></div><div class="MuiStack-root css-h19j34"><div class="MuiStack-root css-npyunk"><h6 class="MuiTypography-root MuiTypography-subtitle2 css-h6d1vb">Overridden</h6><span class="MuiLinearProgress-root MuiLinearProgress-colorPrimary MuiLinearProgress-determinate css-1pn9nr4" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="Overridden progress"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-2ptlhb" style="transform: translateX(-60%);"></span></span><span class="MuiSlider-root MuiSlider-trackInverted MuiSlider-colorPrimary MuiSlider-sizeMedium css-1lkbb3g"><span class="MuiSlider-rail css-k5n3qq"></span><span class="MuiSlider-track css-1c8we7p" style="left: 0%; width: 40%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-1g7f6e4" style="left: 40%;"></span></span><table class="MuiTable-root css-g9gpk9" aria-label="Overridden tasks"><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Write release notes</td></tr><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f">Review pull request</td></tr></tbody></table></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-LinearProgress-primaryBg:rgb(167, 202, 237);--mui-palette-Slider-primaryTrack:rgb(167, 202, 237);--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-LinearProgress-primaryBg:rgb(72, 101, 124);--mui-palette-Slider-primaryTrack:rgb(72, 101, 124);--mui-palette-TableCell-border:rgba(81, 81, 81, 1);color-scheme:dark}.css-h19j34{--mui-palette-LinearProgress-primaryBg:#e0e0e0;--mui-palette-Slider-primaryTrack:#e0e0e0;--mui-palette-TableCell-border:#90caf9;display:flex;flex-direction:column;flex:1 1 220px}:where([data-theme="dark"]) .css-h19j34{--mui-palette-LinearProgress-primaryBg:#424242;--mui-palette-Slider-primaryTrack:#424242;--mui-palette-TableCell-border:#1565c0}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-g1zsr4{display:flex;flex-direction:row;gap:calc(4 * var(--mui-spacing));flex-wrap:wrap;width:100%}.css-wyo14x{display:flex;flex-direction:column;flex:1 1 220px}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-h6d1vb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.css-1pn9nr4{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}@media print{.css-1pn9nr4{color-adjust:exact}}.css-2ptlhb{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-primary-main);transition:transform .4s linear 0ms}.css-1lkbb3g{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}@media print{.css-1lkbb3g{color-adjust:exact}}.css-1lkbb3g.Mui-disabled{pointer-events:none;cursor:default;color:var(--mui-palette-grey-400)}.css-1lkbb3g.MuiSlider-dragging .MuiSlider-thumb,.css-1lkbb3g.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1lkbb3g{padding:20px 0}}.css-k5n3qq{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%);opacity:1}@media (forced-colors: active){.css-k5n3qq{border:1px solid transparent;box-sizing:border-box}}.css-1c8we7p{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%);background-color:var(--mui-palette-Slider-primaryTrack);border-color:var(--mui-palette-Slider-primaryTrack)}.css-1g7f6e4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-1g7f6e4{border:1px solid ButtonBorder}}.css-1g7f6e4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.css-1g7f6e4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-1g7f6e4.Mui-disabled:hover{box-shadow:none}.css-1g7f6e4:hover{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4:hover{box-shadow:none}}.css-1g7f6e4.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}@media (hover: none){.css-1g7f6e4.Mui-focusVisible{box-shadow:none}}.css-1g7f6e4.Mui-active{box-shadow:0px 0px 0px 14px rgba(var(--mui-palette-primary-mainChannel) / 0.16)}.css-g9gpk9{display:table;width:100%;border-collapse:collapse;border-spacing:0}.css-g9gpk9 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-y6j1my{display:table-row-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-e8w4f{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);padding:6px 16px}.css-e8w4f.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-e8w4f.MuiTableCell-paddingCheckbox>*{padding:0}</style>
```

```tsx:OverrideTracks.tsx
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2">{title}</Typography>
      <LinearProgress variant="determinate" value={40} aria-label={`${title} progress`} />
      <Slider track="inverted" defaultValue={40} aria-label={`${title} remaining effort`} />
      <Table size="small" aria-label={`${title} tasks`}>
        <TableBody>
          <TableRow>
            <TableCell>Write release notes</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Review pull request</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function OverrideTracks() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Stack sx={{ flex: '1 1 220px' }}>
        <Sample title="Default" />
      </Stack>
      {/* 囲んだ要素でCSS変数を上書きすると、その中の部品の色だけが変わる */}
      <Stack
        sx={[
          {
            flex: '1 1 220px',
            '--mui-palette-LinearProgress-primaryBg': '#e0e0e0',
            '--mui-palette-Slider-primaryTrack': '#e0e0e0',
            '--mui-palette-TableCell-border': '#90caf9',
          },
          (theme) =>
            theme.applyStyles('dark', {
              '--mui-palette-LinearProgress-primaryBg': '#424242',
              '--mui-palette-Slider-primaryTrack': '#424242',
              '--mui-palette-TableCell-border': '#1565c0',
            }),
        ]}
      >
        <Sample title="Overridden" />
      </Stack>
    </Stack>
  );
}
```

`styleOverrides`の中で部品ごとの色を使うときは、`theme.vars`から読みます。

```ts
const theme = createTheme({
  cssVariables: true,
  components: {
    MuiCard: {
      styleOverrides: {
        // 表のセルと同じ線の色で、カードを囲む
        root: ({ theme }) => ({
          border: `1px solid ${theme.vars?.palette.TableCell.border}`,
        }),
      },
    },
  },
});
```

## 型

```ts
interface PaletteLinearProgress {
  primaryBg: string;
  secondaryBg: string;
  errorBg: string;
  infoBg: string;
  successBg: string;
  warningBg: string;
}

interface PaletteSkeleton {
  bg: string;
}

interface PaletteSlider {
  primaryTrack: string;
  secondaryTrack: string;
  errorTrack: string;
  infoTrack: string;
  successTrack: string;
  warningTrack: string;
}

interface PaletteSnackbarContent {
  bg: string;
  color: string;
}

interface PaletteSpeedDialAction {
  fabHoverBg: string;
}

interface PaletteStepConnector {
  border: string;
}

interface PaletteStepContent {
  border: string;
}

interface PaletteSwitch {
  defaultColor: string;
  defaultDisabledColor: string;
  primaryDisabledColor: string;
  secondaryDisabledColor: string;
  errorDisabledColor: string;
  infoDisabledColor: string;
  successDisabledColor: string;
  warningDisabledColor: string;
}

interface PaletteTableCell {
  border: string;
}

interface PaletteTooltip {
  bg: string;
}
```

`createTheme()`の`colorSchemes`に渡すときは、どのキーも省けます。
