---
title: "部品：Alert・Snackbar（3/5）はじめに（Introduction）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Snackbar](https://mui.com/material-ui/react-snackbar/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## はじめに（Introduction）

Snackbarコンポーネントは、一時的に現れてUIの上に浮かび、アプリの処理についての（重大ではない）知らせを利用者に伝えます。次のデモはGoogle Keepを参考にしたもので、文の要素と2つのアクションを持つ基本のSnackbarを示します。

デモ「SimpleSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#introduction)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Open Snackbar</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar
  open={open}
  autoHideDuration={6000}
  onClose={handleClose}
  message="Note archived"
  action={action}
/>
```

:::details SimpleSnackbar.tsx（コードの全体、54行）
```tsx:SimpleSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export default function SimpleSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  const action = (
    <React.Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message="Note archived"
        action={action}
      />
    </div>
  );
}
```
:::

### 使い分け（Usage）

Snackbarは位置が固定され、z-indexが高いので、文書の流れから外れて表示されます。この点が[Alert](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-alert#%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%88%EF%BC%88alert%EF%BC%89)と違います。Alertは通常、文書の流れの一部です。ただし、[Snackbarの子として使う](#alert%E3%81%A8%E7%B5%84%E3%81%BF%E5%90%88%E3%82%8F%E3%81%9B%E3%82%8B%EF%BC%88use-with-alerts%EF%BC%89)場合は除きます。

Snackbarは[Dialog](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-dialogs#%E3%83%80%E3%82%A4%E3%82%A2%E3%83%AD%E3%82%B0%EF%BC%88dialog%EF%BC%89)とも違います。Snackbarは、重大な情報を伝えたり、利用者がアプリのほかの部分を操作するのを妨げたりするためのものではありません。一方、Dialogは、閉じるのに利用者の入力が要ります。

## 基本（Basics）

### インポート（Import）

```jsx
import Snackbar from '@mui/material/Snackbar';
```

### 位置（Position）

画面の中でのSnackbarの位置は、`anchorOrigin`のpropで決めます。

デモ「PositionedSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#position)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-qxh7fn"><div class="MuiBox-root css-1l4w6pd"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Top-Center</span></div><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row css-11abio2"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Top-Left</span></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-1opxqbi"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Top-Right</span></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-14wd3ve"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Bottom-Left</span></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-6 css-1opxqbi"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Bottom-Right</span></div></div><div class="MuiBox-root css-1l4w6pd"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Bottom-Center</span></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.css-11abio2{--Grid-columnSpacing:0px;--Grid-rowSpacing:0px;flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:center}.css-11abio2 > *{--Grid-parent-columns:12}.css-11abio2 > *{--Grid-parent-columnSpacing:0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qxh7fn{width:500px}.css-1l4w6pd{display:flex;justify-content:center}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-14wd3ve{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-1opxqbi{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box;text-align:right}</style>
```

```tsx
{buttons}
<Snackbar
  anchorOrigin={{ vertical, horizontal }}
  open={open}
  onClose={handleClose}
  message="I love snacks"
  key={vertical + horizontal}
/>
```

:::details PositionedSnackbar.tsx（コードの全体、77行）
```tsx:PositionedSnackbar.tsx
import * as React from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import type { SnackbarOrigin } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';

interface State extends SnackbarOrigin {
  open: boolean;
}

export default function PositionedSnackbar() {
  const [state, setState] = React.useState<State>({
    open: false,
    vertical: 'top',
    horizontal: 'center',
  });
  const { vertical, horizontal, open } = state;

  const handleClick = (newState: SnackbarOrigin) => () => {
    setState({ ...newState, open: true });
  };

  const handleClose = () => {
    setState({ ...state, open: false });
  };

  const buttons = (
    <React.Fragment>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button onClick={handleClick({ vertical: 'top', horizontal: 'center' })}>
          Top-Center
        </Button>
      </Box>
      <Grid container sx={{ justifyContent: 'center' }}>
        <Grid size={6}>
          <Button onClick={handleClick({ vertical: 'top', horizontal: 'left' })}>
            Top-Left
          </Button>
        </Grid>
        <Grid sx={{ textAlign: 'right' }} size={6}>
          <Button onClick={handleClick({ vertical: 'top', horizontal: 'right' })}>
            Top-Right
          </Button>
        </Grid>
        <Grid size={6}>
          <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'left' })}>
            Bottom-Left
          </Button>
        </Grid>
        <Grid sx={{ textAlign: 'right' }} size={6}>
          <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'right' })}>
            Bottom-Right
          </Button>
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'center' })}>
          Bottom-Center
        </Button>
      </Box>
    </React.Fragment>
  );

  return (
    <Box sx={{ width: 500 }}>
      {buttons}
      <Snackbar
        anchorOrigin={{ vertical, horizontal }}
        open={open}
        onClose={handleClose}
        message="I love snacks"
        key={vertical + horizontal}
      />
    </Box>
  );
}
```
:::

