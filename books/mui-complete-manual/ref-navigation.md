---
title: "部品：Bottom Navigation・Breadcrumbs・Link・Pagination"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Bottom Navigation](https://mui.com/material-ui/react-bottom-navigation/)
- [Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/)
- [Links](https://mui.com/material-ui/react-link/)
- [Pagination](https://mui.com/material-ui/react-pagination/)
- [BottomNavigation API](https://mui.com/material-ui/api/bottom-navigation/)
- [BottomNavigationAction API](https://mui.com/material-ui/api/bottom-navigation-action/)
- [Breadcrumbs API](https://mui.com/material-ui/api/breadcrumbs/)
- [Link API](https://mui.com/material-ui/api/link/)
- [Pagination API](https://mui.com/material-ui/api/pagination/)
- [PaginationItem API](https://mui.com/material-ui/api/pagination-item/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ボトムナビゲーション（Bottom Navigation）

Bottom Navigationのバーを使うと、アプリの主な行き先の間を移動できます。

ボトムナビゲーションのバーは、画面の下に3〜5個の行き先を表示します。それぞれの行き先は、アイコンと任意の文字のラベルで表します。ボトムナビゲーションのアイコンを押すと、利用者はそのアイコンに結び付いた最上位のナビゲーションの行き先へ移動します。

:::message
【この本の注釈】このページの要点
- 操作が3つだけなら、アイコンと文字のラベルを常に両方表示します
- 操作が4つか5つなら、選ばれていない項目はアイコンだけにします
- クライアント側だけで画面を移動するには、`BottomNavigationAction`の`component` propにルーティングのライブラリのリンクを渡します
:::

## ボトムナビゲーション（Bottom navigation）

操作が3つだけのときは、アイコンと文字のラベルを常に両方表示します。

デモ「SimpleBottomNavigation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-bottom-navigation/#bottom-navigation-2)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-qxh7fn"><div class="MuiBottomNavigation-root css-7n0g3m"><span class="MuiButtonBase-root MuiBottomNavigationAction-root Mui-selected css-1x50sd" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z"></path></svg><span class="MuiBottomNavigationAction-label Mui-selected css-1mtw25t">Recents</span></span><span class="MuiButtonBase-root MuiBottomNavigationAction-root css-1x50sd" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg><span class="MuiBottomNavigationAction-label css-1mtw25t">Favorites</span></span><span class="MuiButtonBase-root MuiBottomNavigationAction-root css-1x50sd" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5"></path></svg><span class="MuiBottomNavigationAction-label css-1mtw25t">Nearby</span></span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qxh7fn{width:500px}.css-7n0g3m{display:flex;justify-content:center;height:56px;background-color:var(--mui-palette-background-paper)}.css-1x50sd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,padding-top 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding:0px 12px;min-width:80px;max-width:168px;color:var(--mui-palette-text-secondary);flex-direction:column;flex:1}.css-1x50sd.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1x50sd{color-adjust:exact}}.css-1x50sd.Mui-selected{color:var(--mui-palette-primary-main)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1mtw25t{font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.75rem;opacity:1;transition:font-size 0.2s ease 0ms,opacity 0.2s ease 0ms;transition-delay:0.1s}.css-1mtw25t.Mui-selected{font-size:0.875rem}</style>
```

```tsx
<BottomNavigation
  showLabels
  value={value}
  onChange={(event, newValue) => {
    setValue(newValue);
  }}
>
  <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
  <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
  <BottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
</BottomNavigation>
```

:::details SimpleBottomNavigation.tsx（コードの全体、27行）
```tsx:SimpleBottomNavigation.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function SimpleBottomNavigation() {
  const [value, setValue] = React.useState(0);

  return (
    <Box sx={{ width: 500 }}>
      <BottomNavigation
        showLabels
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
        <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
        <BottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
      </BottomNavigation>
    </Box>
  );
}
```
:::

## ラベルの無いボトムナビゲーション（Bottom navigation with no label）

操作が4つか5つのときは、選ばれていない項目はアイコンだけで表示します。

デモ「LabelBottomNavigation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-bottom-navigation/#bottom-navigation-with-no-label)）

```html-embed
<div class="mui-demo"><div class="MuiBottomNavigation-root css-12br649"><span class="MuiButtonBase-root MuiBottomNavigationAction-root Mui-selected css-1x50sd" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z"></path></svg><span class="MuiBottomNavigationAction-label Mui-selected css-1mtw25t">Recents</span></span><span class="MuiButtonBase-root MuiBottomNavigationAction-root MuiBottomNavigationAction-iconOnly css-qwkna7" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg><span class="MuiBottomNavigationAction-label MuiBottomNavigationAction-iconOnly css-kbbgbi">Favorites</span></span><span class="MuiButtonBase-root MuiBottomNavigationAction-root MuiBottomNavigationAction-iconOnly css-qwkna7" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5"></path></svg><span class="MuiBottomNavigationAction-label MuiBottomNavigationAction-iconOnly css-kbbgbi">Nearby</span></span><span class="MuiButtonBase-root MuiBottomNavigationAction-root MuiBottomNavigationAction-iconOnly css-qwkna7" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8z"></path></svg><span class="MuiBottomNavigationAction-label MuiBottomNavigationAction-iconOnly css-kbbgbi">Folder</span></span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-12br649{display:flex;justify-content:center;height:56px;background-color:var(--mui-palette-background-paper);width:500px}.css-1x50sd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,padding-top 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding:0px 12px;min-width:80px;max-width:168px;color:var(--mui-palette-text-secondary);flex-direction:column;flex:1}.css-1x50sd.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1x50sd{color-adjust:exact}}.css-1x50sd.Mui-selected{color:var(--mui-palette-primary-main)}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1mtw25t{font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.75rem;opacity:1;transition:font-size 0.2s ease 0ms,opacity 0.2s ease 0ms;transition-delay:0.1s}.css-1mtw25t.Mui-selected{font-size:0.875rem}.css-qwkna7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,padding-top 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding:0px 12px;min-width:80px;max-width:168px;color:var(--mui-palette-text-secondary);flex-direction:column;flex:1;padding-top:14px}.css-qwkna7.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-qwkna7{color-adjust:exact}}.css-qwkna7.Mui-selected{color:var(--mui-palette-primary-main)}.css-kbbgbi{font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.75rem;opacity:1;transition:font-size 0.2s ease 0ms,opacity 0.2s ease 0ms;transition-delay:0.1s;opacity:0;transition-delay:0s}.css-kbbgbi.Mui-selected{font-size:0.875rem}</style>
```

```tsx:LabelBottomNavigation.tsx
import * as React from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import FolderIcon from '@mui/icons-material/Folder';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function LabelBottomNavigation() {
  const [value, setValue] = React.useState('recents');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <BottomNavigation sx={{ width: 500 }} value={value} onChange={handleChange}>
      <BottomNavigationAction
        label="Recents"
        value="recents"
        icon={<RestoreIcon />}
      />
      <BottomNavigationAction
        label="Favorites"
        value="favorites"
        icon={<FavoriteIcon />}
      />
      <BottomNavigationAction
        label="Nearby"
        value="nearby"
        icon={<LocationOnIcon />}
      />
      <BottomNavigationAction label="Folder" value="folder" icon={<FolderIcon />} />
    </BottomNavigation>
  );
}
```

## 固定の配置（Fixed positioning）

このデモでは、画面上の内容の量に関係なく、ボトムナビゲーションを下に固定しています。

デモ「FixedBottomNavigation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-bottom-navigation/#fixed-positioning)）

:::details FixedBottomNavigation.tsx（コード、110行）
```tsx:FixedBottomNavigation.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ArchiveIcon from '@mui/icons-material/Archive';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';

function refreshMessages(): MessageExample[] {
  const getRandomInt = (max: number) => Math.floor(Math.random() * Math.floor(max));

  return Array.from(new Array(50)).map(
    () => messageExamples[getRandomInt(messageExamples.length)],
  );
}

export default function FixedBottomNavigation() {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const [messages, setMessages] = React.useState(() => refreshMessages());

  React.useEffect(() => {
    (ref.current as HTMLDivElement).ownerDocument.body.scrollTop = 0;
    setMessages(refreshMessages());
  }, [value, setMessages]);

  return (
    <Box sx={{ pb: 7 }} ref={ref}>
      <CssBaseline />
      <List>
        {messages.map(({ primary, secondary, person }, index) => (
          <ListItemButton key={index + person}>
            <ListItemAvatar>
              <Avatar alt="Profile Picture" src={person} />
            </ListItemAvatar>
            <ListItemText primary={primary} secondary={secondary} />
          </ListItemButton>
        ))}
      </List>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
          <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
          <BottomNavigationAction label="Archive" icon={<ArchiveIcon />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}

interface MessageExample {
  primary: string;
  secondary: string;
  person: string;
}

const messageExamples: readonly MessageExample[] = [
  {
    primary: 'Brunch this week?',
    secondary: "I'll be in the neighbourhood this week. Let's grab a bite to eat",
    person: '/static/images/avatar/5.jpg',
  },
  {
    primary: 'Birthday Gift',
    secondary: `Do you have a suggestion for a good present for John on his work
      anniversary. I am really confused & would love your thoughts on it.`,
    person: '/static/images/avatar/1.jpg',
  },
  {
    primary: 'Recipe to try',
    secondary: 'I am try out this new BBQ recipe, I think this might be amazing',
    person: '/static/images/avatar/2.jpg',
  },
  {
    primary: 'Yes!',
    secondary: 'I have the tickets to the ReactConf for this year.',
    person: '/static/images/avatar/3.jpg',
  },
  {
    primary: "Doctor's Appointment",
    secondary: 'My appointment for the doctor was rescheduled for next Saturday.',
    person: '/static/images/avatar/4.jpg',
  },
  {
    primary: 'Discussion',
    secondary: `Menus that are generated by the bottom app bar (such as a bottom
      navigation drawer or overflow menu) open as bottom sheets at a higher elevation
      than the bar.`,
    person: '/static/images/avatar/5.jpg',
  },
  {
    primary: 'Summer BBQ',
    secondary: `Who wants to have a cookout this weekend? I just got some furniture
      for my backyard and would love to fire up the grill.`,
    person: '/static/images/avatar/1.jpg',
  },
];
```
:::

## サードパーティのルーティングのライブラリ（Third-party routing library）

よくある使い方の1つは、サーバーとのHTTPの往復をせずに、クライアントだけで画面を移動することです。この使い方のために、`BottomNavigationAction`コンポーネントには`component` propがあります。[詳しいガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-routing#%E3%83%AB%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E3%81%AE%E3%83%A9%E3%82%A4%E3%83%96%E3%83%A9%E3%83%AA%EF%BC%88routing-libraries%EF%BC%89)を参照してください。

# パンくずリスト（Breadcrumbs）

パンくずリストは、サイトの階層の中でのページの位置を見えるようにするリンクの並びで、どの上位の階層へも移動できるようにします。

:::message
【この本の注釈】このページの要点
- 区切りの文字は、文字列やSVGのアイコンに替えられます
- 項目が多いときは折りたたんで表示し、折りたたんだリンクをMenuで出す方法もあります
- `Breadcrumbs`には`aria-label`で説明を付けます
:::

## 基本のパンくずリスト（Basic breadcrumbs）

デモ「BasicBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#basic-breadcrumbs)）

```html-embed
<div class="mui-demo"><div role="presentation"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">MUI</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Core</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1fyzml1">Breadcrumbs</p></li></ol></nav></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-34zh2v{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.css-34zh2v:hover{text-decoration:underline}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-1fyzml1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-primary)}</style>
```

```tsx
<Breadcrumbs aria-label="breadcrumb">
  <Link underline="hover" color="inherit" href="/">
    MUI
  </Link>
  <Link
    underline="hover"
    color="inherit"
    href="/material-ui/getting-started/installation/"
  >
    Core
  </Link>
  <Typography sx={{ color: 'text.primary' }}>Breadcrumbs</Typography>
</Breadcrumbs>
```

:::details BasicBreadcrumbs.tsx（コードの全体、29行）
```tsx:BasicBreadcrumbs.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function BasicBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          MUI
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          Core
        </Link>
        <Typography sx={{ color: 'text.primary' }}>Breadcrumbs</Typography>
      </Breadcrumbs>
    </div>
  );
}
```
:::

## 最後の項目を操作できるようにする（Active last breadcrumb）

最後の項目も操作できるままにします。

デモ「ActiveLastBreadcrumb」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#active-last-breadcrumb)）

```html-embed
<div class="mui-demo"><div role="presentation"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">MUI</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Core</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-3fflzu" aria-current="page">Breadcrumbs</a></li></ol></nav></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-34zh2v{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.css-34zh2v:hover{text-decoration:underline}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-3fflzu{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration:none;color:var(--mui-palette-text-primary)}.css-3fflzu:hover{text-decoration:underline}</style>
```

```tsx:ActiveLastBreadcrumb.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function ActiveLastBreadcrumb() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          MUI
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          Core
        </Link>
        <Link
          underline="hover"
          href="/material-ui/react-breadcrumbs/"
          aria-current="page"
          sx={{
            color: 'text.primary',
          }}
        >
          Breadcrumbs
        </Link>
      </Breadcrumbs>
    </div>
  );
}
```

## 独自の区切り（Custom separator）

次の例では、2つの文字列の区切りと、SVGのアイコンを使っています。

デモ「CustomSeparator」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#custom-separator)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">MUI</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">›</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Core</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">›</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1fyzml1">Breadcrumb</p></li></ol></nav><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">MUI</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">-</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Core</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">-</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1fyzml1">Breadcrumb</p></li></ol></nav><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">MUI</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Core</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1fyzml1">Breadcrumb</p></li></ol></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-34zh2v{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.css-34zh2v:hover{text-decoration:underline}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-1fyzml1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-primary)}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}</style>
```

```tsx
<Breadcrumbs separator="›" aria-label="breadcrumb">
  {breadcrumbs}
</Breadcrumbs>
<Breadcrumbs separator="-" aria-label="breadcrumb">
  {breadcrumbs}
</Breadcrumbs>
<Breadcrumbs
  separator={<NavigateNextIcon fontSize="small" />}
  aria-label="breadcrumb"
>
  {breadcrumbs}
</Breadcrumbs>
```

:::details CustomSeparator.tsx（コードの全体、48行）
```tsx:CustomSeparator.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

function handleClick(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function CustomSeparator() {
  const breadcrumbs = [
    <Link underline="hover" key="1" color="inherit" href="/" onClick={handleClick}>
      MUI
    </Link>,
    <Link
      underline="hover"
      key="2"
      color="inherit"
      href="/material-ui/getting-started/installation/"
      onClick={handleClick}
    >
      Core
    </Link>,
    <Typography key="3" sx={{ color: 'text.primary' }}>
      Breadcrumb
    </Typography>,
  ];

  return (
    <Stack spacing={2}>
      <Breadcrumbs separator="›" aria-label="breadcrumb">
        {breadcrumbs}
      </Breadcrumbs>
      <Breadcrumbs separator="-" aria-label="breadcrumb">
        {breadcrumbs}
      </Breadcrumbs>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        {breadcrumbs}
      </Breadcrumbs>
    </Stack>
  );
}
```
:::

## アイコン付きのパンくずリスト（Breadcrumbs with icons）

デモ「IconBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#breadcrumbs-with-icons)）

```html-embed
<div class="mui-demo"><div role="presentation"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-ust0ls"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-y9phya" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg>MUI</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-ust0ls"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-y9phya" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8"></path></svg>Core</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-7locse"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-y9phya" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2M6 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m0 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m12-8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m-4 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m4-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-4-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-4-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2"></path></svg>Breadcrumb</p></li></ol></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-ust0ls{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit;display:flex;align-items:center}.css-ust0ls:hover{text-decoration:underline}.css-y9phya{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:inherit;margin-right:calc(0.5 * var(--mui-spacing))}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-7locse{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);display:flex;align-items:center}</style>
```

```tsx:IconBreadcrumbs.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import HomeIcon from '@mui/icons-material/Home';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import GrainIcon from '@mui/icons-material/Grain';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function IconBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center' }}
          color="inherit"
          href="/"
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          MUI
        </Link>
        <Link
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center' }}
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          <WhatshotIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Core
        </Link>
        <Typography
          sx={{ color: 'text.primary', display: 'flex', alignItems: 'center' }}
        >
          <GrainIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Breadcrumb
        </Typography>
      </Breadcrumbs>
    </div>
  );
}
```

## 折りたたんだパンくずリスト（Collapsed breadcrumbs）

デモ「CollapsedBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#collapsed-breadcrumbs)）

```html-embed
<div class="mui-demo"><div role="presentation"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v">Home</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li><span class="MuiButtonBase-root css-wyqj30" aria-label="Show path" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1msfr0y" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg></span></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1fyzml1">Belts</p></li></ol></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-200:#eeeeee;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-200:#eeeeee;--mui-palette-grey-600:#757575;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-34zh2v{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.css-34zh2v:hover{text-decoration:underline}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-wyqj30{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;margin-left:calc(var(--mui-spacing) * 0.5);margin-right:calc(var(--mui-spacing) * 0.5);background-color:var(--mui-palette-grey-100);color:var(--mui-palette-grey-700);border-radius:2px}.css-wyqj30.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-wyqj30{color-adjust:exact}}.css-wyqj30:hover,.css-wyqj30:focus{background-color:var(--mui-palette-grey-200)}.css-wyqj30:active{box-shadow:none;background-color:rgb(209, 209, 209)}*:where([data-theme="dark"]) .css-wyqj30{background-color:var(--mui-palette-grey-700);color:var(--mui-palette-grey-100)}*:where([data-theme="dark"]) .css-wyqj30:hover,*:where([data-theme="dark"]) .css-wyqj30:focus{background-color:var(--mui-palette-grey-600)}*:where([data-theme="dark"]) .css-wyqj30:active{background-color:rgb(133, 133, 133)}.css-1msfr0y{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;width:24px;height:16px}.css-1fyzml1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-primary)}</style>
```

```tsx
<Breadcrumbs maxItems={2} aria-label="breadcrumb">
  <Link underline="hover" color="inherit" href="#">
    Home
  </Link>
  <Link underline="hover" color="inherit" href="#">
    Catalog
  </Link>
  <Link underline="hover" color="inherit" href="#">
    Accessories
  </Link>
  <Link underline="hover" color="inherit" href="#">
    New Collection
  </Link>
  <Typography sx={{ color: 'text.primary' }}>Belts</Typography>
</Breadcrumbs>
```

:::details CollapsedBreadcrumbs.tsx（コードの全体、31行）
```tsx:CollapsedBreadcrumbs.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function CollapsedBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs maxItems={2} aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="#">
          Home
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Catalog
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Accessories
        </Link>
        <Link underline="hover" color="inherit" href="#">
          New Collection
        </Link>
        <Typography sx={{ color: 'text.primary' }}>Belts</Typography>
      </Breadcrumbs>
    </div>
  );
}
```
:::

:::message
【この本の注釈】補足：項目の数が`maxItems`（既定値は`8`）を超えると折りたたみ、最初の`itemsBeforeCollapse`個（既定値は`1`）と最後の`itemsAfterCollapse`個（既定値は`1`）だけを表示します（根拠：MUI v9.6.0のBreadcrumbsの型）。
:::

## メニューで詰めて表示する（Condensed with menu）

別の方法として、Menuコンポーネントを足し、詰めたリンクをドロップダウンのリストで表示することも検討してください。

デモ「CondensedWithMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#condensed-with-menu)）

```html-embed
<div class="mui-demo"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumbs"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-117jj87">Breadcrumb 1</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorPrimary MuiIconButton-sizeSmall css-11bbyiu" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2"></path></svg></span></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-117jj87">Breadcrumb 5</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-117jj87">Breadcrumb 6</a></li></ol></nav></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-117jj87{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.css-11bbyiu{--IconButton-hoverBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:var(--mui-palette-primary-main);padding:5px;font-size:1.125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-117jj87:hover{text-decoration-color:inherit}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-11bbyiu.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-11bbyiu{color-adjust:exact}}.css-11bbyiu:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-11bbyiu:hover{background-color:transparent}}.css-11bbyiu.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-11bbyiu.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

:::details CondensedWithMenu.tsx（コード、51行）
```tsx:CondensedWithMenu.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

export default function CondensedWithMenu() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement> | null) => {
    if (event) {
      setAnchorEl(event.currentTarget);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <React.Fragment>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        aria-labelledby="with-menu-demo-breadcrumbs"
      >
        <MenuItem onClick={handleClose}>Breadcrumb 2</MenuItem>
        <MenuItem onClick={handleClose}>Breadcrumb 3</MenuItem>
        <MenuItem onClick={handleClose}>Breadcrumb 4</MenuItem>
      </Menu>
      <Breadcrumbs aria-label="breadcrumbs">
        <Link color="primary" href="#condensed-with-menu">
          Breadcrumb 1
        </Link>
        <IconButton color="primary" size="small" onClick={handleClick}>
          <MoreHorizIcon />
        </IconButton>
        <Link color="primary" href="#condensed-with-menu">
          Breadcrumb 5
        </Link>
        <Link color="primary" href="#condensed-with-menu">
          Breadcrumb 6
        </Link>
      </Breadcrumbs>
    </React.Fragment>
  );
}
```
:::

## カスタマイズ（Customization）

次はコンポーネントをカスタマイズする例です。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#customization)）

```html-embed
<div class="mui-demo"><div role="presentation"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-1p19i1x"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall MuiChip-icon css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><span class="MuiChip-label css-14vsv3w">Home</span></a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><a class="MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault css-1p19i1x"><span class="MuiChip-label css-14vsv3w">Catalog</span></a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><div class="MuiButtonBase-root MuiChip-root MuiChip-filled MuiChip-sizeMedium MuiChip-colorDefault MuiChip-deletable css-xbrxpi" tabindex="0" role="button"><span class="MuiChip-label css-14vsv3w">Accessories</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiChip-deleteIcon css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></div></li></ol></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-black, #000);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-700, #616161);color-scheme:light}[data-theme="dark"]{--mui-palette-common-black:#000;--mui-palette-common-white:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-700:#616161;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;--mui-palette-Chip-defaultAvatarColor:var(--mui-palette-common-white, #fff);--mui-palette-Chip-defaultIconColor:var(--mui-palette-grey-300, #e0e0e0);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-1p19i1x{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#f5f5f5;height:calc(3 * var(--mui-spacing));color:var(--mui-palette-text-primary);font-weight:400}.css-1p19i1x.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-1p19i1x .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-1p19i1x .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-1p19i1x .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-1p19i1x .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-1p19i1x .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-1p19i1x:hover,.css-1p19i1x:focus{background-color:rgb(230, 230, 230)}*:where([data-theme="dark"]) .css-1p19i1x:hover,*:where([data-theme="dark"]) .css-1p19i1x:focus{background-color:rgb(77, 77, 77)}.css-1p19i1x:active{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:rgb(215, 215, 215)}*:where([data-theme="dark"]) .css-1p19i1x:active{background-color:rgb(88, 88, 88)}*:where([data-theme="dark"]) .css-1p19i1x{background-color:#424242}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-14vsv3w{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-xbrxpi{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;cursor:unset;outline:0;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:#f5f5f5;height:calc(3 * var(--mui-spacing));color:var(--mui-palette-text-primary);font-weight:400}.css-xbrxpi.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xbrxpi{color-adjust:exact}}.css-xbrxpi.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity);pointer-events:none}.css-xbrxpi .MuiChip-avatar{margin-left:5px;margin-right:-6px;width:24px;height:24px;color:var(--mui-palette-Chip-defaultAvatarColor);font-size:0.75rem}.css-xbrxpi .MuiChip-icon{margin-left:5px;margin-right:-6px}.css-xbrxpi .MuiChip-deleteIcon{-webkit-tap-highlight-color:transparent;color:rgba(var(--mui-palette-text-primaryChannel) / 0.26);font-size:22px;cursor:pointer;margin:0 5px 0 -6px}.css-xbrxpi .MuiChip-deleteIcon:hover{color:rgba(var(--mui-palette-text-primaryChannel) / 0.4)}.css-xbrxpi .MuiChip-icon{color:var(--mui-palette-Chip-defaultIconColor)}.css-xbrxpi.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-xbrxpi:hover,.css-xbrxpi:focus{background-color:rgb(230, 230, 230)}*:where([data-theme="dark"]) .css-xbrxpi:hover,*:where([data-theme="dark"]) .css-xbrxpi:focus{background-color:rgb(77, 77, 77)}.css-xbrxpi:active{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:rgb(215, 215, 215)}*:where([data-theme="dark"]) .css-xbrxpi:active{background-color:rgb(88, 88, 88)}*:where([data-theme="dark"]) .css-xbrxpi{background-color:#424242}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

```tsx
<Breadcrumbs aria-label="breadcrumb">
  <StyledBreadcrumb
    component="a"
    href="#"
    label="Home"
    icon={<HomeIcon fontSize="small" />}
  />
  <StyledBreadcrumb component="a" href="#" label="Catalog" />
  <StyledBreadcrumb
    label="Accessories"
    deleteIcon={<ExpandMoreIcon />}
    onDelete={handleClick}
  />
</Breadcrumbs>
```

:::details CustomizedBreadcrumbs.tsx（コードの全体、57行）
```tsx:CustomizedBreadcrumbs.tsx
import * as React from 'react';
import { emphasize, styled } from '@mui/material/styles';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const StyledBreadcrumb = styled(Chip)(({ theme }) => {
  return {
    backgroundColor: theme.palette.grey[100],
    height: theme.spacing(3),
    color: (theme.vars || theme).palette.text.primary,
    fontWeight: theme.typography.fontWeightRegular,
    '&:hover, &:focus': {
      backgroundColor: emphasize(theme.palette.grey[100], 0.06),
      ...theme.applyStyles('dark', {
        backgroundColor: emphasize(theme.palette.grey[800], 0.06),
      }),
    },
    '&:active': {
      boxShadow: theme.shadows[1],
      backgroundColor: emphasize(theme.palette.grey[100], 0.12),
      ...theme.applyStyles('dark', {
        backgroundColor: emphasize(theme.palette.grey[800], 0.12),
      }),
    },
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  };
}) as typeof Chip; // TypeScript only: need a type cast here because https://github.com/Microsoft/TypeScript/issues/26591

function handleClick(event: React.MouseEvent<Element, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function CustomizedBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <StyledBreadcrumb
          component="a"
          href="#"
          label="Home"
          icon={<HomeIcon fontSize="small" />}
        />
        <StyledBreadcrumb component="a" href="#" label="Catalog" />
        <StyledBreadcrumb
          label="Accessories"
          deleteIcon={<ExpandMoreIcon />}
          onDelete={handleClick}
        />
      </Breadcrumbs>
    </div>
  );
}
```
:::

## react-routerとの連携（Integration with react-router）

デモ「RouterBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#integration-with-react-router)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-12hg614"><nav class="MuiTypography-root MuiTypography-body1 MuiBreadcrumbs-root css-1vve7dy" aria-label="breadcrumb"><ol class="MuiBreadcrumbs-ol css-51eq8m"><li class="MuiBreadcrumbs-li"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-34zh2v" data-discover="true">Home</a></li><li aria-hidden="true" class="MuiBreadcrumbs-separator css-1nd5pgh">/</li><li class="MuiBreadcrumbs-li"><p class="MuiTypography-root MuiTypography-body1 css-1fyzml1">Inbox</p></li></ol></nav><nav class="MuiBox-root css-zxaf7v" aria-label="mailbox folders"><ul class="MuiList-root MuiList-padding css-1wduhak"><li><a class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-1didq8p" tabindex="0" data-discover="true"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Inbox</span></div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"></path></svg></a></li><li class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-entered css-1cbf1l2" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><ul class="MuiList-root css-11fhglq"><li><a class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-1nmhrwr" tabindex="0" data-discover="true"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Important</span></div></a></li></ul></div></div></li><li><a class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-1didq8p" tabindex="0" data-discover="true"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Trash</span></div></a></li><li><a class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-1didq8p" tabindex="0" data-discover="true"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Spam</span></div></a></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-12hg614{display:flex;flex-direction:column;width:360px}.css-1vve7dy{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-34zh2v{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.css-34zh2v:hover{text-decoration:underline}.css-1nd5pgh{display:flex;user-select:none;margin-left:8px;margin-right:8px}.css-1fyzml1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-primary)}.css-zxaf7v{background-color:var(--mui-palette-background-paper);margin-top:var(--mui-spacing)}.css-1wduhak{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.css-1didq8p{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px}.css-1didq8p.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1didq8p{color-adjust:exact}}.css-1didq8p:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1didq8p:hover{background-color:transparent}}.css-1didq8p.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1didq8p.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1didq8p.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1didq8p.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-1didq8p.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1didq8p.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1cbf1l2{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;overflow:visible}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-11fhglq{list-style:none;margin:0;padding:0;position:relative}.css-1nmhrwr{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px;padding-left:calc(4 * var(--mui-spacing))}.css-1nmhrwr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1nmhrwr{color-adjust:exact}}.css-1nmhrwr:hover{text-decoration:none;background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1nmhrwr:hover{background-color:transparent}}.css-1nmhrwr.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1nmhrwr.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1nmhrwr.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1nmhrwr.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}}.css-1nmhrwr.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1nmhrwr.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

:::details RouterBreadcrumbs.tsx（コード、122行）
```tsx:RouterBreadcrumbs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import type { LinkProps } from '@mui/material/Link';
import Link from '@mui/material/Link';
import type { ListItemProps } from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import Collapse from '@mui/material/Collapse';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import {
  Link as RouterLink,
  Route,
  Routes,
  MemoryRouter,
  useLocation,
} from 'react-router';

interface ListItemLinkProps extends ListItemProps {
  to: string;
  open?: boolean;
}

const breadcrumbNameMap: { [key: string]: string } = {
  '/inbox': 'Inbox',
  '/inbox/important': 'Important',
  '/trash': 'Trash',
  '/spam': 'Spam',
  '/drafts': 'Drafts',
};

function ListItemLink(props: ListItemLinkProps) {
  const { to, open, ...other } = props;
  const primary = breadcrumbNameMap[to];

  let icon = null;
  if (open != null) {
    icon = open ? <ExpandLess /> : <ExpandMore />;
  }

  return (
    <li>
      <ListItemButton component={RouterLink as any} to={to} {...other}>
        <ListItemText primary={primary} />
        {icon}
      </ListItemButton>
    </li>
  );
}

interface LinkRouterProps extends LinkProps {
  to: string;
  replace?: boolean;
}

function LinkRouter(props: LinkRouterProps) {
  return <Link {...props} component={RouterLink as any} />;
}

function Page() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <Breadcrumbs aria-label="breadcrumb">
      <LinkRouter underline="hover" color="inherit" to="/">
        Home
      </LinkRouter>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;

        return last ? (
          <Typography key={to} sx={{ color: 'text.primary' }}>
            {breadcrumbNameMap[to]}
          </Typography>
        ) : (
          <LinkRouter underline="hover" color="inherit" to={to} key={to}>
            {breadcrumbNameMap[to]}
          </LinkRouter>
        );
      })}
    </Breadcrumbs>
  );
}

export default function RouterBreadcrumbs() {
  const [open, setOpen] = React.useState(true);

  const handleClick = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  return (
    <MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
      <Box sx={{ display: 'flex', flexDirection: 'column', width: 360 }}>
        <Routes>
          <Route path="*" element={<Page />} />
        </Routes>
        <Box
          sx={{ bgcolor: 'background.paper', mt: 1 }}
          component="nav"
          aria-label="mailbox folders"
        >
          <List>
            <ListItemLink to="/inbox" open={open} onClick={handleClick} />
            <Collapse component="li" in={open} timeout="auto" unmountOnExit>
              <List disablePadding>
                <ListItemLink sx={{ pl: 4 }} to="/inbox/important" />
              </List>
            </Collapse>
            <ListItemLink to="/trash" />
            <ListItemLink to="/spam" />
          </List>
        </Box>
      </Box>
    </MemoryRouter>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/）

`Breadcrumbs`コンポーネントには、必ず`aria-label`で説明を付けてください。

このコンポーネントのアクセシビリティは、次の点に支えられています。

- リンクの並びを、順序付きのリスト（`<ol>`要素）で組み立てています。
- リンクの間にある見た目の区切りをスクリーンリーダーが読み上げないように、`aria-hidden`で隠しています。
- `aria-label`でラベルを付けたnav要素が、この構造をパンくずリストとして示し、見つけやすいようにナビゲーションのランドマークにしています。

# リンク（Links）

Linkコンポーネントを使うと、テーマの色とタイポグラフィのスタイルで、アンカー要素を簡単にカスタマイズできます。

:::message
【この本の注釈】このページの要点
- LinkはTypographyの上に作られているので、Typographyのpropsを使えます
- Typographyと違い、既定値は`color="primary"`と`variant="inherit"`です
- 下線の出し方は`underline` propで決め、既定は`always`です
- ルーティングのライブラリと組み合わせるには`component` propを使います
- 意味のあるhrefが無いリンクは、`<button>`要素でレンダーします
:::

## 基本のリンク（Basic links）

Linkコンポーネントは[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントの上に作られています。つまり、Typographyのpropsを使えます。

デモ「Links」（[公式サイトで動きを見る](https://mui.com/material-ui/react-link/#basic-links)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1fv2hlr"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-117jj87">Link</a><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-1wrtcq1">color="inherit"</a><a class="MuiTypography-root MuiTypography-body2 MuiLink-root MuiLink-underlineAlways css-pwe6bq">variant="body2"</a></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-117jj87{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.css-pwe6bq{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1fv2hlr{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1fv2hlr>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-117jj87:hover{text-decoration-color:inherit}.css-1wrtcq1{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:underline;color:inherit}.css-1wrtcq1:hover{text-decoration-color:inherit}.css-pwe6bq:hover{text-decoration-color:inherit}</style>
```

```tsx
<Link href="#">Link</Link>
<Link href="#" color="inherit">
  {'color="inherit"'}
</Link>
<Link href="#" variant="body2">
  {'variant="body2"'}
</Link>
```

:::details Links.tsx（コードの全体、27行）
```tsx:Links.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

const preventDefault = (event: React.SyntheticEvent) => event.preventDefault();

export default function Links() {
  return (
    <Box
      sx={{
        typography: 'body1',
        '& > :not(style) ~ :not(style)': {
          ml: 2,
        },
      }}
      onClick={preventDefault}
    >
      <Link href="#">Link</Link>
      <Link href="#" color="inherit">
        {'color="inherit"'}
      </Link>
      <Link href="#" variant="body2">
        {'variant="body2"'}
      </Link>
    </Box>
  );
}
```
:::

ただし、Linkコンポーネントには、Typographyコンポーネントとは異なる既定のpropsがあります。

- `color="primary"`。リンクは目立つ必要があるからです。
- `variant="inherit"`。リンクはほとんどの場合、Typographyコンポーネントの子として使われるからです。

## 下線（Underline）

`underline` propで、下線の出し方を設定できます。既定は`always`です。

デモ「UnderlineLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-link/#underline)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-15wfn6w"><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineNone css-eau99j">underline="none"</a><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineHover css-ryndpl">underline="hover"</a><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways css-117jj87">underline="always"</a></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-117jj87{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-15wfn6w{display:flex;flex-wrap:wrap;justify-content:center;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-15wfn6w>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.css-eau99j{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration:none}.css-ryndpl{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration:none}.css-ryndpl:hover{text-decoration:underline}.css-117jj87:hover{text-decoration-color:inherit}</style>
```

```tsx
<Link href="#" underline="none">
  {'underline="none"'}
</Link>
<Link href="#" underline="hover">
  {'underline="hover"'}
</Link>
<Link href="#" underline="always">
  {'underline="always"'}
</Link>
```

:::details UnderlineLink.tsx（コードの全体、32行）
```tsx:UnderlineLink.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

const preventDefault = (event: React.SyntheticEvent) => event.preventDefault();

export default function UnderlineLink() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        typography: 'body1',
        '& > :not(style) ~ :not(style)': {
          ml: 2,
        },
      }}
      onClick={preventDefault}
    >
      <Link href="#" underline="none">
        {'underline="none"'}
      </Link>
      <Link href="#" underline="hover">
        {'underline="hover"'}
      </Link>
      <Link href="#" underline="always">
        {'underline="always"'}
      </Link>
    </Box>
  );
}
```
:::

:::message
【この本の注釈】補足：`underline`に渡せるのは`'none'`・`'hover'`・`'always'`の3つです（根拠：MUI v9.6.0のLinkの型）。
:::

## 外部のルーティングのライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントだけで画面を移動するものがあります。`Link`コンポーネントには、この使い方のための`component` propがあります。[より詳しい手引き](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-routing#link)を参照してください。

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/link/）

- リンクの内容には、「ここをクリック」や「移動」のような一般的な説明を避けてください。代わりに、[具体的な説明](https://developers.google.com/web/tools/lighthouse/audits/descriptive-link-text)を使います。
- 利用者にとって最もよい体験にするには、リンクをページの文章から目立たせてください。たとえば、既定の`underline="always"`の動作をそのまま使えます。
- リンクに意味のあるhrefが無いなら、[`<button>`要素を使ってレンダーしてください](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/anchor-is-valid.md)。次のデモは、`<button>`で正しくリンクする方法を示しています。

デモ「ButtonLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-link/#accessibility)）

```html-embed
<div class="mui-demo"><span class="MuiTypography-root MuiTypography-body2 MuiLink-root MuiLink-underlineAlways MuiLink-button css-mv9q7z" role="button" style="text-align: center;">Button Link</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-mv9q7z{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor);position:relative;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;border-radius:0px;padding:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-mv9q7z:hover{text-decoration-color:inherit}.css-mv9q7z.Mui-focusVisible{outline:auto}</style>
```

```tsx
<Link
  component="button"
  variant="body2"
  onClick={() => {
    console.info("I'm a button.");
  }}
>
  Button Link
</Link>
```

:::details ButtonLink.tsx（コードの全体、15行）
```tsx:ButtonLink.tsx
import Link from '@mui/material/Link';

export default function ButtonLink() {
  return (
    <Link
      component="button"
      variant="body2"
      onClick={() => {
        console.info("I'm a button.");
      }}
    >
      Button Link
    </Link>
  );
}
```
:::

### キーボードのアクセシビリティ（Keyboard accessibility）

- 利用者が`Tab`キーを押したとき、操作できる要素には筋の通った順番でフォーカスが移るようにしてください。
- 利用者が`Enter`を押してリンクを開けるようにしてください。

### スクリーンリーダーのアクセシビリティ（Screen reader accessibility）

- リンクにフォーカスが移ったとき、スクリーンリーダーはリンクの内容がわかる名前を読み上げるべきです。リンクが新しいウィンドウやブラウザーのタブで開くなら、スクリーンリーダーの利用者に知らせるために[`aria-label`](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA8)を付けてください。たとえば「詳しくは、新しいウィンドウで開く概要（About）のページを見てください。」のようにします。

# ページ送り（Pagination）

Paginationコンポーネントを使うと、利用者は複数のページの中から特定のページを選べます。

:::message
【この本の注釈】このページの要点
- Paginationには、枠付き・角の丸い形・大きさの違いなどの見た目があります
- 最初と最後のページへのボタンの表示や、前後のページへのボタンの非表示を選べます
- 現在のページの両側に出す数は`siblingCount`、先頭と末尾に出す数は`boundaryCount`で決めます
- 見た目を自前で作るときは`usePagination`フックを使い、表のページ送りには`TablePagination`を使います
- `Pagination`の`page`は1から、`TablePagination`の`page`は0から数えます
:::

## 基本のページ送り（Basic pagination）

デモ「BasicPagination」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#basic-pagination)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary Mui-disabled MuiPaginationItem-previousNext css-shgfq8" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary Mui-selected MuiPaginationItem-page css-shgfq8" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-shgfq8" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-shgfq8" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-shgfq8" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-shgfq8" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-shgfq8" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-previousNext css-shgfq8" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary Mui-disabled MuiPaginationItem-previousNext css-1tjs6w2" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary Mui-selected MuiPaginationItem-page css-1tjs6w2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-1tjs6w2" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-1tjs6w2" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-1tjs6w2" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-1tjs6w2" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-1tjs6w2" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-previousNext css-1tjs6w2" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-dark:#7b1fa2;--mui-palette-secondary-contrastText:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-dark:#ab47bc;--mui-palette-secondary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-shgfq8{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-shgfq8.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-shgfq8{color-adjust:exact}}.css-shgfq8.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-shgfq8.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-shgfq8:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-shgfq8:hover{background-color:transparent}}.css-shgfq8.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-shgfq8.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-shgfq8.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-shgfq8.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-shgfq8.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-shgfq8.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-shgfq8.Mui-selected{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.css-shgfq8.Mui-selected:hover{background-color:var(--mui-palette-primary-dark)}@media (hover: none){.css-shgfq8.Mui-selected:hover{background-color:var(--mui-palette-primary-main)}}.css-shgfq8.Mui-selected.Mui-focusVisible{background-color:var(--mui-palette-primary-dark)}.css-shgfq8.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1tjs6w2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1tjs6w2.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1tjs6w2{color-adjust:exact}}.css-1tjs6w2.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1tjs6w2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1tjs6w2:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1tjs6w2:hover{background-color:transparent}}.css-1tjs6w2.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-1tjs6w2.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1tjs6w2.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-1tjs6w2.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1tjs6w2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-1tjs6w2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1tjs6w2.Mui-selected{color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.css-1tjs6w2.Mui-selected:hover{background-color:var(--mui-palette-secondary-dark)}@media (hover: none){.css-1tjs6w2.Mui-selected:hover{background-color:var(--mui-palette-secondary-main)}}.css-1tjs6w2.Mui-selected.Mui-focusVisible{background-color:var(--mui-palette-secondary-dark)}.css-1tjs6w2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

```tsx
<Pagination count={10} />
<Pagination count={10} color="primary" />
<Pagination count={10} color="secondary" />
<Pagination count={10} disabled />
```

:::details BasicPagination.tsx（コードの全体、13行）
```tsx:BasicPagination.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function BasicPagination() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} />
      <Pagination count={10} color="primary" />
      <Pagination count={10} color="secondary" />
      <Pagination count={10} disabled />
    </Stack>
  );
}
```
:::

## 枠付きのページ送り（Outlined pagination）

デモ「PaginationOutlined」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#outlined-pagination)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-outlined css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-pujnd7" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-pujnd7" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-page css-pujnd7" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-page css-pujnd7" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-page css-pujnd7" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-page css-pujnd7" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-page css-pujnd7" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-previousNext css-pujnd7" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-outlined css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary Mui-disabled MuiPaginationItem-previousNext css-1u9tzt" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary Mui-selected MuiPaginationItem-page css-1u9tzt" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-1u9tzt" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-1u9tzt" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-1u9tzt" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-1u9tzt" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-page css-1u9tzt" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorPrimary MuiPaginationItem-previousNext css-1u9tzt" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-outlined css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary Mui-disabled MuiPaginationItem-previousNext css-hjy7qr" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary Mui-selected MuiPaginationItem-page css-hjy7qr" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-hjy7qr" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-hjy7qr" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-hjy7qr" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-hjy7qr" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-page css-hjy7qr" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular MuiPaginationItem-colorSecondary MuiPaginationItem-previousNext css-hjy7qr" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-outlined css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-pujnd7" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled Mui-selected MuiPaginationItem-page css-pujnd7" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-pujnd7" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-pujnd7" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-pujnd7" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-pujnd7" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-page css-pujnd7" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-pujnd7" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activatedOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-activatedOpacity:0.24;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-pujnd7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-pujnd7.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-pujnd7{color-adjust:exact}}.css-pujnd7.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-pujnd7.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-pujnd7:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-pujnd7:hover{background-color:transparent}}.css-pujnd7.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-pujnd7.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-pujnd7.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-pujnd7.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-pujnd7.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-pujnd7.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1u9tzt{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-1u9tzt.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1u9tzt{color-adjust:exact}}.css-1u9tzt.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1u9tzt.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1u9tzt:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1u9tzt:hover{background-color:transparent}}.css-1u9tzt.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-1u9tzt.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1u9tzt.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-1u9tzt.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1u9tzt.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-1u9tzt.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}.css-1u9tzt.Mui-selected{color:var(--mui-palette-primary-main);border:1px solid rgba(var(--mui-palette-primary-mainChannel) / 0.5);background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity)))}.css-1u9tzt.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity) + var(--mui-palette-action-focusOpacity)))}@media (hover: none){.css-1u9tzt.Mui-selected:hover{background-color:transparent}}.css-1u9tzt.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-hjy7qr{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-hjy7qr.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-hjy7qr{color-adjust:exact}}.css-hjy7qr.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-hjy7qr.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-hjy7qr:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-hjy7qr:hover{background-color:transparent}}.css-hjy7qr.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-hjy7qr.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-hjy7qr.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-hjy7qr.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-hjy7qr.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-hjy7qr.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}.css-hjy7qr.Mui-selected{color:var(--mui-palette-secondary-main);border:1px solid rgba(var(--mui-palette-secondary-mainChannel) / 0.5);background-color:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity)))}.css-hjy7qr.Mui-selected:hover{background-color:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity) + var(--mui-palette-action-focusOpacity)))}@media (hover: none){.css-hjy7qr.Mui-selected:hover{background-color:transparent}}.css-hjy7qr.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity) + var(--mui-palette-action-focusOpacity)))}</style>
```

