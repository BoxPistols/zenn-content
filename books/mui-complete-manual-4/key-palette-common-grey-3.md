---
title: "テーマのキー：palette.commonとpalette.grey（3/3）"
---

次の見本は、上のテーマで、同じ部品を描いたものです。AppBar、Fab、Avatar、Chipの枠、Breadcrumbsの印、Sliderのラベルの色が、渡した段に変わります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-5bmoxj"><header class="MuiPaper-root MuiPaper-elevation MuiPaper-elevation0 MuiAppBar-root MuiAppBar-colorDefault MuiAppBar-positionStatic css-1w6blgy" style="--Paper-shadow: none;"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-dense css-1r5wzli"><h6 class="MuiTypography-root MuiTypography-subtitle1 css-penf9g">Tasks</h6></div></header><div class="MuiStack-root css-rnsgl3"><span class="MuiButtonBase-root MuiFab-root MuiFab-circular MuiFab-sizeSmall MuiFab-default css-fnjhfi" aria-label="Add task" role="button" style="text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-ifyucp"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiAvatar-fallback css-97wums" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorDefault css-1jq4nvy"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-icon css-q7mezt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12z"></path></svg><span class="MuiChip-label css-qbwvub">Backlog</span></div></div><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-wfm2y7" aria-label="Location"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Home</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li><span class="MuiButtonBase-root css-cqipk2" aria-label="Show path" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-exws3a" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg></span></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1hbfkkj">Release notes</p></li></ol></nav><div class="MuiBox-root css-19n8dai"><span class="MuiSlider-root MuiSlider-colorPrimary MuiSlider-sizeMedium css-1k5nwff"><span class="MuiSlider-rail css-n9b2x3"></span><span class="MuiSlider-track css-1fw2xhf" style="left: 0%; width: 60%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb css-j4y8ed" style="left: 60%;"><span class="MuiSlider-valueLabelOpen MuiSlider-valueLabel css-bbreot" aria-hidden="true"><span class="MuiSlider-valueLabelCircle"><span class="MuiSlider-valueLabelLabel">60</span></span></span></span></span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-1w6blgy{--AppBar-background:#f1f3f6;--AppBar-color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4,0,0.2,1);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-5bmoxj{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;width:100%;max-width:560px}.css-5bmoxj>:not(style):not(style){margin:0}.css-5bmoxj>:not(style)~:not(style){margin-top:16px}.css-1r5wzli{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:48px}@media (min-width:600px){.css-1r5wzli{padding-left:24px;padding-right:24px}}.css-penf9g{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.75;letter-spacing:0.00938em}.css-rnsgl3{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap;align-items:center}.css-fnjhfi{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;transition:background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0, 0, 0, 0.87);background-color:#d9dee5;width:40px;height:40px}.css-fnjhfi.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-fnjhfi{color-adjust:exact}}.css-fnjhfi:active{box-shadow:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)}.css-fnjhfi:hover{background-color:#e7eaef;text-decoration:none}@media (hover: none){.css-fnjhfi:hover{background-color:#d9dee5}}.css-fnjhfi.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-fnjhfi.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}.css-q7mezt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-ifyucp{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none;color:#fff;background-color:#b4bcc8}@media (forced-colors: active){.css-ifyucp{box-sizing:border-box;border:1px solid ButtonBorder}}.css-97wums{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;width:75%;height:75%}.css-1jq4nvy{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:transparent;border:1px solid #b4bcc8}.css-1jq4nvy.Mui-disabled{opacity:0.38;pointer-events:none}.css-1jq4nvy .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-1jq4nvy .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1jq4nvy .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1jq4nvy .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-1jq4nvy .MuiChip-icon{color:#4a5565}.css-1jq4nvy.MuiChip-clickable:hover{background-color:rgba(0, 0, 0, 0.04)}.css-1jq4nvy.Mui-focusVisible{background-color:rgba(0, 0, 0, 0.12)}.css-1jq4nvy .MuiChip-avatar{margin-left:4px}.css-1jq4nvy .MuiChip-icon{margin-left:4px}.css-1jq4nvy .MuiChip-deleteIcon{margin-right:5px}.css-qbwvub{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.css-wfm2y7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.6)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-34zh2v{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.css-34zh2v:hover{text-decoration:underline}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-cqipk2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;margin-left:calc(8px * 0.5);margin-right:calc(8px * 0.5);background-color:#f1f3f6;color:#4a5565;border-radius:2px}.css-cqipk2.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-cqipk2{color-adjust:exact}}.css-cqipk2:hover,.css-cqipk2:focus{background-color:#eeeeee}.css-cqipk2:active{box-shadow:none;background-color:rgb(209, 209, 209)}.css-exws3a{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;width:24px;height:16px}.css-1hbfkkj{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.87)}.css-19n8dai{padding-top:24px}.css-1k5nwff{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:#1976d2;height:4px;width:100%;padding:13px 0}@media print{.css-1k5nwff{color-adjust:exact}}.css-1k5nwff.Mui-disabled{pointer-events:none;cursor:default;color:#b4bcc8}.css-1k5nwff.MuiSlider-dragging .MuiSlider-thumb,.css-1k5nwff.MuiSlider-dragging .MuiSlider-track{transition:none}@media (pointer: coarse){.css-1k5nwff{padding:20px 0}}.css-n9b2x3{display:block;position:absolute;border-radius:inherit;background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}@media (forced-colors: active){.css-n9b2x3{border:1px solid transparent;box-sizing:border-box}}.css-1fw2xhf{display:block;position:absolute;border-radius:inherit;border:1px solid currentColor;background-color:currentColor;transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,width 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,height 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:inherit;top:50%;transform:translateY(-50%)}.css-bbreot{z-index:1;white-space:nowrap;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;transition:transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;position:absolute;background-color:#6b7584;border-radius:2px;color:#fff;display:flex;align-items:center;justify-content:center;padding:0.25rem 0.75rem;transform:translateY(-100%) scale(0);top:-10px;transform-origin:bottom center}.css-bbreot::before{position:absolute;content:"";width:8px;height:8px;transform:translate(-50%, 50%) rotate(45deg);background-color:inherit;bottom:0;left:50%}.css-bbreot.MuiSlider-valueLabelOpen{transform:translateY(-100%) scale(1)}.css-j4y8ed{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;outline:0;background-color:currentColor;display:flex;align-items:center;justify-content:center;transition:box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,bottom 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;top:50%;transform:translate(-50%, -50%)}@media (forced-colors: active){.css-j4y8ed{border:1px solid ButtonBorder}}.css-j4y8ed::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}.css-j4y8ed::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%, -50%)}.css-j4y8ed.Mui-disabled:hover{box-shadow:none}.css-j4y8ed:hover{box-shadow:0px 0px 0px 8px rgba(25, 118, 210, 0.16)}@media (hover: none){.css-j4y8ed:hover{box-shadow:none}}.css-j4y8ed.Mui-focusVisible{box-shadow:0px 0px 0px 8px rgba(25, 118, 210, 0.16)}@media (hover: none){.css-j4y8ed.Mui-focusVisible{box-shadow:none}}.css-j4y8ed.Mui-active{box-shadow:0px 0px 0px 14px rgba(25, 118, 210, 0.16)}</style>
```

```tsx:CustomGrey.tsx
import AddIcon from '@mui/icons-material/Add';
import LabelIcon from '@mui/icons-material/Label';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 部品が読む段だけを、青みのある灰色に置き換える
const theme = createTheme({
  palette: {
    grey: {
      100: '#f1f3f6',
      300: '#d9dee5',
      400: '#b4bcc8',
      600: '#6b7584',
      700: '#4a5565',
      A100: '#e7eaef',
    },
  },
});

export default function CustomGrey() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', width: '100%', maxWidth: 560 }}>
        <AppBar position="static" color="default" elevation={0}>
          <Toolbar variant="dense">
            <Typography variant="subtitle1">Tasks</Typography>
          </Toolbar>
        </AppBar>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Fab size="small" aria-label="Add task">
            <AddIcon />
          </Fab>
          <Avatar />
          <Chip label="Backlog" variant="outlined" icon={<LabelIcon />} />
        </Stack>
        <Breadcrumbs maxItems={2} aria-label="Location">
          <Link href="#home" underline="hover" color="inherit">
            Home
          </Link>
          <Link href="#projects" underline="hover" color="inherit">
            Projects
          </Link>
          <Typography color="textPrimary">Release notes</Typography>
        </Breadcrumbs>
        <Box sx={{ pt: 3 }}>
          <Slider defaultValue={60} valueLabelDisplay="on" aria-label="Progress" />
        </Box>
      </Stack>
    </ThemeProvider>
  );
}
```

`palette.grey`はライトとダークで同じ値を使います。ダークの部品はダーク用の段（`grey.900`など）を読むので、ダークの見た目を変えるときは、表のダークの欄の段を変えます。CSSテーマ変数を使うときは、`colorSchemes`の下に配色ごとの`grey`を書くこともできます。

:::message
`common.black`と`common.white`は、名前のとおり黒と白として使われます。文字や地の色の基準を変えたいときは、`palette.text`と`palette.background`を変えます。
:::

## 型

`palette.common`の型は`CommonColors`、`palette.grey`の型は`Color`です。`createTheme()`に渡すときは、それぞれ`Partial<CommonColors>`と`ColorPartial`（`Partial<Color>`）で、どのキーも省けます。CSSテーマ変数で増える4つのキーは、CSSテーマ変数のテーマの型（`PaletteCommonChannel`）にあります。

```ts
interface CommonColors {
  black: string;
  white: string;
}

interface Color {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  A100: string;
  A200: string;
  A400: string;
  A700: string;
}

interface PaletteCommonChannel {
  background: string;
  backgroundChannel: string;
  onBackground: string;
  onBackgroundChannel: string;
}
```
