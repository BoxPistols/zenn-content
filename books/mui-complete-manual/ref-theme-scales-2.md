---
title: "カスタマイズ：余白・ブレークポイント・コンテナクエリ・形・z-index・密度・トランジション（2/2）密度（Density）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Density](https://mui.com/material-ui/customization/density/)
- [Transitions](https://mui.com/material-ui/customization/transitions/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 密度（Density）

Material UIのコンポーネントに密度を当てる方法です。

:::message
【この本の注釈】このページの要点
- 一部のコンポーネントは、propsで密度を高くできます
- 密度は、コンポーネントによって、スペーシングを狭くするか、サイズを小さくするかで当たります
- 対応するpropsは`size: 'small'`、`margin: 'dense'`、`dense: true`、`variant: 'dense'`などです
- テーマの`defaultProps`にまとめて書くと、すべてのコンポーネントの密度を高くできますが、アプリ全体に当てることは勧められていません
:::

## 密度を当てる（Applying density）

この節では、密度を当てる方法を説明します。考えられる使いどころや、アプリケーションで密度を使うときに考えておくべきことは扱いません。これらの話題は、マテリアルデザインのガイドラインにある[詳しいガイド](https://m2.material.io/design/layout/applying-density.html)で詳しく扱われています。

## 密度を実装する（Implementing density）

一部のコンポーネントでは、propsで高い密度を当てられます。それぞれのコンポーネントのページには、高い密度を当てたそのコンポーネントの例が少なくとも1つあります。

コンポーネントによって、密度はスペーシングを狭くするか、単にサイズを小さくするかで当てられます。

次のコンポーネントには、高い密度を当てるpropsがあります。

- [Button](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#button-api)
- [Fab](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#fab-api)
- [FilledInput](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-12#filledinput-api)
- [FormControl](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#formcontrol-api)
- [FormHelperText](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#formhelpertext-api)
- [IconButton](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-12#iconbutton-api)
- [InputBase](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#inputbase-api)
- [InputLabel](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#inputlabel-api)
- [ListItem](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-lists-6#listitem-api)
- [OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#outlinedinput-api)
- [Table](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table-7#table-api)
- [TextField](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#textfield-api)
- [Toolbar](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-accordion-8#toolbar-api)

:::message
【この本の注釈】補足：バージョン9.6からは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、実験的なテーマのエンハンサー`unstable_enhanceDensity`もあります（根拠：公式のEnhance densityのページ）。
:::

## テーマの密度を試す（Explore theme density）

このツールでは、スペーシングとコンポーネントのpropsで密度を当てられます。ページを見て回り、Material UIのコンポーネント全体の印象がどう変わるかを確かめられます。

高い密度を有効にすると、ドキュメントに独自のテーマが当たります。このテーマは見せるためだけのものです。利用者の使い心地を損なうおそれがあるので、このテーマをアプリケーション全体に当てるべきではありません。[マテリアルデザインのガイドライン](https://m2.material.io/design/layout/applying-density.html)には、密度を当てるべきでない場合の例があります。

このテーマは、次のオプションで設定しています。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiFilledInput: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFormControl: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFormHelperText: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiIconButton: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiInputBase: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiInputLabel: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiListItem: {
      defaultProps: {
        dense: true,
      },
    },
    MuiOutlinedInput: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFab: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTable: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTextField: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiToolbar: {
      defaultProps: {
        variant: 'dense',
      },
    },
  },
});
```

デモ「DensityTool」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/density/#explore-theme-density)）

:::details DensityTool.jsx（コード、121行）
```jsx:DensityTool.jsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import IncreaseIcon from '@mui/icons-material/AddCircleOutlined';
import DecreaseIcon from '@mui/icons-material/RemoveCircleOutlined';
import {
  DispatchContext,
  ThemeOptionsContext,
} from '@mui/internal-core-docs/ThemeContext';
import { useTranslate } from '@mui/internal-core-docs/i18n';
import { setDocsSpacing, resetDocsSpacing } from '@mui/internal-core-docs/branding';

const minSpacing = 0;
const maxSpacing = 20;

export default function DensityTool() {
  const [spacingUnit, setSpacingUnit] = React.useState(8);
  const dispatch = React.useContext(DispatchContext);
  const themeOptions = React.useContext(ThemeOptionsContext);
  const handleDensityChange = (event) => {
    dispatch({
      type: 'SET_DENSE',
      payload: event.target.checked,
    });
  };

  const handleSpacingChange = (event, value) => {
    let spacing = value || +event.target.value;

    //  If the entered value is greater than maxSpacing, setting up maxSpacing as value
    if (spacing > maxSpacing) {
      spacing = maxSpacing;
    }
    //  If the entered value is less than minSpacing, setting up minSpacing as value
    if (spacing < minSpacing) {
      spacing = minSpacing;
    }

    setSpacingUnit(spacing);
    setDocsSpacing(spacing);
  };

  const resetDensity = () => {
    setSpacingUnit(8);
    resetDocsSpacing();
    dispatch({ type: 'RESET_DENSITY' });
  };

  const t = useTranslate();

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 2,
      }}
    >
      <FormControlLabel
        control={
          <Switch
            checked={themeOptions.dense}
            onChange={handleDensityChange}
            value="dense"
            color="secondary"
          />
        }
        label={t('useHighDensity')}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography id="input-slider" gutterBottom>
          {t('spacingUnit')}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            aria-label={t('decreaseSpacing')}
            onClick={() => {
              setSpacingUnit(spacingUnit - 1);
              setDocsSpacing(spacingUnit - 1);
            }}
            disabled={spacingUnit === minSpacing}
          >
            <DecreaseIcon />
          </IconButton>
          <Input
            value={spacingUnit}
            margin="dense"
            onChange={handleSpacingChange}
            inputProps={{
              step: 1,
              min: minSpacing,
              max: maxSpacing,
              type: 'number',
              'aria-labelledby': 'input-slider',
            }}
          />
          <IconButton
            aria-label={t('increaseSpacing')}
            onClick={() => {
              setSpacingUnit(spacingUnit + 1);
              setDocsSpacing(spacingUnit + 1);
            }}
            disabled={spacingUnit === maxSpacing}
          >
            <IncreaseIcon />
          </IconButton>
        </Box>
      </Box>
      <Button variant="contained" onClick={resetDensity}>
        {t('resetDensity')}
      </Button>
    </Box>
  );
}
```
:::

# トランジション（Transitions）

これらのテーマのヘルパーを使うと、独自のCSSのトランジションを作れます。長さやイージングなども変えられます。

:::message
【この本の注釈】このページの要点
- `theme.transitions.create()`は、CSSのプロパティと長さ・イージング・遅れから`transition`の値の文字列を作ります
- `theme.motion.reducedMotion`（v9.1.0から）で、動きを減らす挙動を`never`・`system`・`always`から選べます
- 独自のCSSのトランジションでは、動きを減らす上書きを自分で足します。個々のトランジションのコンポーネントは`disablePrefersReducedMotion`で対象から外せます
- テーマの`transitions.duration`と`transitions.easing`で、既定の長さとイージングを変えたり、足したりできます
:::

## API

### `theme.transitions.create(props, options) => transition`

#### 引数（Arguments）

1. `props`（_string_ | _string[]_）：既定は`['all']`です。トランジションさせるCSSのプロパティを1つ、またはその一覧を渡します。
2. `options`（_object_ [省略可]）：

- `options.duration`（_string_ | _number_ [省略可]）：既定は`theme.transitions.duration.standard`です。トランジションの長さを渡します。
- `options.easing`（_string_ [省略可]）：既定は`theme.transitions.easing.easeInOut`です。トランジションのイージングを渡します。
- `options.delay`（_string_ | _number_ [省略可]）：既定は`0`です。トランジションの遅れを渡します。

#### 戻り値（Returns）

`transition`：CSSのtransitionの値です。トランジションさせるすべてのCSSのプロパティを、指定した長さ・イージング・遅れと組み合わせたものです。

たとえば`theme.transitions.create(['background-color', 'transform'])`を呼ぶと、次のような文字列が返ります。

```js
'background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms';
```

UIの要素のトランジションをそろえるには、`theme.transitions.create()`ヘルパーを使います。

```js
theme.transitions.create(['background-color', 'transform']);
```

#### 例（Example）

デモ「TransitionHover」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/transitions/#example)）

```html-embed
<div class="mui-demo"><div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-1y94nsv">OP</div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1y94nsv{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;user-select:none;color:#fff;background-color:#bdbdbd;cursor:pointer;background-color:#673ab7;transition:background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}@media (forced-colors: active){.css-1y94nsv{box-sizing:border-box;border:1px solid ButtonBorder}}.css-1y94nsv:hover{background-color:#9c27b0;transform:scale(1.3)}</style>
```

```tsx
<ThemeProvider theme={customTheme}>
  <StyledAvatar>OP</StyledAvatar>
</ThemeProvider>
```

:::details TransitionHover.tsx（コードの全体、33行）
```tsx:TransitionHover.tsx
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import { deepPurple } from '@mui/material/colors';
import Avatar from '@mui/material/Avatar';

const customTheme = createTheme({
  palette: {
    primary: {
      main: deepPurple[500],
    },
  },
});

const StyledAvatar = styled(Avatar)`
  ${({ theme }) => `
  cursor: pointer;
  background-color: ${theme.palette.primary.main};
  transition: ${theme.transitions.create(['background-color', 'transform'], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    background-color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }
  `}
`;

export default function TransitionHover() {
  return (
    <ThemeProvider theme={customTheme}>
      <StyledAvatar>OP</StyledAvatar>
    </ThemeProvider>
  );
}
```
:::

### `theme.transitions.getAutoHeightDuration(height) => duration`

#### 引数（Arguments）

1. `height`（_number_）：コンポーネントの高さです。

#### 戻り値（Returns）

`duration`：高さをもとに計算した長さです。

## 動きを減らす（Reduced motion）

v9.1.0から、動きを減らす挙動を`theme.motion.reducedMotion`で設定できます。

```js
const theme = createTheme({
  motion: {
    reducedMotion: 'system',
  },
});
```

使える値は次のとおりです。

- `never`（既定）：通常のトランジションの挙動を保ちます。
- `system`：利用者のOSが`prefers-reduced-motion: reduce`で求めているときだけ、動きを減らします。
- `always`：OSの設定にかかわらず、すべての利用者に対して動きを減らします。

この設定は、Collapse、Fade、Grow、Slide、ZoomなどのMaterial UIのトランジションのコンポーネントと、Accordion、Menu、Tabsなどのアニメーションを持つコンポーネントに効きます。

アプリの独自のCSSのトランジションでは、`theme.transitions.create()`を使い、動きを減らす上書きを直接足してください。

```js
const styles = {
  transition: theme.transitions.create(['background-color', 'transform']),
  ...(theme.motion.reducedMotion === 'always' && {
    transition: 'none',
  }),
  ...(theme.motion.reducedMotion === 'system' && {
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  }),
};
```

テーマが`system`か`always`を使っているときに、特定のトランジションのコンポーネントだけ通常の動きを保ちたい場合は、そのコンポーネントに`disablePrefersReducedMotion`を付けます。

```jsx
<Fade in disablePrefersReducedMotion>
  <div />
</Fade>
```

## 長さ（Durations）

長さの値の一部またはすべてを変えたり、（`create()`ヘルパーで使うための）独自の値を足したりできます。この例は既定の値（ミリ秒）をすべて示していますが、渡すのは変えたいキーや足したいキーだけで構いません。

```js
const theme = createTheme({
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      // most basic recommended timing
      standard: 300,
      // this is to be used in complex animations
      complex: 375,
      // recommended when something is entering screen
      enteringScreen: 225,
      // recommended when something is leaving screen
      leavingScreen: 195,
    },
  },
});
```

:::message
【この本の注釈】補足：コードのコメントの意味は次のとおりです。`standard`はもっとも基本の推奨の長さ、`complex`は複雑なアニメーション用、`enteringScreen`は要素が画面に入るとき、`leavingScreen`は画面から出るときに推奨される長さです（根拠：公式のTransitionsのページ）。
:::

## イージング（Easings）

独自のCSSの`transition-timing-function`の値を渡して、イージングの値の一部またはすべてを変えたり、独自の値を足したりできます。

```js
const theme = createTheme({
  transitions: {
    easing: {
      // This is the most common easing curve.
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      // Objects enter the screen at full velocity from off-screen and
      // slowly decelerate to a resting point.
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      // Objects leave the screen at full velocity. They do not decelerate when off-screen.
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      // The sharp curve is used by objects that may return to the screen at any time.
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },
});
```

:::message
【この本の注釈】補足：コードのコメントの意味は次のとおりです。`easeInOut`はもっともよく使う曲線です。`easeOut`は、画面の外から最大の速さで入り、止まる位置へ向けてゆっくり減速する動きに使います。`easeIn`は、最大の速さで画面から出ていき、画面の外でも減速しない動きに使います。`sharp`は、いつでも画面に戻りうる要素に使います（根拠：公式のTransitionsのページ）。
:::

## 参考（References）

Material UIに含まれるトランジションのコンポーネントは、[Transitions](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-2#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)のページで確かめられます。