```tsx
<Pagination count={10} variant="outlined" />
<Pagination count={10} variant="outlined" color="primary" />
<Pagination count={10} variant="outlined" color="secondary" />
<Pagination count={10} variant="outlined" disabled />
```

:::details PaginationOutlined.tsx（コードの全体、13行）
```tsx:PaginationOutlined.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationOutlined() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} variant="outlined" />
      <Pagination count={10} variant="outlined" color="primary" />
      <Pagination count={10} variant="outlined" color="secondary" />
      <Pagination count={10} variant="outlined" disabled />
    </Stack>
  );
}
```
:::

## 角の丸いページ送り（Rounded pagination）

デモ「PaginationRounded」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#rounded-pagination)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded Mui-disabled MuiPaginationItem-previousNext css-2dwq5c" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded Mui-selected MuiPaginationItem-page css-2dwq5c" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-page css-2dwq5c" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-page css-2dwq5c" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-page css-2dwq5c" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-page css-2dwq5c" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-page css-2dwq5c" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-rounded MuiPaginationItem-previousNext css-2dwq5c" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-outlined css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded Mui-disabled MuiPaginationItem-previousNext css-1541poi" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded Mui-selected MuiPaginationItem-page css-1541poi" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-page css-1541poi" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-page css-1541poi" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-page css-1541poi" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-page css-1541poi" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-page css-1541poi" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-outlined MuiPaginationItem-rounded MuiPaginationItem-previousNext css-1541poi" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-2dwq5c{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius)}.css-2dwq5c.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-2dwq5c{color-adjust:exact}}.css-2dwq5c.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-2dwq5c.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-2dwq5c:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-2dwq5c:hover{background-color:transparent}}.css-2dwq5c.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-2dwq5c.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-2dwq5c.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-2dwq5c.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-2dwq5c.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-2dwq5c.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1541poi{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);border:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-1541poi.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1541poi{color-adjust:exact}}.css-1541poi.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1541poi.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1541poi:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1541poi:hover{background-color:transparent}}.css-1541poi.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-1541poi.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1541poi.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-1541poi.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1541poi.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-1541poi.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}</style>
```

```tsx
<Pagination count={10} shape="rounded" />
<Pagination count={10} variant="outlined" shape="rounded" />
```

:::details PaginationRounded.tsx（コードの全体、11行）
```tsx:PaginationRounded.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationRounded() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} shape="rounded" />
      <Pagination count={10} variant="outlined" shape="rounded" />
    </Stack>
  );
}
```
:::

## ページ送りの大きさ（Pagination size）

デモ「PaginationSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#pagination-size)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-1iz9tb4" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-w9r53w" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-1iz9tb4" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-1iz9tb4" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-1iz9tb4" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-1iz9tb4" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-1iz9tb4" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-ie27a2">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-1iz9tb4" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeSmall MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-1iz9tb4" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-w9r53w" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-90bsm6" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-12nsj88" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-90bsm6" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-90bsm6" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-90bsm6" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-90bsm6" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-90bsm6" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1tlr80r">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-90bsm6" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeLarge MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-90bsm6" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-12nsj88" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-1iz9tb4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.css-1iz9tb4.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1iz9tb4{color-adjust:exact}}.css-1iz9tb4.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-1iz9tb4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-1iz9tb4:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-1iz9tb4:hover{background-color:transparent}}.css-1iz9tb4.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-1iz9tb4.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1iz9tb4.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-1iz9tb4.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-1iz9tb4.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-1iz9tb4.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-w9r53w{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px;font-size:1.125rem}.css-ie27a2{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto;min-width:26px;border-radius:13px;margin:0 1px;padding:0 4px}.css-ie27a2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-90bsm6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;min-width:40px;height:40px;border-radius:20px;padding:0 10px;font-size:0.9375rem}.css-90bsm6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-90bsm6{color-adjust:exact}}.css-90bsm6.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-90bsm6.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-90bsm6:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-90bsm6:hover{background-color:transparent}}.css-90bsm6.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-90bsm6.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-90bsm6.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-90bsm6.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-90bsm6.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-90bsm6.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-12nsj88{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px;font-size:1.375rem}.css-1tlr80r{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto;min-width:40px;border-radius:20px;padding:0 10px;font-size:0.9375rem}.css-1tlr80r.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination count={10} size="small" />
<Pagination count={10} />
<Pagination count={10} size="large" />
```

