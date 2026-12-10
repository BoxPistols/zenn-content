---
title: "テーマのキー：palette.error（2/2）colorのpropで出るところ"
---

### `color`のpropで出るところ

`color="error"`を指定した部品と、`severity="error"`のAlertにも出ます。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-h0rpk0"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorError MuiAlert-standard css-1uemmbo" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="MuiAlert-message css-127h8j3">The task could not be saved (standard).</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorError MuiAlert-outlined css-svm1qy" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="MuiAlert-message css-127h8j3">The task could not be saved (outlined).</div></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorError MuiAlert-filled css-pya11l" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-v0hoi2" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="MuiAlert-message css-127h8j3">The task could not be saved (filled).</div></div><div class="MuiStack-root css-1pqda0y"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorError css-evc2o8" role="button" style="text-align: center;"><span class="MuiButton-icon MuiButton-startIcon css-1curty3"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span>Delete</span><span class="MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorError css-vywf51" role="button" style="text-align: center;">Discard</span><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorError css-2saqsg"><span class="MuiChip-label css-14vsv3w">Overdue</span></div><span class="MuiBadge-root css-chz7cr"><svg class="MuiSvgIcon-root MuiSvgIcon-colorAction MuiSvgIcon-fontSizeMedium css-n3sr5g" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"></path></svg><span aria-hidden="true" class="MuiBadge-badge MuiBadge-standard MuiBadge-anchorOriginTopRight MuiBadge-anchorOriginTopRightRectangular MuiBadge-overlapRectangular MuiBadge-colorError css-1b21909" style="--Badge-translate: 50%, -50%; --Badge-inset: 0 0 auto auto; --Badge-origin: 100% 0%;">3</span></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-error-light:#ef5350;--mui-palette-error-dark:#c62828;--mui-palette-error-contrastText:#fff;--mui-palette-error-mainChannel:211 47 47;--mui-palette-error-contrastTextChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Alert-errorColor:rgb(95, 33, 32);--mui-palette-Alert-errorFilledBg:var(--mui-palette-error-main, #d32f2f);--mui-palette-Alert-errorFilledColor:#fff;--mui-palette-Alert-errorStandardBg:rgb(253, 237, 237);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main, #d32f2f);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-error-main:#f44336;--mui-palette-error-light:#e57373;--mui-palette-error-dark:#d32f2f;--mui-palette-error-contrastText:#fff;--mui-palette-error-mainChannel:244 67 54;--mui-palette-error-contrastTextChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Alert-errorColor:rgb(244, 199, 199);--mui-palette-Alert-errorFilledBg:var(--mui-palette-error-dark, #d32f2f);--mui-palette-Alert-errorFilledColor:#fff;--mui-palette-Alert-errorStandardBg:rgb(22, 11, 11);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main, #f44336);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-overlays-0:none;color-scheme:dark}.css-evc2o8{--variant-outlinedColor:var(--mui-palette-error-main);--variant-outlinedBorder:rgba(var(--mui-palette-error-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-error-contrastText);--variant-containedBg:var(--mui-palette-error-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.css-vywf51{--variant-outlinedColor:var(--mui-palette-error-main);--variant-outlinedBorder:rgba(var(--mui-palette-error-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-error-contrastText);--variant-containedBg:var(--mui-palette-error-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-h0rpk0{display:flex;flex-direction:column;width:100%;max-width:520px}.css-h0rpk0>:not(style):not(style){margin:0}.css-h0rpk0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1uemmbo{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-errorColor);background-color:var(--mui-palette-Alert-errorStandardBg)}.css-1uemmbo .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-v0hoi2{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-svm1qy{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-errorColor);border:1px solid var(--mui-palette-error-light)}.css-svm1qy .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}.css-pya11l{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;font-weight:500;color:var(--mui-palette-Alert-errorFilledColor);background-color:var(--mui-palette-Alert-errorFilledBg)}.css-1pqda0y{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.css-evc2o8.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-evc2o8{color-adjust:exact}}.css-evc2o8:hover{text-decoration:none}.css-evc2o8.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-evc2o8:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-evc2o8:hover{box-shadow:var(--mui-shadows-2)}}.css-evc2o8:active{box-shadow:var(--mui-shadows-8)}.css-evc2o8.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-evc2o8.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-evc2o8:hover{--variant-containedBg:var(--mui-palette-error-dark);--variant-textBg:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-error-main);--variant-outlinedBg:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1curty3{display:inherit;align-items:center;margin-right:8px;margin-left:-4px}.css-1curty3::before{content:"\200b";width:0;overflow:hidden}.css-1curty3>*:nth-of-type(1){font-size:20px}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-vywf51.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-vywf51{color-adjust:exact}}.css-vywf51:hover{text-decoration:none}.css-vywf51.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-vywf51.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-vywf51:hover{--variant-containedBg:var(--mui-palette-error-dark);--variant-textBg:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-error-main);--variant-outlinedBg:rgba(var(--mui-palette-error-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-2saqsg{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-error-main);color:var(--mui-palette-error-contrastText)}.css-2saqsg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-2saqsg .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-2saqsg .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-2saqsg .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-2saqsg .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-2saqsg .MuiChip-deleteIcon{color:rgba(var(--mui-palette-error-contrastTextChannel) / 0.7)}.css-2saqsg .MuiChip-deleteIcon:hover,.css-2saqsg .MuiChip-deleteIcon:active{color:var(--mui-palette-error-contrastText)}.css-2saqsg .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-2saqsg .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-chz7cr{position:relative;display:inline-flex;vertical-align:middle;flex-shrink:0}.css-n3sr5g{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-action-active)}.css-1b21909{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;position:absolute;box-sizing:border-box;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.75rem;min-width:20px;line-height:1;padding:0 6px;height:20px;border-radius:10px;z-index:1;transition:transform 225ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-error-main);color:var(--mui-palette-error-contrastText);inset:var(--Badge-inset);transform:scale(1) translate(var(--Badge-translate));transform-origin:var(--Badge-origin)}@media (forced-colors: active){.css-1b21909{border:1px solid ButtonBorder}}.css-1b21909.MuiBadge-invisible{transform:scale(0) translate(var(--Badge-translate))}</style>
```

```tsx:ErrorColorProp.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import MailIcon from '@mui/icons-material/Mail';
import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

