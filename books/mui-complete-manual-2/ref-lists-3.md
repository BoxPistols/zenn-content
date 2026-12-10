---
title: "部品：List・Transfer List（3/6）リストの操作の部品（List Controls）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので6章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Lists](https://mui.com/material-ui/react-list/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## リストの操作の部品（List Controls）

### チェックボックス（Checkbox）

チェックボックスは、主な操作にも補助の操作にもできます。

主な操作にする場合は、`ListItemButton`が`role="checkbox"`と`aria-checked`を使ってチェックボックスとして働きます。`CheckBox`と`CheckBoxOutlineBlank`のアイコンが、チェックの状態を表示します。行をクリックするか、行にフォーカスがある状態で`Space`を押すと、状態が切り替わります。コメントのボタンは補助の操作で、別の操作の対象です。

デモ「CheckboxList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#checkbox)）

```html-embed
<div class="mui-demo"><ul class="MuiList-root MuiList-padding css-1agvm97"><li class="MuiListItem-root MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="checkbox" aria-checked="true" aria-labelledby="checkbox-list-label-0"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-19ss2ij" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2m-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z"></path></svg></div><div id="checkbox-list-label-0" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 1</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-edgeEnd MuiIconButton-sizeMedium css-79il6x" aria-label="see comments for Line item 1" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="MuiListItem-root MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="checkbox" aria-checked="false" aria-labelledby="checkbox-list-label-1"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-l4fm35" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="checkbox-list-label-1" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 2</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-edgeEnd MuiIconButton-sizeMedium css-79il6x" aria-label="see comments for Line item 2" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="MuiListItem-root MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="checkbox" aria-checked="false" aria-labelledby="checkbox-list-label-2"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-l4fm35" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="checkbox-list-label-2" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 3</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-edgeEnd MuiIconButton-sizeMedium css-79il6x" aria-label="see comments for Line item 3" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li><li class="MuiListItem-root MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="checkbox" aria-checked="false" aria-labelledby="checkbox-list-label-3"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-l4fm35" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="checkbox-list-label-3" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 4</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-edgeEnd MuiIconButton-sizeMedium css-79il6x" aria-label="see comments for Line item 4" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4zM18 14H6v-2h12zm0-3H6V9h12zm0-3H6V6h12z"></path></svg></span></div></li></ul></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activeChannel:255 255 255;color-scheme:dark}.css-79il6x{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px -12px 0px 0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1agvm97{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.css-hpkoxu{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.css-hpkoxu>.MuiListItemButton-root{padding-right:48px}.css-16alnm5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px;padding-top:4px;padding-bottom:4px}.css-16alnm5.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-16alnm5{color-adjust:exact}}.css-16alnm5:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-16alnm5:hover{background-color:transparent}}.css-16alnm5.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-16alnm5.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-16alnm5.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-16alnm5.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-16alnm5.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-16alnm5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-19ss2ij{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-primary-main);padding:9px;margin-left:-12px;box-sizing:content-box}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-wl2fgb{position:absolute;right:16px;top:50%;transform:translateY(-50%)}.css-79il6x.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-79il6x{color-adjust:exact}}.css-79il6x:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-79il6x:hover{background-color:transparent}}.css-79il6x.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-79il6x.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-l4fm35{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-text-secondary);padding:9px;margin-left:-12px;box-sizing:content-box}</style>
```

:::details CheckboxList.tsx（コード、70行）
```tsx:CheckboxList.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CommentIcon from '@mui/icons-material/Comment';

export default function CheckboxList() {
  const [checked, setChecked] = React.useState([0]);

  const handleToggle = (value: number) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {[0, 1, 2, 3].map((value) => {
        const labelId = `checkbox-list-label-${value}`;
        const labelValue = `Line item ${value + 1}`;
        const isChecked = checked.includes(value);
        const SelectionIcon = isChecked ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

        return (
          <ListItem
            key={value}
            secondaryAction={
              <IconButton edge="end" aria-label={`see comments for ${labelValue}`}>
                <CommentIcon />
              </IconButton>
            }
            disablePadding
          >
            <ListItemButton
              role="checkbox"
              aria-checked={isChecked}
              aria-labelledby={labelId}
              onClick={handleToggle(value)}
              dense
            >
              <ListItemIcon>
                <SelectionIcon
                  sx={{
                    color: isChecked ? 'primary.main' : 'text.secondary',
                    padding: '9px',
                    marginLeft: '-12px',
                    boxSizing: 'content-box',
                  }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={labelValue} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}
```
:::