:::details PaginationSize.tsx（コードの全体、12行）
```tsx:PaginationSize.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationSize() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} size="small" />
      <Pagination count={10} />
      <Pagination count={10} size="large" />
    </Stack>
  );
}
```
:::

## ボタン（Buttons）

必要に応じて、最初のページと最後のページへのボタンを有効にしたり、前のページと次のページへのボタンを無効にしたりできます。

デモ「PaginationButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#buttons)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-firstLast css-40p1i3" aria-label="Go to first page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"></path></svg></span></li><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-firstLast css-40p1i3" aria-label="Go to last page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination count={10} showFirstButton showLastButton />
<Pagination count={10} hidePrevButton hideNextButton />
```

:::details PaginationButtons.tsx（コードの全体、11行）
```tsx:PaginationButtons.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationButtons() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} showFirstButton showLastButton />
      <Pagination count={10} hidePrevButton hideNextButton />
    </Stack>
  );
}
```
:::

## アイコンのカスタマイズ（Custom icons）

操作のアイコンはカスタマイズできます。

デモ「CustomIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#custom-icons)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination
  count={10}
  renderItem={(item) => (
    <PaginationItem
      slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
      {...item}
    />
  )}
/>
```

:::details CustomIcons.tsx（コードの全体、21行）
```tsx:CustomIcons.tsx
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function CustomIcons() {
  return (
    <Stack spacing={2}>
      <Pagination
        count={10}
        renderItem={(item) => (
          <PaginationItem
            slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
            {...item}
          />
        )}
      />
    </Stack>
  );
}
```
:::

