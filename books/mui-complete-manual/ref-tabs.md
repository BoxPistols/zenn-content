---
title: "部品：Tabs"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tabs](https://mui.com/material-ui/react-tabs/)
- [Tab API](https://mui.com/material-ui/api/tab/)
- [TabContext API](https://mui.com/material-ui/api/tab-context/)
- [TabList API](https://mui.com/material-ui/api/tab-list/)
- [TabPanel API](https://mui.com/material-ui/api/tab-panel/)
- [TabScrollButton API](https://mui.com/material-ui/api/tab-scroll-button/)
- [Tabs API](https://mui.com/material-ui/api/tabs/)
:::

# タブ（Tabs）

タブを使うと、いくつかの表示を見て回ったり切り替えたりしやすくなります。

タブは、互いに関係があり、階層が同じ内容のまとまりを整理し、その間を行き来できるようにします。

:::message
【この本の注釈】このページの要点
- タブは`Tabs`と`Tab`で作り、`@mui/lab`の`TabContext`・`TabList`・`TabPanel`を使うとアクセシビリティの属性が自動で付きます
- 幅の使い方は`variant`（`fullWidth`、`scrollable`）と`centered`で決め、スクロールボタンは`scrollButtons`で制御します
- 縦のタブは`orientation="vertical"`、アイコンの位置は`iconPosition`で決めます
- キーボードの操作は既定で手動の選択で、`selectionFollowsFocus`でフォーカスに選択が付いてくる動きにできます
:::

## はじめに（Introduction）

タブは、関連するコンポーネントの集まりで作られています。

- `<Tab />` - タブの要素。タブをクリックすると、対応するパネルが表示されます。
- `<Tabs />` - タブを入れるコンテナー。タブの間のフォーカスとキーボードのナビゲーションを受け持ちます。

デモ「BasicTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#introduction)）

```tsx
<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
  <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
    <Tab label="Item One" {...a11yProps(0)} />
    <Tab label="Item Two" {...a11yProps(1)} />
    <Tab label="Item Three" {...a11yProps(2)} />
  </Tabs>
</Box>
<CustomTabPanel value={value} index={0}>
  Item One
</CustomTabPanel>
<CustomTabPanel value={value} index={1}>
  Item Two
</CustomTabPanel>
<CustomTabPanel value={value} index={2}>
  Item Three
</CustomTabPanel>
```

:::details BasicTabs.tsx（コードの全体、63行）
```tsx:BasicTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Item One" {...a11yProps(0)} />
          <Tab label="Item Two" {...a11yProps(1)} />
          <Tab label="Item Three" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        Item One
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        Item Two
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        Item Three
      </CustomTabPanel>
    </Box>
  );
}
```
:::

## 基本（Basics）

```jsx
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
```

## 実験的なAPI（Experimental API）

`@mui/lab`は、[WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)に沿ったアクセシブルなタブを実装するために、propsを注入する補助のコンポーネントを提供しています。

- `<TabList />` - タブを入れるコンテナー。タブの間のフォーカスとキーボードのナビゲーションを受け持ちます。
- `<TabPanel />` - タブに対応する内容を入れるカード。
- `<TabContext />` - Tab ListとTab Panelのコンポーネントを包む、最上位のコンポーネント。

デモ「LabTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#experimental-api)）

```tsx
<TabContext value={value}>
  <TabList
    onChange={handleChange}
    aria-label="lab tabs"
    sx={{ borderBottom: 1, borderColor: 'divider' }}
  >
    <Tab label="Item One" value="1" />
    <Tab label="Item Two" value="2" />
  </TabList>
  <TabPanel value="1" tabIndex={0}>
    Item One
  </TabPanel>
  <TabPanel value="2" tabIndex={0}>
    Item Two
  </TabPanel>
</TabContext>
```

:::details LabTabs.tsx（コードの全体、35行）
```tsx:LabTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

export default function LabTabs() {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={value}>
        <TabList
          onChange={handleChange}
          aria-label="lab tabs"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Item One" value="1" />
          <Tab label="Item Two" value="2" />
        </TabList>
        <TabPanel value="1" tabIndex={0}>
          Item One
        </TabPanel>
        <TabPanel value="2" tabIndex={0}>
          Item Two
        </TabPanel>
      </TabContext>
    </Box>
  );
}
```
:::

## パネルを常にマウントしておく（Keep panels always mounted）

パネルをマウントしたままにすると、状態が保たれ、2回目以降のタブの切り替えが速くなります。ただし、最初の読み込みですべてのパネルがレンダーされ、メモリーを使い、隠れている間もエフェクトが動き続けることがあります。状態を持つパネルや、よく開くパネルに絞って使ってください。

### labのAPIで（With lab API）

`@mui/lab`のAPIを使うときは、各`TabPanel`に`keepMounted`を渡します。

デモ「KeepMountedLabTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#with-lab-api)）

```tsx
<TabContext value={value}>
  <TabList
    onChange={handleChange}
    aria-label="keep mounted tabs example"
    sx={{ borderBottom: 1, borderColor: 'divider' }}
  >
    <Tab label="Item One" value="1" />
    <Tab label="Item Two" value="2" />
  </TabList>
  <TabPanel value="1" keepMounted>
    <TextField label="Item One input" />
  </TabPanel>
  <TabPanel value="2" keepMounted>
    <TextField label="Item Two input" />
  </TabPanel>
</TabContext>
```

:::details KeepMountedLabTabs.tsx（コードの全体、36行）
```tsx:KeepMountedLabTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TextField from '@mui/material/TextField';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

export default function KeepMountedLabTabs() {
  const [value, setValue] = React.useState('1');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <TabContext value={value}>
        <TabList
          onChange={handleChange}
          aria-label="keep mounted tabs example"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Item One" value="1" />
          <Tab label="Item Two" value="2" />
        </TabList>
        <TabPanel value="1" keepMounted>
          <TextField label="Item One input" />
        </TabPanel>
        <TabPanel value="2" keepMounted>
          <TextField label="Item Two input" />
        </TabPanel>
      </TabContext>
    </Box>
  );
}
```
:::

### 標準のAPIで（With standard API）

標準のAPIでは、パネルの子要素を条件なしでレンダーし、表示するかどうかはhidden属性で制御します。

デモ「KeepMountedStandardTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#with-standard-api)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="keep mounted tabs example"
  sx={{ borderBottom: 1, borderColor: 'divider' }}
>
  <Tab label="Item One" {...a11yProps(0)} />
  <Tab label="Item Two" {...a11yProps(1)} />
</Tabs>
<CustomTabPanel value={value} index={0}>
  <TextField label="Item One input" />
</CustomTabPanel>
<CustomTabPanel value={value} index={1}>
  <TextField label="Item Two input" />
</CustomTabPanel>
```

:::details KeepMountedStandardTabs.tsx（コードの全体、62行）
```tsx:KeepMountedStandardTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`keep-mounted-tabpanel-${index}`}
      aria-labelledby={`keep-mounted-tab-${index}`}
      {...other}
    >
      <Box sx={{ p: 3 }}>{children}</Box>
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `keep-mounted-tab-${index}`,
    'aria-controls': `keep-mounted-tabpanel-${index}`,
  };
}

export default function KeepMountedStandardTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="keep mounted tabs example"
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab label="Item One" {...a11yProps(0)} />
        <Tab label="Item Two" {...a11yProps(1)} />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <TextField label="Item One input" />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <TextField label="Item Two input" />
      </CustomTabPanel>
    </Box>
  );
}
```
:::

## ラベルの折り返し（Wrapped labels）

長いラベルは、タブの中で自動で折り返されます。ラベルがタブに対して長すぎると、はみ出して文字が見えなくなります。

デモ「TabsWrappedLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#wrapped-labels)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="wrapped label tabs example"
>
  <Tab
    value="one"
    label="New Arrivals in the Longest Text of Nonfiction that should appear in the next line"
    wrapped
  />
  <Tab value="two" label="Item Two" />
  <Tab value="three" label="Item Three" />
</Tabs>
```

:::details TabsWrappedLabel.tsx（コードの全体、30行）
```tsx:TabsWrappedLabel.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function TabsWrappedLabel() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="wrapped label tabs example"
      >
        <Tab
          value="one"
          label="New Arrivals in the Longest Text of Nonfiction that should appear in the next line"
          wrapped
        />
        <Tab value="two" label="Item Two" />
        <Tab value="three" label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

## 色つきのタブ（Colored tab）

デモ「ColorTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#colored-tab)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  textColor="secondary"
  indicatorColor="secondary"
  aria-label="secondary tabs example"
>
  <Tab value="one" label="Item One" />
  <Tab value="two" label="Item Two" />
  <Tab value="three" label="Item Three" />
</Tabs>
```

:::details ColorTabs.tsx（コードの全体、28行）
```tsx:ColorTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ColorTabs() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="secondary"
        indicatorColor="secondary"
        aria-label="secondary tabs example"
      >
        <Tab value="one" label="Item One" />
        <Tab value="two" label="Item Two" />
        <Tab value="three" label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

## 無効なタブ（Disabled tab）

`disabled`のpropを設定すると、タブを無効にできます。

デモ「DisabledTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#disabled-tab)）

```tsx
<Tabs value={value} onChange={handleChange} aria-label="disabled tabs example">
  <Tab label="Active" />
  <Tab label="Disabled" disabled />
  <Tab label="Active" />
</Tabs>
```

:::details DisabledTabs.tsx（コードの全体、19行）
```tsx:DisabledTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function DisabledTabs() {
  const [value, setValue] = React.useState(2);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="disabled tabs example">
      <Tab label="Active" />
      <Tab label="Disabled" disabled />
      <Tab label="Active" />
    </Tabs>
  );
}
```
:::

## 固定のタブ（Fixed tabs）

固定のタブは、タブの数が限られていて、位置が変わらないことで利用者が手の動きで覚えやすくなる場合に使います。

### 全幅（Full width）

小さな表示領域では、`variant="fullWidth"`のpropを使います。

デモ「FullWidthTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#full-width)）

:::details FullWidthTabs.tsx（コード、79行）
```tsx:FullWidthTabs.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
}