チェックボックスは、リストの項目の補助の操作で、別の操作の対象です。

デモ「CheckboxListSecondary」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#checkbox)）

```html-embed
<div class="mui-demo"><ul class="MuiList-root MuiList-padding MuiList-dense css-1agvm97"><li class="MuiListItem-root MuiListItem-dense MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="button"><div class="MuiListItemAvatar-root css-1w7gz70"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img alt="Avatar n°1" class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-0" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 1</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-edgeEnd MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-ctmcfa"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-0" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div></li><li class="MuiListItem-root MuiListItem-dense MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="button"><div class="MuiListItemAvatar-root css-1w7gz70"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img alt="Avatar n°2" class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-1" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 2</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium Mui-checked PrivateSwitchBase-edgeEnd MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-ctmcfa"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-1" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></li><li class="MuiListItem-root MuiListItem-dense MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="button"><div class="MuiListItemAvatar-root css-1w7gz70"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img alt="Avatar n°3" class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-2" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 3</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-edgeEnd MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-ctmcfa"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-2" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div></li><li class="MuiListItem-root MuiListItem-dense MuiListItem-gutters css-hpkoxu"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-dense MuiListItemButton-gutters css-16alnm5" tabindex="0" role="button"><div class="MuiListItemAvatar-root css-1w7gz70"><div class="MuiAvatar-root MuiAvatar-circular css-1dqisx"><img alt="Avatar n°4" class="MuiAvatar-img css-45do71" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></div></div><div id="checkbox-list-secondary-label-3" class="MuiListItemText-root MuiListItemText-dense css-14rdsw0"><span class="MuiTypography-root MuiTypography-body2 MuiListItemText-primary css-bxmwoh">Line item 4</span></div></div><div class="MuiListItemSecondaryAction-root MuiListItem-secondaryAction css-wl2fgb"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-edgeEnd MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-ctmcfa"><input data-indeterminate="false" aria-labelledby="checkbox-list-secondary-label-3" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div></li></ul></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1agvm97{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.css-hpkoxu{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.css-hpkoxu>.MuiListItemButton-root{padding-right:48px}.css-16alnm5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px;padding-top:4px;padding-bottom:4px}.css-16alnm5.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-16alnm5{color-adjust:exact}}.css-16alnm5:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-16alnm5:hover{background-color:transparent}}.css-16alnm5.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-16alnm5.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-16alnm5.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-16alnm5.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-16alnm5.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-16alnm5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1w7gz70{min-width:56px;flex-shrink:0}.css-1dqisx{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none}.css-45do71{width:100%;height:100%;text-align:center;object-fit:cover;color:transparent;text-indent:10000px}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-wl2fgb{position:absolute;right:16px;top:50%;transform:translateY(-50%)}.css-ctmcfa{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;margin-right:-12px;color:var(--mui-palette-text-secondary)}.css-ctmcfa.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-ctmcfa{color-adjust:exact}}.css-ctmcfa:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-ctmcfa.Mui-checked,.css-ctmcfa.MuiCheckbox-indeterminate{color:var(--mui-palette-primary-main)}.css-ctmcfa.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: none){.css-ctmcfa:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

:::details CheckboxListSecondary.tsx（コード、57行）
```tsx:CheckboxListSecondary.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Checkbox from '@mui/material/Checkbox';
import Avatar from '@mui/material/Avatar';