## ページの範囲（Pagination ranges）

現在のページの両側にいくつの数字を表示するかを`siblingCount` propで、最初と最後のページ番号の隣にいくつ表示するかを`boundaryCount` propで指定できます。

デモ「PaginationRanges」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#pagination-ranges)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 1" role="button">1</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 6" role="button">6</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 11" role="button">11</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 1" role="button">1</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 6" role="button">6</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 7" role="button">7</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 11" role="button">11</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav> <nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 6" role="button">6</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 11" role="button">11</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 6" role="button">6</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 7" role="button">7</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 11" role="button">11</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Pagination count={11} defaultPage={6} siblingCount={0} />
<Pagination count={11} defaultPage={6} /> {/* Default ranges */}
<Pagination count={11} defaultPage={6} siblingCount={0} boundaryCount={2} />
<Pagination count={11} defaultPage={6} boundaryCount={2} />
```

:::details PaginationRanges.tsx（コードの全体、13行）
```tsx:PaginationRanges.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationRanges() {
  return (
    <Stack spacing={2}>
      <Pagination count={11} defaultPage={6} siblingCount={0} />
      <Pagination count={11} defaultPage={6} /> {/* Default ranges */}
      <Pagination count={11} defaultPage={6} siblingCount={0} boundaryCount={2} />
      <Pagination count={11} defaultPage={6} boundaryCount={2} />
    </Stack>
  );
}
```
:::

## 制御されたページ送り（Controlled pagination）

デモ「PaginationControlled」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#controlled-pagination)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-npyunk"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Page: 1</p><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><span class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to previous page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 2" role="button">2</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 3" role="button">3</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 4" role="button">4</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 5" role="button">5</span></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" aria-label="Go to page 10" role="button">10</span></li><li><span class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" aria-label="Go to next page" role="button"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-npyunk{display:flex;flex-direction:column}.css-npyunk>:not(style):not(style){margin:0}.css-npyunk>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<Typography>Page: {page}</Typography>
<Pagination count={10} page={page} onChange={handleChange} />
```

