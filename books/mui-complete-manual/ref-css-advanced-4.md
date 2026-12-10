---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（4/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「FocusVisibleInsetOverrides」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#customizing-the-inner-focus-indicator)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-jcb0b5"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Click <strong>Reset focus</strong> in the toolbar below the demo, then press <kbd>Tab</kbd> to move focus.</p><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiCard-root css-1tw7bg" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiTabs-root css-1tfef"><div class="MuiTabs-scroller MuiTabs-fixed css-w94xpu" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Settings sections" role="tablist" class="MuiTabs-list css-162tvoi"><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary Mui-selected css-4mek4x" role="tab" aria-selected="true">Account</span><span class="MuiButtonBase-root MuiTab-root MuiTab-textColorPrimary css-4mek4x" role="tab" aria-selected="false">Notifications</span></div><span class="MuiTabs-indicator css-vmn7jq" style="left: 0px; width: 104.031px;"></span></div></div><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><nav class="MuiList-root MuiList-padding css-1wduhak" aria-label="Account settings"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-o0s5ci" tabindex="0" role="button"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Profile</span></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters Mui-selected css-o0s5ci" tabindex="0" role="button"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2m-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Security</span></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-o0s5ci" tabindex="0" role="button"><div class="MuiListItemIcon-root css-1wlec26"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2m0 14H4v-6h16zm0-10H4V6h16z"></path></svg></div><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Billing</span></div></div></nav><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><div class="MuiCardActions-root MuiCardActions-spacing css-1il7awz"><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-368v4f" role="button" style="text-align: center;">Save</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-368v4f{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-jcb0b5{display:flex;flex-direction:column;width:100%;align-items:center}.css-jcb0b5>:not(style):not(style){margin:0}.css-jcb0b5>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1tw7bg{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;width:100%;max-width:360px}.css-1tfef{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}@media (max-width:599.95px){.css-1tfef .MuiTabs-scrollButtons{display:none}}.css-w94xpu{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.css-162tvoi{display:flex}.css-4mek4x{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.css-4mek4x.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-4mek4x{color-adjust:exact}}.css-4mek4x.Mui-focusVisible{outline-style:solid;outline-color:var(--mui-palette-primary-main);outline-width:2px;outline-offset:1px;box-shadow:0 0 0 1px var(--mui-palette-background-paper)}.css-4mek4x.Mui-focusVisible{outline-style:solid;outline-color:var(--mui-palette-primary-main);outline-width:2px;outline-offset:-6px;box-shadow:inset 0 0 0 3px var(--mui-palette-background-paper)}.css-4mek4x.Mui-selected{color:var(--mui-palette-primary-main)}.css-4mek4x.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-vmn7jq{position:absolute;height:2px;bottom:0;width:100%;transition:all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-primary-main)}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-1wduhak{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.css-o0s5ci{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px}.css-o0s5ci.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-o0s5ci{color-adjust:exact}}.css-o0s5ci.Mui-focusVisible{outline-style:solid;outline-color:var(--mui-palette-primary-main);outline-width:2px;outline-offset:1px;box-shadow:0 0 0 1px var(--mui-palette-background-paper)}.css-o0s5ci:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-o0s5ci:hover{background-color:transparent}}.css-o0s5ci.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-o0s5ci.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-o0s5ci.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-o0s5ci.Mui-focusVisible{outline-style:solid;outline-color:var(--mui-palette-primary-main);outline-width:2px;outline-offset:-2px;box-shadow:inset 0 0 0 3px var(--mui-palette-background-paper)}.css-o0s5ci.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1wlec26{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1il7awz{display:flex;align-items:center;padding:8px;justify-content:flex-end}.css-1il7awz>:not(style)~:not(style){margin-left:8px}.css-368v4f.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-368v4f{color-adjust:exact}}.css-368v4f.Mui-focusVisible{outline-style:solid;outline-color:var(--mui-palette-primary-main);outline-width:2px;outline-offset:1px;box-shadow:0 0 0 1px var(--mui-palette-background-paper)}.css-368v4f:hover{text-decoration:none}.css-368v4f.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-368v4f:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-368v4f:hover{box-shadow:var(--mui-shadows-2)}}.css-368v4f:active{box-shadow:var(--mui-shadows-8)}.css-368v4f.Mui-focusVisible{outline-style:solid;outline-color:var(--mui-palette-primary-main);outline-width:2px;outline-offset:1px;box-shadow:var(--mui-shadows-6),0 0 0 1px var(--mui-palette-background-paper)}.css-368v4f.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-368v4f:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

