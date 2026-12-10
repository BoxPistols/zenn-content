---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（6/12）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので12章に分けています（これは6章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button](https://mui.com/material-ui/react-button/)
- [Button Group](https://mui.com/material-ui/react-button-group/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 複雑なボタン（Complex button）

テキストボタン、塗りつぶしのボタン、フローティングアクションボタン、アイコンボタンは、どれも同じコンポーネントである`ButtonBase`の上に作られています。この低いレベルのコンポーネントを使うと、独自の操作を作れます。

デモ「ButtonBaseDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#complex-button)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-13t4l7t"><span class="MuiButtonBase-root css-xthzbd" style="width: 40%; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;" role="button"><span class="css-12esmxd" style="background-image: url(&quot;data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E&quot;);"></span><span class="MuiImageBackdrop-root css-1p4evgx"></span><span class="css-1yrzk2j"><span class="MuiTypography-root MuiTypography-subtitle1 css-m06lp2">Breakfast<span class="MuiImageMarked-root css-158yjh7"></span></span></span></span><span class="MuiButtonBase-root css-xthzbd" style="width: 30%; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;" role="button"><span class="css-12esmxd" style="background-image: url(&quot;data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E&quot;);"></span><span class="MuiImageBackdrop-root css-1p4evgx"></span><span class="css-1yrzk2j"><span class="MuiTypography-root MuiTypography-subtitle1 css-m06lp2">Burgers<span class="MuiImageMarked-root css-158yjh7"></span></span></span></span><span class="MuiButtonBase-root css-xthzbd" style="width: 30%; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;" role="button"><span class="css-12esmxd" style="background-image: url(&quot;data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E&quot;);"></span><span class="MuiImageBackdrop-root css-1p4evgx"></span><span class="css-1yrzk2j"><span class="MuiTypography-root MuiTypography-subtitle1 css-m06lp2">Camera<span class="MuiImageMarked-root css-158yjh7"></span></span></span></span></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-13t4l7t{display:flex;flex-wrap:wrap;min-width:300px;width:100%}.css-xthzbd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;position:relative;height:200px}.css-xthzbd.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xthzbd{color-adjust:exact}}@media (max-width:599.95px){.css-xthzbd{width:100%!important;height:100px}}.css-xthzbd:hover,.css-xthzbd.Mui-focusVisible{z-index:1}.css-xthzbd:hover .MuiImageBackdrop-root,.css-xthzbd.Mui-focusVisible .MuiImageBackdrop-root{opacity:0.15}.css-xthzbd:hover .MuiImageMarked-root,.css-xthzbd.Mui-focusVisible .MuiImageMarked-root{opacity:0}.css-xthzbd:hover .MuiTypography-root,.css-xthzbd.Mui-focusVisible .MuiTypography-root{border:4px solid currentColor}.css-12esmxd{position:absolute;left:0;right:0;top:0;bottom:0;background-size:cover;background-position:center 40%}.css-1p4evgx{position:absolute;left:0;right:0;top:0;bottom:0;background-color:#000;opacity:0.4;transition:opacity 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yrzk2j{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;color:#fff}.css-m06lp2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.75;letter-spacing:0.00938em;color:inherit;position:relative;padding:calc(4 * var(--mui-spacing));padding-top:calc(2 * var(--mui-spacing));padding-bottom:calc(var(--mui-spacing) + 6px)}.css-158yjh7{height:3px;width:18px;background-color:#fff;position:absolute;bottom:-2px;left:calc(50% - 9px);transition:opacity 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}</style>
```

:::details ButtonBaseDemo.tsx（コード、125行）
```tsx:ButtonBaseDemo.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

const images = [
  {
    url: '/static/images/buttons/breakfast.jpg',
    title: 'Breakfast',
    width: '40%',
  },
  {
    url: '/static/images/buttons/burgers.jpg',
    title: 'Burgers',
    width: '30%',
  },
  {
    url: '/static/images/buttons/camera.jpg',
    title: 'Camera',
    width: '30%',
  },
];

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: 'relative',
  height: 200,
  [theme.breakpoints.down('sm')]: {
    width: '100% !important', // Overrides inline-style
    height: 100,
  },
  '&:hover, &.Mui-focusVisible': {
    zIndex: 1,
    '& .MuiImageBackdrop-root': {
      opacity: 0.15,
    },
    '& .MuiImageMarked-root': {
      opacity: 0,
    },
    '& .MuiTypography-root': {
      border: '4px solid currentColor',
    },
  },
}));

