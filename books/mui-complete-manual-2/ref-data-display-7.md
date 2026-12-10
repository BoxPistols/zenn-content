---
title: "部品：Avatar・Badge・Chip・Divider（7/9）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので9章に分けています（これは7章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Chip](https://mui.com/material-ui/react-chip/)
- [Divider](https://mui.com/material-ui/react-divider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ColorChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#color-chip)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1odd5t6"><div class="MuiStack-root css-1rs5ghr"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorPrimary css-7kn0bj"><span class="MuiChip-label css-14vsv3w">primary</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorSuccess css-1tb4xi6"><span class="MuiChip-label css-14vsv3w">success</span></div></div><div class="MuiStack-root css-1rs5ghr"><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorPrimary css-1nk4308"><span class="MuiChip-label css-qbwvub">primary</span></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeMedium MuiChip-colorSuccess css-7nzo44"><span class="MuiChip-label css-qbwvub">success</span></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-primary-contrastTextChannel:255 255 255;--mui-palette-success-main:#2e7d32;--mui-palette-success-contrastText:#fff;--mui-palette-success-mainChannel:46 125 50;--mui-palette-success-contrastTextChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-primary-contrastTextChannel:0 0 0;--mui-palette-success-main:#66bb6a;--mui-palette-success-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-success-mainChannel:102 187 106;--mui-palette-success-contrastTextChannel:0 0 0;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700, #616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1odd5t6{display:flex;flex-direction:column;align-items:center}.css-1odd5t6>:not(style):not(style){margin:0}.css-1odd5t6>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1rs5ghr{display:flex;flex-direction:row}.css-1rs5ghr>:not(style):not(style){margin:0}.css-1rs5ghr>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-7kn0bj{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.css-7kn0bj.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-7kn0bj .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-7kn0bj .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-7kn0bj .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-7kn0bj .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-7kn0bj .MuiChip-avatar{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-dark)}.css-7kn0bj .MuiChip-deleteIcon{color:rgba(var(--mui-palette-primary-contrastTextChannel) / 0.7)}.css-7kn0bj .MuiChip-deleteIcon:hover,.css-7kn0bj .MuiChip-deleteIcon:active{color:var(--mui-palette-primary-contrastText)}.css-7kn0bj .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-7kn0bj .MuiChip-icon{color:inherit}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-1tb4xi6{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText)}.css-1tb4xi6.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1tb4xi6 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1tb4xi6 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1tb4xi6 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1tb4xi6 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1tb4xi6 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-success-contrastTextChannel) / 0.7)}.css-1tb4xi6 .MuiChip-deleteIcon:hover,.css-1tb4xi6 .MuiChip-deleteIcon:active{color:var(--mui-palette-success-contrastText)}.css-1tb4xi6 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-1tb4xi6 .MuiChip-icon{color:inherit}.css-1nk4308{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);color:var(--mui-palette-primary-main);border:1px solid rgba(var(--mui-palette-primary-mainChannel) / 0.7)}.css-1nk4308.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1nk4308 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1nk4308 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1nk4308 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1nk4308 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1nk4308 .MuiChip-avatar{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-dark)}.css-1nk4308 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-primary-contrastTextChannel) / 0.7)}.css-1nk4308 .MuiChip-deleteIcon:hover,.css-1nk4308 .MuiChip-deleteIcon:active{color:var(--mui-palette-primary-contrastText)}.css-1nk4308 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-1nk4308 .MuiChip-icon{color:inherit}.css-1nk4308.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-1nk4308.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1nk4308 .MuiChip-avatar{margin-left:4px}.css-1nk4308 .MuiChip-icon{margin-left:4px}.css-1nk4308 .MuiChip-deleteIcon{margin-right:5px}.css-1nk4308.MuiChip-clickable:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-1nk4308.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-focusOpacity)))}.css-1nk4308 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-primary-mainChannel) / 0.7)}.css-1nk4308 .MuiChip-deleteIcon:hover,.css-1nk4308 .MuiChip-deleteIcon:active{color:var(--mui-palette-primary-main)}.css-qbwvub{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px}.css-7nzo44{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-success-main);color:var(--mui-palette-success-contrastText);background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder);color:var(--mui-palette-success-main);border:1px solid rgba(var(--mui-palette-success-mainChannel) / 0.7)}.css-7nzo44.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-7nzo44 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-7nzo44 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-7nzo44 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-7nzo44 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-7nzo44 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-success-contrastTextChannel) / 0.7)}.css-7nzo44 .MuiChip-deleteIcon:hover,.css-7nzo44 .MuiChip-deleteIcon:active{color:var(--mui-palette-success-contrastText)}.css-7nzo44 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-7nzo44 .MuiChip-icon{color:inherit}.css-7nzo44.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-7nzo44.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-7nzo44 .MuiChip-avatar{margin-left:4px}.css-7nzo44 .MuiChip-icon{margin-left:4px}.css-7nzo44 .MuiChip-deleteIcon{margin-right:5px}.css-7nzo44.MuiChip-clickable:hover{background-color:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-7nzo44.Mui-focusVisible{background-color:rgba(var(--mui-palette-success-mainChannel) / calc(var(--mui-palette-action-focusOpacity)))}.css-7nzo44 .MuiChip-deleteIcon{color:rgba(var(--mui-palette-success-mainChannel) / 0.7)}.css-7nzo44 .MuiChip-deleteIcon:hover,.css-7nzo44 .MuiChip-deleteIcon:active{color:var(--mui-palette-success-main)}</style>
```

```tsx
<Stack direction="row" spacing={1}>
  <Chip label="primary" color="primary" />
  <Chip label="success" color="success" />
</Stack>
<Stack direction="row" spacing={1}>
  <Chip label="primary" color="primary" variant="outlined" />
  <Chip label="success" color="success" variant="outlined" />
</Stack>
```

:::details ColorChips.tsx（コードの全体、17行）
```tsx:ColorChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ColorChips() {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center' }}>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" />
        <Chip label="success" color="success" />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" variant="outlined" />
        <Chip label="success" color="success" variant="outlined" />
      </Stack>
    </Stack>
  );
}
```
:::

## チップの大きさ（Sizes chip）

`size` propを使うと、小さいChipを指定できます。

デモ「SizesChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#sizes-chip)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1rs5ghr"><div class="MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorDefault css-1c4so1n"><span class="MuiChip-label css-b9zgoq">Small</span></div><div class="MuiChip-root MuiChip-outlined MuiChip-sizeSmall MuiChip-colorDefault css-p2lk9e"><span class="MuiChip-label css-oruufx">Small</span></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-400, #bdbdbd);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-Chip-defaultBorder:var(--mui-palette-grey-700, #616161);--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1rs5ghr{display:flex;flex-direction:row}.css-1rs5ghr>:not(style):not(style){margin:0}.css-1rs5ghr>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-1c4so1n{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.css-1c4so1n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1c4so1n .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1c4so1n .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1c4so1n .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1c4so1n .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1c4so1n .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-1c4so1n .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-1c4so1n .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-1c4so1n .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-b9zgoq{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.css-p2lk9e{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px;background-color:transparent;border:1px solid var(--mui-palette-Chip-defaultBorder)}.css-p2lk9e.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-p2lk9e .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-p2lk9e .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-p2lk9e .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-p2lk9e .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-p2lk9e .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-p2lk9e .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-p2lk9e .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-p2lk9e .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-p2lk9e.MuiChip-clickable:hover{background-color:var(--mui-palette-action-hover)}.css-p2lk9e.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-p2lk9e .MuiChip-avatar{margin-left:4px}.css-p2lk9e .MuiChip-icon{margin-left:4px}.css-p2lk9e .MuiChip-deleteIcon{margin-right:5px}.css-p2lk9e .MuiChip-avatar{margin-left:2px}.css-p2lk9e .MuiChip-icon{margin-left:2px}.css-p2lk9e .MuiChip-deleteIcon{margin-right:3px}.css-oruufx{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}</style>
```

