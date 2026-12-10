---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（3/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「FocusVisibleColoredSurface」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#colored-surface-container)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-15zecap"><p class="MuiTypography-root MuiTypography-body2 css-jm0mmm">Press <kbd>Tab</kbd> — a background-colored box-shadow renders behind the outline so the ring stays visible on the colored surface.</p><header class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation4 MuiAppBar-root MuiAppBar-colorPrimary MuiAppBar-positionStatic css-t5tukz" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular css-awgou1"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeStart MuiIconButton-sizeMedium css-1op7769" aria-label="menu" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></span><div class="MuiTypography-root MuiTypography-h6 css-1499ij9">Title</div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorInherit css-17l4olv" role="button" style="text-align: center;">Login</span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-wptw8x" aria-label="add" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></header><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorError MuiAlert-filled css-1qpdyq6" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1l6e05h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="MuiAlert-message css-127h8j3">Something went wrong</div><div class="MuiAlert-action css-1xfslal"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorInherit css-148djyi" role="button" style="text-align: center;">UNDO</span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeSmall css-i7z40d" aria-label="close" role="button" style="font-family: Arial; font-weight: 400; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1l6e05h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation6 MuiSnackbarContent-root css-3wywpe" role="alert" style="--Paper-shadow: 0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);"><div class="MuiSnackbarContent-message css-1o19295">Message sent</div><div class="MuiSnackbarContent-action css-ob5ufo"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeSmall MuiButton-colorInherit css-148djyi" role="button" style="text-align: center;">UNDO</span></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-t5tukz{--AppBar-background:#1976d2;--AppBar-color:#fff;--_focusVisible-shadow:0 0 0 4px #fff;transition:box-shadow 300ms cubic-bezier(0.4,0,0.2,1);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color);border-radius:4px}.css-1op7769{--IconButton-hoverBg:rgba(0, 0, 0, 0.04);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px 16px 0px -12px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.css-17l4olv{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;background-color:var(--variant-textBg);color:inherit}.css-wptw8x{--IconButton-hoverBg:rgba(0, 0, 0, 0.04);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.css-1qpdyq6{--_focusVisible-shadow:0 0 0 4px #fff;transition:box-shadow 300ms cubic-bezier(0.4,0,0.2,1);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:Roboto,Helvetica,Arial,sans-serif;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:flex;padding:6px 16px;font-weight:500;background-color:rgb(211,47,47);color:rgb(255,255,255)}.css-148djyi{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);background-color:var(--variant-textBg);color:inherit;padding:4px 5px;font-size:0.8125rem}.css-i7z40d{--IconButton-hoverBg:rgba(0, 0, 0, 0.04);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit;padding:5px;font-size:1.125rem}.css-3wywpe{--_focusVisible-shadow:0 0 0 4px #fff;transition:box-shadow 300ms cubic-bezier(0.4,0,0.2,1);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgb(255,255,255);background-color:rgb(50,50,50);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-15zecap{display:flex;flex-direction:column;align-items:center}.css-15zecap>:not(style):not(style){margin:0}.css-15zecap>:not(style)~:not(style){margin-top:24px}.css-jm0mmm{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;align-self:center}.css-awgou1{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px}@media (min-width:600px){.css-awgou1{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.css-awgou1{min-height:48px}}}@media (min-width:600px){.css-awgou1{min-height:64px}}.css-1op7769.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1op7769{color-adjust:exact}}.css-1op7769.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-1op7769:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1op7769:hover{background-color:transparent}}.css-1op7769.Mui-disabled{background-color:transparent;color:rgba(0, 0, 0, 0.26)}.css-1op7769.MuiIconButton-loading{color:transparent}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1499ij9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;flex-grow:1}.css-17l4olv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-17l4olv{color-adjust:exact}}.css-17l4olv.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-17l4olv:hover{text-decoration:none}.css-17l4olv.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-17l4olv:hover{--variant-containedBg:#f5f5f5;--variant-textBg:rgba(0, 0, 0, 0.04);--variant-outlinedBg:rgba(0, 0, 0, 0.04)}}.css-wptw8x.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-wptw8x{color-adjust:exact}}.css-wptw8x.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-wptw8x:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-wptw8x:hover{background-color:transparent}}.css-wptw8x.Mui-disabled{background-color:transparent;color:rgba(0, 0, 0, 0.26)}.css-wptw8x.MuiIconButton-loading{color:transparent}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-1l6e05h{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-1xfslal{display:flex;align-items:flex-start;padding:4px 0 0 16px;margin-left:auto;margin-right:-8px}.css-148djyi.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-148djyi{color-adjust:exact}}.css-148djyi.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-148djyi:hover{text-decoration:none}.css-148djyi.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: hover){.css-148djyi:hover{--variant-containedBg:#f5f5f5;--variant-textBg:rgba(0, 0, 0, 0.04);--variant-outlinedBg:rgba(0, 0, 0, 0.04)}}.css-i7z40d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-i7z40d{color-adjust:exact}}.css-i7z40d.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-i7z40d:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-i7z40d:hover{background-color:transparent}}.css-i7z40d.Mui-disabled{background-color:transparent;color:rgba(0, 0, 0, 0.26)}.css-i7z40d.MuiIconButton-loading{color:transparent}@media (min-width:600px){.css-3wywpe{flex-grow:initial;min-width:288px}}.css-1o19295{padding:8px 0}.css-ob5ufo{display:flex;align-items:center;margin-left:auto;padding-left:16px;margin-right:-8px}</style>
```

:::details FocusVisibleColoredSurface.tsx（コード、80行）
```tsx:FocusVisibleColoredSurface.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import SnackbarContent from '@mui/material/SnackbarContent';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleColoredSurface() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={3} sx={{ alignItems: 'center' }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ alignSelf: 'center' }}
        >
          Press <kbd>Tab</kbd> — a background-colored box-shadow renders behind the
          outline so the ring stays visible on the colored surface.
        </Typography>
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Title
            </Typography>
            <Button color="inherit">Login</Button>
            <IconButton color="inherit" aria-label="add">
              <AddIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Alert
          variant="filled"
          severity="error"
          action={
            <React.Fragment>
              <Button color="inherit" size="small">
                UNDO
              </Button>
              <IconButton color="inherit" size="small" aria-label="close">
                <CloseIcon fontSize="inherit" />
              </IconButton>
            </React.Fragment>
          }
        >
          Something went wrong
        </Alert>
        <SnackbarContent
          message="Message sent"
          action={
            <Button color="inherit" size="small">
              UNDO
            </Button>
          }
        />
      </Stack>
    </ThemeProvider>
  );
}
```
:::

## カスタマイズ（Customization）

`focusVisible`は、既定のスタイルとマージするCSSのオブジェクトを渡してカスタマイズできます。

### outlineの色を変える（Changing the outline color）

色を変えるなどしてoutlineをカスタマイズするには、outlineの色を指定したオブジェクトを`focusVisible`のノードに渡し、既定のoutlineのスタイルとマージします。

```js
// Recolor only; width and offset stay at the curated 2px.
createTheme({ focusVisible: { outlineColor: '#9c27b0' } });
```

デモ「FocusVisibleRecolor」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#changing-the-outline-color)）

```html-embed
<div class="mui-demo"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-j6mlnq" role="button" style="text-align: center;">Tab to me</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-j6mlnq{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-j6mlnq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-j6mlnq{color-adjust:exact}}.css-j6mlnq.Mui-focusVisible{outline-style:solid;outline-color:#9c27b0;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-j6mlnq:hover{text-decoration:none}.css-j6mlnq.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-j6mlnq.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-j6mlnq:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Button variant="outlined">Tab to me</Button>
</ThemeProvider>
```

:::details FocusVisibleRecolor.tsx（コードの全体、19行）
```tsx:FocusVisibleRecolor.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