const VARIANTS = ['standard', 'outlined', 'filled'] as const;

export default function ErrorColorProp() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} severity="error" variant={variant}>
          The task could not be saved ({variant}).
        </Alert>
      ))}
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" color="error" startIcon={<DeleteIcon />}>
          Delete
        </Button>
        <Button variant="outlined" color="error">
          Discard
        </Button>
        <Chip label="Overdue" color="error" />
        <Badge badgeContent={3} color="error">
          <MailIcon color="action" />
        </Badge>
      </Stack>
    </Stack>
  );
}
```

`color`のpropで`error`を選べるのは、Alert、AppBar、Badge、Button、ButtonGroup、Checkbox、Chip、CircularProgress、Fab、FormControl、FormLabel、Icon、IconButton、InputBase、LinearProgress、Radio、Slider、SvgIcon、Switch、TextField、ToggleButton、Typographyです。PaginationとTabsでは選べません。

## `palette.error.main`

基準になる色です。ほかの3つの色は、渡さなければこの色から計算されます。既定値は、ライトが`#d32f2f`（`red[700]`）、ダークが`#f44336`（`red[500]`）です。

上の表のエラーの状態の色のほかに、次のところに出ます。

- `variant="contained"`で`color="error"`のButton、`color="error"`のChip、Badge、Fabの地の色
- `severity="error"`のAlertのアイコン（`standard`と`outlined`）
- `variant="filled"`で`severity="error"`のAlertの地の色（ライトのとき）

## `palette.error.light`

`main`より明るい色です。既定値は、ライトが`#ef5350`（`red[400]`）、ダークが`#e57373`（`red[300]`）です。

v9.6.0で各色の`light`を読むのはAlertだけです。`severity="error"`のAlertでは、次の色が`light`から計算されます。

- `variant="outlined"`の枠の線は、`light`の色をそのまま使います
- `standard`と`outlined`の文字の色は、ライトでは`light`を60%暗くした色（`rgb(95, 33, 32)`）、ダークでは60%明るくした色（`rgb(244, 199, 199)`）です
- `standard`の地の色は、ライトでは`light`を90%明るくした色（`rgb(253, 237, 237)`）、ダークでは90%暗くした色（`rgb(22, 11, 11)`）です