:::details FocusVisibleInsetOverrides.tsx（コード、100行）
```tsx:FocusVisibleInsetOverrides.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-mui-color-scheme' },
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px var(--mui-palette-background-paper)',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px var(--mui-palette-background-paper)',
    },
  },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleInsetOverrides() {
  const [tab, setTab] = React.useState(0);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };
  const handleListItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Click <strong>Reset focus</strong> in the toolbar below the demo, then
          press <kbd>Tab</kbd> to move focus.
        </Typography>
        <Card sx={{ width: '100%', maxWidth: 360 }}>
          <Tabs
            value={tab}
            onChange={handleTabChange}
            aria-label="Settings sections"
          >
            <Tab label="Account" />
            <Tab label="Notifications" />
          </Tabs>
          <Divider />
          <List component="nav" aria-label="Account settings">
            <ListItemButton
              selected={selectedIndex === 0}
              onClick={(event) => handleListItemClick(event, 0)}
            >
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
            <ListItemButton
              selected={selectedIndex === 1}
              onClick={(event) => handleListItemClick(event, 1)}
            >
              <ListItemIcon>
                <LockIcon />
              </ListItemIcon>
              <ListItemText primary="Security" />
            </ListItemButton>
            <ListItemButton
              selected={selectedIndex === 2}
              onClick={(event) => handleListItemClick(event, 2)}
            >
              <ListItemIcon>
                <CreditCardIcon />
              </ListItemIcon>
              <ListItemText primary="Billing" />
            </ListItemButton>
          </List>
          <Divider />
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            <Button variant="contained">Save</Button>
          </CardActions>
        </Card>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

`insetOverrides`が無い場合、内側にフォーカスの表示を描くコンポーネントは`outlineOffset: -outlineWidth`を使うので、outlineは縁のすぐ内側に描かれます。また、`boxShadow`を内側に向けて描きます。`outlineWidth`がキーワード（`thin`、`medium`、`thick`）の場合は、代わりに`outlineOffset`を負の値にしたものを使います。

これらのコンポーネントは、自分のフォーカスのセレクターで表示全体を設定するので、ほかのコンポーネントのスタイルの上書きでは変わりません。たとえば、`MuiButtonBase`の上書きは`MenuItem`に届かず、`MuiIconButton`の上書きは`TablePagination`の操作ボタンに届きません。これらの表示を変えるには、`insetOverrides`か、それぞれのコンポーネントのスタイルの上書きを使います。

:::message
`Tab`は、縁から少なくとも6px内側にoutlineを描くので、幅4pxまでのoutlineは選択中のタブのインジケーターと重なりません。動くのはoutlineだけです。`insetOverrides`で指定した内側のbox-shadowは縁にとどまるので、`Tab`ではoutlineの外側に来ます。`Tab`に別の表示を描くには、[コンポーネントの表示を選ぶ](#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E9%81%B8%E3%81%B6%EF%BC%88choosing-the-indicator-of-a-component%EF%BC%89)で説明するように、`MuiTab`のスタイルの上書きで`theme.applyFocusVisible()`を使います。
:::

### コンポーネントの表示を選ぶ（Choosing the indicator of a component）

各コンポーネントは、ふつう置かれる場所に合わせて、表示を縁の外側か内側にすでに描いています。コンポーネントをそれとは違う場所に置くときは、そのフォーカスのセレクターで`theme.applyFocusVisible('outset')`か`theme.applyFocusVisible('inset')`を使い、もう一方の表示を描きます。`'outset'`は`theme.focusVisible`を返し、`'inset'`はそれに`insetOverrides`をマージしたものを返します。`theme.applyFocusVisible()`のように、テーマのメソッドとして呼び出してください。分割代入で取り出したメソッドは動きません。

たとえば、パディングのあるメニューには、`MenuItem`の表示を外側に描く余地があります。

デモ「FocusVisibleOffset」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#choosing-the-indicator-of-a-component)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-ekx5e4" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><ul class="MuiList-root MuiList-padding css-15kehhj" role="menu" tabindex="-1"><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-1w9h2qq" tabindex="0" role="menuitem">Profile</li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-1w9h2qq" tabindex="-1" role="menuitem">My account</li><li class="MuiButtonBase-root MuiMenuItem-root MuiMenuItem-gutters css-1w9h2qq" tabindex="-1" role="menuitem">Logout</li></ul></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ekx5e4{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:220px}.css-15kehhj{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;display:flex;flex-direction:column;gap:4px;padding:4px}.css-1w9h2qq{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;border-radius:4px}.css-1w9h2qq.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1w9h2qq{color-adjust:exact}}.css-1w9h2qq.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-1w9h2qq:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.04)}@media (hover: none){.css-1w9h2qq:hover{background-color:transparent}}.css-1w9h2qq.Mui-selected{background-color:rgba(25, 118, 210, 0.08)}.css-1w9h2qq.Mui-selected:hover{background-color:rgba(25, 118, 210, 0.12)}@media (hover: none){.css-1w9h2qq.Mui-selected:hover{background-color:rgba(25, 118, 210, 0.08)}}.css-1w9h2qq.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:-2px;box-shadow:inset var(--_focusVisible-shadow, 0 0)}.css-1w9h2qq.Mui-disabled{opacity:0.38}.css-1w9h2qq+.MuiDivider-root{margin-top:8px;margin-bottom:8px}.css-1w9h2qq+.MuiDivider-inset{margin-left:52px}.css-1w9h2qq .MuiListItemText-root{margin-top:0;margin-bottom:0}.css-1w9h2qq .MuiListItemText-inset{padding-left:36px}.css-1w9h2qq .MuiListItemIcon-root{min-width:36px}@media (min-width:600px){.css-1w9h2qq{min-height:auto}}.css-1w9h2qq.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Paper sx={{ width: 220 }}>
    <MenuList
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, p: 0.5 }}
    >
      <MenuItem>Profile</MenuItem>
      <MenuItem>My account</MenuItem>
      <MenuItem>Logout</MenuItem>
    </MenuList>
  </Paper>
</ThemeProvider>
```