// Merge over the curated default: recolor only, width and offset stay at 2px.
const theme = createTheme({
  focusVisible: { outlineColor: '#9c27b0' },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleRecolor() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="outlined">Tab to me</Button>
    </ThemeProvider>
  );
}
```
:::

### box-shadowを2層めに使う（Use box-shadow as a second layer）

`boxShadow`は、outlineに置き換わるのではなく、outlineの上に加わります。これは、どの背景の上でも見える2色の輪（WCAGの達成方法[C40](https://www.w3.org/WAI/WCAG21/Techniques/css/C40)）を作るのに役立ちます。Material UIは、内側にフォーカスの表示を描くコンポーネントではbox-shadowを自動で内側に向けるので、1層だけの単純な値がどこでも使えます。

```js
createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#F9F9F9',
    outlineOffset: 0,
    /* outer indicator */
    boxShadow: '0 0 0 4px #193146',
  },
});
```

:::message
自分でフォーカスのbox-shadowを持つコンポーネントは、両方の層を組み合わせます。たとえば、ButtonとFabは、フォーカスのときのエレベーションを保ったまま、その上に上のbox-shadowを一緒に描きます。
:::

:::message alert
box-shadowは1層だけにしてください。コンマで区切った値には対応していません。内側にフォーカスの表示を描くコンポーネントでは最初の層だけが内側に向けられ、それより後の層は外側に向いたまま切り取られて見えなくなります。これらのコンポーネントで複数の層を使うには、[`insetOverrides`](#%E5%86%85%E5%81%B4%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%99%E3%82%8B%EF%BC%88customizing-the-inner-focus-indicator%EF%BC%89)で設定します。

2色の輪を作るには、2つのbox-shadowの層を重ねるのではなく、上のように`outlineColor`と`boxShadow`を重ねます。
:::

デモ「FocusVisibleBoxShadow」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#use-box-shadow-as-a-second-layer)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1a5xb34"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Press <kbd>Tab</kbd> — the light outline or the dark box-shadow keeps contrast on either background.</p><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiCard-root css-1oflyng" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1pb3o3q" role="button" style="text-align: center;">Tab to me</span><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-q8s60q" role="tab" aria-selected="true">Tab one</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-q8s60q" role="tab" aria-selected="false">Tab two</span></div><span class="MuiTabs-indicator css-jkmkwa" style="left: 0px; width: 95.2344px;"></span></div></div></div><header class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation4 MuiAppBar-root MuiAppBar-colorPrimary MuiAppBar-positionStatic css-t5tukz" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular css-1c7kcb1"><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorInherit css-1imtks8" role="button" style="text-align: center;">Tab to me</span><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorInherit Mui-selected css-1kqtvo" role="tab" aria-selected="true">Tab one</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorInherit css-1kqtvo" role="tab" aria-selected="false">Tab two</span></div><span class="MuiTabs-indicator css-pnbvwb" style="left: 0px; width: 95.2344px;"></span></div></div></div></header></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1pb3o3q{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-t5tukz{--AppBar-background:#1976d2;--AppBar-color:#fff;transition:box-shadow 300ms cubic-bezier(0.4,0,0.2,1);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color);border-radius:4px}.css-1imtks8{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border:1px solid;background-color:var(--variant-outlinedBg);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1a5xb34{display:flex;flex-direction:column;width:100%}.css-1a5xb34>:not(style):not(style){margin:0}.css-1a5xb34>:not(style)~:not(style){margin-top:16px}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1oflyng{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;padding-left:24px;padding-right:24px;min-height:64px;display:flex;align-items:center;gap:24px}.css-1pb3o3q.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pb3o3q{color-adjust:exact}}.css-1pb3o3q.Mui-focusVisible{outline-style:solid;outline-color:#193146;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 4px #FFF}.css-1pb3o3q:hover{text-decoration:none}.css-1pb3o3q.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1pb3o3q.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1pb3o3q:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.04);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.04)}}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-q8s60q{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0, 0, 0, 0.6)}.css-q8s60q.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-q8s60q{color-adjust:exact}}.css-q8s60q.Mui-focusVisible{outline-style:solid;outline-color:#193146;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 4px #FFF}.css-q8s60q.Mui-focusVisible{outline-style:solid;outline-color:#193146;outline-width:2px;outline-offset:-6px;box-shadow:inset 0 0 0 4px #FFF}.css-q8s60q.Mui-selected{color:#1976d2}.css-q8s60q.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-jkmkwa{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:#1976d2}.css-1c7kcb1{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px;gap:24px}@media (min-width:600px){.css-1c7kcb1{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.css-1c7kcb1{min-height:48px}}}@media (min-width:600px){.css-1c7kcb1{min-height:64px}}.css-1imtks8.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1imtks8{color-adjust:exact}}.css-1imtks8.Mui-focusVisible{outline-style:solid;outline-color:#193146;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 4px #FFF}.css-1imtks8:hover{text-decoration:none}.css-1imtks8.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1imtks8.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1imtks8:hover{--variant-containedBg:#f5f5f5;--variant-textBg:rgba(0, 0, 0, 0.04);--variant-outlinedBg:rgba(0, 0, 0, 0.04)}}.css-1kqtvo{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:inherit;opacity:0.6}.css-1kqtvo.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kqtvo{color-adjust:exact}}.css-1kqtvo.Mui-focusVisible{outline-style:solid;outline-color:#193146;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 4px #FFF}.css-1kqtvo.Mui-focusVisible{outline-style:solid;outline-color:#193146;outline-width:2px;outline-offset:-6px;box-shadow:inset 0 0 0 4px #FFF}.css-1kqtvo.Mui-selected{opacity:1}.css-1kqtvo.Mui-focusVisible{opacity:1}.css-1kqtvo.Mui-disabled{opacity:0.38}.css-pnbvwb{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:#9c27b0}</style>
```

