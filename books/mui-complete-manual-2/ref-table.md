---
title: "部品：Table（1/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# テーブル（Table）

テーブルはデータの集まりを表示します。すべてをカスタマイズできます。

テーブルは、情報を目で追いやすい形で表示し、利用者が傾向や気づきを見つけられるようにします。カードのような主要な内容の中に埋め込めます。テーブルには、次のものを含められます。

- 対応する図表
- ナビゲーション
- データを絞り込んだり操作したりする道具

:::message
【この本の注釈】このページの要点
- テーブルは`TableContainer`・`Table`・`TableHead`・`TableBody`・`TableRow`・`TableCell`などを組み合わせて作り、それぞれがHTMLのテーブルの要素としてレンダーされます
- ページ送りは`TablePagination`、並べ替えの操作は`TableSortLabel`で作ります
- 大量の表形式のデータを扱うなら、MUI Xの`DataGrid`が勧められています
- 行を特定するセルは`component="th"`と`scope="row"`で行見出しにし、テーブルには見出しの役目をするキャプションを付けます
:::

## はじめに（Introduction）

テーブルは、関連するコンポーネントの集まりで作られています。

- `<TableContainer />`：`<Table />`コンポーネントを横にスクロールできるようにするラッパー。
- `<Table />`：テーブルの要素の中心となるコンポーネント。既定では`<table>`としてレンダーされます。
- `<TableHead />`：`<Table />`の見出しの行を入れるコンテナー。既定では`<thead>`としてレンダーされます。
- `<TableBody />`：`<Table />`の本体の行を入れるコンテナー。既定では`<tbody>`としてレンダーされます。
- `<TableRow />`：テーブルの1つの行。`<TableHead />`、`<TableBody />`、`<TableFooter />`の中で使えます。既定では`<tr>`としてレンダーされます。
- `<TableCell />`：テーブルの1つのセル。`<TableRow />`の中で使えます。既定では、`<TableHead />`の中では`<th>`、`<TableBody />`の中では`<td>`としてレンダーされます。
- `<TableFooter />`：テーブルのフッターの行を入れる、任意で使うコンテナー。既定では`<tfoot>`としてレンダーされます。
- `<TablePagination />`：テーブルのデータをページに分ける操作を提供するコンポーネント。[「並べ替えと選択」の例](#%E4%B8%A6%E3%81%B9%E6%9B%BF%E3%81%88%E3%81%A8%E9%81%B8%E6%8A%9E%EF%BC%88sorting-%26-selecting%EF%BC%89)と[「ページ送りのアクションを変える」の例](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table-3#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%E3%81%AE%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88custom-pagination-actions%EF%BC%89)を参照してください。
- `<TableSortLabel />`：列の見出しに並べ替えの操作を表示し、利用者がデータを昇順や降順に並べ替えられるようにするコンポーネント。[「並べ替えと選択」の例](#%E4%B8%A6%E3%81%B9%E6%9B%BF%E3%81%88%E3%81%A8%E9%81%B8%E6%8A%9E%EF%BC%88sorting-%26-selecting%EF%BC%89)を参照してください。

## 基本のテーブル（Basic table）

飾りのない簡単な例です。

デモ「BasicTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#basic-table)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-13lh0kr" aria-label="simple table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeMedium css-zi75r8" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Calories</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">37</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Cupcake</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">305</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.7</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">67</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Gingerbread</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">356</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">49</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.9</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-13lh0kr{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:650px}.css-13lh0kr caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-zi75r8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500}.css-loca4d{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse}.css-y6j1my{display:table-row-group}.css-1ccgn9z{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-1ccgn9z.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-1ccgn9z.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1ccgn9z.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1ccgn9z:last-child td,.css-1ccgn9z:last-child th{border:0px solid}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}</style>
```

:::details BasicTable.tsx（コード、59行）
```tsx:BasicTable.tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function BasicTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## データテーブル（Data table）

`Table`コンポーネントは、ネイティブの`<table>`の要素にほぼそのまま対応しています。この制約のため、機能の多いデータテーブルを作るのは難しくなります。

[`DataGrid`コンポーネント](https://mui.com/x/react-data-grid/)は、大量の表形式のデータを扱う用途に向けて作られています。構造の自由度は下がりますが、その代わりにより強力な機能を使えます。

デモ「DataTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#data-table)）

```tsx
<Paper sx={{ height: 400, width: '100%' }}>
  <DataGrid
    rows={rows}
    columns={columns}
    initialState={{ pagination: { paginationModel } }}
    pageSizeOptions={[5, 10]}
    checkboxSelection
    slots={{ cell: renderRowHeaderCell }}
    sx={{ border: 0 }}
  />
</Paper>
```

:::details DataTable.tsx（コードの全体、62行）
```tsx:DataTable.tsx
import { DataGrid, GridCell } from '@mui/x-data-grid';
import type { GridCellProps, GridColDef } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'First name', width: 130 },
  { field: 'lastName', headerName: 'Last name', width: 130 },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 90,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

const paginationModel = { page: 0, pageSize: 5 };

function renderRowHeaderCell(props: GridCellProps) {
  return (
    <GridCell
      {...props}
      role={props.column.field === 'fullName' ? 'rowheader' : 'gridcell'}
    />
  );
}

export default function DataTable() {
  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        slots={{ cell: renderRowHeaderCell }}
        sx={{ border: 0 }}
      />
    </Paper>
  );
}
```
:::

## 詰めたテーブル（Dense table）

飾りのない、詰めたテーブルの簡単な例です。

デモ「DenseTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#dense-table)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-13lh0kr" aria-label="a dense table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeSmall css-10e6lqb" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeSmall css-bn41hd" scope="col">Calories</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeSmall css-bn41hd" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeSmall css-bn41hd" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeSmall css-bn41hd" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">6</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">4</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">9</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">37</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">4.3</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f" scope="row">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">6</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f" scope="row">Cupcake</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">305</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">3.7</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">67</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">4.3</td></tr><tr class="MuiTableRow-root css-1ccgn9z"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeSmall css-e8w4f" scope="row">Gingerbread</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">356</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">49</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeSmall css-piki4z">3.9</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-13lh0kr{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:650px}.css-13lh0kr caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-10e6lqb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;padding:6px 16px}.css-10e6lqb.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-10e6lqb.MuiTableCell-paddingCheckbox>*{padding:0}.css-bn41hd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;padding:6px 16px;text-align:right;flex-direction:row-reverse}.css-bn41hd.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-bn41hd.MuiTableCell-paddingCheckbox>*{padding:0}.css-y6j1my{display:table-row-group}.css-1ccgn9z{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-1ccgn9z.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-1ccgn9z.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1ccgn9z.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1ccgn9z:last-child td,.css-1ccgn9z:last-child th{border:0px solid}.css-e8w4f{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);padding:6px 16px}.css-e8w4f.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-e8w4f.MuiTableCell-paddingCheckbox>*{padding:0}.css-piki4z{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);padding:6px 16px;text-align:right;flex-direction:row-reverse}.css-piki4z.MuiTableCell-paddingCheckbox{width:24px;padding:0 12px 0 16px}.css-piki4z.MuiTableCell-paddingCheckbox>*{padding:0}</style>
```

:::details DenseTable.tsx（コード、59行）
```tsx:DenseTable.tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function DenseTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## 並べ替えと選択（Sorting & selecting）

この例は、カスタマイズした`Toolbar`とともに、選択に`Checkbox`とクリックできる行を使う方法を示します。列の見出しのスタイルには`TableSortLabel`コンポーネントを使っています。

横のスクロールを示すため、Tableには固定の幅を与えています。ページ送りの操作がスクロールしないように、TablePaginationコンポーネントはTableの外で使っています。（後の[「ページ送りのアクションを変える」の例](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-table-3#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%E3%81%AE%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88custom-pagination-actions%EF%BC%89)では、ページ送りをTableFooterの中に置いています。）
