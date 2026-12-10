---
title: "部品：IconsとMaterial Icons"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Icons](https://mui.com/material-ui/icons/)
- [Material Icons](https://mui.com/material-ui/material-icons/)
- [Icon API](https://mui.com/material-ui/api/icon/)
- [SvgIcon API](https://mui.com/material-ui/api/svg-icon/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# アイコン（Icons）

Material UIでアイコンを使うための手引きと提案です。

Material UIは、次の3つの方法でアイコンに対応しています。

1. Reactコンポーネントとしてエクスポートされた[Material Icons](#material%E3%81%AEsvg%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-svg-icons%EF%BC%89)（SVGアイコン）を使う。
1. 独自のSVGアイコンのためのReactのラッパーである[SvgIcon](#svgicon)コンポーネントを使う。
1. 独自のフォントアイコンのためのReactのラッパーである[Icon](#icon%E3%81%AB%E3%82%88%E3%82%8B%E3%83%95%E3%82%A9%E3%83%B3%E3%83%88%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icon-(font-icons)%EF%BC%89)コンポーネントを使う。

:::message
【この本の注釈】このページの要点
- `@mui/icons-material`は、Googleの公式のMaterial iconsをReactコンポーネントとして提供し、1つのアイコンにFilled・Outlined・Rounded・Two-tone・Sharpの5つのテーマがあります
- 一覧に無いSVGアイコンは、`SvgIcon`で包むか`createSvgIcon`で作ります
- `Icon`コンポーネントは、合字に対応したアイコンフォントを表示します。フォントの読み込みは自分で行います
- 可能ならフォントよりSVGのアイコンが推奨されています
- 意味を持つアイコンには、`titleAccess`や`aria-label`で代わりの文を付けます
:::

## MaterialのSVGアイコン（Material SVG icons）

Googleは2,100を超える公式の[Material icons](https://fonts.google.com/icons?icon.set=Material+Icons)を作っており、それぞれに5つの異なる「テーマ」があります（後述）。SVGアイコンのそれぞれについて、対応するReactコンポーネントを`@mui/icons-material`パッケージからエクスポートしています。[これらのアイコンの全一覧を検索](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)できます。

### インストール（Installation）

次のコマンドのどれかを実行してインストールし、`package.json`の依存関係に保存します。

```bash:npm
npm install @mui/icons-material
```

```bash:pnpm
pnpm add @mui/icons-material
```

```bash:yarn
yarn add @mui/icons-material
```

これらのコンポーネントは、Material UIの`SvgIcon`コンポーネントを使って各アイコンのSVGのパスをレンダーします。そのため、`@mui/material`をピア依存関係に持ちます。

プロジェクトでまだMaterial UIを使っていなければ、[インストールの手引き](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-start#%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB%EF%BC%88installation%EF%BC%89)に従って追加できます。

### 使い方（Usage）

アイコンは、次の2つの方法のどちらかでインポートします。

- 方法1:

  ```jsx
  import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
  import ThreeDRotation from '@mui/icons-material/ThreeDRotation';
  ```

- 方法2:

  ```jsx
  import { AccessAlarm, ThreeDRotation } from '@mui/icons-material';
  ```

バンドルの大きさの面で最も安全なのは方法1ですが、方法2を好む開発者もいます。2つめの方法を使う前に、必ず[バンドルの大きさを抑える手引き](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んでください。

それぞれのMaterial iconには「テーマ」もあります。Filled（既定）、Outlined、Rounded、Two-tone、Sharpです。既定以外のテーマのアイコンのコンポーネントをインポートするには、アイコンの名前の後ろにテーマの名前を付けます。たとえば`@mui/icons-material/Delete`のアイコンは、次のようにエクスポートされています。

- Filledのテーマ（既定）は`@mui/icons-material/Delete`
- Outlinedのテーマは`@mui/icons-material/DeleteOutlined`
- Roundedのテーマは`@mui/icons-material/DeleteRounded`
- Twotoneのテーマは`@mui/icons-material/DeleteTwoTone`
- Sharpのテーマは`@mui/icons-material/DeleteSharp`

:::message alert
Material Designのガイドラインでは、アイコンの名前を「snake_case」で付けています（たとえば`delete_forever`、`add_a_photo`）。一方、`@mui/icons-material`は対応するアイコンを「PascalCase」の名前でエクスポートしています（たとえば`DeleteForever`、`AddAPhoto`）。この命名の決まりには3つの例外があります。`3d_rotation`は`ThreeDRotation`として、`4k`は`FourK`として、`360`は`ThreeSixty`としてエクスポートされています。
:::

デモ「SvgMaterialIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#usage)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-i9gxme"><div class="MuiGrid-root MuiGrid-container MuiGrid-direction-xs-row css-15mxsqq"><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Filled</p></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zm2.46-7.12 1.41-1.41L12 12.59l2.12-2.12 1.41 1.41L13.41 14l2.12 2.12-1.41 1.41L12 15.41l-2.12 2.12-1.41-1.41L10.59 14zM15.5 4l-1-1h-5l-1 1H5v2h14V4z"></path></svg></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Outlined</p></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M14.12 10.47 12 12.59l-2.13-2.12-1.41 1.41L10.59 14l-2.12 2.12 1.41 1.41L12 15.41l2.12 2.12 1.41-1.41L13.41 14l2.12-2.12zM15.5 4l-1-1h-5l-1 1H5v2h14V4zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8z"></path></svg></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Rounded</p></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zm3.17-6.41a.996.996 0 0 1 0-1.41c.39-.39 1.02-.39 1.41 0L12 12.59l1.41-1.41c.39-.39 1.02-.39 1.41 0s.39 1.02 0 1.41L13.41 14l1.41 1.41c.39.39.39 1.02 0 1.41s-1.02.39-1.41 0L12 15.41l-1.41 1.41c-.39.39-1.02.39-1.41 0a.996.996 0 0 1 0-1.41L10.59 14zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1"></path></svg></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Two Tone</p></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 9h8v10H8z" opacity=".3"></path><path d="m15.5 4-1-1h-5l-1 1H5v2h14V4zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9H8v10h8zm-.47 7.12-1.41 1.41L12 15.41l-2.12 2.12-1.41-1.41L10.59 14l-2.13-2.12 1.41-1.41L12 12.59l2.12-2.12 1.41 1.41L13.41 14z" opacity=".3"></path><path d="M14.12 10.47 12 12.59l-2.13-2.12-1.41 1.41L10.59 14l-2.12 2.12 1.41 1.41L12 15.41l2.12 2.12 1.41-1.41L13.41 14l2.12-2.12zM15.5 4l-1-1h-5l-1 1H5v2h14V4zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8z"></path></svg></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Sharp</p></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 21h12V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 21h12V7H6zm2.46-9.12 1.41-1.41L12 12.59l2.12-2.12 1.41 1.41L13.41 14l2.12 2.12-1.41 1.41L12 15.41l-2.12 2.12-1.41-1.41L10.59 14zM15.5 4l-1-1h-5l-1 1H5v2h14V4z"></path></svg></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-4 css-fiq9q0"><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Edge-cases</p></div><div class="MuiGrid-root MuiGrid-direction-xs-row MuiGrid-grid-xs-8 css-21m6ca"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.52 21.48C4.25 19.94 1.91 16.76 1.55 13H.05C.56 19.16 5.71 24 12 24l.66-.03-3.81-3.81zm.89-6.52c-.19 0-.37-.03-.52-.08-.16-.06-.29-.13-.4-.24-.11-.1-.2-.22-.26-.37-.06-.14-.09-.3-.09-.47h-1.3c0 .36.07.68.21.95s.33.5.56.69c.24.18.51.32.82.41q.45.15.96.15c.37 0 .72-.05 1.03-.15.32-.1.6-.25.83-.44s.42-.43.55-.72.2-.61.2-.97c0-.19-.02-.38-.07-.56s-.12-.35-.23-.51c-.1-.16-.24-.3-.4-.43-.17-.13-.37-.23-.61-.31.2-.09.37-.2.52-.33s.27-.27.37-.42.17-.3.22-.46.07-.32.07-.48q0-.54-.18-.96t-.51-.69c-.2-.19-.47-.33-.77-.43C9.1 8.05 8.76 8 8.39 8c-.36 0-.69.05-1 .16-.3.11-.57.26-.79.45-.21.19-.38.41-.51.67-.12.26-.18.54-.18.85h1.3q0-.255.09-.45c.09-.195.14-.25.25-.34s.23-.17.38-.22.3-.08.48-.08c.4 0 .7.1.89.31.19.2.29.49.29.86 0 .18-.03.34-.08.49s-.14.27-.25.37-.25.18-.41.24-.36.09-.58.09H7.5v1.03h.77c.22 0 .42.02.6.07s.33.13.45.23c.12.11.22.24.29.4s.1.35.1.57c0 .41-.12.72-.35.93-.23.23-.55.33-.95.33m8.55-5.92c-.32-.33-.7-.59-1.14-.77-.43-.18-.92-.27-1.46-.27H12v8h2.3c.55 0 1.06-.09 1.51-.27s.84-.43 1.16-.76.57-.73.74-1.19c.17-.47.26-.99.26-1.57v-.4c0-.58-.09-1.1-.26-1.57q-.27-.705-.75-1.2m-.39 3.16c0 .42-.05.79-.14 1.13-.1.33-.24.62-.43.85s-.43.41-.71.53q-.435.18-.99.18h-.91V9.12h.97c.72 0 1.27.23 1.64.69.38.46.57 1.12.57 1.99zM12 0l-.66.03 3.81 3.81 1.33-1.33c3.27 1.55 5.61 4.72 5.96 8.48h1.5C23.44 4.84 18.29 0 12 0"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-7 10.5h-1V15H9.5v-1.5h-3V9H8v3h1.5V9H11v3h1zm6 1.5h-1.75l-1.75-2.25V15H13V9h1.5v2.25L16.25 9H18l-2.25 3z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 7C6.48 7 2 9.24 2 12c0 2.24 2.94 4.13 7 4.77V20l4-4-4-4v2.73c-3.15-.56-5-1.9-5-2.73 0-1.06 3.04-3 8-3s8 1.94 8 3c0 .73-1.46 1.89-4 2.53v2.05c3.53-.77 6-2.53 6-4.58 0-2.76-4.48-5-10-5"></path></svg></div></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-15mxsqq{--Grid-columnSpacing:0px;--Grid-rowSpacing:0px;flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);color:var(--mui-palette-text-primary)}.css-15mxsqq > *{--Grid-parent-columns:12}.css-15mxsqq > *{--Grid-parent-columnSpacing:0px}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-i9gxme{flex-grow:1}.css-fiq9q0{flex-grow:0;flex-basis:auto;width:calc(100% * 4 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 4) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-21m6ca{flex-grow:0;flex-basis:auto;width:calc(100% * 8 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 8) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}</style>
```

:::details SvgMaterialIcons.tsx（コード、68行）
```tsx:SvgMaterialIcons.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import DeleteForeverTwoToneIcon from '@mui/icons-material/DeleteForeverTwoTone';
import DeleteForeverSharpIcon from '@mui/icons-material/DeleteForeverSharp';
import ThreeDRotationIcon from '@mui/icons-material/ThreeDRotation';
import FourKIcon from '@mui/icons-material/FourK';
import ThreeSixtyIcon from '@mui/icons-material/ThreeSixty';

export default function SvgMaterialIcons() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container sx={{ color: 'text.primary' }}>
        <Grid size={4}>
          <Typography>Filled</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteIcon />
          <DeleteForeverIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Outlined</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteOutlinedIcon />
          <DeleteForeverOutlinedIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Rounded</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteRoundedIcon />
          <DeleteForeverRoundedIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Two Tone</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteTwoToneIcon />
          <DeleteForeverTwoToneIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Sharp</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteSharpIcon />
          <DeleteForeverSharpIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Edge-cases</Typography>
        </Grid>
        <Grid size={8}>
          <ThreeDRotationIcon />
          <FourKIcon />
          <ThreeSixtyIcon />
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## SvgIcon

[Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)に無い独自のSVGアイコンが必要なら、`SvgIcon`ラッパーを使えます。このコンポーネントはネイティブの`<svg>`要素を拡張したものです。

- アクセシビリティへの対応が組み込まれています。
- SVG要素は24x24pxのビューポートに合わせた大きさにしてください。そうすれば、できあがったアイコンをそのまま使ったり、アイコンを使うほかのMaterial UIコンポーネントの子として入れたりできます。この大きさは`viewBox`属性でカスタマイズできます。元の画像の`viewBox`の値を引き継ぐには、`inheritViewBox` propを使えます。
- 既定では、コンポーネントは現在の色を引き継ぎます。必要なら、`color` propでテーマの色のどれかを当てられます。
- 子として`<svg>`要素を受け付けるので、SVGをそのまま`SvgIcon`コンポーネントに貼り付けられます。

デモ「SvgIconChildren」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#svgicon)）

```html-embed
<div class="mui-demo"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-8mcbwj" focusable="false" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"></path></svg></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8mcbwj{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;font-size:1.5rem}</style>
```

```tsx
<SvgIcon>
  {/* credit: cog icon from https://heroicons.com */}
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"
    />
  </svg>
</SvgIcon>
```

:::details SvgIconChildren.tsx（コードの全体、16行）
```tsx:SvgIconChildren.tsx
import SvgIcon from '@mui/material/SvgIcon';

export default function SvgIconChildren() {
  return (
    <SvgIcon>
      {/* credit: cog icon from https://heroicons.com */}
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"
        />
      </svg>
    </SvgIcon>
  );
}
```
:::

### 色（Color）

デモ「SvgIconsColor」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#color)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1xwdzl4"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorPrimary MuiSvgIcon-fontSizeMedium css-19gz2lv" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorSecondary MuiSvgIcon-fontSizeMedium css-1fitk08" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorSuccess MuiSvgIcon-fontSizeMedium css-1kiq9rz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorAction MuiSvgIcon-fontSizeMedium css-n3sr5g" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorDisabled MuiSvgIcon-fontSizeMedium css-mcyc9t" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1999ict" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1xwdzl4{display:flex;flex-direction:row}.css-1xwdzl4>:not(style):not(style){margin:0}.css-1xwdzl4>:not(style)~:not(style){margin-left:calc(3 * var(--mui-spacing))}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-19gz2lv{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-primary-main)}.css-1fitk08{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-secondary-main)}.css-1kiq9rz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-success-main)}.css-n3sr5g{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-action-active)}.css-mcyc9t{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-action-disabled)}.css-1999ict{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:#e91e63}</style>
```

```tsx
<HomeIcon />
<HomeIcon color="primary" />
<HomeIcon color="secondary" />
<HomeIcon color="success" />
<HomeIcon color="action" />
<HomeIcon color="disabled" />
<HomeIcon sx={{ color: pink[500] }} />
```

:::details SvgIconsColor.tsx（コードの全体、26行）
```tsx:SvgIconsColor.tsx
import Stack from '@mui/material/Stack';
import { pink } from '@mui/material/colors';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';

function HomeIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </SvgIcon>
  );
}

export default function SvgIconsColor() {
  return (
    <Stack direction="row" spacing={3}>
      <HomeIcon />
      <HomeIcon color="primary" />
      <HomeIcon color="secondary" />
      <HomeIcon color="success" />
      <HomeIcon color="action" />
      <HomeIcon color="disabled" />
      <HomeIcon sx={{ color: pink[500] }} />
    </Stack>
  );
}
```
:::

### 大きさ（Size）

デモ「SvgIconsSize」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#size)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-5nd1v7"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall css-1pi2lzz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeLarge css-1cf8mir" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-g0rbvf" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-5nd1v7{display:flex;flex-direction:row;align-items:flex-end}.css-5nd1v7>:not(style):not(style){margin:0}.css-5nd1v7>:not(style)~:not(style){margin-left:calc(3 * var(--mui-spacing))}.css-1pi2lzz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.25rem}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1cf8mir{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:2.1875rem}.css-g0rbvf{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:40px}</style>
```

```tsx
<HomeIcon fontSize="small" />
<HomeIcon />
<HomeIcon fontSize="large" />
<HomeIcon sx={{ fontSize: 40 }} />
```

:::details SvgIconsSize.tsx（コードの全体、22行）
```tsx:SvgIconsSize.tsx
import Stack from '@mui/material/Stack';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';

function HomeIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </SvgIcon>
  );
}

export default function SvgIconsSize() {
  return (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'flex-end' }}>
      <HomeIcon fontSize="small" />
      <HomeIcon />
      <HomeIcon fontSize="large" />
      <HomeIcon sx={{ fontSize: 40 }} />
    </Stack>
  );
}
```
:::

### componentのprop（Component prop）

アイコンを`.svg`の形式で保存している場合でも、`SvgIcon`ラッパーを使えます。[svgr](https://github.com/gregberge/svgr)には、SVGのファイルをインポートしてReactコンポーネントとして使うためのローダーがあります。webpackでの例は次のとおりです。

```jsx
// webpack.config.js
{
  test: /\.svg$/,
  use: ['@svgr/webpack'],
}

// ---
import StarIcon from './star.svg';

<SvgIcon component={StarIcon} inheritViewBox />
```

「url-loader」や「file-loader」と組み合わせて使うこともできます。これはCreate React Appが使っている方法です。

```jsx
// webpack.config.js
{
  test: /\.svg$/,
  use: ['@svgr/webpack', 'url-loader'],
}

// ---
import { ReactComponent as StarIcon } from './star.svg';

<SvgIcon component={StarIcon} inheritViewBox />
```

### createSvgIcon

`createSvgIcon`ユーティリティコンポーネントは、[Material Icons](#material%E3%81%AEsvg%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-svg-icons%EF%BC%89)を作るのに使われています。これを使うと、[`SvgIcon`](#svgicon)コンポーネントに子として渡す`<svg>`要素やSVGのパスを包めます。

```jsx
const HomeIcon = createSvgIcon(
  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />,
  'Home',
);

// or with custom SVG
const PlusIcon = createSvgIcon(
  <svg
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="h-6 w-6"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>,
  'Plus',
);
```

デモ「CreateSvgIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#createsvgicon)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1xwdzl4"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorPrimary MuiSvgIcon-fontSizeMedium css-19gz2lv" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-8mcbwj" focusable="false" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"></path></svg><svg class="MuiSvgIcon-root MuiSvgIcon-colorSecondary MuiSvgIcon-fontSizeMedium css-14co03v" focusable="false" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"></path></svg></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1xwdzl4{display:flex;flex-direction:row}.css-1xwdzl4>:not(style):not(style){margin:0}.css-1xwdzl4>:not(style)~:not(style){margin-left:calc(3 * var(--mui-spacing))}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-19gz2lv{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-primary-main)}.css-8mcbwj{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;font-size:1.5rem}.css-14co03v{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;font-size:1.5rem;color:var(--mui-palette-secondary-main)}</style>
```

```tsx
<HomeIcon />
<HomeIcon color="primary" />
<PlusIcon />
<PlusIcon color="secondary" />
```

:::details CreateSvgIcon.tsx（コードの全体、26行）
```tsx:CreateSvgIcon.tsx
import Stack from '@mui/material/Stack';
import { createSvgIcon } from '@mui/material/utils';

const HomeIcon = createSvgIcon(
  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />,
  'Home',
);

const PlusIcon = createSvgIcon(
  // credit: plus icon from https://heroicons.com
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>,
  'Plus',
);

export default function CreateSvgIcon() {
  return (
    <Stack direction="row" spacing={3}>
      <HomeIcon />
      <HomeIcon color="primary" />
      <PlusIcon />
      <PlusIcon color="secondary" />
    </Stack>
  );
}
```
:::

### ほかのライブラリ（Other libraries）

#### MDI

[materialdesignicons.com](https://pictogrammers.com/library/mdi/)は2,000を超えるアイコンを提供しています。使いたいアイコンについて、提供されているSVGの`path`をコピーし、`SvgIcon`コンポーネントの子として、または`createSvgIcon()`と組み合わせて使います。

注：[mdi-material-ui](https://github.com/TeamWertarbyte/mdi-material-ui)は、これらのSVGアイコンをすでに1つずつ`SvgIcon`コンポーネントで包んでいるので、自分で包む必要はありません。

## Iconによるフォントアイコン（Icon (Font icons)）

`Icon`コンポーネントは、合字（リガチャ）に対応した任意のアイコンフォントからアイコンを表示します。前提として、[Material Iconsのフォント](https://google.github.io/material-design-icons/#icon-font-for-the-web)のようなフォントを、プロジェクトに読み込んでおく必要があります。アイコンを使うには、アイコンの名前（フォントの合字）を`Icon`コンポーネントで包むだけです。たとえば次のようにします。

```jsx
import Icon from '@mui/material/Icon';

<Icon>star</Icon>;
```

既定では、Iconは現在の文字の色を引き継ぎます。必要なら、テーマの色のプロパティのどれか（`primary`、`secondary`、`action`、`error`、`disabled`）でアイコンの色を設定できます。

### Material Iconsのフォント（Font Material Icons）

`Icon`は既定で、Material Iconsのフォント（filledのバリアント）に合った基本のクラス名を設定します。必要なのはフォントを読み込むことだけです。たとえばGoogle Web Fontsで読み込みます。

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
/>
```

デモ「Icons」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-material-icons)）

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1xwdzl4"><span class="material-icons notranslate MuiIcon-root MuiIcon-fontSizeMedium css-hi9vdz" aria-hidden="true">add_circle</span><span class="material-icons notranslate MuiIcon-root MuiIcon-colorPrimary MuiIcon-fontSizeMedium css-1sgv36a" aria-hidden="true">add_circle</span><span class="material-icons notranslate MuiIcon-root MuiIcon-fontSizeMedium css-1w0zxjd" aria-hidden="true">add_circle</span><span class="material-icons notranslate MuiIcon-root MuiIcon-fontSizeSmall css-lyaw2u" aria-hidden="true">add_circle</span><span class="material-icons notranslate MuiIcon-root MuiIcon-fontSizeMedium css-125razf" aria-hidden="true">add_circle</span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1xwdzl4{display:flex;flex-direction:row}.css-1xwdzl4>:not(style):not(style){margin:0}.css-1xwdzl4>:not(style)~:not(style){margin-left:calc(3 * var(--mui-spacing))}.css-hi9vdz{user-select:none;width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.5rem}.css-1sgv36a{user-select:none;width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.5rem;color:var(--mui-palette-primary-main)}.css-1w0zxjd{user-select:none;width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.5rem;color:#4caf50}.css-lyaw2u{user-select:none;width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.25rem}.css-125razf{user-select:none;width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.5rem;font-size:30px}</style>
```

```tsx
<Icon>add_circle</Icon>
<Icon color="primary">add_circle</Icon>
<Icon sx={{ color: green[500] }}>add_circle</Icon>
<Icon fontSize="small">add_circle</Icon>
<Icon sx={{ fontSize: 30 }}>add_circle</Icon>
```

:::details Icons.tsx（コードの全体、15行）
```tsx:Icons.tsx
import Stack from '@mui/material/Stack';
import { green } from '@mui/material/colors';
import Icon from '@mui/material/Icon';

export default function Icons() {
  return (
    <Stack direction="row" spacing={3}>
      <Icon>add_circle</Icon>
      <Icon color="primary">add_circle</Icon>
      <Icon sx={{ color: green[500] }}>add_circle</Icon>
      <Icon fontSize="small">add_circle</Icon>
      <Icon sx={{ fontSize: 30 }}>add_circle</Icon>
    </Stack>
  );
}
```
:::

### 独自のフォント（Custom font）

ほかのフォントでは、`baseClassName` propで基本のクラス名をカスタマイズできます。たとえば、Material Designの2色（two-tone）のアイコンを表示できます。

```jsx
import Icon from '@mui/material/Icon';

<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css?family=Material+Icons+Two+Tone"
  // Import the two tones MD variant                           ^^^^^^^^
/>;
```

デモ「TwoToneIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#custom-font)）

```html-embed
<div class="mui-demo"><span class="material-icons-two-tone notranslate MuiIcon-root MuiIcon-fontSizeMedium css-s0laxq" aria-hidden="true">add_circle</span></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-s0laxq{user-select:none;width:1em;height:1em;overflow:hidden;display:inline-block;text-align:center;flex-shrink:0;font-size:1.5rem}</style>
```

```tsx
<Icon
  sx={[isDarkMode && { filter: 'invert(1)' }]}
  baseClassName="material-icons-two-tone"
>
  add_circle
</Icon>
```

:::details TwoToneIcons.tsx（コードの全体、20行）
```tsx:TwoToneIcons.tsx
import { useTheme } from '@mui/material/styles';
import Icon from '@mui/material/Icon';

const useIsDarkMode = () => {
  const theme = useTheme();
  return theme.palette.mode === 'dark';
};

export default function TwoToneIcons() {
  const isDarkMode = useIsDarkMode();

  return (
    <Icon
      sx={[isDarkMode && { filter: 'invert(1)' }]}
      baseClassName="material-icons-two-tone"
    >
      add_circle
    </Icon>
  );
}
```
:::

#### 基本のクラス名を全体で変える（Global base class name）

コンポーネントを使うたびに`baseClassName` propを変えるのは、同じことの繰り返しになります。テーマを使えば、このpropの既定値を全体で変えられます。

```js
const theme = createTheme({
  components: {
    MuiIcon: {
      defaultProps: {
        // Replace the `material-icons` default value.
        baseClassName: 'material-icons-two-tone',
      },
    },
  },
});
```

そうすると、2色のフォントをそのまま使えます。

```jsx
<Icon>add_circle</Icon>
```

### Font Awesome

[Font Awesome](https://fontawesome.com/icons)は、次のように`Icon`コンポーネントと組み合わせて使えます。

デモ「FontAwesomeIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-awesome)）

```tsx
<Icon baseClassName="fas" className="fa-plus-circle" />
<Icon baseClassName="fas" className="fa-plus-circle" color="primary" />
<Icon
  baseClassName="fas"
  className="fa-plus-circle"
  sx={{ color: green[500] }}
/>
<Icon baseClassName="fas" className="fa-plus-circle" fontSize="small" />
<Icon baseClassName="fas" className="fa-plus-circle" sx={{ fontSize: 30 }} />
```

:::details FontAwesomeIcon.tsx（コードの全体、39行）
```tsx:FontAwesomeIcon.tsx
import * as React from 'react';
import { loadCSS } from 'fg-loadcss';
import Stack from '@mui/material/Stack';
import { green } from '@mui/material/colors';
import Icon from '@mui/material/Icon';

export default function FontAwesomeIcon() {
  React.useEffect(() => {
    const href = 'https://use.fontawesome.com/releases/v5.14.0/css/all.css';
    if (document.querySelector(`link[href="${href}"]`)) {
      return undefined;
    }

    const node = loadCSS(
      href,
      // Inject before JSS
      (document.querySelector('#font-awesome-css') ||
        document.head.firstChild) as HTMLElement,
    );

    return () => {
      node.parentNode!.removeChild(node);
    };
  }, []);

  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: 'flex-end' }}>
      <Icon baseClassName="fas" className="fa-plus-circle" />
      <Icon baseClassName="fas" className="fa-plus-circle" color="primary" />
      <Icon
        baseClassName="fas"
        className="fa-plus-circle"
        sx={{ color: green[500] }}
      />
      <Icon baseClassName="fas" className="fa-plus-circle" fontSize="small" />
      <Icon baseClassName="fas" className="fa-plus-circle" sx={{ fontSize: 30 }} />
    </Stack>
  );
}
```
:::

Font Awesomeのアイコンは、Material Iconsと同じ考え方で作られてはいない点に注意してください（前の2つのデモを比べてください）。faのアイコンは、使える場所をすべて使うように余白が切り詰められています。これは、全体への上書きで調整できます。

```js
const theme = createTheme({
  components: {
    MuiIcon: {
      styleOverrides: {
        root: {
          // Match 24px = 3 * 2 + 1.125 * 16
          boxSizing: 'content-box',
          padding: 3,
          fontSize: '1.125rem',
        },
      },
    },
  },
});
```

デモ「FontAwesomeIconSize」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-awesome)）

```tsx
<ThemeProvider theme={theme}>
  <Chip icon={<MdPhone />} label="Call me" />
  <Chip icon={<Icon className="fas fa-phone-alt" />} label="Call me" />
</ThemeProvider>
```

:::details FontAwesomeIconSize.tsx（コードの全体、52行）
```tsx:FontAwesomeIconSize.tsx
import * as React from 'react';
import { loadCSS } from 'fg-loadcss';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Icon from '@mui/material/Icon';
import MdPhone from '@mui/icons-material/Phone';
import Chip from '@mui/material/Chip';

const theme = createTheme({
  colorSchemes: { light: true, dark: true },
  components: {
    MuiIcon: {
      styleOverrides: {
        root: {
          // Match 24px = 3 * 2 + 1.125 * 16
          boxSizing: 'content-box',
          padding: 3,
          fontSize: '1.125rem',
        },
      },
    },
  },
});

export default function FontAwesomeIconSize() {
  React.useEffect(() => {
    const href = 'https://use.fontawesome.com/releases/v5.14.0/css/all.css';
    if (document.querySelector(`link[href="${href}"]`)) {
      return undefined;
    }

    const node = loadCSS(
      href,
      // Inject before JSS
      (document.querySelector('#font-awesome-css') ||
        document.head.firstChild) as HTMLElement,
    );

    return () => {
      node.parentNode!.removeChild(node);
    };
  }, []);

  return (
    <Stack direction="row" spacing={2}>
      <ThemeProvider theme={theme}>
        <Chip icon={<MdPhone />} label="Call me" />
        <Chip icon={<Icon className="fas fa-phone-alt" />} label="Call me" />
      </ThemeProvider>
    </Stack>
  );
}
```
:::

## フォントとSVGのどちらを使うか（Font vs. SVGs: Which approach to use?）

どちらの方法でも問題なく動きますが、特に性能とレンダーの品質の面で、細かな違いがあります。可能な場合はSVGが推奨されます。SVGはコードの分割ができ、より多くのアイコンに対応し、より速く、よりきれいにレンダーされるからです。

詳しくは、[GitHubがフォントアイコンからSVGアイコンへ移行した理由](https://github.blog/engineering/delivering-octicons-with-svg/)を参照してください。

## アクセシビリティ（Accessibility）

アイコンはさまざまな意味のある情報を伝えられるので、必要な場面でアクセシブルにしておくことが大切です。考えるべき使い方は2つあります。

- 「装飾のアイコン」は、見た目やブランドの印象を補うためだけに使うものです。ページから取り除いても、利用者はページを理解し、使えます。
- 「意味を持つアイコン」は、飾りのためではなく、意味を伝えるために使うものです。これには、横に文字が無く、操作の部品（ボタン、フォームの要素、トグルなど）として使うアイコンが含まれます。

### 装飾のアイコン（Decorative icons）

アイコンが純粋に装飾であれば、何もする必要はありません。`aria-hidden=true`属性が付くので、アイコンは正しくアクセシブル（支援技術から見えない状態）になります。

### 意味を持つアイコン（Semantic icons）

#### 意味を持つSVGアイコン（Semantic SVG icons）

意味のある値を設定した`titleAccess` propを含めてください。`role="img"`属性と`<title>`要素が付くので、アイコンは正しくアクセシブルになります。

フォーカスできる操作の要素の場合、たとえばアイコンボタンと組み合わせて使う場合は、`aria-label` propを使えます。

```jsx
import IconButton from '@mui/material/IconButton';
import SvgIcon from '@mui/material/SvgIcon';

// ...

<IconButton aria-label="delete">
  <SvgIcon>
    <path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" />
  </SvgIcon>
</IconButton>;
```

#### 意味を持つフォントアイコン（Semantic font icons）

支援技術にだけ見える代わりの文を用意する必要があります。

```jsx
import Box from '@mui/material/Box';
import Icon from '@mui/material/Icon';
import { visuallyHidden } from '@mui/utils';

// ...

<Icon>add_circle</Icon>
<Box component="span" sx={visuallyHidden}>Create a user</Box>
```

#### 参考（Reference）

- https://www.tpgi.com/using-aria-enhance-svg-accessibility/

# Materialのアイコン（Material Icons）

公式のサイトにある、すぐに使える2,100を超えるReactのMaterial Iconsです。

:::message
【この本の注釈】このページの要点
- `@mui/icons-material`は、公式のMaterial Iconsを`SvgIcon`コンポーネントに変換したものです
- `@mui/material`とEmotionのパッケージと一緒にインストールします
- 後継のMaterial Symbolsには、いまはまだ対応していません
- このページの検索欄では、同じ意味の語でもアイコンを探せます
:::

<br/>

[@mui/icons-material](https://www.npmjs.com/package/@mui/icons-material)には、2,100を超える公式の[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)を[`SvgIcon`](#svgicon-api)コンポーネントに変換したものが入っています。このパッケージは`@mui/material`に依存しており、`@mui/material`にはEmotionのパッケージが必要です。インストールするには、次のコマンドのどれかを使います。

```bash:npm
npm install @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash:pnpm
pnpm add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash:yarn
yarn add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

すべてが正しく設定されていることを確かめる方法についての追加のドキュメントは、[インストール](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-start#%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB%EF%BC%88installation%EF%BC%89)のページを参照してください。

:::message
Googleは、Material Iconsの後継として[Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols)を提供しています。ただし、`@mui/icons-material`がいま対応しているのはIconsだけで、Symbolsにはまだ対応していません。
:::

---

## Material Iconsの検索（Search Material Icons）

下のアイコンを見て回り、必要なものを探してください。検索欄は同じ意味の語に対応しています。たとえば「hamburger」や「logout」で検索してみてください。

デモ「SearchIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/material-icons/#search-material-icons)）

コードは780行あるので載せていません。[SearchIcons.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/material-icons/SearchIcons.jsx)

# APIリファレンス

## Icon API

ReactのIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](#%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icons%EF%BC%89)
- [Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)

### インポート（Import）
```jsx
import Icon from '@mui/material/Icon';
// or
import { Icon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| baseClassName | string | 'material-icons' | アイコンに適用する基本のクラスです。既定は'material-icons'ですが、使っているアイコンフォントに合うほかの基本のクラス（たとえばmaterial-icons-rounded、fasなど）に変えられます。 |
| children | node | \- | アイコンフォントの合字の名前です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Icon/Icon.js)を見ることを検討してください。

## SvgIcon API

ReactのSvgIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](#%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icons%EF%BC%89)
- [Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)

### インポート（Import）
```jsx
import SvgIcon from '@mui/material/SvgIcon';
// or
import { SvgIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | SVG要素に渡すノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。SVG要素にcolor属性を付けるにはhtmlColor propを使えます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| htmlColor | string | \- | SVG要素にcolor属性を当てます。 |
| inheritViewBox | bool | false | trueの場合、ルートのノードが独自のコンポーネントのviewBoxを引き継ぎ、viewBox propは無視されます。独自のコンポーネントを参照し、そのコンポーネントのviewBoxをSvgIconからルートのノードに渡したいときに役立ちます。 |
| shapeRendering | string | \- | shape-rendering属性です。各値の動作は[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering)で説明されています。アイコンがぼやける問題があるときは、このpropを調べてください。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| titleAccess | string | \- | それを含む要素に、人が読める題を付けます。<https://www.w3.org/TR/SVG-access/#Equivalent> |
| viewBox | string | '0 0 24 24' | SVG要素の中で、単位の無い座標が何を意味するかを定め直せます。たとえばSVG要素の幅が500、高さが200のときにviewBox="0 0 50 20"を渡すと、SVGの中の座標は左上（0,0）から右下（50,20）までになり、1単位が10pxに相当します。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSvgIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSvgIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeMedium | fontSizeMedium | fontSize="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SvgIcon/SvgIcon.js)を見ることを検討してください。