:::details PaginationControlled.tsx（コードの全体、18行）
```tsx:PaginationControlled.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationControlled() {
  const [page, setPage] = React.useState(1);
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <Stack spacing={2}>
      <Typography>Page: {page}</Typography>
      <Pagination count={10} page={page} onChange={handleChange} />
    </Stack>
  );
}
```
:::

## ルーターとの連携（Router integration）

デモ「PaginationLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#router-integration)）

```html-embed
<div class="mui-demo"><nav aria-label="pagination navigation" class="MuiPagination-root MuiPagination-text css-1xdhyk6"><ul class="MuiPagination-ul css-51eq8m"><li><a class="MuiButtonBase-root Mui-disabled MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-disabled MuiPaginationItem-previousNext css-40p1i3" tabindex="-1" aria-disabled="true" aria-label="Go to previous page" data-discover="true"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></a></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular Mui-selected MuiPaginationItem-page css-40p1i3" tabindex="0" aria-current="page" aria-label="page 1" data-discover="true">1</a></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" tabindex="0" aria-label="Go to page 2" data-discover="true">2</a></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" tabindex="0" aria-label="Go to page 3" data-discover="true">3</a></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" tabindex="0" aria-label="Go to page 4" data-discover="true">4</a></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" tabindex="0" aria-label="Go to page 5" data-discover="true">5</a></li><li><div class="MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-ellipsis css-1itfdgg">…</div></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-page css-40p1i3" tabindex="0" aria-label="Go to page 10" data-discover="true">10</a></li><li><a class="MuiButtonBase-root MuiPaginationItem-root MuiPaginationItem-sizeMedium MuiPaginationItem-text MuiPaginationItem-circular MuiPaginationItem-previousNext css-40p1i3" tabindex="0" aria-label="Go to next page" data-discover="true"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiPaginationItem-icon css-1fxiafs" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></a></li></ul></nav></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selected:rgba(0, 0, 0, 0.08);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:0 0 0;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selected:rgba(255, 255, 255, 0.16);--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-focusOpacity:0.12;--mui-palette-action-selectedChannel:255 255 255;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-51eq8m{display:flex;flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.css-40p1i3{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);transition:color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-40p1i3.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-40p1i3{color-adjust:exact}}.css-40p1i3.Mui-focusVisible{background-color:var(--mui-palette-action-focus)}.css-40p1i3.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.css-40p1i3:hover{background-color:var(--mui-palette-action-hover)}@media (hover: none){.css-40p1i3:hover{background-color:transparent}}.css-40p1i3.Mui-selected{background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected:hover{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-40p1i3.Mui-selected:hover{background-color:var(--mui-palette-action-selected)}}.css-40p1i3.Mui-selected.Mui-focusVisible{background-color:rgba(var(--mui-palette-action-selectedChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-focusOpacity)))}.css-40p1i3.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.css-40p1i3.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1fxiafs{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.css-1itfdgg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}.css-1itfdgg.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}</style>
```