export default function FullWidthTabs() {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ bgcolor: 'background.paper', width: 500 }}>
      <AppBar position="static">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="secondary"
          textColor="inherit"
          variant="fullWidth"
          aria-label="full width tabs example"
        >
          <Tab label="Item One" {...a11yProps(0)} />
          <Tab label="Item Two" {...a11yProps(1)} />
          <Tab label="Item Three" {...a11yProps(2)} />
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0} dir={theme.direction}>
        Item One
      </TabPanel>
      <TabPanel value={value} index={1} dir={theme.direction}>
        Item Two
      </TabPanel>
      <TabPanel value={value} index={2} dir={theme.direction}>
        Item Three
      </TabPanel>
    </Box>
  );
}
```
:::

### 中央揃え（Centered）

大きな表示領域では、`centered`のpropを使います。

デモ「CenteredTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#centered)）

```tsx
<Tabs value={value} onChange={handleChange} centered>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details CenteredTabs.tsx（コードの全体、22行）
```tsx:CenteredTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function CenteredTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', bgcolor: 'background.paper' }}>
      <Tabs value={value} onChange={handleChange} centered>
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

## スクロールできるタブ（Scrollable tabs）

### 自動のスクロールボタン（Automatic scroll buttons）

`variant="scrollable"`と`scrollButtons="auto"`のpropsを使うと、デスクトップでは左右のスクロールボタンを表示し、モバイルでは隠します。

デモ「ScrollableTabsButtonAuto」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#automatic-scroll-buttons)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons="auto"
  aria-label="scrollable auto tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonAuto.tsx（コードの全体、32行）
```tsx:ScrollableTabsButtonAuto.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonAuto() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

