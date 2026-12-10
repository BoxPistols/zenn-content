---
title: "部品：Avatar・Badge・Chip・Divider"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Avatar](https://mui.com/material-ui/react-avatar/)
- [Badge](https://mui.com/material-ui/react-badge/)
- [Chip](https://mui.com/material-ui/react-chip/)
- [Divider](https://mui.com/material-ui/react-divider/)
- [Avatar API](https://mui.com/material-ui/api/avatar/)
- [AvatarGroup API](https://mui.com/material-ui/api/avatar-group/)
- [Badge API](https://mui.com/material-ui/api/badge/)
- [Chip API](https://mui.com/material-ui/api/chip/)
- [Divider API](https://mui.com/material-ui/api/divider/)
:::

# アバター（Avatar）

アバターは、Material Designのあらゆる所に登場し、表からダイアログのメニューまで、さまざまな場面で使われます。

:::message
【この本の注釈】このページの要点
- 画像は`src`か`srcSet`で、文字やアイコンは`children`で渡します
- 大きさはCSSの`height`と`width`で、形は`variant`で変えます
- 画像を読み込めないときは、`children`、`alt`の最初の文字、汎用のアイコンの順に代わりを表示します
- 複数のアバターは`AvatarGroup`で重ねて並べ、`max`・`total`・`renderSurplus`・`spacing`で表示を調整します
:::

## 画像のアバター（Image avatars）

画像のアバターは、標準の`img`のprops、`src`か`srcSet`をコンポーネントに渡して作ります。

デモ「ImageAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#image-avatars)）

```tsx
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
<Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
<Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
```

:::details ImageAvatars.tsx（コードの全体、12行）
```tsx:ImageAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function ImageAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
    </Stack>
  );
}
```
:::

## 文字のアバター（Letter avatars）

簡単な文字を入れたアバターは、`children`に文字列を渡して作ります。

デモ「LetterAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#letter-avatars)）

```tsx
<Avatar>H</Avatar>
<Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
<Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar>
```

:::details LetterAvatars.tsx（コードの全体、13行）
```tsx:LetterAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, deepPurple } from '@mui/material/colors';

export default function LetterAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar>H</Avatar>
      <Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
      <Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar>
    </Stack>
  );
}
```
:::

アバターの背景色は変えられます。次のデモでは、人の名前から色を作っています。

デモ「BackgroundLetterAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#letter-avatars)）

```tsx
<Avatar {...stringAvatar('Kent Dodds')} />
<Avatar {...stringAvatar('Jed Watson')} />
<Avatar {...stringAvatar('Tim Neutkens')} />
```

:::details BackgroundLetterAvatars.tsx（コードの全体、41行）
```tsx:BackgroundLetterAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

function stringToColor(string: string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = '#';

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name: string) {
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
  };
}

export default function BackgroundLetterAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar {...stringAvatar('Kent Dodds')} />
      <Avatar {...stringAvatar('Jed Watson')} />
      <Avatar {...stringAvatar('Tim Neutkens')} />
    </Stack>
  );
}
```
:::

## サイズ（Sizes）

アバターの大きさは、CSSの`height`と`width`のプロパティで変えられます。

デモ「SizeAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#sizes)）

```tsx
<Avatar
  alt="Remy Sharp"
  src="/static/images/avatar/1.jpg"
  sx={{ width: 24, height: 24 }}
/>
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
<Avatar
  alt="Remy Sharp"
  src="/static/images/avatar/1.jpg"
  sx={{ width: 56, height: 56 }}
/>
```

:::details SizeAvatars.tsx（コードの全体、20行）
```tsx:SizeAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function SizeAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar
        alt="Remy Sharp"
        src="/static/images/avatar/1.jpg"
        sx={{ width: 24, height: 24 }}
      />
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar
        alt="Remy Sharp"
        src="/static/images/avatar/1.jpg"
        sx={{ width: 56, height: 56 }}
      />
    </Stack>
  );
}
```
:::

## アイコンのアバター（Icon avatars）

アイコンのアバターは、`children`にアイコンを渡して作ります。

デモ「IconAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#icon-avatars)）

```tsx
<Avatar>
  <FolderIcon />
</Avatar>
<Avatar sx={{ bgcolor: pink[500] }}>
  <PageviewIcon />
</Avatar>
<Avatar sx={{ bgcolor: green[500] }}>
  <AssignmentIcon />
</Avatar>
```

:::details IconAvatars.tsx（コードの全体、22行）
```tsx:IconAvatars.tsx
import { green, pink } from '@mui/material/colors';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import FolderIcon from '@mui/icons-material/Folder';
import PageviewIcon from '@mui/icons-material/Pageview';
import AssignmentIcon from '@mui/icons-material/Assignment';

export default function IconAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar>
        <FolderIcon />
      </Avatar>
      <Avatar sx={{ bgcolor: pink[500] }}>
        <PageviewIcon />
      </Avatar>
      <Avatar sx={{ bgcolor: green[500] }}>
        <AssignmentIcon />
      </Avatar>
    </Stack>
  );
}
```
:::

## バリアント（Variants）

四角や角の丸いアバターが必要なときは、`variant` propを使います。

デモ「VariantAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#variants)）

```tsx
<Avatar sx={{ bgcolor: deepOrange[500] }} variant="square">
  N
</Avatar>
<Avatar sx={{ bgcolor: green[500] }} variant="rounded">
  <AssignmentIcon />
</Avatar>
```

:::details VariantAvatars.tsx（コードの全体、17行）
```tsx:VariantAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, green } from '@mui/material/colors';
import AssignmentIcon from '@mui/icons-material/Assignment';

export default function VariantAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar sx={{ bgcolor: deepOrange[500] }} variant="square">
        N
      </Avatar>
      <Avatar sx={{ bgcolor: green[500] }} variant="rounded">
        <AssignmentIcon />
      </Avatar>
    </Stack>
  );
}
```
:::

## 代わりの表示（Fallbacks）

アバターの画像を読み込むときにエラーが起きると、コンポーネントは次の順で代わりのものを表示します。

- 渡されたchildren
- `alt`の文の最初の文字
- 汎用のアバターのアイコン

デモ「FallbackAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#fallbacks)）

```tsx
<Avatar
  sx={{ bgcolor: deepOrange[500] }}
  alt="Remy Sharp"
  src="/broken-image.jpg"
>
  B
</Avatar>
<Avatar
  sx={{ bgcolor: deepOrange[500] }}
  alt="Remy Sharp"
  src="/broken-image.jpg"
/>
<Avatar src="/broken-image.jpg" />
```

:::details FallbackAvatars.tsx（コードの全体、23行）
```tsx:FallbackAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange } from '@mui/material/colors';

export default function FallbackAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar
        sx={{ bgcolor: deepOrange[500] }}
        alt="Remy Sharp"
        src="/broken-image.jpg"
      >
        B
      </Avatar>
      <Avatar
        sx={{ bgcolor: deepOrange[500] }}
        alt="Remy Sharp"
        src="/broken-image.jpg"
      />
      <Avatar src="/broken-image.jpg" />
    </Stack>
  );
}
```
:::

## グループ（Grouped）

`AvatarGroup`は、childrenを重ねて並べてレンダーします。アバターの数を制限するには、`max` propを使います。

デモ「GroupAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#grouped)）

```tsx
<AvatarGroup max={4}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details GroupAvatars.tsx（コードの全体、14行）
```tsx:GroupAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function GroupAvatars() {
  return (
    <AvatarGroup max={4}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

:::message
【この本の注釈】補足：`max`の既定値は`5`です。数えるときは、あふれた数を示す「+n」のアバターも1つに含みます（根拠：MUI v9.6.0のAvatarGroupの型と実装）。
:::

### アバターの総数（Total avatars）

表示していないアバターの総数を制御する必要があるときは、`total` propを使えます。

デモ「TotalAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#total-avatars)）

```tsx
<AvatarGroup total={24}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details TotalAvatars.tsx（コードの全体、13行）
```tsx:TotalAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function TotalAvatars() {
  return (
    <AvatarGroup total={24}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

### あふれた分の独自の表示（Custom surplus）

あふれた分を示すアバターをカスタマイズするには、`renderSurplus` propにコールバックを設定します。このコールバックは、childrenと`max` propから決まる、あふれた数を引数に受け取り、`React.ReactNode`を返す必要があります。

`renderSurplus` propは、サーバーから送られたデータをもとにあふれた分をレンダーしたいときに役に立ちます。

デモ「CustomSurplusAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#custom-surplus)）

```tsx
<AvatarGroup
  renderSurplus={(surplus) => <span>+{surplus.toString()[0]}k</span>}
  total={4251}
>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details CustomSurplusAvatars.tsx（コードの全体、16行）
```tsx:CustomSurplusAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function CustomSurplusAvatars() {
  return (
    <AvatarGroup
      renderSurplus={(surplus) => <span>+{surplus.toString()[0]}k</span>}
      total={4251}
    >
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

### 間隔（Spacing）

`spacing` propで、アバターどうしの間隔を変えられます。用意された値（既定の`"medium"`か`"small"`）のどちらかを使うか、独自の数値を設定します。

デモ「Spacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#spacing)）

```tsx
<AvatarGroup spacing="medium">
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
</AvatarGroup>
<AvatarGroup spacing="small">
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
</AvatarGroup>
<AvatarGroup spacing={24}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
</AvatarGroup>
```

:::details Spacing.tsx（コードの全体、25行）
```tsx:Spacing.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Stack from '@mui/material/Stack';

export default function Spacing() {
  return (
    <Stack spacing={4}>
      <AvatarGroup spacing="medium">
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      </AvatarGroup>
      <AvatarGroup spacing="small">
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      </AvatarGroup>
      <AvatarGroup spacing={24}>
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      </AvatarGroup>
    </Stack>
  );
}
```
:::

## バッジ付き（With badge）

デモ「BadgeAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#with-badge)）

:::details BadgeAvatars.tsx（コード、75行）
```tsx:BadgeAvatars.tsx
import { styled } from '@mui/material/styles';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const SmallAvatar = styled(Avatar)(({ theme }) => ({
  width: 22,
  height: 22,
  border: `2px solid ${theme.palette.background.paper}`,
}));

export default function BadgeAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <StyledBadge
        overlap="circular"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        variant="dot"
      >
        <Avatar alt="Remy Sharp, online" src="/static/images/avatar/1.jpg" />
      </StyledBadge>
      <Badge
        overlap="circular"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        badgeContent={2}
        color="primary"
      >
        <Avatar
          alt="Travis Howard, 2 unread messages"
          src="/static/images/avatar/2.jpg"
        />
      </Badge>
      <Badge
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        badgeContent={<SmallAvatar alt="" src="/static/images/avatar/1.jpg" />}
      >
        <InsertDriveFileIcon
          color="action"
          fontSize="large"
          titleAccess="Q4 budget spreadsheet, last edited by Remy Sharp"
        />
      </Badge>
    </Stack>
  );
}
```
:::

## アバターのアップロード（Avatar upload）

デモ「UploadAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#avatar-upload)）

:::details UploadAvatars.tsx（コード、53行）
```tsx:UploadAvatars.tsx
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';

export default function UploadAvatars() {
  const [avatarSrc, setAvatarSrc] = React.useState<string | undefined>(undefined);

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Read the file as a data URL
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <ButtonBase
      component="label"
      role={undefined}
      tabIndex={-1} // prevent label from tab focus
      aria-label="Avatar image"
      sx={{
        borderRadius: '40px',
        '&:has(:focus-visible)': {
          outline: '2px solid',
          outlineOffset: '2px',
        },
      }}
    >
      <Avatar alt="Upload new avatar" src={avatarSrc} />
      <input
        type="file"
        accept="image/*"
        style={{
          border: 0,
          clipPath: 'inset(50%)',
          height: '1px',
          margin: '-1px',
          overflow: 'hidden',
          padding: 0,
          position: 'absolute',
          whiteSpace: 'nowrap',
          width: '1px',
        }}
        onChange={handleAvatarChange}
      />
    </ButtonBase>
  );
}
```
:::

# バッジ（Badge）

Badgeは、子要素の右上に小さなバッジを作ります。

:::message
【この本の注釈】このページの要点
- バッジは補助的な状態を示すものです。意味は、バッジを持つ要素のアクセシブルな名前にも含めます
- `badgeContent`で数やラベルを、`variant="dot"`で数の無い点を表示します
- 表示は`invisible`で制御し、0のときは自動で隠れます。0も見せるには`showZero`を使います
- 位置は`anchorOrigin`で、丸い要素に付けるときは`overlap`で調整します
:::

## 使い方の指針（Usage guidelines）

- 補助的な状態にバッジを使う：バッジは、短い数や小さな状態を示すのに使います。受信箱のボタンの未読のメッセージのように、すでにある操作の部品や項目を補うものです。その状態がそれだけで重要なら、バッジだけに頼らず、UIの中に表示します。
- バッジを持つ要素にラベルを付ける：バッジは別の要素に結び付いた視覚的な手がかりなので、その意味はその要素のアクセシブルな名前に含めます。たとえば、対象の要素には`aria-label="Inbox"`ではなく`aria-label="Inbox, 4 unread messages"`を使います。
- 簡単な状態には点のバッジを使う：点のバッジは文字も数も表示しないので、`Online`や`Unread`のように、周りのUIで状態がはっきり分かるときだけ使います。

デモ「BadgeIntro」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#usage-guidelines)）

```tsx
<IconButton aria-label={label}>
  <Badge
    badgeContent={unreadNotificationsCount}
    color="secondary"
    max={maxVisibleNotifications}
  >
    <MailIcon />
  </Badge>
</IconButton>
```

:::details BadgeIntro.tsx（コードの全体、32行）
```tsx:BadgeIntro.tsx
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import MailIcon from '@mui/icons-material/Mail';

const maxVisibleNotifications = 99;
const unreadNotificationsCount = 100;

function getUnreadNotificationsLabel(count: number) {
  if (count === 0) {
    return 'show no unread notifications';
  }
  if (count > maxVisibleNotifications) {
    return `show more than ${maxVisibleNotifications} unread notifications`;
  }
  return `show ${count} unread notification${count === 1 ? '' : 's'}`;
}

export default function BadgeIntro() {
  const label = getUnreadNotificationsLabel(unreadNotificationsCount);

  return (
    <IconButton aria-label={label}>
      <Badge
        badgeContent={unreadNotificationsCount}
        color="secondary"
        max={maxVisibleNotifications}
      >
        <MailIcon />
      </Badge>
    </IconButton>
  );
}
```
:::

このデモは、同じパターンを`Badge`付きの`ListItemButton`に当てたものです。表示している数を項目のアクセシブルな名前に含めているので、周りのUIの文脈の中で読み上げられます。

デモ「BadgeListItem」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#usage-guidelines)）

```tsx:BadgeListItem.tsx
import Badge from '@mui/material/Badge';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import SendIcon from '@mui/icons-material/Send';

const unreadMessagesCount = 4;

export default function BadgeListItem() {
  return (
    <Paper variant="outlined" sx={{ width: 320, maxWidth: '100%' }}>
      <List component="nav" aria-label="mail folders" sx={{ py: 0 }}>
        <ListItemButton
          selected
          aria-current="page"
          aria-label={`Inbox, ${unreadMessagesCount} unread messages`}
        >
          <ListItemIcon>
            <Badge badgeContent={unreadMessagesCount} color="primary">
              <InboxIcon />
            </Badge>
          </ListItemIcon>
          <ListItemText primary="Inbox" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <SendIcon />
          </ListItemIcon>
          <ListItemText primary="Sent" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <DraftsIcon />
          </ListItemIcon>
          <ListItemText primary="Drafts" />
        </ListItemButton>
      </List>
    </Paper>
  );
}
```

## バッジの内容（Badge content）

`badgeContent`を使うと、包んだ要素に短い数やラベルを足せます。

デモ「SimpleBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-content)）

```tsx
<IconButton aria-label="show 4 unread messages">
  <Badge badgeContent={4} color="primary">
    <MailIcon />
  </Badge>
</IconButton>
```

:::details SimpleBadge.tsx（コードの全体、13行）
```tsx:SimpleBadge.tsx
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function SimpleBadge() {
  return (
    <IconButton aria-label="show 4 unread messages">
      <Badge badgeContent={4} color="primary">
        <MailIcon />
      </Badge>
    </IconButton>
  );
}
```
:::

### 点のバッジ（Dot badge）

数の無い小さな状態の表示には、`variant="dot"`を使います。

デモ「DotBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#dot-badge)）

```tsx
<IconButton aria-label="show new notifications">
  <Badge color="secondary" variant="dot">
    <NotificationsIcon />
  </Badge>
</IconButton>
```

:::details DotBadge.tsx（コードの全体、13行）
```tsx:DotBadge.tsx
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';

export default function DotBadge() {
  return (
    <IconButton aria-label="show new notifications">
      <Badge color="secondary" variant="dot">
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
}
```
:::

### 表示（Visibility）

バッジを表示するかどうかは、`invisible` propで制御します。

デモ「BadgeVisibility」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#visibility)）

```tsx:BadgeVisibility.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import MailIcon from '@mui/icons-material/Mail';

const unreadMessagesCount = 4;

export default function BadgeVisibility() {
  const [invisible, setInvisible] = React.useState(false);

  const handleBadgeVisibility = () => {
    setInvisible((previousInvisible) => !previousInvisible);
  };

  return (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
      <IconButton
        aria-label={
          invisible
            ? 'open inbox'
            : `open inbox, ${unreadMessagesCount} unread messages`
        }
      >
        <Badge
          color="secondary"
          badgeContent={unreadMessagesCount}
          invisible={invisible}
        >
          <MailIcon />
        </Badge>
      </IconButton>
      <FormControlLabel
        control={<Switch checked={!invisible} onChange={handleBadgeVisibility} />}
        label="Show unread count"
      />
    </Stack>
  );
}
```

`badgeContent`が0のとき、バッジは自動で隠れます。インターフェースにとって0に意味があるときは、`showZero` propでこの動作を上書きします。

デモ「ShowZeroBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#visibility)）

```tsx
<IconButton aria-label="show no unread messages">
  <Badge color="secondary" badgeContent={0}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 0 unread messages">
  <Badge color="secondary" badgeContent={0} showZero>
    <MailIcon />
  </Badge>
</IconButton>
```

:::details ShowZeroBadge.tsx（コードの全体、21行）
```tsx:ShowZeroBadge.tsx
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function ShowZeroBadge() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show no unread messages">
        <Badge color="secondary" badgeContent={0}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 0 unread messages">
        <Badge color="secondary" badgeContent={0} showZero>
          <MailIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

### 最大値（Maximum value）

大きな数値に上限を設けるには、`max` propを使います。

デモ「BadgeMax」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#maximum-value)）

```tsx
<IconButton aria-label="show 99 unread messages">
  <Badge color="secondary" badgeContent={99}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show more than 99 unread messages">
  <Badge color="secondary" badgeContent={100}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show more than 999 unread messages">
  <Badge color="secondary" badgeContent={1000} max={999}>
    <MailIcon />
  </Badge>
</IconButton>
```

:::details BadgeMax.tsx（コードの全体、26行）
```tsx:BadgeMax.tsx
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function BadgeMax() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show 99 unread messages">
        <Badge color="secondary" badgeContent={99}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show more than 99 unread messages">
        <Badge color="secondary" badgeContent={100}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show more than 999 unread messages">
        <Badge color="secondary" badgeContent={1000} max={999}>
          <MailIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

:::message
【この本の注釈】補足：`max`の既定値は`99`で、これを超える数値は「99+」のように表示します（根拠：MUI v9.6.0のBadgeの型）。
:::

## カスタマイズ（Customization）

### 色（Color）

`color` propを使うと、テーマのパレットの色をバッジに当てられます。

デモ「ColorBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#color)）

```tsx
<IconButton aria-label="show 8 shared files">
  <Badge badgeContent={8} color="primary">
    <FolderOpenIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 2 confirmed events">
  <Badge badgeContent={2} color="success">
    <CalendarMonthIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 1 critical alert">
  <Badge badgeContent={1} color="error">
    <ReportProblemOutlinedIcon />
  </Badge>
</IconButton>
```

:::details ColorBadge.tsx（コードの全体、28行）
```tsx:ColorBadge.tsx
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';

export default function ColorBadge() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show 8 shared files">
        <Badge badgeContent={8} color="primary">
          <FolderOpenIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 2 confirmed events">
        <Badge badgeContent={2} color="success">
          <CalendarMonthIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 1 critical alert">
        <Badge badgeContent={1} color="error">
          <ReportProblemOutlinedIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

### バッジの配置（Badge alignment）

`anchorOrigin` propを使うと、包んだ要素のどの角にもバッジを動かせます。

デモ「BadgeAlignment」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-alignment)）

:::details BadgeAlignment.tsx（コード、152行）
```tsx:BadgeAlignment.tsx
import * as React from 'react';
import Badge from '@mui/material/Badge';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

type BadgeVerticalOrigin = 'top' | 'bottom';
type BadgeHorizontalOrigin = 'right' | 'left';

export default function BadgeAlignment() {
  const [horizontal, setHorizontal] = React.useState<BadgeHorizontalOrigin>('right');
  const [vertical, setVertical] = React.useState<BadgeVerticalOrigin>('top');

  const handleHorizontalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setHorizontal(event.target.value as BadgeHorizontalOrigin);
  };

  const handleVerticalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVertical(event.target.value as BadgeVerticalOrigin);
  };

  const jsx = `
<IconButton aria-label="show 12 unread messages">
  <Badge
    badgeContent={12}
    color="secondary"
    anchorOrigin={{
      vertical: '${vertical}',
      horizontal: '${horizontal}',
    }}
  >
    <MailIcon />
  </Badge>
</IconButton>
`;

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          '& fieldset': {
            margin: 3,
          },
        }}
      >
        <FormControl component="fieldset">
          <FormLabel component="legend">Vertical</FormLabel>
          <RadioGroup
            name="vertical"
            value={vertical}
            onChange={handleVerticalChange}
          >
            <FormControlLabel value="top" control={<Radio />} label="Top" />
            <FormControlLabel value="bottom" control={<Radio />} label="Bottom" />
          </RadioGroup>
        </FormControl>
        <FormControl component="fieldset">
          <FormLabel component="legend">Horizontal</FormLabel>
          <RadioGroup
            name="horizontal"
            value={horizontal}
            onChange={handleHorizontalChange}
          >
            <FormControlLabel value="right" control={<Radio />} label="Right" />
            <FormControlLabel value="left" control={<Radio />} label="Left" />
          </RadioGroup>
        </FormControl>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          color: 'action.active',
          '& > *': {
            margin: 2,
          },
        }}
      >
        <IconButton aria-label="show unread messages">
          <Badge
            color="secondary"
            variant="dot"
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show 1 unread message">
          <Badge
            color="secondary"
            badgeContent={1}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show 12 unread messages">
          <Badge
            color="secondary"
            badgeContent={12}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show more than 99 unread messages">
          <Badge
            color="secondary"
            badgeContent={123}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show more than 999 unread messages">
          <Badge
            color="secondary"
            max={999}
            badgeContent={1337}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
      </Box>
      <HighlightedCode code={jsx} language="jsx" />
    </Box>
  );
}
```
:::

### バッジの重なり（Badge overlap）

包んだ要素が円形のときは、`overlap` propを使います。

デモ「BadgeOverlap」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-overlap)）

```tsx
<Badge color="secondary" badgeContent={1}>
  <Rectangle />
</Badge>
<Badge color="secondary" variant="dot">
  <Rectangle />
</Badge>
<Badge color="secondary" overlap="circular" badgeContent={1}>
  <Circle />
</Badge>
<Badge color="secondary" overlap="circular" variant="dot">
  <Circle />
</Badge>
```

:::details BadgeOverlap.tsx（コードの全体、47行）
```tsx:BadgeOverlap.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';

const shapeSize = 32;

export default function BadgeOverlap() {
  return (
    <Stack spacing={3} direction="row">
      <Badge color="secondary" badgeContent={1}>
        <Rectangle />
      </Badge>
      <Badge color="secondary" variant="dot">
        <Rectangle />
      </Badge>
      <Badge color="secondary" overlap="circular" badgeContent={1}>
        <Circle />
      </Badge>
      <Badge color="secondary" overlap="circular" variant="dot">
        <Circle />
      </Badge>
    </Stack>
  );
}

function Rectangle() {
  return (
    <Box
      component="span"
      sx={{ bgcolor: 'primary.main', width: shapeSize, height: shapeSize }}
    />
  );
}

function Circle() {
  return (
    <Box
      component="span"
      sx={{
        bgcolor: 'primary.main',
        width: shapeSize,
        height: shapeSize,
        borderRadius: '50%',
      }}
    />
  );
}
```
:::

### 独自のスタイル（Custom styles）

バッジをカスタマイズするには、テーマのスタイルの上書き、`sx` prop、`styled()`を使います。詳しくは[カスタマイズのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedBadges」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#custom-styles)）

:::details CustomizedBadges.tsx（コード、79行）
```tsx:CustomizedBadges.tsx
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

type ContactStatus = 'online' | 'offline';

const statusLabels: Record<ContactStatus, string> = {
  online: 'Online',
  offline: 'Offline',
};

const contacts = [
  { name: 'Remy Sharp', initials: 'R', status: 'online' },
  { name: 'Travis Howard', initials: 'T', status: 'offline' },
  { name: 'Cindy Baker', initials: 'C', status: 'online' },
] as const;

const ContactStatusBadge = styled(Badge, {
  shouldForwardProp: (prop) => prop !== 'status',
})<{ status: ContactStatus }>(({ theme, status }) => {
  const themePalette = (theme.vars ?? theme).palette;
  const offlineBadgeColor = theme.vars
    ? theme.vars.palette.Avatar.defaultBg
    : theme.palette.grey[400];

  return {
    '& .MuiBadge-badge': {
      height: 10,
      minWidth: 10,
      border: `1px solid ${themePalette.grey[300]}`,
      boxShadow: `0 0 0 2px ${themePalette.background.paper}`,
      ...(status === 'offline' && {
        backgroundColor: offlineBadgeColor,
        ...(theme.vars
          ? {}
          : theme.applyStyles('dark', {
              backgroundColor: theme.palette.grey[600],
            })),
      }),
    },
  };
});

export default function CustomizedBadges() {
  return (
    <Paper variant="outlined" sx={{ width: 320, maxWidth: '100%' }}>
      <List component="nav" aria-label="contacts" sx={{ py: 0 }}>
        {contacts.map((contact) => {
          const statusLabel = statusLabels[contact.status];

          return (
            <ListItemButton
              key={contact.name}
              aria-label={`${contact.name}, ${contact.status}`}
            >
              <ListItemAvatar>
                <ContactStatusBadge
                  status={contact.status}
                  color={contact.status === 'online' ? 'success' : 'default'}
                  variant="dot"
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                >
                  <Avatar>{contact.initials}</Avatar>
                </ContactStatusBadge>
              </ListItemAvatar>
              <ListItemText primary={contact.name} secondary={statusLabel} />
            </ListItemButton>
          );
        })}
      </List>
    </Paper>
  );
}
```
:::

# チップ（Chip）

チップは、入力、属性、操作を表す小さな要素です。

チップを使うと、利用者は情報を入力したり、選択をしたり、内容を絞り込んだり、操作を実行したりできます。

ここでは単独のコンポーネントとして載せていますが、最もよくある使い方は何らかの入力の中で使うものです。そのため、ここで示す動作の一部は、実際に使う場面の中では示していません。

:::message
【この本の注釈】このページの要点
- Chipのバリアントは、塗りつぶし（既定）と枠線の2つです
- `onClick`を渡すとクリックでき、`onDelete`を渡すと削除のアイコンが出ます
- 先頭には`avatar`でアバターを、`icon`でアイコンを置けます
- 複数行で表示するには、`sx`で高さとラベルの`whiteSpace`を変えます
:::

## 基本のチップ（Basic chip）

`Chip`コンポーネントは、枠線と塗りつぶしのスタイルに対応しています。

デモ「BasicChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#basic-chip)）

```tsx
<Chip label="Chip Filled" />
<Chip label="Chip Outlined" variant="outlined" />
```

:::details BasicChips.tsx（コードの全体、11行）
```tsx:BasicChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function BasicChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Chip Filled" />
      <Chip label="Chip Outlined" variant="outlined" />
    </Stack>
  );
}
```
:::

## チップの操作（Chip actions）

次の操作を使えます。

- `onClick` propを定義したチップは、フォーカス、ホバー、クリックで見た目が変わります。
- `onDelete` propを定義したチップは、削除のアイコンを表示します。このアイコンはホバーで見た目が変わります。

### クリックできるチップ（Clickable）

デモ「ClickableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable)）

```tsx
<Chip label="Clickable" onClick={handleClick} />
<Chip label="Clickable" variant="outlined" onClick={handleClick} />
```

:::details ClickableChips.tsx（コードの全体、15行）
```tsx:ClickableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Clickable" onClick={handleClick} />
      <Chip label="Clickable" variant="outlined" onClick={handleClick} />
    </Stack>
  );
}
```
:::

### 削除できるチップ（Deletable）

デモ「DeletableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#deletable)）

```tsx
<Chip label="Deletable" onDelete={handleDelete} />
<Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
```

:::details DeletableChips.tsx（コードの全体、15行）
```tsx:DeletableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function DeletableChips() {
  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Deletable" onDelete={handleDelete} />
      <Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
    </Stack>
  );
}
```
:::

### クリックも削除もできるチップ（Clickable and deletable）

デモ「ClickableAndDeletableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable-and-deletable)）

```tsx
<Chip
  label="Clickable Deletable"
  onClick={handleClick}
  onDelete={handleDelete}
/>
<Chip
  label="Clickable Deletable"
  variant="outlined"
  onClick={handleClick}
  onDelete={handleDelete}
/>
```

:::details ClickableAndDeletableChips.tsx（コードの全体、28行）
```tsx:ClickableAndDeletableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableAndDeletableChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip
        label="Clickable Deletable"
        onClick={handleClick}
        onDelete={handleDelete}
      />
      <Chip
        label="Clickable Deletable"
        variant="outlined"
        onClick={handleClick}
        onDelete={handleDelete}
      />
    </Stack>
  );
}
```
:::

### クリックできるリンク（Clickable link）

デモ「ClickableLinkChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable-link)）

```tsx
<Chip label="Clickable Link" component="a" href="#basic-chip" clickable />
<Chip
  label="Clickable Link"
  component="a"
  href="#basic-chip"
  variant="outlined"
  clickable