```tsx
<MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
  <Routes>
    <Route path="*" element={<Content />} />
  </Routes>
</MemoryRouter>
```

:::details PaginationLink.tsx（コードの全体、32行）
```tsx:PaginationLink.tsx
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';

function Content() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const page = parseInt(query.get('page') || '1', 10);
  return (
    <Pagination
      page={page}
      count={10}
      renderItem={(item) => (
        <PaginationItem
          component={Link}
          to={`/inbox${item.page === 1 ? '' : `?page=${item.page}`}`}
          {...item}
        />
      )}
    />
  );
}

export default function PaginationLink() {
  return (
    <MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
      <Routes>
        <Route path="*" element={<Content />} />
      </Routes>
    </MemoryRouter>
  );
}
```
:::

## `usePagination`

高度なカスタマイズのために、見た目を持たない`usePagination()`フックが公開されています。このフックは、Paginationコンポーネントとほぼ同じオプションを受け取ります。ただし、JSXのレンダーに関わるpropsはすべて除きます。Paginationコンポーネントは、このフックの上に作られています。

```jsx
import usePagination from '@mui/material/usePagination';
```

デモ「UsePagination」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#usepagination)）

:::details UsePagination.tsx（コード、87行）
```tsx:UsePagination.tsx
import * as React from 'react';
import usePagination from '@mui/material/usePagination';
import { styled } from '@mui/material/styles';

const count = 10;

const List = styled('ul')({
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
});

export default function UsePagination() {
  const firstPageRef = React.useRef<HTMLButtonElement>(null);
  const lastPageRef = React.useRef<HTMLButtonElement>(null);

  const { items } = usePagination({
    count,
  });

  return (
    <nav>
      <List>
        {items.map(({ page, type, selected, onClick, ...item }, index) => {
          let children = null;

          if (type === 'start-ellipsis' || type === 'end-ellipsis') {
            children = '…';
          } else if (type === 'page') {
            let pageRef;

            if (page === 1) {
              pageRef = firstPageRef;
            } else if (page === count) {
              pageRef = lastPageRef;
            }

            children = (
              <button
                type="button"
                ref={pageRef}
                style={{
                  fontWeight: selected ? 'bold' : undefined,
                }}
                {...item}
                onClick={onClick}
              >
                {page}
              </button>
            );
          } else {
            children = (
              <button
                type="button"
                {...item}
                onClick={(event) => {
                  let focusTarget: typeof firstPageRef | undefined;

                  if (type === 'previous' && page === 1) {
                    focusTarget = firstPageRef;
                  } else if (type === 'next' && page === count) {
                    focusTarget = lastPageRef;
                  }

                  const shouldMoveFocus =
                    event.currentTarget.ownerDocument.activeElement ===
                    event.currentTarget;

                  onClick(event);

                  if (shouldMoveFocus) {
                    focusTarget?.current?.focus();
                  }
                }}
              >
                {type}
              </button>
            );
          }

          return <li key={index}>{children}</li>;
        })}
      </List>
    </nav>
  );
}
```
:::

