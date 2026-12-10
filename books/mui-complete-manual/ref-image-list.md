---
title: "部品：Image List・Masonry・Timeline"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Image List](https://mui.com/material-ui/react-image-list/)
- [Masonry](https://mui.com/material-ui/react-masonry/)
- [Timeline](https://mui.com/material-ui/react-timeline/)
- [ImageList API](https://mui.com/material-ui/api/image-list/)
- [ImageListItem API](https://mui.com/material-ui/api/image-list-item/)
- [ImageListItemBar API](https://mui.com/material-ui/api/image-list-item-bar/)
- [Masonry API](https://mui.com/material-ui/api/masonry/)
- [Timeline API](https://mui.com/material-ui/api/timeline/)
- [TimelineConnector API](https://mui.com/material-ui/api/timeline-connector/)
- [TimelineContent API](https://mui.com/material-ui/api/timeline-content/)
- [TimelineDot API](https://mui.com/material-ui/api/timeline-dot/)
- [TimelineItem API](https://mui.com/material-ui/api/timeline-item/)
- [TimelineOppositeContent API](https://mui.com/material-ui/api/timeline-opposite-content/)
- [TimelineSeparator API](https://mui.com/material-ui/api/timeline-separator/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 画像のリスト（Image List）

Image Listは、画像の集まりを整ったグリッドに並べて表示します。

画像のリストは、項目の集まりを繰り返しのパターンで表します。中に入っている内容を、目で見て理解しやすくします。

:::message
【この本の注釈】このページの要点
- `ImageList`の中に`ImageListItem`を並べて使います
- 並べ方には、標準・キルト（quilted）・ウーブン（woven）・メイソンリー（masonry）があり、`variant`で切り替えます
- `ImageListItemBar`で、各項目の上に題・副題・操作のボタンを重ねられます
- 項目どうしの間隔は`gap` propで調整します
:::

## 標準の画像のリスト（Standard image list）

標準の画像のリストは、重要さが同じ項目に最も向いています。入れ物の大きさ、縦横の比率、間隔がそろっています。

デモ「StandardImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#standard-image-list)）

```tsx
<ImageList sx={{ width: 500, height: 450 }} cols={3} rowHeight={164}>
  {itemData.map((item) => (
    <ImageListItem key={item.img}>
      <img
        srcSet={`${item.img}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
        src={`${item.img}?w=164&h=164&fit=crop&auto=format`}
        alt={item.title}
        loading="lazy"
      />
    </ImageListItem>
  ))}
</ImageList>
```

:::details StandardImageList.tsx（コードの全体、35行）
```tsx:StandardImageList.tsx
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';

export default function StandardImageList() {
  return (
    <ImageList sx={{ width: 500, height: 450 }} cols={3} rowHeight={164}>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.img}?w=164&h=164&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
    title: 'Breakfast',
  },
  {
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
    title: 'Burger',
  },
  {
    img: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
    title: 'Camera',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

## キルトの画像のリスト（Quilted image list）

キルトの画像のリストは、集まりの中の特定の項目をほかより目立たせます。入れ物の大きさと比率を変えることで、階層を作ります。

デモ「QuiltedImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#quilted-image-list)）

```tsx
<ImageList
  sx={{ width: 500, height: 450 }}
  variant="quilted"
  cols={4}
  rowHeight={121}
>
  {itemData.map((item) => (
    <ImageListItem key={item.img} cols={item.cols || 1} rows={item.rows || 1}>
      <img
        {...srcset(item.img, 121, item.rows, item.cols)}
        alt={item.title}
        loading="lazy"
      />
    </ImageListItem>
  ))}
</ImageList>
```

:::details QuiltedImageList.tsx（コードの全体、50行）
```tsx:QuiltedImageList.tsx
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';

function srcset(image: string, size: number, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${size * cols}&h=${
      size * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

export default function QuiltedImageList() {
  return (
    <ImageList
      sx={{ width: 500, height: 450 }}
      variant="quilted"
      cols={4}
      rowHeight={121}
    >
      {itemData.map((item) => (
        <ImageListItem key={item.img} cols={item.cols || 1} rows={item.rows || 1}>
          <img
            {...srcset(item.img, 121, item.rows, item.cols)}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
    title: 'Breakfast',
    rows: 2,
    cols: 2,
  },
  {
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
    title: 'Burger',
  },
  {
    img: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
    title: 'Camera',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

## ウーブンの画像のリスト（Woven image list）

ウーブンの画像のリストは、入れ物の比率を交互に変えて、リズムのあるレイアウトを作ります。ウーブンの画像のリストは、同じ種類の内容を見て回るのに最も向いています。

デモ「WovenImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#woven-image-list)）

```html-embed
<div class="mui-demo"><ul class="MuiImageList-root MuiImageList-woven css-ku84td" style="grid-template-columns: repeat(3, 1fr); gap: 8px;"><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Bed" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Kitchen" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Sink" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Books" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Chairs" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Candle" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Laptop" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Doors" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Coffee" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Storage" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Coffee table" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li><li class="MuiImageListItem-root MuiImageListItem-woven css-1kyfpf9" style="grid-column-end: span 1; grid-row-end: span 1;"><img alt="Blinds" class="MuiImageListItem-img" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20120%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22160%22%20height%3D%22120%22%20fill%3D%22%23c5d3e0%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2234%22%20r%3D%2213%22%20fill%3D%22%23eef3f8%22%2F%3E%3Cpath%20d%3D%22M0%20120%2048%2062l30%2034%2022-24%2060%2048z%22%20fill%3D%22%238fa5ba%22%2F%3E%3C%2Fsvg%3E"></li></ul></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-ku84td{display:grid;overflow-y:auto;list-style:none;padding:0;-webkit-overflow-scrolling:touch;width:500px;height:450px}.css-1kyfpf9{display:block;position:relative;height:100%;align-self:center}.css-1kyfpf9 .MuiImageListItem-img{object-fit:cover;width:100%;height:100%;display:block}.css-1kyfpf9:nth-of-type(even){height:70%}</style>
```

```tsx
<ImageList sx={{ width: 500, height: 450 }} variant="woven" cols={3} gap={8}>
  {itemData.map((item) => (
    <ImageListItem key={item.img}>
      <img
        srcSet={`${item.img}?w=161&fit=crop&auto=format&dpr=2 2x`}
        src={`${item.img}?w=161&fit=crop&auto=format`}
        alt={item.title}
        loading="lazy"
      />
    </ImageListItem>
  ))}
</ImageList>
```

:::details WovenImageList.tsx（コードの全体、35行）
```tsx:WovenImageList.tsx
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';

export default function WovenImageList() {
  return (
    <ImageList sx={{ width: 500, height: 450 }} variant="woven" cols={3} gap={8}>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=161&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.img}?w=161&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1549388604-817d15aa0110',
    title: 'Bed',
  },
  {
    img: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3',
    title: 'Kitchen',
  },
  {
    img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6',
    title: 'Sink',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

## メイソンリーの画像のリスト（Masonry image list）

メイソンリーの画像のリストは、各画像の縦横比に合わせて高さが変わる入れ物を使います。この画像のリストは、切り抜いていない同じ種類の内容を見て回るのに最も向いています。

デモ「MasonryImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#masonry-image-list)）

```tsx
<ImageList variant="masonry" cols={3} gap={8}>
  {itemData.map((item) => (
    <ImageListItem key={item.img}>
      <img
        srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
        src={`${item.img}?w=248&fit=crop&auto=format`}
        alt={item.title}
        loading="lazy"
      />
    </ImageListItem>
  ))}
</ImageList>
```

:::details MasonryImageList.tsx（コードの全体、38行）
```tsx:MasonryImageList.tsx
import Box from '@mui/material/Box';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';

export default function MasonryImageList() {
  return (
    <Box sx={{ width: 500, height: 450, overflowY: 'scroll' }}>
      <ImageList variant="masonry" cols={3} gap={8}>
        {itemData.map((item) => (
          <ImageListItem key={item.img}>
            <img
              srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.img}?w=248&fit=crop&auto=format`}
              alt={item.title}
              loading="lazy"
            />
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1549388604-817d15aa0110',
    title: 'Bed',
  },
  {
    img: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31',
    title: 'Books',
  },
  {
    img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6',
    title: 'Sink',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

## 題のバーのある画像のリスト（Image list with title bars）

この例は、`ImageListItemBar`を使って各項目に重ねて表示する層（オーバーレイ）を足す方法を示しています。オーバーレイには、`title`、`subtitle`、補助の操作（この例では`IconButton`）を入れられます。

デモ「TitlebarImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#image-list-with-title-bars)）

:::details TitlebarImageList.tsx（コード、60行）
```tsx:TitlebarImageList.tsx
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import ListSubheader from '@mui/material/ListSubheader';
import IconButton from '@mui/material/IconButton';
import InfoIcon from '@mui/icons-material/Info';

export default function TitlebarImageList() {
  return (
    <ImageList sx={{ width: 500, height: 450 }}>
      <ImageListItem key="Subheader" cols={2}>
        <ListSubheader component="div">December</ListSubheader>
      </ImageListItem>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.img}?w=248&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
          <ImageListItemBar
            title={item.title}
            subtitle={item.author}
            actionIcon={
              <IconButton
                sx={{ color: 'rgba(255, 255, 255, 0.54)' }}
                aria-label={`info about ${item.title}`}
              >
                <InfoIcon />
              </IconButton>
            }
          />
        </ImageListItem>
      ))}
    </ImageList>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
    title: 'Breakfast',
    author: '@bkristastucchio',
    rows: 2,
    cols: 2,
    featured: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
    title: 'Burger',
    author: '@rollelflex_graphy726',
  },
  {
    img: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
    title: 'Camera',
    author: '@helloimnik',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

### 画像の下の題のバー（標準）（Title bar below image (standard)）

題のバーは画像の下に置けます。

デモ「TitlebarBelowImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#title-bar-below-image-standard)）

```tsx:TitlebarBelowImageList.tsx
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';

export default function TitlebarBelowImageList() {
  return (
    <ImageList sx={{ width: 500, height: 450 }}>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.img}?w=248&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
          <ImageListItemBar
            title={item.title}
            subtitle={<span>by: {item.author}</span>}
            position="below"
          />
        </ImageListItem>
      ))}
    </ImageList>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
    title: 'Breakfast',
    author: '@bkristastucchio',
  },
  {
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
    title: 'Burger',
    author: '@rollelflex_graphy726',
  },
  {
    img: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
    title: 'Camera',
    author: '@helloimnik',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```

### 画像の下の題のバー（メイソンリー）（Title bar below image (masonry)）

デモ「TitlebarBelowMasonryImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#title-bar-below-image-masonry)）

```tsx
<ImageList variant="masonry" cols={3} gap={8}>
  {itemData.map((item) => (
    <ImageListItem key={item.img}>
      <img
        srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
        src={`${item.img}?w=248&fit=crop&auto=format`}
        alt={item.title}
        loading="lazy"
      />
      <ImageListItemBar position="below" title={item.author} />
    </ImageListItem>
  ))}
</ImageList>
```

:::details TitlebarBelowMasonryImageList.tsx（コードの全体、43行）
```tsx:TitlebarBelowMasonryImageList.tsx
import Box from '@mui/material/Box';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';

export default function TitlebarBelowMasonryImageList() {
  return (
    <Box sx={{ width: 500, height: 450, overflowY: 'scroll' }}>
      <ImageList variant="masonry" cols={3} gap={8}>
        {itemData.map((item) => (
          <ImageListItem key={item.img}>
            <img
              srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.img}?w=248&fit=crop&auto=format`}
              alt={item.title}
              loading="lazy"
            />
            <ImageListItemBar position="below" title={item.author} />
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1549388604-817d15aa0110',
    title: 'Bed',
    author: 'swabdesign',
  },
  {
    img: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31',
    title: 'Books',
    author: 'Pavel Nekoranec',
  },
  {
    img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6',
    title: 'Sink',
    author: 'Charles Deluvio',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

## カスタマイズした画像のリスト（Custom image list）

この例では、項目の題のバーをカスタマイズしています。題のバーを上に置き、`titleBackground`に独自のグラデーションを指定しています。補助の操作の`IconButton`は左に置いています。項目どうしの間隔は、`gap` propで調整しています。

デモ「CustomImageList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-image-list/#custom-image-list)）

:::details CustomImageList.tsx（コード、82行）
```tsx:CustomImageList.tsx
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import IconButton from '@mui/material/IconButton';
import StarBorderIcon from '@mui/icons-material/StarBorder';

function srcset(image: string, width: number, height: number, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${width * cols}&h=${height * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${width * cols}&h=${
      height * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

export default function CustomImageList() {
  return (
    <ImageList
      sx={{
        width: 500,
        height: 450,
        // Promote the list into its own layer in Chrome. This costs memory, but helps keeping high FPS.
        transform: 'translateZ(0)',
      }}
      rowHeight={200}
      gap={1}
    >
      {itemData.map((item) => {
        const cols = item.featured ? 2 : 1;
        const rows = item.featured ? 2 : 1;

        return (
          <ImageListItem key={item.img} cols={cols} rows={rows}>
            <img
              {...srcset(item.img, 250, 200, rows, cols)}
              alt={item.title}
              loading="lazy"
            />
            <ImageListItemBar
              sx={{
                background:
                  'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, ' +
                  'rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
              }}
              title={item.title}
              position="top"
              actionIcon={
                <IconButton
                  sx={{ color: 'white' }}
                  aria-label={`star ${item.title}`}
                >
                  <StarBorderIcon />
                </IconButton>
              }
              actionPosition="left"
            />
          </ImageListItem>
        );
      })}
    </ImageList>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
    title: 'Breakfast',
    author: '@bkristastucchio',
    featured: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
    title: 'Burger',
    author: '@rollelflex_graphy726',
  },
  {
    img: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
    title: 'Camera',
    author: '@helloimnik',
  },
  // …ほか9件は省略しています。全体は公式のソースにあります
];
```
:::

# メイソンリー（Masonry）

Masonryは、大きさの異なる内容を、幅が同じで高さの異なるブロックとして、設定できる間隔で並べます。

Masonryは、幅がそろっていて高さが異なる内容のブロックの並びを保ちます。内容は行の順に並びます。ある行が指定した列の数ですでに埋まっていると、次の項目は新しい行から始まり、場所を無駄なく使うために、最も短い列に足されます。

:::message
【この本の注釈】このページの要点
- `Masonry`は1つ以上の項目を包む入れ物で、`<div />`や`<img />`などどんな要素も受け取れます
- 項目は行の順に並び、最も短い列に足されます。`sequential`を有効にすると左から右へ順に足されます
- 列の数は`columns`、間隔は`spacing`で決め、どちらもレスポンシブな値を受け付けます
- サーバーサイドレンダリングでは`defaultHeight`・`defaultColumns`・`defaultSpacing`を使います
:::

## 基本のメイソンリー（Basic masonry）

`Masonry`の簡単な例です。`Masonry`は、1つ以上の項目を入れる入れ物です。`<div />`や`<img />`を含め、どんな要素も受け取れます。

デモ「BasicMasonry」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#basic-masonry)）

```tsx
<Masonry columns={4} spacing={2}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details BasicMasonry.tsx（コードの全体、31行）
```tsx:BasicMasonry.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function BasicMasonry() {
  return (
    <Box sx={{ width: 500, minHeight: 393 }}>
      <Masonry columns={4} spacing={2}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

:::message
【この本の注釈】補足：このページのデモは、`Masonry`を`@mui/lab/Masonry`からインポートしています。`@mui/material`には含まれていません（根拠：公式のMasonryのページのデモのコード）。
:::

## 画像のメイソンリー（Image masonry）

この例は、画像に`Masonry`を使う方法を示しています。`Masonry`は子を行の順に並べます。画像を列の順に並べたい場合は、[ImageList](#%E3%83%A1%E3%82%A4%E3%82%BD%E3%83%B3%E3%83%AA%E3%83%BC%E3%81%AE%E7%94%BB%E5%83%8F%E3%81%AE%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88masonry-image-list%EF%BC%89)を参照してください。

デモ「ImageMasonry」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#image-masonry)）

:::details ImageMasonry.tsx（コード、59行）
```tsx:ImageMasonry.tsx
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';
import { styled } from '@mui/material/styles';

const Label = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  borderBottomLeftRadius: 0,
  borderBottomRightRadius: 0,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ImageMasonry() {
  return (
    <Box sx={{ width: 500, minHeight: 829 }}>
      <Masonry columns={3} spacing={2}>
        {itemData.map((item, index) => (
          <div key={index}>
            <Label>{index + 1}</Label>
            <img
              srcSet={`${item.img}?w=162&auto=format&dpr=2 2x`}
              src={`${item.img}?w=162&auto=format`}
              alt={item.title}
              loading="lazy"
              style={{
                borderBottomLeftRadius: 4,
                borderBottomRightRadius: 4,
                display: 'block',
                width: '100%',
              }}
            />
          </div>
        ))}
      </Masonry>
    </Box>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1518756131217-31eb79b20e8f',
    title: 'Fern',
  },
  {
    img: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f',
    title: 'Snacks',
  },
  {
    img: 'https://images.unsplash.com/photo-1597645587822-e99fa5d45d25',
    title: 'Mushrooms',
  },
  // …ほか14件は省略しています。全体は公式のソースにあります
];
```
:::

## 高さの異なる項目（Items with variable height）

この例は、高さの異なる項目に`Masonry`を使う方法を示しています。項目は常に最も短い列に足されるという決まりに従い、場所を無駄なく使うために、ほかの列へ移ることがあります。

デモ「MasonryWithVariableHeightItems」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#items-with-variable-height)）

```tsx
<Masonry columns={3} spacing={2}>
  {heights.map((height, index) => (
    <Paper key={index}>
      <StyledAccordion sx={{ minHeight: height }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography component="span">Accordion {index + 1}</Typography>
        </AccordionSummary>
        <AccordionDetails>Contents</AccordionDetails>
      </StyledAccordion>
    </Paper>
  ))}
</Masonry>
```

:::details MasonryWithVariableHeightItems.tsx（コードの全体、38行）
```tsx:MasonryWithVariableHeightItems.tsx
import { styled } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Masonry from '@mui/lab/Masonry';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  backgroundColor: '#fff',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function MasonryWithVariableHeightItems() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={2}>
        {heights.map((height, index) => (
          <Paper key={index}>
            <StyledAccordion sx={{ minHeight: height }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography component="span">Accordion {index + 1}</Typography>
              </AccordionSummary>
              <AccordionDetails>Contents</AccordionDetails>
            </StyledAccordion>
          </Paper>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## 列の数（Columns）

この例は、`columns`を使って`Masonry`の列の数を設定する方法を示しています。

デモ「FixedColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#columns)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1yidw79"><div class="MuiMasonry-root css-s3o4nc"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1yidw79{width:500px;min-height:253px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-s3o4nc{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(294px + calc(2 * var(--mui-spacing)))}.css-s3o4nc>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(25.00% - calc(2 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry columns={4} spacing={2}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details FixedColumns.tsx（コードの全体、31行）
```tsx:FixedColumns.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FixedColumns() {
  return (
    <Box sx={{ width: 500, minHeight: 253 }}>
      <Masonry columns={4} spacing={2}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

`columns`はレスポンシブな値を受け付けます。

デモ「ResponsiveColumns」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#columns)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1yidw79"><div class="MuiMasonry-root css-1qj2ssq"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 4;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 3;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1yidw79{width:500px;min-height:253px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-1qj2ssq{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(294px + calc(2 * var(--mui-spacing)))}.css-1qj2ssq>*{box-sizing:border-box;margin:calc(calc(2 * var(--mui-spacing)) / 2)}@media (min-width:0px){.css-1qj2ssq>*{width:calc(33.33% - calc(2 * var(--mui-spacing)))}}@media (min-width:600px){.css-1qj2ssq>*{width:calc(25.00% - calc(2 * var(--mui-spacing)))}}</style>
```

```tsx
<Masonry columns={{ xs: 3, sm: 4 }} spacing={2}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details ResponsiveColumns.tsx（コードの全体、31行）
```tsx:ResponsiveColumns.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveColumns() {
  return (
    <Box sx={{ width: 500, minHeight: 253 }}>
      <Masonry columns={{ xs: 3, sm: 4 }} spacing={2}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## スペーシング（Spacing）

この例は、`spacing`を使って項目どうしの間隔を設定する方法を示しています。`spacing` propに渡した値は、テーマのspacingの値と掛け合わされる点に注意してください。

デモ「FixedSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#spacing)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dsnsmk"><div class="MuiMasonry-root css-1db85g7"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dsnsmk{width:500px;min-height:377px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-1db85g7{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box;margin:calc(0px - (calc(3 * var(--mui-spacing)) / 2));height:calc(386px + calc(3 * var(--mui-spacing)))}.css-1db85g7>*{box-sizing:border-box;margin:calc(calc(3 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(3 * var(--mui-spacing)))}</style>
```

```tsx
<Masonry columns={3} spacing={3}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details FixedSpacing.tsx（コードの全体、31行）
```tsx:FixedSpacing.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function FixedSpacing() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={3}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

`spacing`はレスポンシブな値を受け付けます。

デモ「ResponsiveSpacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#spacing)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-1dsnsmk"><div class="MuiMasonry-root css-1cexrq6"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">1</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">2</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">3</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1ntjraw" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">4</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1s43kk1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">5</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1qbphji" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">6</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-1go4x47" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 1;">7</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-14hbwix" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">8</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-sv0o6c" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 2;">9</div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-15phacd" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); order: 3;">10</div><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 1;"></span><span data-class="line-break" style="flex-basis: 100%; width: 0px; margin: 0px; padding: 0px; order: 2;"></span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1dsnsmk{width:500px;min-height:377px}.css-1go4x47{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:150px}*:where([data-theme="dark"]) .css-1go4x47{background-color:#1A2027}.css-14hbwix{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:30px}*:where([data-theme="dark"]) .css-14hbwix{background-color:#1A2027}.css-1s43kk1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:90px}*:where([data-theme="dark"]) .css-1s43kk1{background-color:#1A2027}.css-1ntjraw{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:70px}*:where([data-theme="dark"]) .css-1ntjraw{background-color:#1A2027}.css-1qbphji{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:100px}*:where([data-theme="dark"]) .css-1qbphji{background-color:#1A2027}.css-sv0o6c{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:50px}*:where([data-theme="dark"]) .css-sv0o6c{background-color:#1A2027}.css-15phacd{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-color:#fff;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(0.5 * var(--mui-spacing));text-align:center;color:var(--mui-palette-text-secondary);height:80px}*:where([data-theme="dark"]) .css-15phacd{background-color:#1A2027}.css-1cexrq6{width:100%;display:flex;flex-flow:column wrap;align-content:flex-start;box-sizing:border-box}.css-1cexrq6>*{box-sizing:border-box;width:calc(33.33% - 0px)}@media (min-width:0px){.css-1cexrq6{margin:calc(0px - (var(--mui-spacing) / 2));height:calc(354px + var(--mui-spacing))}.css-1cexrq6>*{margin:calc(var(--mui-spacing) / 2);width:calc(33.33% - var(--mui-spacing))}}@media (min-width:600px){.css-1cexrq6{margin:calc(0px - (calc(2 * var(--mui-spacing)) / 2));height:calc(354px + calc(2 * var(--mui-spacing)))}.css-1cexrq6>*{margin:calc(calc(2 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(2 * var(--mui-spacing)))}}@media (min-width:900px){.css-1cexrq6{margin:calc(0px - (calc(3 * var(--mui-spacing)) / 2));height:calc(354px + calc(3 * var(--mui-spacing)))}.css-1cexrq6>*{margin:calc(calc(3 * var(--mui-spacing)) / 2);width:calc(33.33% - calc(3 * var(--mui-spacing)))}}</style>
```

```tsx
<Masonry columns={3} spacing={{ xs: 1, sm: 2, md: 3 }}>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details ResponsiveSpacing.tsx（コードの全体、31行）
```tsx:ResponsiveSpacing.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveSpacing() {
  return (
    <Box sx={{ width: 500, minHeight: 377 }}>
      <Masonry columns={3} spacing={{ xs: 1, sm: 2, md: 3 }}>
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## 順番どおりの配置（Sequential）

この例は、`sequential`を使って、順番どおりに並べる設定をする方法を示しています。`sequential`を有効にすると、項目は最も短い列に足されるのではなく、左から右へ順に足されます。

デモ「Sequential」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#sequential)）

```tsx
<Masonry
  columns={4}
  spacing={2}
  defaultHeight={480}
  defaultColumns={4}
  defaultSpacing={2}
  sequential
>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details Sequential.tsx（コードの全体、38行）
```tsx:Sequential.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function Sequential() {
  return (
    <Box sx={{ width: 500, minHeight: 393 }}>
      <Masonry
        columns={4}
        spacing={2}
        defaultHeight={480}
        defaultColumns={4}
        defaultSpacing={2}
        sequential
      >
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

## サーバーサイドレンダリング（Server-side rendering）

この例は、`defaultHeight`、`defaultColumns`、`defaultSpacing`の使い方を示しています。これらは、サーバーサイドレンダリングに対応するために使います。

:::message
`defaultHeight`は、すべての行をレンダーできるだけの大きさにしてください。また、サーバーサイドレンダリングの場合は、項目が最も短い列に足されない点にも注意してください。
:::

デモ「SSRMasonry」（[公式サイトで動きを見る](https://mui.com/material-ui/react-masonry/#server-side-rendering)）

```tsx
<Masonry
  columns={4}
  spacing={2}
  defaultHeight={480}
  defaultColumns={4}
  defaultSpacing={2}
>
  {heights.map((height, index) => (
    <Item key={index} sx={{ height }}>
      {index + 1}
    </Item>
  ))}
</Masonry>
```

:::details SSRMasonry.tsx（コードの全体、37行）
```tsx:SSRMasonry.tsx
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';

const heights = [150, 30, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 30, 50, 80];

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function SSRMasonry() {
  return (
    <Box sx={{ width: 500, minHeight: 393 }}>
      <Masonry
        columns={4}
        spacing={2}
        defaultHeight={480}
        defaultColumns={4}
        defaultSpacing={2}
      >
        {heights.map((height, index) => (
          <Item key={index} sx={{ height }}>
            {index + 1}
          </Item>
        ))}
      </Masonry>
    </Box>
  );
}
```
:::

# タイムライン（Timeline）

タイムラインは、出来事の一覧を時間の順に表示します。

:::message
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には書かれていませんが、Material UIでは使えます。
:::

:::message
【この本の注釈】このページの要点
- Timelineは`@mui/lab`のパッケージにあり、`TimelineItem`・`TimelineSeparator`・`TimelineDot`・`TimelineConnector`・`TimelineContent`・`TimelineOppositeContent`を組み合わせて作ります
- 内容を時間の軸の左に置く、左右交互に置く、交互の順番を逆にする、といった配置ができます
- `TimelineDot`の色はテーマのパレットから選べます
- 既定では中央にそろうので、左右の幅を変えたいときはスタイルを上書きします
:::

## 基本のタイムライン（Basic timeline）

出来事の一覧を表示する基本のタイムラインです。

デモ「BasicTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#basic-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Sleep</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:BasicTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function BasicTimeline() {
  return (
    <Timeline>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 左に置いたタイムライン（Left-positioned timeline）

タイムラインの主な内容は、時間の軸に対して左側に置けます。

デモ「LeftPositionedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-positioned-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionLeft css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionLeft MuiTimelineItem-missingOppositeContent css-12k7r63"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionLeft css-1v5r7mu">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-12k7r63{list-style:none;display:flex;position:relative;min-height:70px;flex-direction:row-reverse}.css-12k7r63:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-1v5r7mu{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:right}</style>
```

```tsx:LeftPositionedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function LeftPositionedTimeline() {
  return (
    <Timeline position="left">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 左右交互のタイムライン（Alternating timeline）

タイムラインは、出来事を左右交互に表示できます。

デモ「AlternateTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#alternating-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:AlternateTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function AlternateTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 逆順の左右交互のタイムライン（Reverse Alternating timeline）

タイムラインは、出来事を左右交互に、逆の順番で表示できます。

デモ「AlternateReverseTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#reverse-alternating-timeline)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternateReverse css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternateReverse MuiTimelineItem-missingOppositeContent css-1ql9kye"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternateReverse css-zdukji">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-1ql9kye{list-style:none;display:flex;position:relative;min-height:70px}.css-1ql9kye:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-1ql9kye:nth-of-type(odd){flex-direction:row-reverse}.css-1ql9kye:nth-of-type(odd) .MuiTimelineContent-root{text-align:right}.css-1ql9kye:nth-of-type(odd) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:AlternateReverseTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function AlternateReverseTimeline() {
  return (
    <Timeline position="alternate-reverse">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 色（Color）

`TimelineDot`は、テーマのパレットにあるさまざまな色で表示できます。

デモ「ColorsTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#color)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledSecondary css-dn25jr"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Secondary</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledSuccess css-1jrd6ll"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Success</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-success-main:#2e7d32;--mui-palette-success-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-success-main:#66bb6a;--mui-palette-success-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-dn25jr{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}.css-1jrd6ll{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-success-contrastText);background-color:var(--mui-palette-success-main)}</style>
```

```tsx
<Timeline position="alternate">
  <TimelineItem>
    <TimelineSeparator>
      <TimelineDot color="secondary" />
      <TimelineConnector />
    </TimelineSeparator>
    <TimelineContent>Secondary</TimelineContent>
  </TimelineItem>
  <TimelineItem>
    <TimelineSeparator>
      <TimelineDot color="success" />
    </TimelineSeparator>
    <TimelineContent>Success</TimelineContent>
  </TimelineItem>
</Timeline>
```

:::details ColorsTimeline.tsx（コードの全体、26行）
```tsx:ColorsTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function ColorsTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="secondary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Secondary</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="success" />
        </TimelineSeparator>
        <TimelineContent>Success</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## 枠線（Outlined）

デモ「OutlinedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#outlined)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedGrey css-1ev3uwy"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedPrimary css-17v081e"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedSecondary css-1cc92g2"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate MuiTimelineItem-missingOppositeContent css-aw5sle"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-outlined MuiTimelineDot-outlinedGrey css-1ev3uwy"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Repeat</div></li></ul></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-secondary-main:#9c27b0;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-secondary-main:#ce93d8;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-1ev3uwy{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}.css-17v081e{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-primary-main)}.css-1cc92g2{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:none;margin:11.5px 0;background-color:transparent;border-color:var(--mui-palette-secondary-main)}</style>
```

```tsx:OutlinedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function OutlinedTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" color="primary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" color="secondary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot variant="outlined" />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

## 反対側の内容（Opposite content）

タイムラインは、反対側に内容を表示できます。

デモ「OppositeContentTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#opposite-content)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionAlternate css-oxzs7h"><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">09:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Code</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">12:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Sleep</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionAlternate css-aw5sle"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionAlternate css-lac8nm">9:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionAlternate css-zdukji">Repeat</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-oxzs7h{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-aw5sle{list-style:none;display:flex;position:relative;min-height:70px}.css-aw5sle:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-aw5sle:nth-of-type(even){flex-direction:row-reverse}.css-aw5sle:nth-of-type(even) .MuiTimelineContent-root{text-align:right}.css-aw5sle:nth-of-type(even) .MuiTimelineOppositeContent-root{text-align:left}.css-lac8nm{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;padding:6px 16px;margin-right:auto;text-align:right;flex:1;color:var(--mui-palette-text-secondary)}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

:::details OppositeContentTimeline.tsx（コード、70行）
```tsx:OppositeContentTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

export default function OppositeContentTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          12:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Sleep</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          sx={{
            color: 'text.secondary',
          }}
        >
          9:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Repeat</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)で詳しく説明しています。

デモ「CustomizedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#customization)）

:::details CustomizedTimeline.tsx（コード、98行）
```tsx:CustomizedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import TimelineDot from '@mui/lab/TimelineDot';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import HotelIcon from '@mui/icons-material/Hotel';
import RepeatIcon from '@mui/icons-material/Repeat';
import Typography from '@mui/material/Typography';

export default function CustomizedTimeline() {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          align="right"
          variant="body2"
          sx={{
            color: 'text.secondary',
            m: 'auto 0',
          }}
        >
          9:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot>
            <FastfoodIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Eat
          </Typography>
          <Typography>Because you need strength</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent
          variant="body2"
          sx={{
            color: 'text.secondary',
            m: 'auto 0',
          }}
        >
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary">
            <LaptopMacIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Code
          </Typography>
          <Typography>Because it&apos;s awesome!</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot color="primary" variant="outlined">
            <HotelIcon />
          </TimelineDot>
          <TimelineConnector sx={{ bgcolor: 'secondary.main' }} />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Sleep
          </Typography>
          <Typography>Because you need rest</Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineConnector sx={{ bgcolor: 'secondary.main' }} />
          <TimelineDot color="secondary">
            <RepeatIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: '12px', px: 2 }}>
          <Typography variant="h6" component="span">
            Repeat
          </Typography>
          <Typography>Because this is the life you love!</Typography>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```
:::

## 配置（Alignment）

Timelineをコンテナの中に置く方法はいくつかあります。

スタイルを上書きすると、配置を変えられます。

既定では、Timelineはコンテナの中央にそろいます。

次のデモでは、Timelineの左側と右側の幅の比を調整する方法を示します。

### 左寄せ（Left-aligned）

デモ「LeftAlignedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-aligned)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-xlbewz"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">09:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-xlbewz{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-xlbewz .MuiTimelineOppositeContent-root{flex:0.2}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-lsykru{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary);padding:6px 16px;margin-right:auto;text-align:right;flex:1}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:LeftAlignedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent';

export default function LeftAlignedTimeline() {
  return (
    <Timeline
      sx={{
        [`& .${timelineOppositeContentClasses.root}`]: {
          flex: 0.2,
        },
      }}
    >
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

### 右寄せ（Right-aligned）

デモ「RightAlignedTimeline」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#right-aligned)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-1as50vn"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">09:30 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight css-6c505g"><div class="MuiTypography-root MuiTypography-body1 MuiTimelineOppositeContent-root MuiTimelineOppositeContent-positionRight css-lsykru">10:00 am</div><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1as50vn{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-1as50vn .MuiTimelineContent-root{flex:0.2}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-lsykru{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;color:var(--mui-palette-text-secondary);padding:6px 16px;margin-right:auto;text-align:right;flex:1}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:RightAlignedTimeline.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent, { timelineContentClasses } from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

export default function RightAlignedTimeline() {
  return (
    <Timeline
      sx={{
        [`& .${timelineContentClasses.root}`]: {
          flex: 0.2,
        },
      }}
    >
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          09:30 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color="textSecondary">
          10:00 am
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

### 反対側の内容が無い左寄せ（Left-aligned with no opposite content）

デモ「NoOppositeContent」（[公式サイトで動きを見る](https://mui.com/material-ui/react-timeline/#left-aligned-with-no-opposite-content)）

```html-embed
<div class="mui-demo"><ul class="MuiTimeline-root MuiTimeline-positionRight css-12npv1c"><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span><span class="MuiTimelineConnector-root css-1061hjw"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Eat</div></li><li class="MuiTimelineItem-root MuiTimelineItem-positionRight MuiTimelineItem-missingOppositeContent css-6c505g"><div class="MuiTimelineSeparator-root css-d04u73"><span class="MuiTimelineDot-root MuiTimelineDot-filled MuiTimelineDot-filledGrey css-tagtbo"></span></div><div class="MuiTypography-root MuiTypography-body1 MuiTimelineContent-root MuiTimelineContent-positionRight css-zdukji">Code</div></li></ul></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-grey-50:#fafafa;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-12npv1c{display:flex;flex-direction:column;padding:6px 16px;flex-grow:1}.css-12npv1c .MuiTimelineItem-root:before{flex:0;padding:0}.css-6c505g{list-style:none;display:flex;position:relative;min-height:70px}.css-6c505g:where(:not(:has(.MuiTimelineOppositeContent-root)))::before{content:"";flex:1;padding:6px 16px}.css-d04u73{display:flex;flex-direction:column;flex:0;align-items:center}.css-tagtbo{display:flex;align-self:baseline;border-style:solid;border-width:2px;padding:4px;border-radius:50%;box-shadow:var(--mui-shadows-1);margin:11.5px 0;border-color:transparent;color:var(--mui-palette-grey-50);background-color:var(--mui-palette-grey-400)}.css-1061hjw{width:2px;background-color:var(--mui-palette-grey-400);flex-grow:1}.css-zdukji{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;flex:1;padding:6px 16px;text-align:left}</style>
```

```tsx:NoOppositeContent.tsx
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

export default function NoOppositeContent() {
  return (
    <Timeline
      sx={{
        [`& .${timelineItemClasses.root}:before`]: {
          flex: 0,
          padding: 0,
        },
      }}
    >
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Eat</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot />
        </TimelineSeparator>
        <TimelineContent>Code</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
```

# APIリファレンス

## ImageList API

ReactのImageListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](#%E7%94%BB%E5%83%8F%E3%81%AE%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88image-list%EF%BC%89)

### インポート（Import）
```jsx
import ImageList from '@mui/material/ImageList';
// or
import { ImageList } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | node | \- | コンポーネントの内容です。ふつうはImageListItemです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| cols | integer | 2 | 列の数です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| gap | number | 4 | アイテムの間の間隔（px）です。 |
| rowHeight | 'auto'\| number | 'auto' | 1行の高さ（px）です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'masonry'\| 'quilted'\| 'standard'\| 'woven'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageList`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageList-masonry | masonry | variant="masonry"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-quilted | quilted | variant="quilted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageList-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageList-woven | woven | variant="woven"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageList/ImageList.js)を見ることを検討してください。

## ImageListItem API

ReactのImageListItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](#%E7%94%BB%E5%83%8F%E3%81%AE%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88image-list%EF%BC%89)

### インポート（Import）
```jsx
import ImageListItem from '@mui/material/ImageListItem';
// or
import { ImageListItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの内容です。ふつうは![]()です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| cols | integer | 1 | グリッドの列の数で表したアイテムの幅です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| rows | integer | 1 | 項目の高さをグリッドの行の数で表します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageListItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageListItem-img | img | img要素が項目を覆うようにするために、img要素に適用されるスタイルです。 |
| .MuiImageListItem-masonry | masonry | variant="masonry"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-quilted | quilted | variant="quilted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItem-woven | woven | variant="woven"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageListItem/ImageListItem.js)を見ることを検討してください。

## ImageListItemBar API

ReactのImageListItemBarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Image List](#%E7%94%BB%E5%83%8F%E3%81%AE%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88image-list%EF%BC%89)

### インポート（Import）
```jsx
import ImageListItemBar from '@mui/material/ImageListItemBar';
// or
import { ImageListItemBar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| actionIcon | node | \- | 副次的な操作の対象として使うIconButton要素です（主な操作の対象は項目自体です）。 |
| actionPosition | 'left'\| 'right' | 'right' | 副次的な操作のIconButtonの位置です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| position | 'below'\| 'bottom'\| 'top' | 'bottom' | タイトルバーの位置です。 |
| subtitle | node | \- | 副題（補足のテキスト）として使う文字列または要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | 表示するタイトルです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiImageListItemBar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiImageListItemBar-actionIcon | actionIcon | actionIconが渡された場合に、actionIconに適用されるスタイルです。 |
| .MuiImageListItemBar-actionPositionLeft | actionPositionLeft | actionPosition="left"の場合に、アクションのコンテナの要素に適用されるスタイルです。 |
| .MuiImageListItemBar-actionPositionRight | actionPositionRight | actionPosition="right"の場合に、アクションのコンテナの要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionBelow | positionBelow | position="below"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionBottom | positionBottom | position="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-positionTop | positionTop | position="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-root | root | ルート要素に適用されるスタイルです。 |
| .MuiImageListItemBar-subtitle | subtitle | サブタイトルのコンテナー要素に適用されるスタイルです。 |
| .MuiImageListItemBar-title | title | タイトルのコンテナー要素に適用されるスタイルです。 |
| .MuiImageListItemBar-titleWrap | titleWrap | タイトルとサブタイトルのコンテナー要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ImageListItemBar/ImageListItemBar.js)を見ることを検討してください。

## Masonry API

ReactのMasonryコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Masonry](#%E3%83%A1%E3%82%A4%E3%82%BD%E3%83%B3%E3%83%AA%E3%83%BC%EF%BC%88masonry%EF%BC%89)

### インポート（Import）
```jsx
import Masonry from '@mui/lab/Masonry';
// or
import { Masonry } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| columns | Array<number\| string>\| number\| object\| string | 4 | 列の数です。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| defaultColumns | number | \- | コンポーネントの既定の列の数です。サーバーサイドレンダリングのために用意されています。 |
| defaultHeight | number | \- | コンポーネントの既定の高さ（px）です。サーバーサイドレンダリングのために用意されています。 |
| defaultSpacing | number | \- | コンポーネントの既定のスペーシングです。spacingと同じく、テーマのスペーシングに掛ける係数です。サーバーサイドレンダリングのために用意されています。 |
| sequential | bool | false | 最も短い列に足していく代わりに、順番どおりに並べます。 |
| spacing | Array<number\| string>\| number\| object\| string | 1 | 子要素の間隔を定めます。テーマのスペーシングに掛ける係数です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと、追加のCSSのスタイルを定義できます。詳しくは[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を見てください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiMasonry`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiMasonry-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/Masonry/Masonry.tsx)を見ることを検討してください。

## Timeline API

ReactのTimelineコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import Timeline from '@mui/lab/Timeline';
// or
import { Timeline } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| position | 'alternate-reverse'\| 'alternate'\| 'left'\| 'right' | 'right' | 時間軸を基準にして、TimelineContentが表示される位置です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimeline`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimeline-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimeline-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/Timeline/Timeline.tsx)を見ることを検討してください。

## TimelineConnector API

ReactのTimelineConnectorコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import TimelineConnector from '@mui/lab/TimelineConnector';
// or
import { TimelineConnector } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineConnector`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineConnector-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineConnector/TimelineConnector.tsx)を見ることを検討してください。

## TimelineContent API

ReactのTimelineContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import TimelineContent from '@mui/lab/TimelineContent';
// or
import { TimelineContent } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TimelineContentでも[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTimelineContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineContent-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineContent/TimelineContent.tsx)を見ることを検討してください。

## TimelineDot API

ReactのTimelineDotコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import TimelineDot from '@mui/lab/TimelineDot';
// or
import { TimelineDot } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-7)を参照してください。 |
| color | 'error'\| 'grey'\| 'info'\| 'inherit'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | 'grey' | ドットには異なる色を付けられます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | ドットは、塗りつぶしか輪郭線で表示できます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineDot`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineDot-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledGrey | filledGrey | color="grey"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledPrimary | filledPrimary | color="primary"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-filledSecondary | filledSecondary | color="secondary"かつvariant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedGrey | outlinedGrey | color="grey"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedPrimary | outlinedPrimary | color="primary"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-outlinedSecondary | outlinedSecondary | color="secondary"かつvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineDot-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineDot/TimelineDot.tsx)を見ることを検討してください。

## TimelineItem API

ReactのTimelineItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import TimelineItem from '@mui/lab/TimelineItem';
// or
import { TimelineItem } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-8)を参照してください。 |
| position | 'alternate-reverse'\| 'alternate'\| 'left'\| 'right' | タイムラインのアイテムが表示される位置です。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineItem-missingOppositeContent | missingOppositeContent | TimelineOppositeContentが渡されていない場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineItem-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineItem/TimelineItem.tsx)を見ることを検討してください。

## TimelineOppositeContent API

ReactのTimelineOppositeContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
// or
import { TimelineOppositeContent } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-9)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TimelineOppositeContentでも[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTimelineOppositeContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineOppositeContent-positionAlternate | positionAlternate | position="alternate"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-positionAlternateReverse | positionAlternateReverse | position="alternate-reverse"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-positionLeft | positionLeft | position="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-positionRight | positionRight | position="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTimelineOppositeContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineOppositeContent/TimelineOppositeContent.tsx)を見ることを検討してください。

## TimelineSeparator API

ReactのTimelineSeparatorコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Timeline](#%E3%82%BF%E3%82%A4%E3%83%A0%E3%83%A9%E3%82%A4%E3%83%B3%EF%BC%88timeline%EF%BC%89)

### インポート（Import）
```jsx
import TimelineSeparator from '@mui/lab/TimelineSeparator';
// or
import { TimelineSeparator } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-10)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTimelineSeparator`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTimelineSeparator-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TimelineSeparator/TimelineSeparator.tsx)を見ることを検討してください。