/>
```

:::details ClickableLinkChips.tsx（コードの全体、17行）
```tsx:ClickableLinkChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableLinkChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Clickable Link" component="a" href="#basic-chip" clickable />
      <Chip
        label="Clickable Link"
        component="a"
        href="#basic-chip"
        variant="outlined"
        clickable
      />
    </Stack>
  );
}
```
:::

### 独自の削除のアイコン（Custom delete icon）

デモ「CustomDeleteIconChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#custom-delete-icon)）

```tsx
<Chip
  label="Custom delete icon"
  onClick={handleClick}
  onDelete={handleDelete}
  deleteIcon={<DoneIcon />}
/>
<Chip
  label="Custom delete icon"
  onClick={handleClick}
  onDelete={handleDelete}
  deleteIcon={<DeleteIcon />}
  variant="outlined"
/>
```

:::details CustomDeleteIconChips.tsx（コードの全体、32行）
```tsx:CustomDeleteIconChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import DoneIcon from '@mui/icons-material/Done';
import DeleteIcon from '@mui/icons-material/Delete';

export default function CustomDeleteIconChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip
        label="Custom delete icon"
        onClick={handleClick}
        onDelete={handleDelete}
        deleteIcon={<DoneIcon />}
      />
      <Chip
        label="Custom delete icon"
        onClick={handleClick}
        onDelete={handleDelete}
        deleteIcon={<DeleteIcon />}
        variant="outlined"
      />
    </Stack>
  );
}
```
:::

## チップの装飾（Chip adornments）

コンポーネントの先頭に装飾を足せます。

アバターを足すには`avatar` propを、アイコンを足すには`icon` propを使います。

### アバターのチップ（Avatar chip）

デモ「AvatarChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#avatar-chip)）

```tsx
<Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
<Chip
  avatar={<Avatar alt="Natacha" src="/static/images/avatar/1.jpg" />}
  label="Avatar"
  variant="outlined"
