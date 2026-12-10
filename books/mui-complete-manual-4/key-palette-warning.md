---
title: "テーマのキー：palette.warning"
---

`palette.warning`は、取り消しにくい操作の前の注意や、期限が近いことなど、気付いてほしい状態を示す色です。主に`severity="warning"`のAlertと、`color="warning"`を指定した部品に出ます。この章では、`palette.warning`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.warning.main` | `#ed6c02` | `#ffa726` | `--mui-palette-warning-main` |
| `palette.warning.light` | `#ff9800` | `#ffb74d` | `--mui-palette-warning-light` |
| `palette.warning.dark` | `#e65100` | `#f57c00` | `--mui-palette-warning-dark` |
| `palette.warning.contrastText` | `#fff` | `rgba(0, 0, 0, 0.87)` | `--mui-palette-warning-contrastText` |
| `palette.warning.mainChannel` | `237 108 2` | `255 167 38` | `--mui-palette-warning-mainChannel` |
| `palette.warning.lightChannel` | `255 152 0` | `255 183 77` | `--mui-palette-warning-lightChannel` |
| `palette.warning.darkChannel` | `230 81 0` | `245 124 0` | `--mui-palette-warning-darkChannel` |
| `palette.warning.contrastTextChannel` | `255 255 255` | `0 0 0` | `--mui-palette-warning-contrastTextChannel` |

`mainChannel`などの`Channel`で終わる4つのキーは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.warning.main</code><div class="cell l"><span class="chip" style="background:#ed6c02"></span><span class="val">#ed6c02</span></div><div class="cell d"><span class="chip" style="background:#ffa726"></span><span class="val">#ffa726</span></div></div><div class="row"><code class="name">palette.warning.light</code><div class="cell l"><span class="chip" style="background:#ff9800"></span><span class="val">#ff9800</span></div><div class="cell d"><span class="chip" style="background:#ffb74d"></span><span class="val">#ffb74d</span></div></div><div class="row"><code class="name">palette.warning.dark</code><div class="cell l"><span class="chip" style="background:#e65100"></span><span class="val">#e65100</span></div><div class="cell d"><span class="chip" style="background:#f57c00"></span><span class="val">#f57c00</span></div></div><div class="row"><code class="name">palette.warning.contrastText</code><div class="cell l"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div><div class="cell d"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

## どこに出る色か

