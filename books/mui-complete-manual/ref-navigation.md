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