/>
```

:::details AvatarChips.tsx（コードの全体、16行）
```tsx:AvatarChips.tsx
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function AvatarChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
      <Chip
        avatar={<Avatar alt="Natacha" src="/static/images/avatar/1.jpg" />}
        label="Avatar"
        variant="outlined"
      />
    </Stack>
  );
}
```
:::

### アイコンのチップ（Icon chip）

デモ「IconChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#icon-chip)）

```tsx
<Chip icon={<FaceIcon />} label="With Icon" />
<Chip icon={<FaceIcon />} label="With Icon" variant="outlined" />
```

:::details IconChips.tsx（コードの全体、12行）
```tsx:IconChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import FaceIcon from '@mui/icons-material/Face';

export default function IconChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip icon={<FaceIcon />} label="With Icon" />
      <Chip icon={<FaceIcon />} label="With Icon" variant="outlined" />
    </Stack>
  );
}
```
:::

## チップの色（Color chip）

`color` propを使うと、テーマのパレットから色を指定できます。

デモ「ColorChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#color-chip)）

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

デモ「IntroDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#introduction)）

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

# APIリファレンス

## Avatar API

ReactのAvatarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)

### インポート（Import）
```jsx
import Avatar from '@mui/material/Avatar';
// or
import { Avatar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alt | string | \- | srcまたはsrcSetと組み合わせて、描画するimg要素にalt属性を与えるのに使います。 |
| children | node | \- | srcが設定されていない場合に、Avatarの中にアイコンや文字の要素を描画するのに使います。要素か、単なる文字列を渡せます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sizes | string | \- | img要素のsizes属性です。 |
| slotProps | { fallback?: func\| object, img?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fallback?: elementType, img?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| src | string | \- | img要素のsrc属性です。 |
| srcSet | string | \- | img要素のsrcSet属性です。レスポンシブな画像の表示にはこの属性を使います。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | アバターの形です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAvatar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| img | .MuiAvatar-img | 'img' | imgスロットを描画するコンポーネントです。 |
| fallback | .MuiAvatar-fallback | Person icon | fallbackスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatar-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-colorDefault | colorDefault | srcもsrcSetも無い場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-square | square | variant="square"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Avatar/Avatar.js)を見ることを検討してください。

## AvatarGroup API

ReactのAvatarGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)