v9.6.0の部品のソースには、`color`や`severity`のpropと関係なく`palette.warning`を読む部品はありません。この色が出るのは、`severity="warning"`（または`color="warning"`）のAlertと、`color="warning"`を指定した部品です。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-h0rpk0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorWarning MuiAlert-standard css-1flaww5" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="MuiAlert-message css-127h8j3">This task is due tomorrow (standard).</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorWarning MuiAlert-outlined css-kkpjoa" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="MuiAlert-message css-127h8j3">This task is due tomorrow (outlined).</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorWarning MuiAlert-filled css-r86f7s" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="MuiAlert-message css-127h8j3">This task is due tomorrow (filled).</div></div><div class="MuiStack-root css-1pqda0y"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorWarning css-fqghuw" role="button" style="text-align: center;">Postpone</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorWarning css-1gpdxji" role="button" style="text-align: center;">Reassign</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorWarning css-9gl0sv"><span class="MuiChip-label css-14vsv3w">Due soon</span></div></div><span class="MuiLinearProgress-root MuiLinearProgress-colorWarning MuiLinearProgress-determinate css-1n3e9gx" role="progressbar" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100" aria-label="Time used"><span class="MuiLinearProgress-bar MuiLinearProgress-bar1 css-y88b7m" style="transform: translateX(-15%);"></span></span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-warning-main:#ed6c02;--mui-palette-warning-light:#ff9800;--mui-palette-warning-dark:#e65100;--mui-palette-warning-contrastText:#fff;--mui-palette-warning-mainChannel:237 108 2;--mui-palette-warning-contrastTextChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Alert-warningColor:rgb(102, 60, 0);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-main, #ed6c02);--mui-palette-Alert-warningFilledColor:#fff;--mui-palette-Alert-warningStandardBg:rgb(255, 244, 229);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main, #ed6c02);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);--mui-palette-LinearProgress-warningBg:rgb(248, 199, 158);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-warning-main:#ffa726;--mui-palette-warning-light:#ffb74d;--mui-palette-warning-dark:#f57c00;--mui-palette-warning-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-warning-mainChannel:255 167 38;--mui-palette-warning-contrastTextChannel:0 0 0;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Alert-warningColor:rgb(255, 226, 183);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-dark, #f57c00);--mui-palette-Alert-warningFilledColor:rgba(0, 0, 0, 0.87);--mui-palette-Alert-warningStandardBg:rgb(25, 18, 7);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main, #ffa726);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-LinearProgress-warningBg:rgb(127, 83, 19);--mui-overlays-0:none;color-scheme:dark}.css-fqghuw{--variant-outlinedColor:var(--mui-palette-warning-main);--variant-outlinedBorder:rgba(var(--mui-palette-warning-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-warning-contrastText);--variant-containedBg:var(--mui-palette-warning-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-1gpdxji{--variant-outlinedColor:var(--mui-palette-warning-main);--variant-outlinedBorder:rgba(var(--mui-palette-warning-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-warning-contrastText);--variant-containedBg:var(--mui-palette-warning-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-h0rpk0{display:flex;flex-direction:column;width:100%;max-width:520px}.css-h0rpk0>:not(style):not(style){margin:0}.css-h0rpk0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1flaww5{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-warningColor);background-color:var(--mui-palette-Alert-warningStandardBg)}.css-1flaww5 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-kkpjoa{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-warningColor);border:1px solid var(--mui-palette-warning-light)}.css-kkpjoa .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.css-r86f7s{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;font-weight:500;color:var(--mui-palette-Alert-warningFilledColor);background-color:var(--mui-palette-Alert-warningFilledBg)}.css-1pqda0y{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.css-fqghuw.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-fqghuw{color-adjust:exact}}.css-fqghuw:hover{text-decoration:none}.css-fqghuw.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-fqghuw:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-fqghuw:hover{box-shadow:var(--mui-shadows-2)}}.css-fqghuw:active{box-shadow:var(--mui-shadows-8)}.css-fqghuw.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-fqghuw.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-fqghuw:hover{--variant-containedBg:var(--mui-palette-warning-dark);--variant-textBg:rgba(var(--mui-palette-warning-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-warning-main);--variant-outlinedBg:rgba(var(--mui-palette-warning-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1gpdxji.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1gpdxji{color-adjust:exact}}.css-1gpdxji:hover{text-decoration:none}.css-1gpdxji.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1gpdxji.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1gpdxji:hover{--variant-containedBg:var(--mui-palette-warning-dark);--variant-textBg:rgba(var(--mui-palette-warning-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-warning-main);--variant-outlinedBg:rgba(var(--mui-palette-warning-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-9gl0sv{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-warning-main);color:var(--mui-palette-warning-contrastText)}.css-9gl0sv.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-9gl0sv .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-9gl0sv .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-9gl0sv .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-9gl0sv .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-9gl0sv .MuiChip-deleteIcon{color:rgba(var(--mui-palette-warning-contrastTextChannel) / 0.7)}.css-9gl0sv .MuiChip-deleteIcon:hover,.css-9gl0sv .MuiChip-deleteIcon:active{color:var(--mui-palette-warning-contrastText)}.css-9gl0sv .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-9gl0sv .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-1n3e9gx{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-warningBg)}@media print{.css-1n3e9gx{color-adjust:exact}}.css-y88b7m{width:100%;position:absolute;left:0;bottom:0;top:0;transition:transform 0.2s linear 0ms;transform-origin:left;background-color:var(--mui-palette-warning-main);transition:transform .4s linear 0ms}</style>
```

```tsx:WhereItShows.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="warning" variant={variant}>
          This task is due tomorrow ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="warning">
          Postpone
        </Button>
        <Button variant="outlined" color="warning">
          Reassign
        </Button>
        <Chip label="Due soon" color="warning" />
      </Stack>
      <LinearProgress variant="determinate" value={85} color="warning" aria-label="Time used" />
    </Stack>
  );
}
```

Alertは、`severity`で色とアイコンを決めます。`severity="warning"`では、警告の三角のアイコン（`ReportProblemOutlined`）が付きます。`color="warning"`を指定すると、アイコンは`severity`のまま、色だけが`palette.warning`になります。

`color`のpropで`warning`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、Typographyです。PaginationとTabsでは選べません。

## `palette.warning.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#ed6c02`、ダークが`#ffa726`（`orange[400]`）です。