export default function CheckboxListSecondary() {
  const [checked, setChecked] = React.useState([1]);

  const handleToggle = (value: number) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List dense sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {[0, 1, 2, 3].map((value) => {
        const labelId = `checkbox-list-secondary-label-${value}`;
        return (
          <ListItem
            key={value}
            secondaryAction={
              <Checkbox
                edge="end"
                onChange={handleToggle(value)}
                checked={checked.includes(value)}
                slotProps={{ input: { 'aria-labelledby': labelId } }}
              />
            }
            disablePadding
          >
            <ListItemButton>
              <ListItemAvatar>
                <Avatar
                  alt={`Avatar n°${value + 1}`}
                  src={`/static/images/avatar/${value + 1}.jpg`}
                />
              </ListItemAvatar>
              <ListItemText id={labelId} primary={`Line item ${value + 1}`} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}
```
:::

### スイッチ（Switch）

スイッチは補助の操作で、別の操作の対象です。

デモ「SwitchListSecondary」（[公式サイトで動きを見る](https://mui.com/material-ui/react-list/#switch)）

```html-embed
<div class="mui-demo"><ul class="MuiList-root MuiList-padding MuiList-subheader css-ivxotg"><li class="MuiListSubheader-root MuiListSubheader-gutters MuiListSubheader-sticky css-1otpno">Settings</li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m1 9 2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9m8 8 3 3 3-3c-1.65-1.66-4.34-1.66-6 0m-4-4 2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13"></path></svg></div><div id="switch-list-label-wifi" class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Wi-Fi</span></div><span class="MuiSwitch-root MuiSwitch-edgeEnd MuiSwitch-sizeMedium css-14mdul2"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked Mui-checked css-1kb1mni"><input role="switch" aria-labelledby="switch-list-label-wifi" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.71 7.71 12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29zM13 5.83l1.88 1.88L13 9.59zm1.88 10.46L13 18.17v-3.76z"></path></svg></div><div id="switch-list-label-bluetooth" class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Bluetooth</span></div><span class="MuiSwitch-root MuiSwitch-edgeEnd MuiSwitch-sizeMedium css-14mdul2"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" aria-labelledby="switch-list-label-bluetooth" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span></li></ul></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ivxotg{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding-top:0;isolation:isolate;width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.css-1otpno{box-sizing:border-box;line-height:48px;list-style:none;color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;padding-left:16px;padding-right:16px;position:sticky;top:0;z-index:1;background-color:var(--mui-palette-background-paper)}.css-146xefr{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-14mdul2{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle;margin-right:-8px}@media print{.css-14mdul2{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

:::details SwitchListSecondary.tsx（コード、62行）
```tsx:SwitchListSecondary.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Switch from '@mui/material/Switch';
import WifiIcon from '@mui/icons-material/Wifi';
import BluetoothIcon from '@mui/icons-material/Bluetooth';

export default function SwitchListSecondary() {
  const [checked, setChecked] = React.useState(['wifi']);

  const handleToggle = (value: string) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      subheader={<ListSubheader>Settings</ListSubheader>}
    >
      <ListItem>
        <ListItemIcon>
          <WifiIcon />
        </ListItemIcon>
        <ListItemText id="switch-list-label-wifi" primary="Wi-Fi" />
        <Switch
          edge="end"
          onChange={handleToggle('wifi')}
          checked={checked.includes('wifi')}
          slotProps={{
            input: { 'aria-labelledby': 'switch-list-label-wifi' },
          }}
        />
      </ListItem>
      <ListItem>
        <ListItemIcon>
          <BluetoothIcon />
        </ListItemIcon>
        <ListItemText id="switch-list-label-bluetooth" primary="Bluetooth" />
        <Switch
          edge="end"
          onChange={handleToggle('bluetooth')}
          checked={checked.includes('bluetooth')}
          slotProps={{
            input: { 'aria-labelledby': 'switch-list-label-bluetooth' },
          }}
        />
      </ListItem>
    </List>
  );
}
```
:::