```tsx
<Chip label="Small" size="small" />
<Chip label="Small" size="small" variant="outlined" />
```

:::details SizesChips.tsx（コードの全体、11行）
```tsx:SizesChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function SizesChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Small" size="small" />
      <Chip label="Small" size="small" variant="outlined" />
    </Stack>
  );
}
```
:::

## 複数行のチップ（Multiline chip）

既定では、Chipはラベルを1行だけで表示します。複数行の内容に対応させるには、`sx` propを使って、Chipコンポーネントに`height:auto`を、`label`のスタイルに`whiteSpace: normal`を足します。

デモ「MultilineChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#multiline-chip)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-v7v99c"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-1p2tq8j"><span class="MuiChip-label css-14vsv3w">This is a chip that has multiple lines.</span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-v7v99c{width:100px}.css-1p2tq8j{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:auto}.css-1p2tq8j.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1p2tq8j .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1p2tq8j .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1p2tq8j .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1p2tq8j .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1p2tq8j .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-1p2tq8j .MuiChip-label{display:block;white-space:normal}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}</style>
```

```tsx
<Chip
  sx={{
    height: 'auto',
    '& .MuiChip-label': {
      display: 'block',
      whiteSpace: 'normal',
    },
  }}
  label="This is a chip that has multiple lines."
/>
```

:::details MultilineChips.tsx（コードの全体、19行）
```tsx:MultilineChips.tsx
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';