const ImageSrc = styled('span')({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create('opacity'),
}));

const ImageMarked = styled('span')(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: 'absolute',
  bottom: -2,
  left: 'calc(50% - 9px)',
  transition: theme.transitions.create('opacity'),
}));

export default function ButtonBaseDemo() {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', minWidth: 300, width: '100%' }}>
      {images.map((image) => (
        <ImageButton
          focusRipple
          key={image.title}
          style={{
            width: image.width,
          }}
        >
          <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />
          <ImageBackdrop className="MuiImageBackdrop-root" />
          <Image>
            <Typography
              component="span"
              variant="subtitle1"
              sx={[
                {
                  color: 'inherit',
                },
                (theme) => ({
                  position: 'relative',
                  p: 4,
                  pt: 2,
                  pb: `calc(${theme.spacing(1)} + 6px)`,
                }),
              ]}
            >
              {image.title}
              <ImageMarked className="MuiImageMarked-root" />
            </Typography>
          </Image>
        </ImageButton>
      ))}
    </Box>
  );
}
```
:::

## 他社製のルーティングライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントの中だけでページを移ることがあります。`ButtonBase`コンポーネントは、この使い方のために`component` propを持っています。[詳しいガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-routing#button)もあります。

## 制約（Limitations）

### カーソルのnot-allowed（Cursor not-allowed）

ButtonBaseコンポーネントは、無効のボタンに`pointer-events: none;`を設定します。このため、無効を示すカーソルが表示されません。

`not-allowed`を使いたい場合は、2つの方法があります。

1. 「CSSだけ」。`<button>`要素の無効の状態で、pointer-eventsのスタイルを外します。

```css
.MuiButtonBase-root:disabled {
  cursor: not-allowed;
  pointer-events: auto;
}
```

ただし、次の点に注意してください。

- [無効の要素にツールチップ](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-typography-2#%E7%84%A1%E5%8A%B9%E3%81%AA%E8%A6%81%E7%B4%A0%EF%BC%88disabled-elements%EF%BC%89)を表示する必要があるときは、`pointer-events: none;`を戻してください。
- ボタン以外の要素、たとえばリンクの`<a>`要素をレンダーする場合は、カーソルが変わりません。

2. 「DOMを変える」。ボタンを包みます。

```jsx
<span style={{ cursor: 'not-allowed' }}>
  <Button component={Link} disabled>
    disabled
  </Button>
</span>
```

この方法には、どんな要素でも使えるという利点があります。たとえば、リンクの`<a>`要素にも使えます。

# ボタングループ（Button Group）

ButtonGroupコンポーネントを使うと、関連するボタンをまとめられます。

:::message
【この本の注釈】このページの要点
- ボタンを`ButtonGroup`で包むとまとまります。ボタンは直接の子にします
- `variant`・`size`・`color`・`orientation`で見た目と向きを変えます
- ドロップダウンと組み合わせて、分割ボタンを作れます
- `disableElevation`でエレベーションを無くし、`Button`の`loading`で読み込み中にできます
:::

## 基本のボタングループ（Basic button group）

ボタンは、`ButtonGroup`コンポーネントで包むとまとめられます。ボタンは直接の子である必要があります。

デモ「BasicButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#basic-button-group)）

```html-embed
<div class="mui-demo"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-contained MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-1oxpyyo" aria-label="Basic button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-1pu77pb" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-1pu77pb" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-1pu77pb" role="button" style="text-align: center;">Three</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1pu77pb{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1oxpyyo{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2)}.css-1oxpyyo .MuiButtonGroup-grouped{min-width:40px}.css-1oxpyyo .MuiButtonGroup-grouped{box-shadow:none}.css-1oxpyyo .MuiButtonGroup-grouped:hover{box-shadow:none}.css-1oxpyyo .MuiButtonGroup-firstButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-1oxpyyo .MuiButtonGroup-lastButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-1oxpyyo .MuiButtonGroup-firstButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-right:1px solid var(--mui-palette-grey-400)}.css-1oxpyyo .MuiButtonGroup-firstButton.Mui-disabled,.css-1oxpyyo .MuiButtonGroup-middleButton.Mui-disabled{border-right:1px solid var(--mui-palette-action-disabled)}.css-1oxpyyo .MuiButtonGroup-firstButton,.css-1oxpyyo .MuiButtonGroup-middleButton{border-color:var(--mui-palette-primary-dark)}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<ButtonGroup variant="contained" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
```

:::details BasicButtonGroup.tsx（コードの全体、12行）
```tsx:BasicButtonGroup.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

