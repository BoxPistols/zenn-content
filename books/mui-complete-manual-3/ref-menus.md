---
title: "部品：Menu・Menubar（1/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Menu](https://mui.com/material-ui/react-menu/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# メニュー（Menu）

メニューは、一時的に表示される面の上に選択肢の一覧を表示します。

メニューは、一時的に表示される面の上に選択肢の一覧を表示します。利用者がボタンなどの操作の部品を操作したときに現れます。

:::message
【この本の注釈】このページの要点
- メニューは`Menu`と`MenuItem`で作り、必要なら`MenuList`で独自に組み立てます
- `Menu`は内部で`Popover`を使うので、位置はPopoverと同じpropsで決めます
- `MenuItem`の`selected`で選択中の項目を示し、`role`を`menuitemcheckbox`や`menuitemradio`にするとチェックの状態が`aria-checked`で伝わります
- `dense`で余白と文字を小さくでき、トランジションは`slots.transition`と`slotProps.transition`で変えます
:::

## はじめに（Introduction）

メニューは、関連する複数のコンポーネントを組み合わせて実装します。

- Menu：メニューの入れ物と面です。
- Menu Item：利用者がメニューから選ぶ選択肢です。
- Menu List（省略可）：Menu Itemを入れる、組み立てて使える別の入れ物です。詳しくは[Menu Listを使った組み立て](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-menus-2#menu-list%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%9F%E7%B5%84%E3%81%BF%E7%AB%8B%E3%81%A6%EF%BC%88composition-with-menu-list%EF%BC%89)を参照してください。

## 基本のメニュー（Basic menu）

基本のメニューは、既定ではアンカー要素の上に重なって開きます（この設定はpropsで[変えられます](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-menus-2#%E4%BD%8D%E7%BD%AE%E3%82%92%E6%B1%BA%E3%82%81%E3%81%9F%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%EF%BC%88positioned-menu%EF%BC%89)）。画面の端に近いときは、すべてのメニューの項目が完全に見えるように、基本のメニューは縦の位置を合わせ直します。

下のデモのように、選択肢を選ぶとすぐに確定してメニューが閉じるように、コンポーネントを設定してください。

デモ「BasicMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menu/#basic-menu)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" id="_r_1_-button" aria-haspopup="true" aria-expanded="false" role="button" style="text-align: center;">Dashboard</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx:BasicMenu.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

export default function BasicMenu() {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        id={buttonId}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={handleClick}
      >
        Dashboard
      </Button>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': buttonId,
          },
        }}
      >
        <MenuItem onClick={handleClose}>Profile</MenuItem>
        <MenuItem onClick={handleClose}>My account</MenuItem>
        <MenuItem onClick={handleClose}>Logout</MenuItem>
      </Menu>
    </div>
  );
}
```

## アイコンのあるメニュー（Icon menu）

デスクトップのビューポートでは、メニューにより広い場所を与えるために余白が大きくなります。

デモ「IconMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menu/#icon-menu)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1sn4pu0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><ul class="MuiList-root MuiList-padding css-1wduhak" role="menu" tabindex="-1"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-nuh4ol" tabindex="0" role="menuitem"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2m0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2m6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5M19 3l-6 6 2 2 7-7V3z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Cut</span></div><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">⌘X</p></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-nuh4ol" tabindex="-1" role="menuitem"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Copy</span></div><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">⌘C</p></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-nuh4ol" tabindex="-1" role="menuitem"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 2h-4.18C14.4.84 13.3 0 12 0S9.6.84 9.18 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1m7 18H5V4h2v3h10V4h2z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Paste</span></div><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">⌘V</p></li><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-nuh4ol" tabindex="-1" role="menuitem"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Web Clipboard</span></div></li></ul></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1sn4pu0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:320px;max-width:100%}.css-1wduhak{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.css-nuh4ol{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px}.css-nuh4ol.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-nuh4ol{color-adjust:exact}}.css-nuh4ol:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-nuh4ol:hover{background-color:transparent}}.css-nuh4ol.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-nuh4ol.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-nuh4ol.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-nuh4ol.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-nuh4ol.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-nuh4ol.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-nuh4ol+.MuiDivider-root{margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing)}.css-nuh4ol+.MuiDivider-inset{margin-left:52px}.css-nuh4ol .MuiListItemText-root{margin-top:0;margin-bottom:0}.css-nuh4ol .MuiListItemText-inset{padding-left:36px}.css-nuh4ol .MuiListItemIcon-root{min-width:36px}@media (min-width:600px){.css-nuh4ol{min-height:auto}}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1hcpxnh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}</style>
```