export default function MultilineChips() {
  return (
    <Box sx={{ width: 100 }}>
      <Chip
        sx={{
          height: 'auto',
          '& .MuiChip-label': {
            display: 'block',
            whiteSpace: 'normal',
          },
        }}
        label="This is a chip that has multiple lines."
      />
    </Box>
  );
}
```
:::

## チップの配列（Chip array）

値の配列から複数のチップをレンダーする例です。チップを削除すると、配列からも取り除かれます。なお、`onClick` propを定義していないため、`Chip`はフォーカスできますが、クリックやタッチをしても浮き上がる表示にはなりません。

デモ「ChipsArray」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#chip-array)）

```html-embed
<div class="mui-demo"><ul class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1lq1r6v" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><li class="css-hm7jqz"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable css-ih7omk" tabindex="0" role="button"><span class="MuiChip-label css-14vsv3w">Angular</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li><li class="css-hm7jqz"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable css-ih7omk" tabindex="0" role="button"><span class="MuiChip-label css-14vsv3w">jQuery</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li><li class="css-hm7jqz"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable css-ih7omk" tabindex="0" role="button"><span class="MuiChip-label css-14vsv3w">Polymer</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li><li class="css-hm7jqz"><div class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-zfan74"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-icon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5m-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11m3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5"></path></svg><span class="MuiChip-label css-14vsv3w">React</span></div></li><li class="css-hm7jqz"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable css-ih7omk" tabindex="0" role="button"><span class="MuiChip-label css-14vsv3w">Vue.js</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg></div></li></ul></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1lq1r6v{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;justify-content:center;flex-wrap:wrap;list-style:none;padding:calc(0.5 * var(--mui-spacing));margin:0}.css-hm7jqz{margin:calc(0.5 * var(--mui-spacing))}.css-ih7omk{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-ih7omk.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-ih7omk{color-adjust:exact}}.css-ih7omk.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-ih7omk .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-ih7omk .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-ih7omk .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-ih7omk .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-ih7omk .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-ih7omk.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-zfan74{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.css-zfan74.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-zfan74 .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-zfan74 .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-zfan74 .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-zfan74 .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-zfan74 .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}</style>
```

:::details ChipsArray.tsx（コード、60行）
```tsx:ChipsArray.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import TagFacesIcon from '@mui/icons-material/TagFaces';

interface ChipData {
  key: number;
  label: string;
}

const ListItem = styled('li')(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export default function ChipsArray() {
  const [chipData, setChipData] = React.useState<readonly ChipData[]>([
    { key: 0, label: 'Angular' },
    { key: 1, label: 'jQuery' },
    { key: 2, label: 'Polymer' },
    { key: 3, label: 'React' },
    { key: 4, label: 'Vue.js' },
  ]);

  const handleDelete = (chipToDelete: ChipData) => () => {
    setChipData((chips) => chips.filter((chip) => chip.key !== chipToDelete.key));
  };

  return (
    <Paper
      sx={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        listStyle: 'none',
        p: 0.5,
        m: 0,
      }}
      component="ul"
    >
      {chipData.map((data) => {
        let icon;

        if (data.label === 'React') {
          icon = <TagFacesIcon />;
        }

        return (
          <ListItem key={data.key}>
            <Chip
              icon={icon}
              label={data.label}
              onDelete={data.label === 'React' ? undefined : handleDelete(data)}
            />
          </ListItem>
        );
      })}
    </Paper>
  );
}
```
:::

## チップを試す場所（Chip playground）

デモ「ChipsPlayground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#chip-playground)）

コードは291行あるので載せていません。[ChipsPlayground.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/chips/ChipsPlayground.jsx)

## アクセシビリティ（Accessibility）

Chipが削除できるかクリックできる場合、Chipはタブ順の中のボタンになります。Chipにフォーカスがあるとき（たとえばTabキーで移ったとき）、`Backspace`か`Delete`を離す（`keyup`イベント）と`onDelete`ハンドラーが呼ばれ、`Escape`を離すとChipからフォーカスが外れます。

# 区切り線（Divider）

Dividerコンポーネントは、要素をまとめて見た目の階層を補強するための、細く目立たない線を表示します。

:::message
【この本の注釈】このページの要点
- Dividerは、既定では濃い灰色の`<hr>`としてレンダーされます
- バリアントは`fullWidth`（既定）・`inset`・`middle`の3つです
- 縦の区切り線は`orientation="vertical"`で作り、flexのコンテナーの中では`flexItem`を付けます
- 飾りとして使うときは`aria-hidden="true"`を付け、スクリーンリーダーに読ませないようにします
:::

## はじめに（Introduction）

Material UIのDividerコンポーネントは、既定では濃い灰色の`<hr>`としてレンダーされます。スタイルを手早く調整するための便利なpropsをいくつか持っています。