## 表のページ送り（Table pagination）

`Pagination`コンポーネントは、無限の読み込みを使わないときに、任意の項目のリストをページに分けるために設計されています。ブログのように、SEOが重要な場面に向いています。

表形式の大量のデータをページに分けるときは、`TablePagination`コンポーネントを使ってください。

デモ「TablePaginationDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#table-pagination)）

```html-embed
<div class="mui-demo"><div class="MuiTablePagination-root css-7lf8ws"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular MuiTablePagination-toolbar css-132752l"><div class="MuiTablePagination-spacer css-1f63zk"></div><p id="_r_2_" class="MuiTablePagination-selectLabel css-wqp0ve">Rows per page:</p><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiTablePagination-select MuiSelect-root MuiTablePagination-input css-1a0w3g4"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_" id="_r_1_" class="MuiSelect-select MuiTablePagination-select MuiSelect-standard MuiInputBase-input css-1yst1qv">10</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon MuiTablePagination-selectIcon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="MuiTablePagination-displayedRows css-wqp0ve">21–30 of 100</p><div class="MuiTablePaginationActions-root MuiTablePagination-actions css-1xdhyk6"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .css-1yst1qv){--_endAdornment:0px}.MuiInputBase-root:has(> .css-1yst1qv){--_caret:24px}.MuiInputBase-root:has(> .css-1yst1qv ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-1pcxq3l{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-7lf8ws{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.css-7lf8ws:last-child{padding:0}.css-132752l{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}@media (min-width:600px){.css-132752l{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-132752l{min-height:48px}}}@media (min-width:600px){.css-132752l{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.css-132752l{min-height:52px}}@media (min-width:600px){.css-132752l{min-height:52px;padding-right:2px}}.css-132752l .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.css-1f63zk{flex:1 1 100%}.css-wqp0ve{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.css-1a0w3g4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.css-1a0w3g4.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1a0w3g4 .MuiTablePagination-select:focus{background-color:var(--mui-palette-action-focus)}.css-1a0w3g4 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.css-1yst1qv{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1yst1qv:focus{border-radius:0}.css-1yst1qv.Mui-disabled{cursor:default}.css-1yst1qv[multiple]{height:auto}.css-1yst1qv:not([multiple]) option,.css-1yst1qv:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-1yst1qv~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-1yst1qv.css-1yst1qv.css-1yst1qv{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-1yst1qv.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-1yst1qv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yst1qv:focus{outline:0}.css-1yst1qv:invalid{box-shadow:none}.css-1yst1qv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1yst1qv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1yst1qv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pcxq3l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pcxq3l{color-adjust:exact}}.css-1pcxq3l:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1pcxq3l:hover{background-color:transparent}}.css-1pcxq3l.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-1pcxq3l.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

```tsx
<TablePagination
  component="div"
  count={100}
  page={page}
  onPageChange={handleChangePage}
  rowsPerPage={rowsPerPage}
  onRowsPerPageChange={handleChangeRowsPerPage}
/>
```

:::details TablePaginationDemo.tsx（コードの全体、32行）
```tsx:TablePaginationDemo.tsx
import * as React from 'react';
import TablePagination from '@mui/material/TablePagination';