:::details FocusVisibleOffset.tsx（コードの全体、37行）
```tsx:FocusVisibleOffset.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&.Mui-focusVisible': theme.applyFocusVisible('outset'),
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
  },
});

export default function FocusVisibleOffset() {
  return (
    <ThemeProvider theme={theme}>
      <Paper sx={{ width: 220 }}>
        <MenuList
          sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, p: 0.5 }}
        >
          <MenuItem>Profile</MenuItem>
          <MenuItem>My account</MenuItem>
          <MenuItem>Logout</MenuItem>
        </MenuList>
      </Paper>
    </ThemeProvider>
  );
}
```
:::

同じメソッドで、切り取るコンテナーの中にある独自のコンポーネントに、内側の表示を描けます。

```js
const Item = styled('div')(({ theme }) => ({
  '&:focus-visible': theme.applyFocusVisible('inset'),
}));
```

`'outset'`が置き換えるのは、`theme.focusVisible`が設定するプロパティだけです。`insetOverrides`が`borderRadius`のような別のプロパティを設定している場合は、同じ上書きの中でその外側用の値を設定してください。

:::message alert
表示を外側に動かすのは、コンテナーにその余地がある場合だけにしてください。余地が無いと、コンテナーが表示を切り取るか、表示が隣の要素と重なります。
:::

## フォーカスの表示のすべてのデモ（Full focus visible demo）

`focusVisible`を有効にしたときにフォーカスの表示を描くコンポーネントのすべてです。キーボード（`Tab`と矢印キー）でフォーカスを動かすと、輪が現れます。

デモ「FullFocusVisibleDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#full-focus-visible-demo)）