### インポート（Import）
```jsx
import AvatarGroup from '@mui/material/AvatarGroup';
// or
import { AvatarGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 重ねて並べるアバターです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| max | number | 5 | +xの前に表示するアバターの最大数です。 |
| renderSurplus | func | \- | extraAvatarsを独自に描画する関数です。シグネチャ:function(surplus: number) => React.ReactNode。surplusは追加のアバターの数です。 |
| slotProps | { surplus?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { surplus?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| spacing | 'medium'\| 'small'\| number | 'medium' | アバターの間隔です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| total | number | children.length | アバターの総数です。追加のアバターの数を計算するのに使われます。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatarGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| surplus |  | Avatar | 表示しきれないアバターの数を示すアバターを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatarGroup-avatar | avatar | アバターの各要素に適用されるスタイルです。 |
| .MuiAvatarGroup-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AvatarGroup/AvatarGroup.js)を見ることを検討してください。

## Badge API

ReactのBadgeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](#%E3%82%A2%E3%83%90%E3%82%BF%E3%83%BC%EF%BC%88avatar%EF%BC%89)
- [Badge](#%E3%83%90%E3%83%83%E3%82%B8%EF%BC%88badge%EF%BC%89)

### インポート（Import）
```jsx
import Badge from '@mui/material/Badge';
// or
import { Badge } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| anchorOrigin | { horizontal?: 'left'\| 'right', vertical?: 'bottom'\| 'top' } | { vertical: 'top', horizontal: 'right', } | バッジの位置の基準です。 |
| badgeContent | node | \- | バッジの中に描画する内容です。 |
| children | node | \- | バッジは、このノードを基準にして付けられます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| invisible | bool | false | trueの場合、バッジを見えなくします。 |
| max | number | 99 | 表示する数の最大値です。 |
| overlap | 'circular'\| 'rectangular' | 'rectangular' | バッジが重なる、包まれた要素の形です。 |
| showZero | bool | false | badgeContentが0のときにバッジを隠すかどうかを決めます。 |
| slotProps | { badge?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { badge?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'dot'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiBadge`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiBadge-root | span | ルートをレンダーするコンポーネントです。 |
| badge | .MuiBadge-badge | span | バッジを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBadge-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomLeftCircular | anchorOriginBottomLeftCircular | anchorOrigin={{ 'bottom', 'left' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomLeftRectangular | anchorOriginBottomLeftRectangular | anchorOrigin={{ 'bottom', 'left' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRightCircular | anchorOriginBottomRightCircular | anchorOrigin={{ 'bottom', 'right' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRightRectangular | anchorOriginBottomRightRectangular | anchorOrigin={{ 'bottom', 'right' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeftCircular | anchorOriginTopLeftCircular | anchorOrigin={{ 'top', 'left' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeftRectangular | anchorOriginTopLeftRectangular | anchorOrigin={{ 'top', 'left' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRightCircular | anchorOriginTopRightCircular | anchorOrigin={{ 'top', 'right' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRightRectangular | anchorOriginTopRightRectangular | anchorOrigin={{ 'top', 'right' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorError | colorError | color="error"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorInfo | colorInfo | color="info"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorPrimary | colorPrimary | color="primary"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorSecondary | colorSecondary | color="secondary"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorSuccess | colorSuccess | color="success"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorWarning | colorWarning | color="warning"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-dot | dot | variant="dot"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-invisible | invisible | invisible={true}の場合に、バッジのspan要素に適用される状態のクラスです。 |
| .MuiBadge-overlapCircular | overlapCircular | overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-overlapRectangular | overlapRectangular | overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-standard | standard | variant="standard"の場合に、バッジのspan要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Badge/Badge.js)を見ることを検討してください。

## Chip API

ReactのChipコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Chip](#%E3%83%81%E3%83%83%E3%83%97%EF%BC%88chip%EF%BC%89)

### インポート（Import）
```jsx
import Chip from '@mui/material/Chip';
// or
import { Chip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

Chipは、連絡先のような複合的なものを小さなブロックで表します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| avatar | element | \- | 表示するAvatar要素です。 |
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| clickable | bool | \- | trueの場合、onClick propを指定していなくても、チップがクリックできる見た目になり、押すと浮き上がります。falseの場合、onClick propを指定していても、チップはクリックできる見た目になりません。たとえば、component propと組み合わせて、リンクのChipがクリックできることを示すのに使えます。注意: これは見た目を決めるだけで、onClickのイベントには影響しません。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| deleteIcon | element | \- | 既定の削除アイコンの要素を上書きします。onDeleteを指定しているときだけ表示されます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| icon | element | \- | アイコンの要素です。 |
| label | node | \- | コンポーネントの中身です。 |
| nativeButton | bool | \- | trueの場合、コンポーネントがネイティブの<button>要素になることを前提にします。省くと、独自のコンポーネントは、いまのラッパーが持つ既定のボタンの意味づけを引き継ぎます。独自のコンポーネントがネイティブの<button>になるときはtrue、ボタン以外の要素になるときはfalseにしてください。 |
| onDelete | func | \- | 削除アイコンがクリックされたときに呼ばれるコールバックです。指定すると削除アイコンが表示されます。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| skipFocusWhenDisabled | bool | false | trueの場合、無効になっているチップからフォーカスが外れるようにします。falseの場合、無効になっているチップがフォーカスを受け取れるようにします。 |
| slotProps | { label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiChip`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiChip-root | div | ルートをレンダーするコンポーネントです。 |
| label | .MuiChip-label | span | ラベルをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .MuiChip-avatar | avatar | アバターの要素に適用されるスタイルです。 |
| .MuiChip-clickable | clickable | onClickが定義されているか、clickable={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorDefault | colorDefault | color="default"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deletable | deletable | onDeleteが定義されている場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deleteIcon | deleteIcon | deleteIcon要素に適用されるスタイルです。 |
| .MuiChip-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-icon | icon | アイコンの要素に適用されるスタイルです。 |
| .MuiChip-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Chip/Chip.js)を見ることを検討してください。

## Divider API

ReactのDividerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Divider](#%E5%8C%BA%E5%88%87%E3%82%8A%E7%B7%9A%EF%BC%88divider%EF%BC%89)
- [Lists](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-lists#%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88lists%EF%BC%89)
- [Menubar](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-menus#%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%90%E3%83%BC%EF%BC%88menubar%EF%BC%89)

### インポート（Import）
```jsx
import Divider from '@mui/material/Divider';
// or
import { Divider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| absolute | bool | false | 要素を絶対配置にします。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| flexItem | bool | false | trueの場合、flexコンテナの中で使ったときに縦の区切り線が正しい高さになります（既定では、flexコンテナの子要素になった縦の区切り線の高さは0pxと計算されます）。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向きです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| textAlign | 'center'\| 'left'\| 'right' | 'center' | 文字の揃え方です。 |
| variant | 'fullWidth'\| 'inset'\| 'middle'\| string | 'fullWidth' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiDivider`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDivider-absolute | absolute | absolute={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-flexItem | flexItem | flexItem={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-fullWidth | fullWidth | variant="fullWidth"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-inset | inset | variant="inset"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-middle | middle | variant="middle"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-root | root | ルート要素に適用されるスタイルです。 |
| .MuiDivider-textAlignLeft | textAlignLeft | textAlign="left" orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-textAlignRight | textAlignRight | textAlign="right" orientation="horizontal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-withChildren | withChildren | 区切り線に文字がある場合に、ルート要素に適用されるスタイルです。 |
| .MuiDivider-wrapper | wrapper | orientation="horizontal"の場合に、子のspan要素に適用されるスタイルです。 |
| .MuiDivider-wrapperVertical | wrapperVertical | orientation="vertical"の場合に、子のspan要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Divider/Divider.js)を見ることを検討してください。