:::details IconMenu.tsx（コード、54行）
```tsx:IconMenu.tsx
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import ContentCut from '@mui/icons-material/ContentCut';
import ContentCopy from '@mui/icons-material/ContentCopy';
import ContentPaste from '@mui/icons-material/ContentPaste';
import Cloud from '@mui/icons-material/Cloud';

export default function IconMenu() {
  return (
    <Paper sx={{ width: 320, maxWidth: '100%' }}>
      <MenuList>
        <MenuItem>
          <ListItemIcon>
            <ContentCut fontSize="small" />
          </ListItemIcon>
          <ListItemText>Cut</ListItemText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            ⌘X
          </Typography>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <ContentCopy fontSize="small" />
          </ListItemIcon>
          <ListItemText>Copy</ListItemText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            ⌘C
          </Typography>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <ContentPaste fontSize="small" />
          </ListItemIcon>
          <ListItemText>Paste</ListItemText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            ⌘V
          </Typography>
        </MenuItem>
        <Divider />
        <MenuItem>
          <ListItemIcon>
            <Cloud fontSize="small" />
          </ListItemIcon>
          <ListItemText>Web Clipboard</ListItemText>
        </MenuItem>
      </MenuList>
    </Paper>
  );
}
```
:::

## 詰めたメニュー（Dense menu）

項目が多く文字の長いメニューでは、`dense` propを使って余白と文字の大きさを小さくできます。

デモ「DenseMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menu/#dense-menu)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-12tj155" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><ul class="MuiList-root MuiList-padding MuiList-dense css-1wduhak" role="menu" tabindex="-1"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="0" role="menuitem"><div class="MuiListItemText-root MuiListItemText-inset MuiListItemText-dense css-y0t2qp"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Single</span></div></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="menuitem"><div class="MuiListItemText-root MuiListItemText-inset MuiListItemText-dense css-y0t2qp"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">1.15</span></div></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="menuitem"><div class="MuiListItemText-root MuiListItemText-inset MuiListItemText-dense css-y0t2qp"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Double</span></div></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="menuitem"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></div>Custom: 1.2</li><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="menuitem"><div class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Add space before paragraph</span></div></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="menuitem"><div class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Add space after paragraph</span></div></li><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-d2tb9d" tabindex="-1" role="menuitem"><div class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Custom spacing…</span></div></li></ul></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-12tj155{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:320px}.css-1wduhak{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.css-d2tb9d{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-d2tb9d.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-d2tb9d{color-adjust:exact}}.css-d2tb9d:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-d2tb9d:hover{background-color:transparent}}.css-d2tb9d.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-d2tb9d.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-d2tb9d.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-d2tb9d.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-d2tb9d.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-d2tb9d.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-d2tb9d+.MuiDivider-root{margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing)}.css-d2tb9d+.MuiDivider-inset{margin-left:52px}.css-d2tb9d .MuiListItemText-root{margin-top:0;margin-bottom:0}.css-d2tb9d .MuiListItemText-inset{padding-left:36px}.css-d2tb9d .MuiListItemIcon-root{min-width:36px}.css-d2tb9d .MuiListItemIcon-root svg{font-size:1.25rem}.css-y0t2qp{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;padding-left:56px}.MuiTypography-root:where(.css-y0t2qp .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-y0t2qp .MuiListItemText-secondary){display:block}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}</style>
```

```tsx:DenseMenu.tsx
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Check from '@mui/icons-material/Check';

export default function DenseMenu() {
  return (
    <Paper sx={{ width: 320 }}>
      <MenuList dense>
        <MenuItem>
          <ListItemText inset>Single</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemText inset>1.15</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemText inset>Double</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Check />
          </ListItemIcon>
          Custom: 1.2
        </MenuItem>
        <Divider />
        <MenuItem>
          <ListItemText>Add space before paragraph</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemText>Add space after paragraph</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem>
          <ListItemText>Custom spacing…</ListItemText>
        </MenuItem>
      </MenuList>
    </Paper>
  );
}
```

## 選択のメニュー（Selected menu）

項目の選択に使う場合、単純なメニューは開いたときに、選択されているメニューの項目に最初のフォーカスを置きます。いま選択されているメニューの項目は、`MenuItem`にある`selected` propで設定します。最初のフォーカスに影響を与えずに選択されたメニューの項目を使うには、`variant` propを"menu"にします。

デモ「SimpleListMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menu/#selected-menu)）

```html-embed
<div class="mui-demo"><div><nav class="MuiList-root MuiList-padding css-ujqn0p" aria-label="Device settings"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-1didq8p" tabindex="0" role="button" id="lock-button" aria-haspopup="listbox" aria-controls="lock-menu" aria-label="when device is locked" aria-expanded="false"><div class="MuiListItemText-root MuiListItemText-multiline css-zaykrd"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">When device is locked</span><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-secondary css-1jsdsn8">Show all notification content</p></div></div></nav></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ujqn0p{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;background-color:var(--mui-palette-background-paper)}.css-1didq8p{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px}.css-1didq8p.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1didq8p{color-adjust:exact}}.css-1didq8p:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1didq8p:hover{background-color:transparent}}.css-1didq8p.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1didq8p.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1didq8p.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1didq8p.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-1didq8p.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1didq8p.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-zaykrd{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.MuiTypography-root:where(.css-zaykrd .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-zaykrd .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1jsdsn8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}</style>
```

:::details SimpleListMenu.tsx（コード、81行）
```tsx:SimpleListMenu.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';