### スクロールボタンを常に出す（Forced scroll buttons）

`scrollButtons={true}`と`allowScrollButtonsMobile`のpropを使うと、どの表示領域でも左右のスクロールボタンを表示します。

デモ「ScrollableTabsButtonForce」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#forced-scroll-buttons)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons
  allowScrollButtonsMobile
  aria-label="scrollable force tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonForce.tsx（コードの全体、33行）
```tsx:ScrollableTabsButtonForce.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonForce() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        aria-label="scrollable force tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

ボタンが常に見えるようにしたい場合は、不透明度をカスタマイズしてください。

```css
.MuiTabs-scrollButtons.Mui-disabled {
  opacity: 0.3;
}
```

デモ「ScrollableTabsButtonVisible」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#forced-scroll-buttons)）

```tsx:ScrollableTabsButtonVisible.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export default function ScrollableTabsButtonVisible() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        maxWidth: { xs: 320, sm: 480 },
        bgcolor: 'background.paper',
      }}
    >
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons
        aria-label="visible arrows tabs example"
        sx={{
          [`& .${tabsClasses.scrollButtons}`]: {
            '&.Mui-disabled': { opacity: 0.3 },
          },
        }}
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```

### スクロールボタンを出さない（Prevent scroll buttons）

`scrollButtons={false}`にすると、左右のスクロールボタンは表示されません。スクロールはすべて、ユーザーエージェントのスクロールの仕組み（たとえば左右のスワイプや、Shiftを押しながらのマウスホイールなど）で行います。

デモ「ScrollableTabsButtonPrevent」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#prevent-scroll-buttons)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons={false}
  aria-label="scrollable prevent tabs example"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
  <Tab label="Item Four" />
  <Tab label="Item Five" />
  <Tab label="Item Six" />
  <Tab label="Item Seven" />
</Tabs>
```

