---
title: "部品：Avatar・Badge・Chip・Divider（8/9）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので9章に分けています（これは8章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Divider](https://mui.com/material-ui/react-divider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「IntroDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#introduction)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded MuiCard-root css-1w5clnj"><div class="MuiBox-root css-1ji9znz"><div class="MuiStack-root css-95g4uk"><div class="MuiTypography-root MuiTypography-h5 MuiTypography-gutterBottom css-1lrclm3">Toothbrush</div><div class="MuiTypography-root MuiTypography-h6 MuiTypography-gutterBottom css-izz7ci">$4.50</div></div><p class="MuiTypography-root MuiTypography-body2 css-1hcpxnh">Pinstriped cornflower blue cotton blouse takes you on a walk to the park or just down the hall.</p></div><hr class="MuiDivider-root MuiDivider-fullWidth css-6jywu4"><div class="MuiBox-root css-1ji9znz"><p class="MuiTypography-root MuiTypography-body2 MuiTypography-gutterBottom css-11i2tn2">Select type</p><div class="MuiStack-root css-1rs5ghr"><div class="MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorPrimary css-f759r"><span class="MuiChip-label css-b9zgoq">Soft</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorDefault css-1c4so1n"><span class="MuiChip-label css-b9zgoq">Medium</span></div><div class="MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorDefault css-1c4so1n"><span class="MuiChip-label css-b9zgoq">Hard</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-contrastTextChannel:255 255 255;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-contrastTextChannel:0 0 0;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1w5clnj{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);overflow:hidden;max-width:360px}.css-1ji9znz{padding:calc(2 * var(--mui-spacing))}.css-95g4uk{display:flex;flex-direction:row;justify-content:space-between;align-items:center}.css-1lrclm3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1.5rem;line-height:1.334;letter-spacing:0em;margin-bottom:0.35em}.css-izz7ci{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:0.35em}.css-1hcpxnh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-11i2tn2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:0.35em}.css-1rs5ghr{display:flex;flex-direction:row}.css-1rs5ghr>:not(style):not(style){margin:0}.css-1rs5ghr>:not(style)~:not(style){margin-left:var(--mui-spacing)}.css-f759r{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px;background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText)}.css-f759r.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-f759r .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-f759r .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-f759r .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-f759r .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-f759r .MuiChip-avatar{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-dark)}.css-f759r .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-f759r .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-f759r .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-f759r .MuiChip-deleteIcon{color:rgba(var(--mui-palette-primary-contrastTextChannel) / 0.7)}.css-f759r .MuiChip-deleteIcon:hover,.css-f759r .MuiChip-deleteIcon:active{color:var(--mui-palette-primary-contrastText)}.css-f759r .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-f759r .MuiChip-icon{color:inherit}.css-b9zgoq{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.css-1c4so1n{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.css-1c4so1n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1c4so1n .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1c4so1n .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1c4so1n .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1c4so1n .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1c4so1n .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-1c4so1n .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-1c4so1n .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-1c4so1n .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}</style>
```

```tsx:IntroDivider.tsx
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