コードは448行あるので載せていません。[FullFocusVisibleDemo.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/customization/focus-visible/FullFocusVisibleDemo.tsx)

## 注意点（Caveats）

### CheckboxとRadioの独自のアイコンはSVGにする（Checkbox and Radio custom icons must be SVG）

CheckboxとRadioは、コンポーネントの中の最初の`<svg>`要素にフォーカスの表示を付けます。`icon`と`checkedIcon`のpropsでカスタマイズするときは、独自のアイコンが`<svg>`要素をレンダーしなければなりません。フォントアイコンや`<img>`のように、ほかの要素としてレンダーされるアイコンには、フォーカスの表示が付きません。

表示はsvgがレンダーされる箱にぴったり沿うので、置き換えるアイコンが小さければ、調整しなくても、それに合わせて輪も小さくなります。

:::message
スタイルをそろえるために、独自のsvgを[`SvgIcon`](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-icons#svgicon)で包むことを勧めます。
:::

デモ「FocusVisibleCustomIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#checkbox-and-radio-custom-icons-must-be-svg)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1ov46kg"><p class="MuiTypography-root MuiTypography-body2 css-bxmwoh">Press <kbd>Tab</kbd> — the ring hugs the 16px svg icons.</p><div class="MuiStack-root css-1btxudj"><fieldset class="MuiFormControl-root css-1qk38wv"><legend class="MuiFormLabel-root MuiFormLabel-colorPrimary css-i8nm4w">Settings</legend><div class="MuiFormGroup-root css-1ytbthu"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-wz5myd"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium Mui-checked MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-kjm3rl"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1s0hah4" focusable="false" aria-hidden="true" viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" rx="4" fill="currentColor"></rect><path d="m4.5 8.5 2.5 2.5 4.5-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Autosave</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-wz5myd"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-kjm3rl"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1s0hah4" focusable="false" aria-hidden="true" viewBox="0 0 16 16"><rect x="0.75" y="0.75" width="14.5" height="14.5" rx="3.25" fill="none" stroke="currentColor" stroke-width="1.5"></rect></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Notifications</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-wz5myd"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-kjm3rl"><input data-indeterminate="false" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1s0hah4" focusable="false" aria-hidden="true" viewBox="0 0 16 16"><rect x="0.75" y="0.75" width="14.5" height="14.5" rx="3.25" fill="none" stroke="currentColor" stroke-width="1.5"></rect></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Public profile</span></label></div></fieldset><div class="MuiFormControl-root css-1qk38wv"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary css-i8nm4w" id="custom-icons-density-label">Density</label><div class="MuiFormGroup-root MuiRadioGroup-root css-1ytbthu" role="radiogroup" aria-labelledby="custom-icons-density-label"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-wz5myd"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-68v2r"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1s0hah4" focusable="false" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Compact</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-wz5myd"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary Mui-checked MuiRadio-root MuiRadio-colorPrimary css-68v2r"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" checked="" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1s0hah4" focusable="false" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle><circle cx="8" cy="8" r="3.75" fill="currentColor"></circle></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Medium</span></label><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-wz5myd"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary MuiRadio-root MuiRadio-colorPrimary css-68v2r"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1s0hah4" focusable="false" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle></svg></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Spacious</span></label></div></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1ov46kg{display:flex;flex-direction:column}.css-1ov46kg>:not(style):not(style){margin:0}.css-1ov46kg>:not(style)~:not(style){margin-top:16px}.css-bxmwoh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.css-1btxudj{display:flex;flex-direction:row}.css-1btxudj>:not(style):not(style){margin:0}.css-1btxudj>:not(style)~:not(style){margin-left:48px}.css-1qk38wv{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.css-i8nm4w{color:rgba(0, 0, 0, 0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.css-i8nm4w.Mui-focused{color:#1976d2}.css-i8nm4w.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-i8nm4w.Mui-error{color:#d32f2f}.css-1ytbthu{display:flex;flex-direction:column;flex-wrap:wrap}.css-wz5myd{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-wz5myd.Mui-disabled{cursor:default}.css-wz5myd .MuiFormControlLabel-label.Mui-disabled{color:rgba(0, 0, 0, 0.38)}.css-kjm3rl{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0, 0, 0, 0.6)}.css-kjm3rl.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-kjm3rl{color-adjust:exact}}.css-kjm3rl.Mui-focusVisible svg:first-of-type{border-radius:4px;outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-kjm3rl:hover{background-color:rgba(25, 118, 210, 0.04)}.css-kjm3rl.Mui-checked,.css-kjm3rl.MuiCheckbox-indeterminate{color:#1976d2}.css-kjm3rl.Mui-disabled{color:rgba(0, 0, 0, 0.26)}@media (hover: none){.css-kjm3rl:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-1s0hah4{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:16px}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-68v2r{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0, 0, 0, 0.6)}.css-68v2r.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-68v2r{color-adjust:exact}}.css-68v2r.Mui-focusVisible svg:first-of-type{border-radius:99px;outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow, 0 0)}.css-68v2r.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-68v2r:hover{background-color:rgba(25, 118, 210, 0.04)}.css-68v2r.Mui-checked{color:#1976d2}@media (hover: none){.css-68v2r:hover{background-color:transparent}}</style>
```

:::details FocusVisibleCustomIcons.tsx（コード、170行）
```tsx:FocusVisibleCustomIcons.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

function TightSquareIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <rect
        x="0.75"
        y="0.75"
        width="14.5"
        height="14.5"
        rx="3.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </SvgIcon>
  );
}

function TightSquareCheckedIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <rect x="0" y="0" width="16" height="16" rx="4" fill="currentColor" />
      <path
        d="m4.5 8.5 2.5 2.5 4.5-5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function TightCircleIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <circle
        cx="8"
        cy="8"
        r="7.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </SvgIcon>
  );
}

function TightCircleCheckedIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <circle
        cx="8"
        cy="8"
        r="7.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="8" r="3.75" fill="currentColor" />
    </SvgIcon>
  );
}

export default function FocusVisibleCustomIcons() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> — the ring hugs the 16px svg icons.
        </Typography>
        <Stack direction="row" spacing={6}>
          <FormControl component="fieldset">
            <FormLabel component="legend">Settings</FormLabel>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                    defaultChecked
                  />
                }
                label="Autosave"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                  />
                }
                label="Notifications"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                  />
                }
                label="Public profile"
              />
            </FormGroup>
          </FormControl>
          <FormControl>
            <FormLabel id="custom-icons-density-label">Density</FormLabel>
            <RadioGroup
              aria-labelledby="custom-icons-density-label"
              defaultValue="medium"
              name="density"
            >
              <FormControlLabel
                value="compact"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Compact"
              />
              <FormControlLabel
                value="medium"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Medium"
              />
              <FormControlLabel
                value="spacious"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Spacious"
              />
            </RadioGroup>
          </FormControl>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

### コンポーネントのフォーカスのスタイルはテーマのものに置き換わる（Component focus-visible styles are replaced by the theme）

いくつかのコンポーネントは、既定で、半透明の背景や重ねた層でキーボードでのフォーカスを示します。`Chip`、`MenuItem`、`ListItemButton`、`AccordionSummary`、`PaginationItem`、`CardActionArea`、`Autocomplete`の選択肢、`Slider`のつまみがそれです。`focusVisible`を有効にすると、テーマの表示だけが残り、すべてのコンポーネントでそろうように、これらのコンポーネントのフォーカスのスタイルは取り除かれます。ホバー、選択、アクティブのスタイルは変わりません。

### パレットを変えてテーマを組み立て直す（Recomposing a theme with a palette change）

作ったテーマを`createTheme()`に展開して渡し、パレットを変えると、表示の色は元のパレットから決めたものが残ります。新しいパレットから色を決め直すには、同じ呼び出しで`focusVisible`をもう一度渡します。

```js
const base = createTheme({ focusVisible: true });

// ✅ re-pass focusVisible to re-derive the color from the new palette
createTheme({
  ...base,
  palette: { primary: { main: '#2e7d32' } },
  focusVisible: true,
});
```
