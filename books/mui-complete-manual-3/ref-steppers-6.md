---
title: "部品：Stepper・Speed Dial（6/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Speed Dial](https://mui.com/material-ui/react-speed-dial/)
- [MobileStepper API](https://mui.com/material-ui/api/mobile-stepper/)
- [SpeedDial API](https://mui.com/material-ui/api/speed-dial/)
- [SpeedDialAction API](https://mui.com/material-ui/api/speed-dial-action/)
- [SpeedDialIcon API](https://mui.com/material-ui/api/speed-dial-icon/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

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

Speed Dialは、既定で[Zoom](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-3#zoom)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。時間の長さは`transitionDuration`で決めます。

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

- [Stepper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-steppers#%E3%82%B9%E3%83%86%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88stepper%EF%BC%89)

### インポート（Import）
```jsx
import MobileStepper from '@mui/material/MobileStepper';
// or
import { MobileStepper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Paper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-cards-3#paper-api)コンポーネントのpropsも使えます。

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
上には明記していませんが、MobileStepperでも[Paper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-cards-3#paper-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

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

- [Speed Dial](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-steppers-4#%E3%82%B9%E3%83%94%E3%83%BC%E3%83%89%E3%83%80%E3%82%A4%E3%83%A4%E3%83%AB%EF%BC%88speed-dial%EF%BC%89)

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
| transition |  | Zoom | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-4#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88transition-slots%EF%BC%89)、このコンポーネントの要件を確かめてください。 |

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

- [Speed Dial](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-steppers-4#%E3%82%B9%E3%83%94%E3%83%BC%E3%83%89%E3%83%80%E3%82%A4%E3%83%A4%E3%83%AB%EF%BC%88speed-dial%EF%BC%89)

### インポート（Import）
```jsx
import SpeedDialAction from '@mui/material/SpeedDialAction';
// or
import { SpeedDialAction } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Tooltip](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-typography-3#tooltip-api)コンポーネントのpropsも使えます。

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
上には明記していませんが、SpeedDialActionでも[Tooltip](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-typography-3#tooltip-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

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

- [Speed Dial](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-steppers-4#%E3%82%B9%E3%83%94%E3%83%BC%E3%83%89%E3%83%80%E3%82%A4%E3%83%A4%E3%83%AB%EF%BC%88speed-dial%EF%BC%89)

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