export default function IntroDivider() {
  return (
    <Card variant="outlined" sx={{ maxWidth: 360 }}>
      <Box sx={{ p: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography gutterBottom variant="h5" component="div">
            Toothbrush
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            $4.50
          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Pinstriped cornflower blue cotton blouse takes you on a walk to the park or
          just down the hall.
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography gutterBottom variant="body2">
          Select type
        </Typography>
        <Stack direction="row" spacing={1}>
          <Chip color="primary" label="Soft" size="small" />
          <Chip label="Medium" size="small" />
          <Chip label="Hard" size="small" />
        </Stack>
      </Box>
    </Card>
  );
}
```

## 基本（Basics）

```jsx
import Divider from '@mui/material/Divider';
```

### バリアント（Variants）

Dividerコンポーネントは、`fullWidth`（既定）、`inset`、`middle`の3つのバリアントに対応しています。

デモ「DividerVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#variants)）

```html-embed
<div class="mui-demo"><ul class="MuiList-root MuiList-padding css-5btmca"><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Full width variant below</span></div></li><li class="MuiDivider-root MuiDivider-fullWidth css-6jywu4" role="separator" aria-orientation="horizontal"></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Inset variant below</span></div></li><li class="MuiDivider-root MuiDivider-inset css-jb5j03" role="separator" aria-orientation="horizontal"></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Middle variant below</span></div></li><li class="MuiDivider-root MuiDivider-middle css-16bsyoq" role="separator" aria-orientation="horizontal"></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">List item</span></div></li></ul></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-5btmca{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding-top:0;padding-bottom:0;width:100%;max-width:360px;border-radius:calc(2 * var(--mui-shape-borderRadius));border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-background-paper)}.css-146xefr{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.css-jb5j03{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-left:72px}.css-16bsyoq{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-left:calc(2 * var(--mui-spacing));margin-right:calc(2 * var(--mui-spacing))}</style>
```

```tsx:DividerVariants.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

const style = {
  py: 0,
  width: '100%',
  maxWidth: 360,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
};

export default function DividerVariants() {
  return (
    <List sx={style}>
      <ListItem>
        <ListItemText primary="Full width variant below" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Inset variant below" />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem>
        <ListItemText primary="Middle variant below" />
      </ListItem>
      <Divider variant="middle" component="li" />
      <ListItem>
        <ListItemText primary="List item" />
      </ListItem>
    </List>
  );
}
```

### 向き（Orientation）

Dividerを横から縦に変えるには、`orientation` propを使います。縦の向きを使うとき、DividerはWAI-ARIAの[仕様](https://www.w3.org/TR/wai-aria-1.2/#separator)に従うため、`<hr>`の代わりに、対応するアクセシビリティの属性を持つ`<div>`をレンダーします。

デモ「VerticalDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#orientation)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-bbl2br"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-vertical MuiDivider-flexItem css-1gui2bd" role="separator" aria-orientation="vertical"></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-bbl2br{display:flex;align-items:center;border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-secondary)}.css-bbl2br svg{margin:var(--mui-spacing)}.css-bbl2br .MuiDivider-root{margin-left:calc(0.5 * var(--mui-spacing));margin-right:calc(0.5 * var(--mui-spacing))}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1gui2bd{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}</style>
```

```tsx
<FormatAlignLeftIcon />
<FormatAlignCenterIcon />
<FormatAlignRightIcon />
<Divider orientation="vertical" flexItem />
<FormatBoldIcon />
```

:::details VerticalDividers.tsx（コードの全体、34行）
```tsx:VerticalDividers.tsx
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import Box from '@mui/material/Box';
import Divider, { dividerClasses } from '@mui/material/Divider';

export default function VerticalDividers() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
        [`& .${dividerClasses.root}`]: {
          mx: 0.5,
        },
      }}
    >
      <FormatAlignLeftIcon />
      <FormatAlignCenterIcon />
      <FormatAlignRightIcon />
      <Divider orientation="vertical" flexItem />
      <FormatBoldIcon />
    </Box>
  );
}
```
:::

### flexの項目（Flex item）

flexのコンテナーの中でDividerを使うときは、`flexItem` propを使って表示します。

デモ「FlexDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#flex-item)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-11rgyo8"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg><div class="MuiDivider-root MuiDivider-middle MuiDivider-vertical MuiDivider-flexItem css-1aq15m4" role="separator" aria-orientation="vertical"></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z"></path></svg></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-11rgyo8{display:inline-flex;align-items:center;border:1px solid;border-color:var(--mui-palette-divider);border-radius:calc(2 * var(--mui-shape-borderRadius));background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-secondary)}.css-11rgyo8 svg{margin:var(--mui-spacing)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1aq15m4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing);height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}</style>
```

```tsx
<FormatBoldIcon />
<Divider orientation="vertical" variant="middle" flexItem />
<FormatItalicIcon />
```

:::details FlexDivider.tsx（コードの全体、27行）
```tsx:FlexDivider.tsx
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

export default function FlexDivider() {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
      }}
    >
      <FormatBoldIcon />
      <Divider orientation="vertical" variant="middle" flexItem />
      <FormatItalicIcon />
    </Box>
  );
}
```
:::

### 子要素を持つ場合（With children）

Dividerで包んだ要素の位置をそろえるには、`textAlign` propを使います。

デモ「DividerText」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#with-children)）

```html-embed
<div class="mui-demo"><div class="css-isb5et"><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-withChildren css-it5iu3" role="separator" aria-orientation="horizontal"><span class="MuiDivider-wrapper css-152d87l">CENTER</span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-withChildren MuiDivider-textAlignLeft css-1q0uo3t" role="separator" aria-orientation="horizontal"><span class="MuiDivider-wrapper css-152d87l">LEFT</span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-withChildren MuiDivider-textAlignRight css-1gj48mg" role="separator" aria-orientation="horizontal"><span class="MuiDivider-wrapper css-152d87l">RIGHT</span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="MuiDivider-root MuiDivider-fullWidth MuiDivider-withChildren css-it5iu3" role="separator" aria-orientation="horizontal"><span class="MuiDivider-wrapper css-152d87l"><div class="MuiChip-root MuiChip-filled MuiChip-sizeSmall MuiChip-colorDefault css-1c4so1n"><span class="MuiChip-label css-b9zgoq">Chip</span></div></span></div><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-disabledOpacity:0.38;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-isb5et{width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.css-isb5et>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-it5iu3{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;display:flex;text-align:center;border:0;border-top-style:solid;border-left-style:solid}.css-it5iu3::before,.css-it5iu3::after{content:"";align-self:center}.css-it5iu3::before,.css-it5iu3::after{width:100%;border-top:thin solid var(--mui-palette-divider);border-top-style:inherit}.css-152d87l{display:inline-block;padding-left:calc(var(--mui-spacing) * 1.2);padding-right:calc(var(--mui-spacing) * 1.2);white-space:nowrap}.css-1q0uo3t{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;display:flex;text-align:center;border:0;border-top-style:solid;border-left-style:solid}.css-1q0uo3t::before,.css-1q0uo3t::after{content:"";align-self:center}.css-1q0uo3t::before,.css-1q0uo3t::after{width:100%;border-top:thin solid var(--mui-palette-divider);border-top-style:inherit}.css-1q0uo3t::before{width:10%}.css-1q0uo3t::after{width:90%}.css-1gj48mg{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;display:flex;text-align:center;border:0;border-top-style:solid;border-left-style:solid}.css-1gj48mg::before,.css-1gj48mg::after{content:"";align-self:center}.css-1gj48mg::before,.css-1gj48mg::after{width:100%;border-top:thin solid var(--mui-palette-divider);border-top-style:inherit}.css-1gj48mg::before{width:90%}.css-1gj48mg::after{width:10%}.css-1c4so1n{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.css-1c4so1n.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1c4so1n .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1c4so1n .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1c4so1n .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1c4so1n .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1c4so1n .MuiChip-avatar{margin-left:4px;margin-right:-4px;width:18px;height:18px;font-size:0.625rem}.css-1c4so1n .MuiChip-icon{font-size:18px;margin-left:4px;margin-right:-4px}.css-1c4so1n .MuiChip-deleteIcon{font-size:16px;margin-right:4px;margin-left:-4px}.css-1c4so1n .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-b9zgoq{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}</style>
```

```tsx
<Root>
  {content}
  <Divider>CENTER</Divider>
  {content}
  <Divider textAlign="left">LEFT</Divider>
  {content}
  <Divider textAlign="right">RIGHT</Divider>
  {content}
  <Divider>
    <Chip label="Chip" size="small" />
  </Divider>
  {content}