ライトの`#ed6c02`は、`orange`の色の段のどれとも一致しません。`createPalette.js`のコメントには、`orange[800]`（`#ef6c00`）に最も近く、白との比が3:1を満たす色とあります。ほかの5つの色のライトの`main`は、どれも色の段の値です。

主な使われ方は次のとおりです。

- `variant="contained"`で`color="warning"`のButton、`color="warning"`のChip、Badge、Fabの地の色
- `severity="warning"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="warning"`のAlertの地の色（ライトのとき）
- `color="warning"`のLinearProgressのバーと、CheckboxやSwitchの色

## `palette.warning.light`

`main`より明るい色です。既定値は、ライトが`#ff9800`（`orange[500]`）、ダークが`#ffb74d`（`orange[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="warning"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線には、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(102, 60, 0)`）、ダークでは60%明るくした色（`rgb(255, 226, 183)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(255, 244, 229)`）、ダークでは90%暗くした色（`rgb(25, 18, 7)`）です

## `palette.warning.dark`

`main`より暗い色です。既定値は、ライトが`#e65100`（`orange[900]`）、ダークが`#f57c00`（`orange[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="warning"`のButtonと、`color="warning"`のFabに、ポインターを乗せたときの地
- ダークのときの、`variant="filled"`で`severity="warning"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

## `palette.warning.contrastText`

`main`の上に置く文字の色です。既定値は、ライトが`#fff`、ダークが`rgba(0, 0, 0, 0.87)`です。

`color="warning"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコン、`variant="filled"`のAlertの文字が、この色です。

渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ライトの`#ed6c02`と白の比は約3.1で、`3`をわずかに上回るので白になります。ダークの`#ffa726`と白の比は約1.9なので、黒の文字になります。

白との比が約3.1なのは、14pxの文字には足りない値です（WCAG 2.1の通常の文字の基準は4.5）。`contrastThreshold: 4.5`にすると、ライトの`palette.warning.contrastText`は`rgba(0, 0, 0, 0.87)`に変わります。このとき黒の文字との比は約6.7です。同じ指定で、`info`の文字も黒に変わりますが、`error`、`success`、`secondary`は白のままです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-kb1ajn"><div class="MuiBox-root css-wyr09a"><p class="MuiTypography-root MuiTypography-body2 css-1or3gi5">contrastThreshold: 3</p><div class="MuiStack-root css-1ioz616"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorWarning css-oro8cf" role="button" style="text-align: center;">Postpone</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorWarning css-1rlqtgp"><span class="MuiChip-label css-14vsv3w">Due soon</span></div></div><p class="MuiTypography-root MuiTypography-body2 css-gm0ya6">contrastText: #fff</p></div><div class="MuiBox-root css-wyr09a"><p class="MuiTypography-root MuiTypography-body2 css-1or3gi5">contrastThreshold: 4.5</p><div class="MuiStack-root css-1ioz616"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorWarning css-qotspr" role="button" style="text-align: center;">Postpone</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorWarning css-8leyjp"><span class="MuiChip-label css-14vsv3w">Due soon</span></div></div><p class="MuiTypography-root MuiTypography-body2 css-gm0ya6">contrastText: rgba(0, 0, 0, 0.87)</p></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-oro8cf{--variant-containedColor:#fff;--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-qotspr{--variant-containedColor:rgba(0, 0, 0, 0.87);--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-kb1ajn{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap}.css-wyr09a{width:240px;padding:16px;border-radius:4px;background-color:#fff}.css-1or3gi5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:8px;color:rgba(0, 0, 0, 0.87)}.css-1ioz616{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center}.css-oro8cf.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-oro8cf{color-adjust:exact}}.css-oro8cf:hover{text-decoration:none}.css-oro8cf.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-oro8cf:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-oro8cf:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-oro8cf:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-oro8cf.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-oro8cf.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-oro8cf:hover{--variant-containedBg:#e65100;--variant-textBg:rgba(237, 108, 2, 0.04);--variant-outlinedBorder:#ed6c02;--variant-outlinedBg:rgba(237, 108, 2, 0.04)}}.css-1rlqtgp{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#ed6c02;color:#fff}.css-1rlqtgp.Mui-disabled{opacity:0.38;pointer-events:none}.css-1rlqtgp .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-1rlqtgp .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1rlqtgp .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1rlqtgp .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-1rlqtgp .MuiChip-deleteIcon{color:rgba(255, 255, 255, 0.7)}.css-1rlqtgp .MuiChip-deleteIcon:hover,.css-1rlqtgp .MuiChip-deleteIcon:active{color:#fff}.css-1rlqtgp .MuiChip-icon{color:#616161}.css-1rlqtgp .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-gm0ya6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-top:8px;color:rgba(0, 0, 0, 0.6)}.css-qotspr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-qotspr{color-adjust:exact}}.css-qotspr:hover{text-decoration:none}.css-qotspr.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-qotspr:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-qotspr:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-qotspr:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-qotspr.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-qotspr.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-qotspr:hover{--variant-containedBg:#e65100;--variant-textBg:rgba(237, 108, 2, 0.04);--variant-outlinedBorder:#ed6c02;--variant-outlinedBg:rgba(237, 108, 2, 0.04)}}.css-8leyjp{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0, 0, 0, 0.87);background-color:rgba(0, 0, 0, 0.08);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#ed6c02;color:rgba(0, 0, 0, 0.87)}.css-8leyjp.Mui-disabled{opacity:0.38;pointer-events:none}.css-8leyjp .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:#000;font-size:0.75rem}.css-8leyjp .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-8leyjp .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(0, 0, 0, 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-8leyjp .MuiChip-deleteIcon:hover{color:rgba(0, 0, 0, 0.4)}.css-8leyjp .MuiChip-deleteIcon{color:rgba(0, 0, 0, 0.7)}.css-8leyjp .MuiChip-deleteIcon:hover,.css-8leyjp .MuiChip-deleteIcon:active{color:rgba(0, 0, 0, 0.87)}.css-8leyjp .MuiChip-icon{color:#616161}.css-8leyjp .MuiChip-icon{color:inherit}</style>
```

```tsx:ContrastThreshold.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// warning.main（#ed6c02）と白の比は約3.1。しきい値を4.5にすると、文字の色が黒に変わる
const THEMES = [
  { label: 'contrastThreshold: 3', theme: createTheme() },
  { label: 'contrastThreshold: 4.5', theme: createTheme({ palette: { contrastThreshold: 4.5 } }) },
];