export default function BasicButtonGroup() {
  return (
    <ButtonGroup variant="contained" aria-label="Basic button group">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  );
}
```
:::

## ボタンのバリアント（Button variants）

標準のボタンのバリアントにすべて対応しています。

デモ「VariantButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#button-variants)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-ha0xuq"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-outlined MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-uq6qo1" aria-label="Basic button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-atmome" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-atmome" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-atmome" role="button" style="text-align: center;">Three</span></div><div role="group" class="MuiButtonGroup-root MuiButtonGroup-text MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-tgt4h1" aria-label="Basic button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-1hwjjrv" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-1hwjjrv" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-1hwjjrv" role="button" style="text-align: center;">Three</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-atmome{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ha0xuq{display:flex;flex-direction:column;align-items:center}.css-ha0xuq>*{margin:var(--mui-spacing)}.css-uq6qo1{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}.css-uq6qo1 .MuiButtonGroup-grouped{min-width:40px}.css-uq6qo1 .MuiButtonGroup-firstButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-uq6qo1 .MuiButtonGroup-lastButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-uq6qo1 .MuiButtonGroup-firstButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-right-color:transparent}@media (hover: hover){.css-uq6qo1 .MuiButtonGroup-firstButton:hover,.css-uq6qo1 .MuiButtonGroup-middleButton:hover{border-right-color:currentColor}}.css-uq6qo1 .MuiButtonGroup-lastButton,.css-uq6qo1 .MuiButtonGroup-middleButton{margin-left:-1px}.css-atmome.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-atmome{color-adjust:exact}}.css-atmome:hover{text-decoration:none}.css-atmome.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-atmome.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-atmome:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-tgt4h1{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}.css-tgt4h1 .MuiButtonGroup-grouped{min-width:40px}.css-tgt4h1 .MuiButtonGroup-firstButton,.css-tgt4h1 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-tgt4h1 .MuiButtonGroup-lastButton,.css-tgt4h1 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-tgt4h1 .MuiButtonGroup-firstButton,.css-tgt4h1 .MuiButtonGroup-middleButton{border-right:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.css-tgt4h1 .MuiButtonGroup-firstButton.Mui-disabled,.css-tgt4h1 .MuiButtonGroup-middleButton.Mui-disabled{border-right:1px solid var(--mui-palette-action-disabled)}.css-tgt4h1 .MuiButtonGroup-firstButton,.css-tgt4h1 .MuiButtonGroup-middleButton{border-color:rgba(var(--mui-palette-primary-mainChannel) / 0.5)}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<ButtonGroup variant="outlined" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
<ButtonGroup variant="text" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
```

:::details VariantButtonGroup.tsx（コードの全体、29行）
```tsx:VariantButtonGroup.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';

export default function VariantButtonGroup() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup variant="outlined" aria-label="Basic button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup variant="text" aria-label="Basic button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Box>
  );
}
```
:::

## サイズと色（Sizes and colors）

`size`と`color`のpropsを使うと、ボタングループの見た目を制御できます。