export default function TablePaginationDemo() {
  const [page, setPage] = React.useState(2);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TablePagination
      component="div"
      count={100}
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
    />
  );
}
```
:::

:::message alert
`Pagination`のprop `page`は、値をURLに含める要件に合わせて1から始まります。一方、`TablePagination`のprop `page`は、大量の表のデータのレンダーに伴うJavaScriptの配列が0から数える要件に合わせて、0から始まることに注意してください。
:::

この使い方について詳しくは、ドキュメントの[表の節](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-table#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%E3%81%AE%E9%81%B8%E6%8A%9E%E8%82%A2%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88custom-pagination-options%EF%BC%89)を見てください。

## アクセシビリティ（Accessibility）

### ARIA

ルートのノードは、既定でロール"navigation"とaria-label "pagination navigation"を持ちます。ページの項目は、項目の目的を示すaria-label（"go to first page"、"go to previous page"、"go to page 1"など）を持ちます。これらは`getItemAriaLabel` propで上書きできます。

### キーボード（Keyboard）

ページ送りの項目は、tabindexが"0"で、タブの順番に含まれます。

# APIリファレンス

## BottomNavigation API

ReactのBottomNavigationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Bottom Navigation](#%E3%83%9C%E3%83%88%E3%83%A0%E3%83%8A%E3%83%93%E3%82%B2%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88bottom-navigation%EF%BC%89)

### インポート（Import）
```jsx
import BottomNavigation from '@mui/material/BottomNavigation';
// or
import { BottomNavigation } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: any) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 既定では子要素のインデックスです。 |
| showLabels | bool | false | trueの場合、すべてのBottomNavigationActionがラベルを表示します。既定では、選ばれたBottomNavigationActionだけがラベルを表示します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 現在選択されているBottomNavigationActionの値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiBottomNavigation`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBottomNavigation-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/BottomNavigation/BottomNavigation.js)を見ることを検討してください。

## BottomNavigationAction API

ReactのBottomNavigationActionコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Bottom Navigation](#%E3%83%9C%E3%83%88%E3%83%A0%E3%83%8A%E3%83%93%E3%82%B2%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88bottom-navigation%EF%BC%89)

### インポート（Import）
```jsx
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
// or
import { BottomNavigationAction } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| icon | node | \- | 表示するアイコンです。 |
| label | node | \- | ラベルの要素です。 |
| selected | bool | \- | trueの場合、コンポーネントを選ばれた状態で表示します。BottomNavigationは、自分のvalueを元に各子要素にこれを設定します。 |
| showLabel | bool | \- | trueの場合、BottomNavigationActionがラベルを表示します。既定では、BottomNavigationの中で選ばれたBottomNavigationActionだけがラベルを表示します。このpropの既定値は、親のBottomNavigationコンポーネントから引き継いだ値（false）です。 |
| slotProps | { label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 独自の値を指定できます。指定しない場合は、子の位置のインデックスを使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、BottomNavigationActionでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiBottomNavigationAction`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiBottomNavigationAction-root | ButtonBase | ルートをレンダーするコンポーネントです。 |
| label | .MuiBottomNavigationAction-label | span | ラベルをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-selected |  | 選ばれているときに、ルート要素に適用される状態のクラスです。 |
| .MuiBottomNavigationAction-iconOnly | iconOnly | showLabel={false}で、かつ選ばれていないときに、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/BottomNavigationAction/BottomNavigationAction.js)を見ることを検討してください。

## Breadcrumbs API

ReactのBreadcrumbsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](#%E3%83%91%E3%83%B3%E3%81%8F%E3%81%9A%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88breadcrumbs%EF%BC%89)

### インポート（Import）
```jsx
import Breadcrumbs from '@mui/material/Breadcrumbs';
// or
import { Breadcrumbs } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| expandText | string | 'Show path' | 展開ボタンの既定のラベルを上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| itemsAfterCollapse | integer | 1 | 項目の最大数を超えたときに、省略記号の後ろに表示する項目の数です。 |
| itemsBeforeCollapse | integer | 1 | 項目の最大数を超えたときに、省略記号の前に表示する項目の数です。 |
| maxItems | integer | 8 | 表示するパンくずの最大数を指定します。最大数より多いときは、最初のitemsBeforeCollapse個と最後のitemsAfterCollapse個だけを表示し、その間に省略記号を入れます。 |
| separator | node | '/' | 独自の区切りのノードです。 |
| slotProps | { collapsedIcon?: func\| object } | {} | Breadcumbの中の各スロットに使うpropsです。 |
| slots | { CollapsedIcon?: elementType } | {} | Breadcumbの中の各スロットに使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Breadcrumbsでも[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiBreadcrumbs`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBreadcrumbs-li | li | li要素に適用されるスタイルです。 |
| .MuiBreadcrumbs-ol | ol | ol要素に適用されるスタイルです。 |
| .MuiBreadcrumbs-root | root | ルート要素に適用されるスタイルです。 |
| .MuiBreadcrumbs-separator | separator | 区切りの要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Breadcrumbs/Breadcrumbs.js)を見ることを検討してください。

## Link API

ReactのLinkコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](#%E3%83%91%E3%83%B3%E3%81%8F%E3%81%9A%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88breadcrumbs%EF%BC%89)
- [Links](#%E3%83%AA%E3%83%B3%E3%82%AF%EF%BC%88links%EF%BC%89)

### インポート（Import）
```jsx
import Link from '@mui/material/Link';
// or
import { Link } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| 'textPrimary'\| 'textSecondary'\| 'textDisabled'\| string | 'primary' | リンクの色です。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#ref%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E6%B3%A8%E6%84%8F%EF%BC%88caveat-with-refs%EF%BC%89)。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| TypographyClasses | object | \- | [Typography](https://mui.com/material-ui/api/typography/)要素に適用するclasses propです。 |
| underline | 'always'\| 'hover'\| 'none' | 'always' | リンクにいつ下線を付けるかを決めます。 |
| variant | 'body1'\| 'body2'\| 'button'\| 'caption'\| 'h1'\| 'h2'\| 'h3'\| 'h4'\| 'h5'\| 'h6'\| 'inherit'\| 'overline'\| 'subtitle1'\| 'subtitle2'\| string | 'inherit' | テーマのタイポグラフィのスタイルを適用します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Linkでも[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiLink`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-focusVisible |  | リンクがキーボードでフォーカスされているときに、ルート要素に適用される状態のクラスです。 |
| .MuiLink-button | button | component="button"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLink-root | root | ルート要素に適用されるスタイルです。 |
| .MuiLink-underlineAlways | underlineAlways | underline="always"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLink-underlineHover | underlineHover | underline="hover"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiLink-underlineNone | underlineNone | underline="none"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Link/Link.js)を見ることを検討してください。

## Pagination API

ReactのPaginationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%EF%BC%88pagination%EF%BC%89)

### インポート（Import）
```jsx
import Pagination from '@mui/material/Pagination';
// or
import { Pagination } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| boundaryCount | integer | 1 | 先頭と末尾に常に表示するページの数です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'standard'\| string | 'standard' | アクティブなときの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| count | integer | 1 | ページの総数です。 |
| defaultPage | integer | 1 | コンポーネントが非制御の場合に、既定で選ばれるページです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| getItemAriaLabel | func\| \-\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string, page: number \| null, selected: boolean) => stringtype The link or button type to format ('page'\| 'first'\| 'last'\| 'next'\| 'previous' | 'start-ellipsis' | 'end-ellipsis')。既定値は'page'です。page：書式を整えるページの番号です。selected：trueの場合、現在のページが選択されています。 |
| hideNextButton | bool | false | trueの場合、次のページへのボタンを隠します。 |
| hidePrevButton | bool | false | trueの場合、前のページへのボタンを隠します。 |
| onChange | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<unknown>, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page | integer | \- | 現在のページです。0から数えるTablePaginationと違い、このページネーションは1から数えます。 |
| renderItem | func | (item) => <PaginationItem {...item} /> | 項目をレンダーします。シグネチャ:function(params: PaginationRenderItemParams) => ReactNode。params：PaginationItemに展開するpropsです。 |
| shape | 'circular'\| 'rounded' | 'circular' | ページネーションの項目の形です。 |
| showFirstButton | bool | false | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton | bool | false | trueの場合、最後のページへのボタンを表示します。 |
| siblingCount | integer | 1 | 現在のページの前後に常に表示するページの数です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'outlined'\| 'text'\| string | 'text' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiPagination`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiPagination-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPagination-root | root | ルート要素に適用されるスタイルです。 |
| .MuiPagination-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPagination-ul | ul | ul要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Pagination/Pagination.js)を見ることを検討してください。

## PaginationItem API

ReactのPaginationItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%EF%BC%88pagination%EF%BC%89)

### インポート（Import）
```jsx
import PaginationItem from '@mui/material/PaginationItem';
// or
import { PaginationItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'standard'\| string | 'standard' | アクティブなときの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| nativeButton | bool | \- | componentまたはslots propでReactコンポーネントを描画するときに、その独自のコンポーネントがネイティブの<button>要素を描画すべきかどうかです。 |
| page | node | \- | 現在のページ番号です。 |
| selected | bool | false | trueの場合、ページネーションの項目が選ばれた状態になります。 |
| shape | 'circular'\| 'rounded' | 'circular' | ページネーションのアイテムの形です。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { first?: func\| object, last?: func\| object, next?: func\| object, previous?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { first?: elementType, last?: elementType, next?: elementType, previous?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | 'end-ellipsis'\| 'first'\| 'last'\| 'next'\| 'page'\| 'previous'\| 'start-ellipsis' | 'page' | ページネーションのアイテムの種類です。 |
| variant | 'outlined'\| 'text'\| string | 'text' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、PaginationItemでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiPaginationItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| first |  | FirstPageIcon | firstPageスロットを描画するコンポーネントです。 |
| last |  | LastPageIcon | lastPageスロットを描画するコンポーネントです。 |
| next |  | NavigateNextIcon | nextPageスロットを描画するコンポーネントです。 |
| previous |  | NavigateBeforeIcon | previousPageスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiPaginationItem-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-ellipsis | ellipsis | type="start-ellipsis"またはtype="end-ellipsis"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-firstLast | firstLast | type="first"またはtype="last"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-icon | icon | 表示するアイコンに適用されるスタイルです。 |
| .MuiPaginationItem-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-page | page | type="page"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-previousNext | previousNext | type="previous"またはtype="next"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-rounded | rounded | rounded="true"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiPaginationItem-text | text | variant="text"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/PaginationItem/PaginationItem.js)を見ることを検討してください。