:::details ScrollableTabsButtonPrevent.tsx（コードの全体、32行）
```tsx:ScrollableTabsButtonPrevent.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function ScrollableTabsButtonPrevent() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 320, sm: 480 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons={false}
        aria-label="scrollable prevent tabs example"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
        <Tab label="Item Four" />
        <Tab label="Item Five" />
        <Tab label="Item Six" />
        <Tab label="Item Seven" />
      </Tabs>
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#customization)）

:::details CustomizedTabs.tsx（コード、127行）
```tsx:CustomizedTabs.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

const AntTabs = styled(Tabs)({
  borderBottom: '1px solid #e8e8e8',
  '& .MuiTabs-indicator': {
    backgroundColor: '#1890ff',
  },
});

const AntTab = styled((props: StyledTabProps) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    textTransform: 'none',
    minWidth: 0,
    [theme.breakpoints.up('sm')]: {
      minWidth: 0,
    },
    fontWeight: theme.typography.fontWeightRegular,
    marginRight: theme.spacing(1),
    color: 'rgba(0, 0, 0, 0.85)',
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    '&:hover': {
      color: '#40a9ff',
      opacity: 1,
    },
    '&.Mui-selected': {
      color: '#1890ff',
      fontWeight: theme.typography.fontWeightMedium,
    },
    '&.Mui-focusVisible': {
      backgroundColor: '#d1eaff',
    },
  }),
);

interface StyledTabsProps {
  children?: React.ReactNode;
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
}

const StyledTabs = styled((props: StyledTabsProps) => (
  <Tabs
    {...props}
    slotProps={{
      indicator: { children: <span className="MuiTabs-indicatorSpan" /> },
    }}
  />
))({
  '& .MuiTabs-indicator': {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  '& .MuiTabs-indicatorSpan': {
    maxWidth: 40,
    width: '100%',
    backgroundColor: '#635ee7',
  },
});

interface StyledTabProps {
  label: string;
}

const StyledTab = styled((props: StyledTabProps) => (
  <Tab disableRipple {...props} />
))(({ theme }) => ({
  textTransform: 'none',
  fontWeight: theme.typography.fontWeightRegular,
  fontSize: theme.typography.pxToRem(15),
  marginRight: theme.spacing(1),
  color: 'rgba(255, 255, 255, 0.7)',
  '&.Mui-selected': {
    color: '#fff',
  },
  '&.Mui-focusVisible': {
    backgroundColor: 'rgba(100, 95, 228, 0.32)',
  },
}));

export default function CustomizedTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ bgcolor: '#fff' }}>
        <AntTabs value={value} onChange={handleChange} aria-label="ant example">
          <AntTab label="Tab 1" />
          <AntTab label="Tab 2" />
          <AntTab label="Tab 3" />
        </AntTabs>
        <Box sx={{ p: 3 }} />
      </Box>
      <Box sx={{ bgcolor: '#2e1534' }}>
        <StyledTabs
          value={value}
          onChange={handleChange}
          aria-label="styled tabs example"
        >
          <StyledTab label="Workflows" />
          <StyledTab label="Datasets" />
          <StyledTab label="Connections" />
        </StyledTabs>
        <Box sx={{ p: 3 }} />
      </Box>
    </Box>
  );
}
```
:::

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/tabs)を見られます。

## 縦のタブ（Vertical tabs）

既定の横のタブではなく縦のタブにするには、`orientation="vertical"`を使います。

デモ「VerticalTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#vertical-tabs)）

:::details VerticalTabs.tsx（コード、91行）
```tsx:VerticalTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    'aria-controls': `vertical-tabpanel-${index}`,
  };
}