デモ「GroupSizesColors」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#sizes-and-colors)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-ha0xuq"><div role="group" class="MuiButtonGroup-root MuiButtonGroup-outlined MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-uq6qo1" aria-label="Small button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-19he3s2" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-19he3s2" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeSmall MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-19he3s2" role="button" style="text-align: center;">Three</span></div><div role="group" class="MuiButtonGroup-root MuiButtonGroup-outlined MuiButtonGroup-horizontal MuiButtonGroup-colorSecondary css-uq6qo1" aria-label="Medium-sized button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorSecondary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-1en7269" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorSecondary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-1en7269" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorSecondary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-1en7269" role="button" style="text-align: center;">Three</span></div><div role="group" class="MuiButtonGroup-root MuiButtonGroup-outlined MuiButtonGroup-horizontal MuiButtonGroup-colorPrimary css-uq6qo1" aria-label="Large button group"><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeLarge MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-firstButton css-gnq8l6" role="button" style="text-align: center;">One</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeLarge MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-middleButton css-gnq8l6" role="button" style="text-align: center;">Two</span><span class="MuiButtonBase-root MuiButtonGroup-grouped MuiButton-root MuiButton-outlined MuiButton-sizeLarge MuiButton-colorPrimary MuiButtonGroup-grouped MuiButtonGroup-lastButton css-gnq8l6" role="button" style="text-align: center;">Three</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-dark:#7b1fa2;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-dark:#ab47bc;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-19he3s2{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem}.css-1en7269{--variant-outlinedColor:var(--mui-palette-secondary-main);--variant-outlinedBorder:rgba(var(--mui-palette-secondary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.css-gnq8l6{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:7px 21px;font-size:0.9375rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ha0xuq{display:flex;flex-direction:column;align-items:center}.css-ha0xuq>*{margin:var(--mui-spacing)}.css-uq6qo1{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}.css-uq6qo1 .MuiButtonGroup-grouped{min-width:40px}.css-uq6qo1 .MuiButtonGroup-firstButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.css-uq6qo1 .MuiButtonGroup-lastButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.css-uq6qo1 .MuiButtonGroup-firstButton,.css-uq6qo1 .MuiButtonGroup-middleButton{border-right-color:transparent}@media (hover: hover){.css-uq6qo1 .MuiButtonGroup-firstButton:hover,.css-uq6qo1 .MuiButtonGroup-middleButton:hover{border-right-color:currentColor}}.css-uq6qo1 .MuiButtonGroup-lastButton,.css-uq6qo1 .MuiButtonGroup-middleButton{margin-left:-1px}.css-19he3s2.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-19he3s2{color-adjust:exact}}.css-19he3s2:hover{text-decoration:none}.css-19he3s2.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-19he3s2.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-19he3s2:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-1en7269.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1en7269{color-adjust:exact}}.css-1en7269:hover{text-decoration:none}.css-1en7269.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1en7269.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1en7269:hover{--variant-containedBg:var(--mui-palette-secondary-dark);--variant-textBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-secondary-main);--variant-outlinedBg:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-gnq8l6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-gnq8l6{color-adjust:exact}}.css-gnq8l6:hover{text-decoration:none}.css-gnq8l6.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-gnq8l6.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-gnq8l6:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx
<ButtonGroup size="small" aria-label="Small button group">
  {buttons}
</ButtonGroup>
<ButtonGroup color="secondary" aria-label="Medium-sized button group">
  {buttons}
</ButtonGroup>
<ButtonGroup size="large" aria-label="Large button group">
  {buttons}
</ButtonGroup>
```

:::details GroupSizesColors.tsx（コードの全体、34行）
```tsx:GroupSizesColors.tsx
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import ButtonGroup from '@mui/material/ButtonGroup';

const buttons = [
  <Button key="one">One</Button>,
  <Button key="two">Two</Button>,
  <Button key="three">Three</Button>,
];

export default function GroupSizesColors() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup size="small" aria-label="Small button group">
        {buttons}
      </ButtonGroup>
      <ButtonGroup color="secondary" aria-label="Medium-sized button group">
        {buttons}
      </ButtonGroup>
      <ButtonGroup size="large" aria-label="Large button group">
        {buttons}
      </ButtonGroup>
    </Box>
  );
}
```
:::