## `palette.error.dark`

`main`より暗い色です。既定値は、ライトが`#c62828`（`red[800]`）、ダークが`#d32f2f`（`red[700]`）です。

次のところに出ます。

- `variant="contained"`で`color="error"`のButtonと、`color="error"`のFabに、ポインターを乗せたときの地
- ダークのときの、`variant="filled"`で`severity="error"`のAlertの地。ダークでは`main`ではなく`dark`が地になります

## `palette.error.contrastText`

`main`の上に置く文字の色です。既定値は、ライトとダークのどちらも`#fff`です。

`color="error"`のButton（`contained`）、Chip、Fab、Badgeの文字とアイコン、`variant="filled"`のAlertの文字が、この色です。

渡さなければ、`main`と白の文字のコントラスト比が`palette.contrastThreshold`（既定値は`3`）以上なら白、足りなければ`rgba(0, 0, 0, 0.87)`になります。ほかの色はダークで`main`が明るい段になり、文字が黒に変わりますが、`error`のダークの`main`（`#f44336`）は白との比が約3.7で、`3`を上回ります。そのため、`palette.error.contrastText`はダークでも白です。`contrastThreshold: 4.5`にしても、ライトの`#d32f2f`は白との比が約5.0なので白のままです。

## 変え方

`createTheme()`の`palette.error`に、`main`だけを渡すのが基本です。`light`は`main`を`palette.tonalOffset`（既定値は`0.2`）のぶん明るくした色、`dark`は`tonalOffset`の1.5倍のぶん暗くした色になります。入力欄の枠、ラベル、補足の文字、Alertの色が、まとめて変わります。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-etraog"><div class="MuiFormControl-root MuiTextField-root css-razfoi"><label class="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined MuiFormLabel-colorPrimary Mui-error MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-outlined css-y4p99w" data-shrink="false" for="_r_2_" id="_r_2_-label">Task title</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary Mui-error MuiInputBase-formControl css-1ei191j"><span aria-invalid="true" aria-describedby="_r_2_-helper-text" id="_r_2_" class="MuiInputBase-input MuiOutlinedInput-input css-11jpb82" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline css-5v2ak0"><legend class="css-81qg8w"><span>Task title</span></legend></fieldset></div><p class="MuiFormHelperText-root Mui-error MuiFormHelperText-sizeMedium MuiFormHelperText-contained css-33j1g1" id="_r_2_-helper-text">Enter a title.</p></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-colorError MuiAlert-standard css-1qnh567" role="alert" style="--Paper-shadow: none;"><div class="MuiAlert-icon css-131is6g"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1l6e05h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="MuiAlert-message css-127h8j3">The task could not be saved.</div></div><div class="MuiStack-root css-1eybjch"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorError css-irtz4g" role="button" style="text-align: center;">Delete</span><div class="MuiBox-root css-s7gy57">light: rgb(194, 81, 75) / dark: rgb(125, 26, 21)</div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-irtz4g{--variant-containedColor:#fff;--variant-containedBg:#b3261e;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-etraog{display:flex;flex-direction:column;padding:16px;border-radius:4px;background-color:#fff;max-width:520px}.css-etraog>:not(style):not(style){margin:0}.css-etraog>:not(style)~:not(style){margin-top:16px}.css-razfoi{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;max-width:280px}.css-y4p99w{color:rgba(0, 0, 0, 0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0, 20px) scale(1);transition:color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms,max-width 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;z-index:1;pointer-events:none;transform:translate(14px, 16px) scale(1);max-width:calc(100% - 24px)}.css-y4p99w.Mui-focused{color:#1976d2}.css-y4p99w.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-y4p99w.Mui-error{color:#b3261e}.css-1ei191j{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0, 0, 0, 0.87);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;position:relative;border-radius:4px}.css-1ei191j.Mui-disabled{color:rgba(0, 0, 0, 0.38);cursor:default}.css-1ei191j:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.87)}@media (hover: none){.css-1ei191j:hover .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.23)}}.css-1ei191j.Mui-focused .MuiOutlinedInput-notchedOutline{border-width:2px}.css-1ei191j.Mui-focused .MuiOutlinedInput-notchedOutline{border-color:#1976d2}.css-1ei191j.Mui-error .MuiOutlinedInput-notchedOutline{border-color:#b3261e}.css-1ei191j.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0, 0, 0, 0.26)}.css-11jpb82{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.css-11jpb82::-webkit-input-placeholder{color:currentColor;opacity:0.42;transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-11jpb82:focus{outline:0}.css-11jpb82:invalid{box-shadow:none}.css-11jpb82::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-11jpb82::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-11jpb82:focus::-webkit-input-placeholder{opacity:0.42}.css-11jpb82.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0, 0, 0, 0.38)}.css-11jpb82:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-11jpb82:-webkit-autofill{border-radius:inherit}.css-5v2ak0{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;pointer-events:none;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0, 0, 0, 0.23)}.css-81qg8w{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;transition:max-width 50ms cubic-bezier(0.0, 0, 0.2, 1) 0ms;white-space:nowrap}.css-81qg8w>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.css-33j1g1{color:rgba(0, 0, 0, 0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.css-33j1g1.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-33j1g1.Mui-error{color:#b3261e}.css-1qnh567{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:rgb(77, 32, 30);background-color:rgb(248, 237, 237)}.css-1qnh567 .MuiAlert-icon{color:#b3261e}.css-131is6g{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.css-1l6e05h{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit}.css-127h8j3{padding:8px 0;min-width:0;overflow:auto}.css-1eybjch{display:flex;flex-direction:row;gap:16px;flex-wrap:wrap}.css-irtz4g.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-irtz4g{color-adjust:exact}}.css-irtz4g:hover{text-decoration:none}.css-irtz4g.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-irtz4g:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-irtz4g:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-irtz4g:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-irtz4g.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-irtz4g.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-irtz4g:hover{--variant-containedBg:rgb(125, 26, 21);--variant-textBg:rgba(179, 38, 30, 0.04);--variant-outlinedBorder:#b3261e;--variant-outlinedBg:rgba(179, 38, 30, 0.04)}}.css-s7gy57{align-self:center;font-size:14px;color:rgba(0, 0, 0, 0.6)}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx:CustomError.tsx
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// mainだけを渡す。入力欄の枠と補足の文字、Alertの色がまとめて変わる
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});