### 内容（Content）

```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
```

Snackbarに文とアクションを足すには、Snackbar Contentコンポーネントを使います。

デモ「LongTextSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#content)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1fl00si"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation6 MuiSnackbarContent-root css-166uc5c" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="MuiSnackbarContent-message css-1o19295">I love snacks.</div><div class="MuiSnackbarContent-action css-ob5ufo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorSecondary css-1wd6mj" role="button" style="text-align: center;">lorem ipsum dolorem</span></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation6 MuiSnackbarContent-root css-166uc5c" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="MuiSnackbarContent-message css-1o19295">I love candy. I love cookies. I love cupcakes.           I love cheesecake. I love chocolate.</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation6 MuiSnackbarContent-root css-166uc5c" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="MuiSnackbarContent-message css-1o19295">I love candy. I love cookies. I love cupcakes.</div><div class="MuiSnackbarContent-action css-ob5ufo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorSecondary css-1wd6mj" role="button" style="text-align: center;">lorem ipsum dolorem</span></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation6 MuiSnackbarContent-root css-166uc5c" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="MuiSnackbarContent-message css-1o19295">I love candy. I love cookies. I love cupcakes.           I love cheesecake. I love chocolate.</div><div class="MuiSnackbarContent-action css-ob5ufo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorSecondary css-1wd6mj" role="button" style="text-align: center;">lorem ipsum dolorem</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-dark:#7b1fa2;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-SnackbarContent-bg:rgb(50, 50, 50);--mui-palette-SnackbarContent-color:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-dark:#ab47bc;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-SnackbarContent-bg:rgb(250, 250, 250);--mui-palette-SnackbarContent-color:rgba(0, 0, 0, 0.87);--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108), rgba(255 255 255 / 0.108));color-scheme:dark}.css-1wd6mj{--variant-textColor:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1fl00si{display:flex;flex-direction:column;max-width:600px}.css-1fl00si>:not(style):not(style){margin:0}.css-1fl00si>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-166uc5c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}@media (min-width:600px){.css-166uc5c{flex-grow:initial;min-width:288px}}.css-1o19295{padding:8px 0}.css-ob5ufo{display:flex;align-items:center;margin-left:auto;padding-left:16px;margin-right:-8px}.css-1wd6mj.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1wd6mj{color-adjust:exact}}.css-1wd6mj:hover{text-decoration:none}.css-1wd6mj.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1wd6mj:hover{--variant-containedBg:var(--mui-palette-secondary-dark);--variant-textBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-secondary-main);--variant-outlinedBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx:LongTextSnackbar.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import SnackbarContent from '@mui/material/SnackbarContent';

const action = (
  <Button color="secondary" size="small">
    lorem ipsum dolorem
  </Button>
);

export default function LongTextSnackbar() {
  return (
    <Stack spacing={2} sx={{ maxWidth: 600 }}>
      <SnackbarContent message="I love snacks." action={action} />
      <SnackbarContent
        message={
          'I love candy. I love cookies. I love cupcakes. \
          I love cheesecake. I love chocolate.'
        }
      />
      <SnackbarContent
        message="I love candy. I love cookies. I love cupcakes."
        action={action}
      />
      <SnackbarContent
        message={
          'I love candy. I love cookies. I love cupcakes. \
          I love cheesecake. I love chocolate.'
        }
        action={action}
      />
    </Stack>
  );
}
```

### 自動で閉じる（Automatic dismiss）

`autoHideDuration`のpropを使うと、決まった時間（ミリ秒）のあとに、Snackbarの`onClose`の関数が自動で呼ばれます。

表示された情報を利用者が読み取れるだけの[十分な時間を取って](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)ください。

デモ「AutohideSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#automatic-dismiss)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Open Snackbar</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar
  open={open}
  autoHideDuration={5000}
  onClose={handleClose}
  message="This Snackbar will be dismissed in 5 seconds."
/>
```