export default function VerticalTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{ flexGrow: 1, bgcolor: 'background.paper', display: 'flex', height: 224 }}
    >
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
        sx={{ borderRight: 1, borderColor: 'divider' }}
      >
        <Tab label="Item One" {...a11yProps(0)} />
        <Tab label="Item Two" {...a11yProps(1)} />
        <Tab label="Item Three" {...a11yProps(2)} />
        <Tab label="Item Four" {...a11yProps(3)} />
        <Tab label="Item Five" {...a11yProps(4)} />
        <Tab label="Item Six" {...a11yProps(5)} />
        <Tab label="Item Seven" {...a11yProps(6)} />
      </Tabs>
      <TabPanel value={value} index={0}>
        Item One
      </TabPanel>
      <TabPanel value={value} index={1}>
        Item Two
      </TabPanel>
      <TabPanel value={value} index={2}>
        Item Three
      </TabPanel>
      <TabPanel value={value} index={3}>
        Item Four
      </TabPanel>
      <TabPanel value={value} index={4}>
        Item Five
      </TabPanel>
      <TabPanel value={value} index={5}>
        Item Six
      </TabPanel>
      <TabPanel value={value} index={6}>
        Item Seven
      </TabPanel>
    </Box>
  );
}
```
:::

`visibleScrollbar`で、スクロールバーを表示できる点も覚えておいてください。

## ナビゲーションのタブ（Nav tabs）

既定では、タブは`button`の要素を使いますが、独自のタグやコンポーネントを渡せます。タブによるナビゲーションを実装する例を示します。

デモ「NavTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#nav-tabs)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="nav tabs example"
  role="navigation"
>
  <LinkTab label="Page One" href="/drafts" />
  <LinkTab label="Page Two" href="/trash" />
  <LinkTab label="Page Three" href="/spam" />
</Tabs>
```

:::details NavTabs.tsx（コードの全体、74行）
```tsx:NavTabs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

function samePageLinkNavigation(
  event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 || // ignore everything but left-click
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  ) {
    return false;
  }
  return true;
}

interface LinkTabProps {
  label?: string;
  href?: string;
  selected?: boolean;
}

function LinkTab(props: LinkTabProps) {
  return (
    <Tab
      component="a"
      onClick={(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        // Routing libraries handle this, you can remove the onClick handle when using them.
        if (samePageLinkNavigation(event)) {
          event.preventDefault();
        }
      }}
      aria-current={props.selected && 'page'}
      {...props}
    />
  );
}

export default function NavTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    // event.type can be equal to focus with selectionFollowsFocus.
    if (
      event.type !== 'click' ||
      (event.type === 'click' &&
        samePageLinkNavigation(
          event as React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        ))
    ) {
      setValue(newValue);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="nav tabs example"
        role="navigation"
      >
        <LinkTab label="Page One" href="/drafts" />
        <LinkTab label="Page Two" href="/trash" />
        <LinkTab label="Page Three" href="/spam" />
      </Tabs>
    </Box>
  );
}
```
:::

### 外部のルーティングライブラリ（Third-party routing library）

よくある用途の1つは、サーバーへのHTTPの往復をせずに、クライアントだけでナビゲーションを行うことです。`Tab`コンポーネントは、この用途のために`component`のpropを用意しています。[より詳しいガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-routing#tabs)を参照してください。

## アイコンのタブ（Icon tabs）

タブのラベルは、すべてアイコンにするか、すべて文字にします。

デモ「IconTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-tabs)）

```tsx
<Tabs value={value} onChange={handleChange} aria-label="icon tabs example">
  <Tab icon={<PhoneIcon />} aria-label="phone" />
  <Tab icon={<FavoriteIcon />} aria-label="favorite" />
  <Tab icon={<PersonPinIcon />} aria-label="person" />
</Tabs>
```

:::details IconTabs.tsx（コードの全体、22行）
```tsx:IconTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';

export default function IconTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="icon tabs example">
      <Tab icon={<PhoneIcon />} aria-label="phone" />
      <Tab icon={<FavoriteIcon />} aria-label="favorite" />
      <Tab icon={<PersonPinIcon />} aria-label="person" />
    </Tabs>
  );
}
```
:::