export default function ContrastThreshold() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Box sx={{ width: 240, p: 2, borderRadius: 1, bgcolor: 'background.default' }}>
            <Typography variant="body2" sx={{ mb: 1, color: 'text.primary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" color="warning">
                Postpone
              </Button>
              <Chip label="Due soon" color="warning" />
            </Stack>
            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
              contrastText: {theme.palette.warning.contrastText}
            </Typography>
          </Box>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```

```ts
const theme = createTheme({
  palette: {
    contrastThreshold: 4.5,
  },
});
```

`contrastThreshold`はすべての色の`contrastText`の計算に効きます。`warning`だけ文字を黒にしたいときは、`contrastText`を直接渡します。

```ts
const theme = createTheme({
  palette: {
    warning: { main: '#ed6c02', contrastText: 'rgba(0, 0, 0, 0.87)' },
  },
});
```

## 変え方

`createTheme()`の`palette.warning`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色、`contrastText`は上の決め方で決まります。

```ts
const theme = createTheme({
  palette: {
    warning: { main: '#f9a825' },
  },
});
```

この例では、`light`が`rgb(250, 185, 80)`、`dark`が`rgb(174, 117, 25)`、`contrastText`が`rgba(0, 0, 0, 0.87)`になります。黄色に近い明るい色は白との比が小さいので、文字は黒になります。

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`orange`を渡すと`main`は`#ff9800`になり、白との比が約2.2なので、`contrastText`は黒になります。

```ts
import { orange } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    warning: orange, // mainはorange[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { warning: { main: '#b45309' } } },
    dark: { palette: { warning: { main: '#fbbf24' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.warning.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`237 108 2`です。`rgba(var(--mui-palette-warning-mainChannel) / 0.12)`のように書くと、期限が近いタスクの行に敷く薄い地の色になります。

### `palette.warning.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`255 152 0`です。

### `palette.warning.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`230 81 0`です。

### `palette.warning.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.warning`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

```ts
interface PaletteColor {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
}

interface SimplePaletteColorOptions {
  light?: string;
  main: string;
  dark?: string;
  contrastText?: string;
}
```