</Root>
```

:::details DividerText.tsx（コードの全体、34行）
```tsx:DividerText.tsx
import { styled } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';

const Root = styled('div')(({ theme }) => ({
  width: '100%',
  ...theme.typography.body2,
  color: (theme.vars || theme).palette.text.secondary,
  '& > :not(style) ~ :not(style)': {
    marginTop: theme.spacing(2),
  },
}));

export default function DividerText() {
  const content = (
    <p>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`}</p>
  );

  return (
    <Root>
      {content}
      <Divider>CENTER</Divider>
      {content}
      <Divider textAlign="left">LEFT</Divider>
      {content}
      <Divider textAlign="right">RIGHT</Divider>
      {content}
      <Divider>
        <Chip label="Chip" size="small" />
      </Divider>
      {content}
    </Root>
  );
}
```
:::

## カスタマイズ（Customization）

### Listと一緒に使う（Use with a List）

Listの項目を区切るためにDividerを使うときは、`component` propを使って`<li>`としてレンダーしてください。そうしないと、正しいHTMLの要素になりません。

デモ「ListDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#use-with-a-list)）

```html-embed
<div class="mui-demo"><ul class="MuiList-root MuiList-padding css-178m4na" aria-label="mailbox folders"><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Inbox</span></div></li><li class="MuiDivider-root MuiDivider-fullWidth css-6jywu4" role="separator" aria-orientation="horizontal"></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Drafts</span></div></li><li class="MuiDivider-root MuiDivider-fullWidth css-6jywu4" role="separator" aria-orientation="horizontal"></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Trash</span></div></li><li class="MuiDivider-root MuiDivider-fullWidth css-6jywu4" role="separator" aria-orientation="horizontal"></li><li class="MuiListItem-root MuiListItem-gutters MuiListItem-padding css-146xefr"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Spam</span></div></li></ul></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-178m4na{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;padding:0;width:100%;max-width:360px;border-radius:calc(2 * var(--mui-shape-borderRadius));border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-background-paper)}.css-146xefr{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-6jywu4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}</style>
```

```tsx:ListDividers.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

const style = {
  p: 0,
  width: '100%',
  maxWidth: 360,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
};

export default function ListDividers() {
  return (
    <List sx={style} aria-label="mailbox folders">
      <ListItem>
        <ListItemText primary="Inbox" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Drafts" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Trash" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Spam" />
      </ListItem>
    </List>
  );
}
```

### アイコンのまとまり（Icon grouping）

次のデモは、`variant="middle"`と`orientation="vertical"`のpropsを組み合わせる方法を示します。

デモ「VerticalDividerMiddle」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#icon-grouping)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded MuiCard-root css-k2pk28"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15H3v2h12zm0-8H3v2h12zM3 13h18v-2H3zm0 8h18v-2H3zM3 3v2h18V3z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 15v2h10v-2zm-4 6h18v-2H3zm0-8h18v-2H3zm4-6v2h10V7zM3 3v2h18V3z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21h18v-2H3zm6-4h12v-2H9zm-6-4h18v-2H3zm6-4h12V7H9zM3 3v2h18V3z"></path></svg><div class="MuiDivider-root MuiDivider-middle MuiDivider-vertical MuiDivider-flexItem css-1aq15m4" role="separator" aria-orientation="vertical"></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5"></path></svg></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-k2pk28{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);overflow:hidden;display:flex;color:var(--mui-palette-text-secondary)}.css-k2pk28 svg{margin:var(--mui-spacing)}.css-k2pk28 .MuiDivider-root{margin-left:calc(0.5 * var(--mui-spacing));margin-right:calc(0.5 * var(--mui-spacing))}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1aq15m4{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin;margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing);height:100%;border-bottom-width:0;border-right-width:thin;align-self:stretch;height:auto}</style>
```

```tsx:VerticalDividerMiddle.tsx
import Card from '@mui/material/Card';
import Divider, { dividerClasses } from '@mui/material/Divider';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';

export default function VerticalDividerMiddle() {
  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
        [`& .${dividerClasses.root}`]: {
          mx: 0.5,
        },
      }}
    >
      <FormatAlignLeftIcon />
      <FormatAlignCenterIcon />
      <FormatAlignRightIcon />
      <Divider orientation="vertical" variant="middle" flexItem />
      <FormatBoldIcon />
    </Card>
  );
}
```

## アクセシビリティ（Accessibility）

Dividerは`<hr>`要素で、暗黙の`separator`のロールを持つため、スクリーンリーダーには「Horizontal Splitter」（`orientation` propを使っている場合はvertical）として読み上げられます。

純粋に見た目のための要素として使う場合は、`aria-hidden="true"`を設定することを勧めます。こうすると、スクリーンリーダーはこの要素を飛ばします。

```js
<Divider aria-hidden="true" />
```

文字やチップのようなほかの要素を包むためにDividerを使う場合は、`component` propを使ってレンダーする要素を素の`<div>`に変え、`role="presentation"`を設定することを勧めます。こうすると、中の要素の意味を保ったまま、Divider自体はスクリーンリーダーに読み上げられなくなります。

```js
<Divider component="div" role="presentation">
  <Typography>Text element</Typography>
</Divider>
```

## 構造（Anatomy）

Dividerコンポーネントは、ルートの`<hr>`でできています。

```html
<hr class="MuiDivider-root">
  <!-- Divider children goes here -->
</hr>
```