デモ「IconLabelTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-tabs)）

```tsx
<Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
  <Tab icon={<PhoneIcon />} label="RECENTS" />
  <Tab icon={<FavoriteIcon />} label="FAVORITES" />
  <Tab icon={<PersonPinIcon />} label="NEARBY" />
</Tabs>
```

:::details IconLabelTabs.tsx（コードの全体、22行）
```tsx:IconLabelTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';

export default function IconLabelTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
      <Tab icon={<PhoneIcon />} label="RECENTS" />
      <Tab icon={<FavoriteIcon />} label="FAVORITES" />
      <Tab icon={<PersonPinIcon />} label="NEARBY" />
    </Tabs>
  );
}
```
:::

## アイコンの位置（Icon position）

既定では、アイコンはタブの`top`に置かれます。ほかに対応している位置は、`start`、`end`、`bottom`です。

デモ「IconPositionTabs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#icon-position)）

```tsx
<Tabs
  value={value}
  onChange={handleChange}
  aria-label="icon position tabs example"
>
  <Tab icon={<PhoneIcon />} label="top" />
  <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="start" />
  <Tab icon={<FavoriteIcon />} iconPosition="end" label="end" />
  <Tab icon={<PersonPinIcon />} iconPosition="bottom" label="bottom" />
</Tabs>
```

:::details IconPositionTabs.tsx（コードの全体、28行）
```tsx:IconPositionTabs.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import PhoneMissedIcon from '@mui/icons-material/PhoneMissed';

export default function IconPositionTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="icon position tabs example"
    >
      <Tab icon={<PhoneIcon />} label="top" />
      <Tab icon={<PhoneMissedIcon />} iconPosition="start" label="start" />
      <Tab icon={<FavoriteIcon />} iconPosition="end" label="end" />
      <Tab icon={<PersonPinIcon />} iconPosition="bottom" label="bottom" />
    </Tabs>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/）

支援技術に必要な情報を渡すには、次の手順が要ります。

1. `Tabs`に、`aria-label`か`aria-labelledby`でラベルを付けます。
2. 各`Tab`は、正しい`id`、`aria-controls`、`aria-labelledby`を設定して、対応する`[role="tabpanel"]`と結び付ける必要があります。
3. タブパネルにフォーカスできる内容が無い場合や、意味のある内容を持つ最初の要素がフォーカスできない場合は、パネルに`tabIndex={0}`を設定します。

いまの実装の例は、このページのデモにあります。`@mui/lab`には、追加の作業が要らない[実験的なAPI](#%E5%AE%9F%E9%A8%93%E7%9A%84%E3%81%AAapi%EF%BC%88experimental-api%EF%BC%89)も公開しています。

### キーボードのナビゲーション（Keyboard navigation）

このコンポーネントは、「手動での選択」の動きでキーボードのナビゲーションを実装しています。「選択がフォーカスに自動で付いてくる」動きに切り替えたい場合は、`Tabs`コンポーネントに`selectionFollowsFocus`を渡します。WAI-ARIA Authoring Practicesには、[選択をフォーカスに自動で付いてこさせるかどうかの決め方](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#x6-4-deciding-when-to-make-selection-automatically-follow-focus)についての詳しいガイドがあります。

#### デモ（Demo）

次の2つのデモは、キーボードのナビゲーションの動きだけが違います。タブにフォーカスを置き、矢印キー（たとえば`Arrow Left`）で移動すると、違いが分かります。

```jsx
/* Tabs where selection follows focus */
<Tabs selectionFollowsFocus />
```

デモ「AccessibleTabs1」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#demo)）

```tsx
<Tabs
  onChange={handleChange}
  value={value}
  aria-label="Tabs where selection follows focus"
  selectionFollowsFocus
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details AccessibleTabs1.tsx（コードの全体、26行）
```tsx:AccessibleTabs1.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs1() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        onChange={handleChange}
        value={value}
        aria-label="Tabs where selection follows focus"
        selectionFollowsFocus
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

```jsx
/* Tabs where each tab needs to be selected manually */
<Tabs />
```

デモ「AccessibleTabs2」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tabs/#demo)）

```tsx
<Tabs
  onChange={handleChange}
  value={value}
  aria-label="Tabs where each tab needs to be selected manually"
>
  <Tab label="Item One" />
  <Tab label="Item Two" />
  <Tab label="Item Three" />