:::details AutohideSnackbar.tsx（コードの全体、35行）
```tsx:AutohideSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';

export default function AutohideSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        message="This Snackbar will be dismissed in 5 seconds."
      />
    </div>
  );
}
```
:::

### トランジション（Transitions）

`slots.transition`と`slotProps.transition`を使うと、Snackbarのトランジションを、[Grow](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-3#grow)（既定）から[Slide](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-3#slide)などのほかのものに変えられます。

デモ「TransitionsSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#transitions)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Grow Transition</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Fade Transition</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Slide Transition</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button onClick={handleClick(GrowTransition)}>Grow Transition</Button>
<Button onClick={handleClick(Fade)}>Fade Transition</Button>
<Button onClick={handleClick(SlideTransition)}>Slide Transition</Button>
<Snackbar
  open={state.open}
  onClose={handleClose}
  slots={{ transition: state.Transition }}
  message="I love snacks"
  key={state.Transition.name}
  autoHideDuration={1200}
/>
```

:::details TransitionsSnackbar.tsx（コードの全体、69行）
```tsx:TransitionsSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Fade from '@mui/material/Fade';
import type { SlideProps } from '@mui/material/Slide';
import Slide from '@mui/material/Slide';
import type { GrowProps } from '@mui/material/Grow';
import Grow from '@mui/material/Grow';
import type { TransitionProps } from '@mui/material/transitions';

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

function GrowTransition(props: GrowProps) {
  return <Grow {...props} />;
}

export default function TransitionsSnackbar() {
  const [state, setState] = React.useState<{
    open: boolean;
    Transition: React.ComponentType<
      TransitionProps & {
        children: React.ReactElement<any, any>;
      }
    >;
  }>({
    open: false,
    Transition: Fade,
  });

  const handleClick =
    (
      Transition: React.ComponentType<
        TransitionProps & {
          children: React.ReactElement<any, any>;
        }
      >,
    ) =>
    () => {
      setState({
        open: true,
        Transition,
      });
    };

  const handleClose = () => {
    setState({
      ...state,
      open: false,
    });
  };

  return (
    <div>
      <Button onClick={handleClick(GrowTransition)}>Grow Transition</Button>
      <Button onClick={handleClick(Fade)}>Fade Transition</Button>
      <Button onClick={handleClick(SlideTransition)}>Slide Transition</Button>
      <Snackbar
        open={state.open}
        onClose={handleClose}
        slots={{ transition: state.Transition }}
        message="I love snacks"
        key={state.Transition.name}
        autoHideDuration={1200}
      />
    </div>
  );
}
```
:::

## カスタマイズ（Customization）

### 外側のクリックの既定の動きを止める（Preventing default click away event）

既定のonClickAwayの動きを止めたい場合は、イベントの`defaultMuiPrevented`のプロパティを`true`にします。

```jsx
<Snackbar
  slotProps={{
    clickAwayListener: {
      onClickAway: (event) => {
        // Prevent's default 'onClickAway' behavior.
        event.defaultMuiPrevented = true;
      },
    },
  }}
/>
```

### Alertと組み合わせる（Use with Alerts）

ある程度の深刻さを伝えるメッセージには、Snackbarの中でAlertを使います。

デモ「CustomizedSnackbars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-alerts)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">Open Snackbar</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
  <Alert
    onClose={handleClose}
    severity="success"
    variant="filled"
    sx={{ width: '100%' }}
  >
    This is a success Alert inside a Snackbar!
  </Alert>
</Snackbar>
```

:::details CustomizedSnackbars.tsx（コードの全体、40行）
```tsx:CustomizedSnackbars.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function CustomizedSnackbars() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event?: React.SyntheticEvent | Event | null,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          This is a success Alert inside a Snackbar!
        </Alert>
      </Snackbar>
    </div>
  );
}
```
:::

### フローティングアクションボタンと組み合わせる（Use with Floating Action Buttons）

モバイルで[フローティングアクションボタン](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-7#%E3%83%95%E3%83%AD%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%9C%E3%82%BF%E3%83%B3%EF%BC%88floating-action-button%EF%BC%89)を使っている場合、Material Designは、次のデモのように、スナックバーをそのすぐ上に置くことを勧めています。