const options = [
  'Show some love to MUI',
  'Show all notification content',
  'Hide sensitive notification content',
  'Hide all notification content',
];

export default function SimpleListMenu() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const open = Boolean(anchorEl);
  const handleClickListItem = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLElement>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <List
        component="nav"
        aria-label="Device settings"
        sx={{ bgcolor: 'background.paper' }}
      >
        <ListItemButton
          id="lock-button"
          aria-haspopup="listbox"
          aria-controls="lock-menu"
          aria-label="when device is locked"
          aria-expanded={open}
          onClick={handleClickListItem}
        >
          <ListItemText
            primary="When device is locked"
            secondary={options[selectedIndex]}
          />
        </ListItemButton>
      </List>
      <Menu
        id="lock-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'lock-button',
            role: 'listbox',
          },
        }}
      >
        {options.map((option, index) => (
          <MenuItem
            key={option}
            disabled={index === 0}
            selected={index === selectedIndex}
            onClick={(event) => handleMenuItemClick(event, index)}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
```
:::

:::message
【この本の注釈】補足：`Menu`の`variant`に渡せるのは`'menu'`と`'selectedMenu'`で、既定値は`'selectedMenu'`です。`'selectedMenu'`のときに、選択されている項目に最初のフォーカスが置かれます（根拠：MUI v9.6.0のMenuの型）。
:::

## チェックボックスとラジオのメニューの項目（Checkbox and radio menu items）

切り替えられる選択肢のメニューを作るには、各項目の`role`を設定します。それぞれ別々に切り替えるなら`menuitemcheckbox`、グループの中から1つを選ぶなら`menuitemradio`にします。これらのroleでは、`selected` propが`aria-checked`の値を決めるので、支援技術がチェックの状態を読み上げます。

デモ「CheckboxMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-menu/#checkbox-and-radio-menu-items)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1sn4pu0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><ul class="MuiList-root MuiList-padding css-1wduhak" role="menu" tabindex="-1"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters Mui-selected css-nuh4ol" tabindex="0" role="menuitemcheckbox" aria-checked="true"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Show toolbar</span></div></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-nuh4ol" tabindex="-1" role="menuitemcheckbox" aria-checked="false"><div class="MuiListItemIcon-root css-1wlec26"></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Show sidebar</span></div></li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-nuh4ol" tabindex="-1" role="menuitemcheckbox" aria-checked="false"><div class="MuiListItemIcon-root css-1wlec26"></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Show status bar</span></div></li></ul></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1sn4pu0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:320px;max-width:100%}.css-1wduhak{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.css-nuh4ol{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px}.css-nuh4ol.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-nuh4ol{color-adjust:exact}}.css-nuh4ol:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-nuh4ol:hover{background-color:transparent}}.css-nuh4ol.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-nuh4ol.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-nuh4ol.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-nuh4ol.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-nuh4ol.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-nuh4ol.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-nuh4ol+.MuiDivider-root{margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing)}.css-nuh4ol+.MuiDivider-inset{margin-left:52px}.css-nuh4ol .MuiListItemText-root{margin-top:0;margin-bottom:0}.css-nuh4ol .MuiListItemText-inset{padding-left:36px}.css-nuh4ol .MuiListItemIcon-root{min-width:36px}@media (min-width:600px){.css-nuh4ol{min-height:auto}}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}</style>
```

```tsx:CheckboxMenu.tsx
import * as React from 'react';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Check from '@mui/icons-material/Check';

const options = ['Show toolbar', 'Show sidebar', 'Show status bar'];

export default function CheckboxMenu() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    'Show toolbar': true,
  });

  const handleToggle = (option: string) => () => {
    setChecked((prev) => ({ ...prev, [option]: !prev[option] }));
  };

  return (
    <Paper sx={{ width: 320, maxWidth: '100%' }}>
      <MenuList>
        {options.map((option) => (
          <MenuItem
            key={option}
            role="menuitemcheckbox"
            selected={Boolean(checked[option])}
            onClick={handleToggle(option)}
          >
            <ListItemIcon>
              {checked[option] ? <Check fontSize="small" /> : null}
            </ListItemIcon>
            <ListItemText>{option}</ListItemText>
          </MenuItem>
        ))}
      </MenuList>
    </Paper>
  );
}
```

グループの中から1つを選ぶ場合は、`menuitemradio`を使います。