export default function CustomError() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', maxWidth: 520 }}>
        <TextField error label="Task title" defaultValue="" helperText="Enter a title." sx={{ maxWidth: 280 }} />
        <Alert severity="error">The task could not be saved.</Alert>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" color="error">
            Delete
          </Button>
          <Box sx={{ alignSelf: 'center', fontSize: 14, color: 'text.secondary' }}>
            light: {theme.palette.error.light} / dark: {theme.palette.error.dark}
          </Box>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```

```ts
const theme = createTheme({
  palette: {
    error: { main: '#b3261e' },
  },
});
```

この例では、`light`が`rgb(194, 81, 75)`、`dark`が`rgb(125, 26, 21)`、`contrastText`が`#fff`になります。

色のオブジェクトを渡すと、`main`に`500`、`light`に`300`、`dark`に`700`の段が使われます。`red`を渡すと`main`は`#f44336`になり、既定のライトの`#d32f2f`（`red[700]`）より明るくなります。

```ts
import { red } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    error: red, // mainはred[500]
  },
});
```

ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { error: { main: '#b3261e' } } },
    dark: { palette: { error: { main: '#f2b8b5' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、色ごとに、赤・緑・青の数値を空白で区切った文字が作られます。半透明の色を、CSSの中で作るために使います。

### `palette.error.mainChannel`

`main`の赤・緑・青の値です。既定値は、ライトが`211 47 47`です。`rgba(var(--mui-palette-error-mainChannel) / 0.08)`のように書くと、エラーの行に敷く薄い地の色になります。

### `palette.error.lightChannel`

`light`の赤・緑・青の値です。既定値は、ライトが`239 83 80`です。

### `palette.error.darkChannel`

`dark`の赤・緑・青の値です。既定値は、ライトが`198 40 40`です。

### `palette.error.contrastTextChannel`

`contrastText`の赤・緑・青の値です。既定値は、ライトが`255 255 255`です。

## 型

`palette.error`の型は`PaletteColor`です。`createTheme()`に渡すときの型は`PaletteColorOptions`で、`main`を持つオブジェクトか、色のオブジェクトを受け取ります。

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
