---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（3/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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