</Tabs>
```

:::details AccessibleTabs2.tsx（コードの全体、25行）
```tsx:AccessibleTabs2.tsx
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

export default function AccessibleTabs2() {
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        onChange={handleChange}
        value={value}
        aria-label="Tabs where each tab needs to be selected manually"
      >
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    </Box>
  );
}
```
:::

# APIリファレンス

## Tab API

ReactのTabコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import Tab from '@mui/material/Tab';
// or
import { Tab } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| icon | element\| string | \- | 表示するアイコンです。 |
| iconPosition | 'bottom'\| 'end'\| 'start'\| 'top' | 'top' | ラベルを基準にしたアイコンの位置です。 |
| label | node | \- | ラベルの要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 独自の値を指定できます。指定しない場合は、子の位置のインデックスを使います。 |
| wrapped | bool | false | タブのラベルを1行に並べます。必要なら2行目を使えます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Tabでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTab`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .MuiTab-fullWidth | fullWidth | fullWidth={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用されるスタイルです。 |
| .MuiTab-icon | icon | アイコンとラベルの両方が渡された場合に、アイコンのHTML要素に適用されるスタイルです。 |
| .MuiTab-labelIcon | labelIcon | アイコンとラベルの両方が渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorInherit | textColorInherit | 親の[Tabs](#tabs-api)がtextColor="inherit"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorPrimary | textColorPrimary | 親の[Tabs](#tabs-api)がtextColor="primary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorSecondary | textColorSecondary | 親の[Tabs](#tabs-api)がtextColor="secondary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-wrapped | wrapped | wrapped={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tab/Tab.js)を見ることを検討してください。

## TabContext API

ReactのTabContextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabContext from '@mui/lab/TabContext';
// or
import { TabContext } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| value\* | number\| string | 現在選択されているTabの値です。 |
| children | node | コンポーネントの中身です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabContext/TabContext.tsx)を見ることを検討してください。

## TabList API

ReactのTabListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabList from '@mui/lab/TabList';
// or
import { TabList } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Tabs](#tabs-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | <Tab />要素のリストです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TabListでも[Tabs](#tabs-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabList-centered | centered | centered={true}かつ!variant="scrollable"の場合に、flexコンテナの要素に適用されるスタイルです。 |
| .MuiTabList-fixed | fixed | !variant="scrollable"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-hideScrollbar | hideScrollbar | variant="scrollable"かつvisibleScrollbar={false}の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-indicator | indicator | TabIndicatorコンポーネントに適用されるスタイルです。 |
| .MuiTabList-list | list | リストの要素に適用されるスタイルです。 |
| .MuiTabList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTabList-scrollableX | scrollableX | variant="scrollable"かつorientation="horizontal"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-scrollableY | scrollableY | variant="scrollable"かつorientation="vertical"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-scrollButtons | scrollButtons | ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabList-scrollButtonsHideMobile | scrollButtonsHideMobile | allowScrollButtonsMobile={true}の場合に、ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabList-scroller | scroller | tablist要素に適用されるスタイルです。 |
| .MuiTabList-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabList/TabList.tsx)を見ることを検討してください。

## TabPanel API

ReactのTabPanelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabPanel from '@mui/lab/TabPanel';
// or
import { TabPanel } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| value\* | number\| string | \- | 対応するTabの値です。Tabに値を渡していない場合は、Tabのインデックスを使う必要があります。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabPanel-hidden | hidden | hidden={true}の場合に、ルートのdiv要素に適用される状態のクラスです。 |
| .MuiTabPanel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabPanel/TabPanel.tsx)を見ることを検討してください。

## TabScrollButton API

ReactのTabScrollButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import TabScrollButton from '@mui/material/TabScrollButton';
// or
import { TabScrollButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| direction\* | 'left'\| 'right' | \- | ボタンが示す向きです。 |
| orientation\* | 'horizontal'\| 'vertical' | \- | コンポーネントの向き（レイアウトの流れる方向）です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| slotProps | { endScrollButtonIcon?: func\| object, startScrollButtonIcon?: func\| object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { EndScrollButtonIcon?: elementType, StartScrollButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTabScrollButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTabScrollButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTabScrollButton-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TabScrollButton/TabScrollButton.js)を見ることを検討してください。

## Tabs API

ReactのTabsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](#%E3%82%BF%E3%83%96%EF%BC%88tabs%EF%BC%89)

### インポート（Import）
```jsx
import Tabs from '@mui/material/Tabs';
// or
import { Tabs } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | ref | \- | コンポーネントがマウントされたときに呼ばれるコールバックです。プログラムから操作を起こしたいときに役立ちます。updateIndicator()とupdateScrollButtons()の2つの操作に対応しています。 |
| allowScrollButtonsMobile | bool | false | trueの場合、モバイルでスクロールボタンを強制的に隠しません。既定ではモバイルでスクロールボタンが隠れ、この動きがscrollButtonsより優先されます。 |
| aria-label | string | \- | Tabsのラベル（文字列）です。 |
| aria-labelledby | string | \- | Tabsのラベルとなる要素のid、またはスペースで区切ったidの並びです。 |
| centered | bool | false | trueの場合、タブを中央にそろえます。このpropは広い画面向けです。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| indicatorColor | 'primary'\| 'secondary'\| string | 'primary' | インジケーターの色を決めます。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: any) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 既定では子要素のインデックス（number）です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| scrollButtons | 'auto'\| false\| true | 'auto' | タブがスクロールする設定のときの、スクロールボタンの表示を決めます。autoはすべての項目が見えていないときだけ表示します。trueは常に表示します。falseは表示しません。既定ではモバイルでスクロールボタンが隠れます。この動きはallowScrollButtonsMobileで無効にできます。 |
| selectionFollowsFocus | bool | \- | trueの場合、フォーカスが移ったときに選ばれたタブが切り替わります。そうでなければ、操作で確定したときにだけ切り替わります。 |
| slotProps | { endScrollButtonIcon?: func\| object, indicator?: func\| object, list?: func\| object, root?: func\| object, scrollbar?: func\| object, scrollButtons?: func\| object, scroller?: func\| object, startScrollButtonIcon?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { endScrollButtonIcon?: elementType, indicator?: elementType, list?: elementType, root?: elementType, scrollbar?: elementType, scrollButtons?: elementType, scroller?: elementType, startScrollButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| textColor | 'inherit'\| 'primary'\| 'secondary' | 'primary' | Tabの色を決めます。 |
| value | any | \- | 現在選択されているTabの値です。どのTabも選択したくない場合は、このpropをfalseにできます。 |
| variant | 'fullWidth'\| 'scrollable'\| 'standard' | 'standard' | タブの表示の仕方を決めます。scrollableはスクロールの機能を有効にし、タブのバーを横にスクロール（またはスワイプ）できるようにします。fullWidthはタブを広げて使える幅をすべて使います。モバイルのような狭い画面で使ってください。standardは既定の状態でレンダーします。 |
| visibleScrollbar | bool | false | trueの場合、スクロールバーを表示します。縦に長いタブの一覧を表示するときに役立ちます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTabs`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTabs-root | div | popperに使うコンポーネントです。 |
| scroller | .MuiTabs-scroller | div | スクローラーに使うコンポーネントです。 |
| list | .MuiTabs-list | div | flexコンテナーに使うコンポーネントです。 |
| scrollbar |  | ScrollbarSize | スクローラーに使うコンポーネントです。 |
| indicator | .MuiTabs-indicator | span | タブのインジケーターに使うコンポーネントです。 |
| scrollButtons | .MuiTabs-scrollButtons | TabScrollButton | スクロールボタンに使うコンポーネントです。 |
| startScrollButtonIcon |  | KeyboardArrowLeft | 先頭側のスクロールボタンのアイコンに使うコンポーネントです。 |
| endScrollButtonIcon |  | KeyboardArrowRight | 末尾側のスクロールボタンのアイコンに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabs-centered | centered | centered={true}かつ!variant="scrollable"の場合に、flexコンテナの要素に適用されるスタイルです。 |
| .MuiTabs-fixed | fixed | !variant="scrollable"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-hideScrollbar | hideScrollbar | variant="scrollable"かつvisibleScrollbar={false}の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-scrollableX | scrollableX | variant="scrollable"かつorientation="horizontal"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-scrollableY | scrollableY | variant="scrollable"かつorientation="vertical"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-scrollButtonsHideMobile | scrollButtonsHideMobile | allowScrollButtonsMobile={true}の場合に、ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabs-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tabs/Tabs.js)を見ることを検討してください。