:::details FocusVisibleBoxShadow.tsx（コード、75行）
```tsx:FocusVisibleBoxShadow.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

const theme = createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#193146',
    outlineOffset: 2,
    /* outer indicator */
    boxShadow: '0 0 0 4px #FFF',
  },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleBoxShadow() {
  const [cardTab, setCardTab] = React.useState(0);
  const [appBarTab, setAppBarTab] = React.useState(0);
  const handleCardChange = (event: React.SyntheticEvent, newValue: number) => {
    setCardTab(newValue);
  };
  const handleAppBarChange = (event: React.SyntheticEvent, newValue: number) => {
    setAppBarTab(newValue);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%' }}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> — the light outline or the dark box-shadow keeps
          contrast on either background.
        </Typography>
        <Card
          sx={{
            px: 3,
            minHeight: 64,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Button variant="outlined">Tab to me</Button>
          <Tabs value={cardTab} onChange={handleCardChange}>
            <Tab label="Tab one" />
            <Tab label="Tab two" />
          </Tabs>
        </Card>
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar sx={{ gap: 3 }}>
            <Button variant="outlined" color="inherit">
              Tab to me
            </Button>
            <Tabs
              value={appBarTab}
              onChange={handleAppBarChange}
              textColor="inherit"
              indicatorColor="secondary"
            >
              <Tab label="Tab one" />
              <Tab label="Tab two" />
            </Tabs>
          </Toolbar>
        </AppBar>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

内側にフォーカスの表示を描くコンポーネントで別のbox-shadowを描くには、[内側のフォーカスの表示をカスタマイズする](#%E5%86%85%E5%81%B4%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%99%E3%82%8B%EF%BC%88customizing-the-inner-focus-indicator%EF%BC%89)を見てください。

### outlineをbox-shadowに置き換える（Replace outline with box-shadow）

outlineをすべてbox-shadowによる表示に置き換えるには、`outlineColor: 'transparent'`でoutlineを隠します。

```js
createTheme({
  focusVisible: {
    outlineColor: 'transparent',
    boxShadow: '0 0 0 3px #1976d2',
  },
});
```

:::message
outlineは`outline: 'none'`ではなく`outlineColor: 'transparent'`で隠してください。[強制カラーモード](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)では、ブラウザがbox-shadowを取り除き、outlineをシステムの色に強制するので、透明にしたoutlineが表示としてふたたび現れます。`outline: 'none'`はoutlineを取り除くので、キーボードでのフォーカスの表示がまったく無くなります。
:::

### 内側のフォーカスの表示をカスタマイズする（Customizing the inner focus indicator）

バージョン9.6から、[内側にフォーカスの表示を描く](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-css-advanced-2#%E5%86%85%E5%81%B4%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%82%AB%E3%82%B9%E3%81%AE%E8%A1%A8%E7%A4%BA%EF%BC%88inner-focus-indicator%EF%BC%89)コンポーネントの表示を変えるには`insetOverrides`を使います。CSSのプロパティを受け取り、それらのコンポーネントは、`focusVisible`の残りの指定の上にそれをマージします。

```js
createTheme({
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px #fff',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px #fff',
    },
  },
});
```
