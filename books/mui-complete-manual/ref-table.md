---
title: "部品：Table"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)
- [Table API](https://mui.com/material-ui/api/table/)
- [TableBody API](https://mui.com/material-ui/api/table-body/)
- [TableCell API](https://mui.com/material-ui/api/table-cell/)
- [TableContainer API](https://mui.com/material-ui/api/table-container/)
- [TableFooter API](https://mui.com/material-ui/api/table-footer/)
- [TableHead API](https://mui.com/material-ui/api/table-head/)
- [TablePagination API](https://mui.com/material-ui/api/table-pagination/)
- [TablePaginationActions API](https://mui.com/material-ui/api/table-pagination-actions/)
- [TableRow API](https://mui.com/material-ui/api/table-row/)
- [TableSortLabel API](https://mui.com/material-ui/api/table-sort-label/)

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
- `<TablePagination />`：テーブルのデータをページに分ける操作を提供するコンポーネント。[「並べ替えと選択」の例](#%E4%B8%A6%E3%81%B9%E6%9B%BF%E3%81%88%E3%81%A8%E9%81%B8%E6%8A%9E%EF%BC%88sorting-%26-selecting%EF%BC%89)と[「ページ送りのアクションを変える」の例](#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%E3%81%AE%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88custom-pagination-actions%EF%BC%89)を参照してください。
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

横のスクロールを示すため、Tableには固定の幅を与えています。ページ送りの操作がスクロールしないように、TablePaginationコンポーネントはTableの外で使っています。（後の[「ページ送りのアクションを変える」の例](#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%E3%81%AE%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88custom-pagination-actions%EF%BC%89)では、ページ送りをTableFooterの中に置いています。）

デモ「EnhancedTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#sorting-selecting)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-8atqhb"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-39y795" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular css-w1lu82"><div class="MuiTypography-root MuiTypography-h6 css-mowh1k" id="tableTitle">Nutrition</div><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="Filter list" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"></path></svg></span></div><div class="MuiTableContainer-root css-1p6ntod"><table class="MuiTable-root css-1xdzak9" aria-labelledby="tableTitle"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-paddingCheckbox MuiTableCell-sizeMedium css-p8fzvz" scope="col"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-label="select all desserts" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignLeft MuiTableCell-paddingNone MuiTableCell-sizeMedium css-rjvak1" scope="col"><span class="MuiButtonBase-root MuiTableSortLabel-root MuiTableSortLabel-directionAsc css-1dnh2ct" tabindex="0" role="button">Dessert&nbsp;(100g serving)<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTableSortLabel-icon css-lmna4h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" aria-sort="ascending" scope="col"><span class="MuiButtonBase-root MuiTableSortLabel-root Mui-active MuiTableSortLabel-directionAsc css-1dnh2ct" tabindex="0" role="button">Calories<span class="MuiBox-root css-2y3ta7">sorted ascending</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTableSortLabel-icon css-lmna4h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col"><span class="MuiButtonBase-root MuiTableSortLabel-root MuiTableSortLabel-directionAsc css-1dnh2ct" tabindex="0" role="button">Fat&nbsp;(g)<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTableSortLabel-icon css-lmna4h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col"><span class="MuiButtonBase-root MuiTableSortLabel-root MuiTableSortLabel-directionAsc css-1dnh2ct" tabindex="0" role="button">Carbs&nbsp;(g)<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTableSortLabel-icon css-lmna4h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col"><span class="MuiButtonBase-root MuiTableSortLabel-root MuiTableSortLabel-directionAsc css-1dnh2ct" tabindex="0" role="button">Protein&nbsp;(g)<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiTableSortLabel-icon css-lmna4h" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root MuiTableRow-hover css-xi1z3w" role="checkbox" aria-checked="false" tabindex="-1"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingCheckbox MuiTableCell-sizeMedium css-18ht5vv"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-0" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingNone MuiTableCell-sizeMedium css-1fdv2o6" scope="row" id="enhanced-table-checkbox-0">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-xi1z3w" role="checkbox" aria-checked="false" tabindex="-1"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingCheckbox MuiTableCell-sizeMedium css-18ht5vv"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-1" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingNone MuiTableCell-sizeMedium css-1fdv2o6" scope="row" id="enhanced-table-checkbox-1">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">37</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-xi1z3w" role="checkbox" aria-checked="false" tabindex="-1"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingCheckbox MuiTableCell-sizeMedium css-18ht5vv"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-2" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingNone MuiTableCell-sizeMedium css-1fdv2o6" scope="row" id="enhanced-table-checkbox-2">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-xi1z3w" role="checkbox" aria-checked="false" tabindex="-1"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingCheckbox MuiTableCell-sizeMedium css-18ht5vv"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-3" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingNone MuiTableCell-sizeMedium css-1fdv2o6" scope="row" id="enhanced-table-checkbox-3">Cupcake</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">305</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.7</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">67</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-xi1z3w" role="checkbox" aria-checked="false" tabindex="-1"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingCheckbox MuiTableCell-sizeMedium css-18ht5vv"><span class="MuiButtonBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium PrivateSwitchBase-root MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium MuiCheckbox-root MuiCheckbox-colorPrimary MuiCheckbox-sizeMedium css-1glot3e"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-4" class="PrivateSwitchBase-input css-j8yymo" type="checkbox" style=""><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-paddingNone MuiTableCell-sizeMedium css-1fdv2o6" scope="row" id="enhanced-table-checkbox-4">Marshmallow</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">318</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">0</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">81</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">2</td></tr></tbody></table></div><div class="MuiTablePagination-root css-7lf8ws"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular MuiTablePagination-toolbar css-132752l"><div class="MuiTablePagination-spacer css-1f63zk"></div><p id="_r_4_" class="MuiTablePagination-selectLabel css-wqp0ve">Rows per page:</p><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiTablePagination-select MuiSelect-root MuiTablePagination-input css-1a0w3g4"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_4_" id="_r_3_" class="MuiSelect-select MuiTablePagination-select MuiSelect-standard MuiInputBase-input css-1yst1qv">5</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon MuiTablePagination-selectIcon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="MuiTablePagination-displayedRows css-wqp0ve">1–5 of 13</p><div class="MuiTablePaginationActions-root MuiTablePagination-actions css-1xdhyk6"><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Dense padding</span></label></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-palette-TableCell-border:rgba(224, 224, 224, 1);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-xp01zy{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.MuiInputBase-root:has(> .css-1yst1qv){--_endAdornment:0px}.MuiInputBase-root:has(> .css-1yst1qv){--_caret:24px}.MuiInputBase-root:has(> .css-1yst1qv ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-1pcxq3l{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-8atqhb{width:100%}.css-39y795{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;margin-bottom:calc(2 * var(--mui-spacing))}.css-w1lu82{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}@media (min-width:600px){.css-w1lu82{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-w1lu82{min-height:48px}}}@media (min-width:600px){.css-w1lu82{min-height:64px}}@media (min-width:0px){.css-w1lu82{padding-right:var(--mui-spacing)}}@media (min-width:600px){.css-w1lu82{padding-left:calc(2 * var(--mui-spacing));padding-right:var(--mui-spacing)}}.css-mowh1k{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;flex:1 1 100%}.css-xp01zy.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xp01zy{color-adjust:exact}}.css-xp01zy:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-xp01zy:hover{background-color:transparent}}.css-xp01zy.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-xp01zy.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1p6ntod{width:100%;overflow-x:auto}.css-1xdzak9{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:750px}.css-1xdzak9 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-p8fzvz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;width:48px;padding:0 0 0 4px}.css-1glot3e{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.css-1glot3e.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1glot3e{color-adjust:exact}}.css-1glot3e:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}.css-1glot3e.Mui-checked,.css-1glot3e.MuiCheckbox-indeterminate{color:var(--mui-palette-primary-main)}.css-1glot3e.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: none){.css-1glot3e:hover{background-color:transparent}}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-rjvak1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;padding:0;text-align:left}.css-1dnh2ct{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;cursor:pointer;display:inline-flex;justify-content:flex-start;flex-direction:inherit;align-items:center}.css-1dnh2ct.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1dnh2ct{color-adjust:exact}}.css-1dnh2ct:focus{color:var(--mui-palette-text-secondary)}.css-1dnh2ct:hover{color:var(--mui-palette-text-secondary)}.css-1dnh2ct:hover .MuiTableSortLabel-icon{opacity:0.5}.css-1dnh2ct.Mui-active{color:var(--mui-palette-text-primary)}.css-1dnh2ct.Mui-active .MuiTableSortLabel-icon{opacity:1;color:var(--mui-palette-text-secondary)}.css-lmna4h{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;font-size:18px;margin-right:4px;margin-left:4px;opacity:0;transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;user-select:none;transform:rotate(180deg)}.css-loca4d{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse}.css-2y3ta7{border:0px solid;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.css-y6j1my{display:table-row-group}.css-xi1z3w{color:inherit;display:table-row;vertical-align:middle;outline:0;cursor:pointer}.css-xi1z3w.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-xi1z3w.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-xi1z3w.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-18ht5vv{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);width:48px;padding:0 0 0 4px}.css-1fdv2o6{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);padding:0}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}.css-7lf8ws{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.css-7lf8ws:last-child{padding:0}.css-132752l{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}@media (min-width:600px){.css-132752l{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-132752l{min-height:48px}}}@media (min-width:600px){.css-132752l{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.css-132752l{min-height:52px}}@media (min-width:600px){.css-132752l{min-height:52px;padding-right:2px}}.css-132752l .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.css-1f63zk{flex:1 1 100%}.css-wqp0ve{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.css-1a0w3g4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.css-1a0w3g4.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1a0w3g4 .MuiTablePagination-select:focus{background-color:var(--mui-palette-action-focus)}.css-1a0w3g4 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.css-1yst1qv{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1yst1qv:focus{border-radius:0}.css-1yst1qv.Mui-disabled{cursor:default}.css-1yst1qv[multiple]{height:auto}.css-1yst1qv:not([multiple]) option,.css-1yst1qv:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-1yst1qv~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-1yst1qv.css-1yst1qv.css-1yst1qv{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-1yst1qv.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-1yst1qv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yst1qv:focus{outline:0}.css-1yst1qv:invalid{box-shadow:none}.css-1yst1qv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1yst1qv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1yst1qv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pcxq3l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pcxq3l{color-adjust:exact}}.css-1pcxq3l:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1pcxq3l:hover{background-color:transparent}}.css-1pcxq3l.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-1pcxq3l.MuiIconButton-loading{color:transparent}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

コードは398行あるので載せていません。[EnhancedTable.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/table/EnhancedTable.tsx)

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedTables」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#customization)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-e5rfms" aria-label="customized table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeMedium css-1eeuhvl" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-1rrgi1d" scope="col">Calories</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-1rrgi1d" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-1rrgi1d" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-1rrgi1d" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-1kjm71r"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-qpn7o6" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">6</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">4</td></tr><tr class="MuiTableRow-root css-1kjm71r"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-qpn7o6" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">9</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">37</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">4.3</td></tr><tr class="MuiTableRow-root css-1kjm71r"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-qpn7o6" scope="row">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">6</td></tr><tr class="MuiTableRow-root css-1kjm71r"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-qpn7o6" scope="row">Cupcake</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">305</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">3.7</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">67</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">4.3</td></tr><tr class="MuiTableRow-root css-1kjm71r"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-qpn7o6" scope="row">Gingerbread</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">356</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">49</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1b2b9ll">3.9</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-e5rfms{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:700px}.css-e5rfms caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1eeuhvl{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500}.css-1eeuhvl.MuiTableCell-head{background-color:#000;color:#fff}.css-1eeuhvl.MuiTableCell-body{font-size:14px}.css-1rrgi1d{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse}.css-1rrgi1d.MuiTableCell-head{background-color:#000;color:#fff}.css-1rrgi1d.MuiTableCell-body{font-size:14px}.css-y6j1my{display:table-row-group}.css-1kjm71r{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-1kjm71r.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-1kjm71r.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-1kjm71r.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1kjm71r:nth-of-type(odd){background-color:rgba(0, 0, 0, 0.04)}.css-1kjm71r:last-child td,.css-1kjm71r:last-child th{border:0}.css-qpn7o6{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-qpn7o6.MuiTableCell-head{background-color:#000;color:#fff}.css-qpn7o6.MuiTableCell-body{font-size:14px}.css-1b2b9ll{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}.css-1b2b9ll.MuiTableCell-head{background-color:#000;color:#fff}.css-1b2b9ll.MuiTableCell-body{font-size:14px}</style>
```

:::details CustomizedTables.tsx（コード、77行）
```tsx:CustomizedTables.tsx
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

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

export default function CustomizedTables() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Dessert (100g serving)</StyledTableCell>
            <StyledTableCell align="right">Calories</StyledTableCell>
            <StyledTableCell align="right">Fat&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Carbs&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Protein&nbsp;(g)</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row.calories}</StyledTableCell>
              <StyledTableCell align="right">{row.fat}</StyledTableCell>
              <StyledTableCell align="right">{row.carbs}</StyledTableCell>
              <StyledTableCell align="right">{row.protein}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

### ページ送りの選択肢を変える（Custom pagination options）

「Rows per page」の選択欄に表示される選択肢は、`rowsPerPageOptions`のpropでカスタマイズできます。次のどちらかの配列を渡します。

- 数の配列。それぞれの数が、選択肢のラベルと値に使われます。

  ```jsx
  <TablePagination rowsPerPageOptions={[10, 50]} />
  ```

- オブジェクトの配列。`value`と`label`のキーが、それぞれ選択肢の値とラベルに使われます（「All」のような言語ごとの文字列に便利です）。

  ```jsx
  <TablePagination rowsPerPageOptions={[10, 50, { value: -1, label: 'All' }]} />
  ```

### ページ送りのアクションを変える（Custom pagination actions）

`TablePagination`コンポーネントの`ActionsComponent`のpropを使うと、独自のアクションを実装できます。差し替えたアクションのコンポーネントは、組み込みの`TablePaginationActions`コンポーネントを組み込んで使う場合を除き、自分のツールチップとフォーカスの管理を自分で受け持ちます。

デモ「CustomPaginationActionsTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#custom-pagination-actions)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-16vrf9f" aria-label="custom pagination table"><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">6</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">9</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">16</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Cupcake</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">305</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">3.7</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Marshmallow</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">318</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb" style="width: 160px;">0</td></tr></tbody><tfoot class="MuiTableFooter-root css-14sy33j"><tr class="MuiTableRow-root MuiTableRow-footer css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-footer MuiTableCell-sizeMedium MuiTablePagination-root css-hb6fm" colspan="3"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular MuiTablePagination-toolbar css-132752l"><div class="MuiTablePagination-spacer css-1f63zk"></div><p id="_r_2_" class="MuiTablePagination-selectLabel css-wqp0ve">Rows per page:</p><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiTablePagination-select MuiSelect-root MuiTablePagination-input css-1a0w3g4"><span class="MuiNativeSelect-select MuiTablePagination-select MuiNativeSelect-standard MuiInputBase-input css-mrps7y" aria-label="rows per page" id="_r_1_" style="white-space: nowrap; align-items: center; overflow: hidden;">5</span><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiNativeSelect-icon MuiTablePagination-selectIcon MuiNativeSelect-iconStandard css-1penbt" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="MuiTablePagination-displayedRows css-wqp0ve">1–5 of 13</p><div class="MuiBox-root css-1t8oak"><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-sizeMedium css-xp01zy" aria-label="first page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.41 16.59 13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"></path></svg></span><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-sizeMedium css-xp01zy" aria-label="previous page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="next page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-xp01zy" aria-label="last page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.59 7.41 10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"></path></svg></span></div></div></td></tr></tfoot></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.MuiInputBase-root:has(> .css-mrps7y){--_endAdornment:0px}.MuiInputBase-root:has(> .css-mrps7y){--_caret:24px}.MuiInputBase-root:has(> .css-mrps7y ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-xp01zy{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-16vrf9f{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:500px}.css-16vrf9f caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-y6j1my{display:table-row-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}.css-14sy33j{display:table-footer-group}.css-hb6fm{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-secondary);line-height:1.3125rem;font-size:0.75rem;overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.css-hb6fm:last-child{padding:0}.css-132752l{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}@media (min-width:600px){.css-132752l{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-132752l{min-height:48px}}}@media (min-width:600px){.css-132752l{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.css-132752l{min-height:52px}}@media (min-width:600px){.css-132752l{min-height:52px;padding-right:2px}}.css-132752l .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.css-1f63zk{flex:1 1 100%}.css-wqp0ve{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.css-1a0w3g4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.css-1a0w3g4.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1a0w3g4 .MuiTablePagination-select:focus{background-color:var(--mui-palette-action-focus)}.css-1a0w3g4 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.css-mrps7y{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-mrps7y:focus{border-radius:0}.css-mrps7y.Mui-disabled{cursor:default}.css-mrps7y[multiple]{height:auto}.css-mrps7y:not([multiple]) option,.css-mrps7y:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-mrps7y~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-mrps7y.css-mrps7y.css-mrps7y{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-mrps7y::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-mrps7y:focus{outline:0}.css-mrps7y:invalid{box-shadow:none}.css-mrps7y::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-mrps7y::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-mrps7y:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-mrps7y.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-mrps7y:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-1penbt{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-1penbt.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1t8oak{flex-shrink:0;margin-left:calc(2.5 * var(--mui-spacing))}.css-xp01zy.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-xp01zy{color-adjust:exact}}.css-xp01zy:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-xp01zy:hover{background-color:transparent}}.css-xp01zy.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-xp01zy.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details CustomPaginationActionsTable.tsx（コード、177行）
```tsx:CustomPaginationActionsTable.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';

interface TablePaginationActionsProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (
    event: React.MouseEvent<HTMLButtonElement>,
    newPage: number,
  ) => void;
}

function TablePaginationActions(props: TablePaginationActionsProps) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

function createData(name: string, calories: number, fat: number) {
  return { name, calories, fat };
}

const rows = [
  createData('Cupcake', 305, 3.7),
  createData('Donut', 452, 25.0),
  createData('Eclair', 262, 16.0),
  createData('Frozen yoghurt', 159, 6.0),
  createData('Gingerbread', 356, 16.0),
  createData('Honeycomb', 408, 3.2),
  createData('Ice cream sandwich', 237, 9.0),
  createData('Jelly Bean', 375, 0.0),
  createData('KitKat', 518, 26.0),
  createData('Lollipop', 392, 0.2),
  createData('Marshmallow', 318, 0),
  createData('Nougat', 360, 19.0),
  createData('Oreo', 437, 18.0),
].sort((a, b) => (a.calories < b.calories ? -1 : 1));

export default function CustomPaginationActionsTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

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
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
        <TableBody>
          {(rowsPerPage > 0
            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : rows
          ).map((row) => (
            <TableRow key={row.name}>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell style={{ width: 160 }} align="right">
                {row.calories}
              </TableCell>
              <TableCell style={{ width: 160 }} align="right">
                {row.fat}
              </TableCell>
            </TableRow>
          ))}
          {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={6} />
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
              colSpan={3}
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              slotProps={{
                select: {
                  inputProps: {
                    'aria-label': 'rows per page',
                  },
                  native: true,
                },
              }}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              ActionsComponent={TablePaginationActions}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
```
:::

#### アクションのボタンを1つずつカスタマイズする（Customizing individual action buttons）

組み込みの`TablePaginationActions`を使ったままボタンを1つずつカスタマイズするには、`TablePagination`の`slots.actions`と`slotProps.actions`を使います。既定のボタンにはツールチップが付いています。`slots.actions`で`firstButton`、`previousButton`、`nextButton`、`lastButton`を差し替えると、独自のコンポーネントは`title`のpropを受け取り、ツールチップのレンダーを自分で受け持ちます。

ページ送りのpropsやアクションのスロットのpropsが変わって、フォーカスのあるアクションが無効になると、`TablePaginationActions`はフォーカスを、DOMの順で次にある有効なアクションへ動かします。後ろに無ければ、前へさかのぼって探します。`tabIndex={-1}`のアクションは飛ばされます。使えるアクションが無い場合や、アプリがすでにフォーカスを別の場所へ動かしている場合は、フォーカスはそのままです。

独自のボタンのスロットは、渡された`data-mui-pagination-action`のpropをフォーカスできる要素へ受け渡すことで、フォーカスの復元に加わります。`disabled`のpropは、ネイティブのボタンなら受け渡し、ほかの要素では`aria-disabled`を使います。refを受け渡す必要はありません。このdata属性を省いた独自のスロットも動きますが、フォーカスの復元には加わりません。独自のスロットが、`TablePaginationActions`を再レンダーせずに自分の状態で自分を無効にする場合は、フォーカスの復元を自分で扱う必要があります。

## 見出しを固定する（Sticky header）

行をスクロールでき、列の見出しが固定されたテーブルの例です。`stickyHeader`のpropを使っています。

デモ「StickyHeadTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#sticky-header)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-dv4od7" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiTableContainer-root css-eswdjl"><table class="MuiTable-root MuiTable-stickyHeader css-sd4cp5" aria-label="sticky table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-sizeMedium css-1bpwnh0" scope="col" style="min-width: 170px;">Name</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-sizeMedium css-1bpwnh0" scope="col" style="min-width: 100px;">ISO&nbsp;Code</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignRight MuiTableCell-sizeMedium css-dfj8dp" scope="col" style="min-width: 170px;">Population</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignRight MuiTableCell-sizeMedium css-dfj8dp" scope="col" style="min-width: 170px;">Size&nbsp;(km²)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignRight MuiTableCell-sizeMedium css-dfj8dp" scope="col" style="min-width: 170px;">Density</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">India</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">IN</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1,324,171,354</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3,287,263</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">402.82</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">China</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">CN</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1,403,500,365</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9,596,961</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">146.24</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Italy</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">IT</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">60,483,973</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">301,340</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">200.72</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">United States</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">US</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">327,167,434</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9,833,520</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">33.27</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Canada</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">CA</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">37,602,103</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9,984,670</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.77</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Australia</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">AU</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">25,475,400</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">7,692,024</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.31</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Germany</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">DE</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">83,019,200</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">357,578</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">232.17</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Ireland</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">IE</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4,857,000</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">70,273</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">69.12</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Mexico</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">MX</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">126,577,691</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1,972,550</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">64.17</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Japan</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">JP</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">126,317,000</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">377,973</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">334.20</td></tr></tbody></table></div><div class="MuiTablePagination-root css-7lf8ws"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular MuiTablePagination-toolbar css-132752l"><div class="MuiTablePagination-spacer css-1f63zk"></div><p id="_r_2_" class="MuiTablePagination-selectLabel css-wqp0ve">Rows per page:</p><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiTablePagination-select MuiSelect-root MuiTablePagination-input css-1a0w3g4"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_" id="_r_1_" class="MuiSelect-select MuiTablePagination-select MuiSelect-standard MuiInputBase-input css-1yst1qv">10</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon MuiTablePagination-selectIcon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="MuiTablePagination-displayedRows css-wqp0ve">1–10 of 15</p><div class="MuiTablePaginationActions-root MuiTablePagination-actions css-1xdhyk6"><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.MuiInputBase-root:has(> .css-1yst1qv){--_endAdornment:0px}.MuiInputBase-root:has(> .css-1yst1qv){--_caret:24px}.MuiInputBase-root:has(> .css-1yst1qv ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-1pcxq3l{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-dv4od7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow:hidden}.css-eswdjl{width:100%;overflow-x:auto;max-height:440px}.css-sd4cp5{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate}.css-sd4cp5 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1bpwnh0{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.css-dfj8dp{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.css-y6j1my{display:table-row-group}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}.css-7lf8ws{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.css-7lf8ws:last-child{padding:0}.css-132752l{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}@media (min-width:600px){.css-132752l{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-132752l{min-height:48px}}}@media (min-width:600px){.css-132752l{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.css-132752l{min-height:52px}}@media (min-width:600px){.css-132752l{min-height:52px;padding-right:2px}}.css-132752l .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.css-1f63zk{flex:1 1 100%}.css-wqp0ve{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.css-1a0w3g4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.css-1a0w3g4.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1a0w3g4 .MuiTablePagination-select:focus{background-color:var(--mui-palette-action-focus)}.css-1a0w3g4 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.css-1yst1qv{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1yst1qv:focus{border-radius:0}.css-1yst1qv.Mui-disabled{cursor:default}.css-1yst1qv[multiple]{height:auto}.css-1yst1qv:not([multiple]) option,.css-1yst1qv:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-1yst1qv~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-1yst1qv.css-1yst1qv.css-1yst1qv{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-1yst1qv.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-1yst1qv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yst1qv:focus{outline:0}.css-1yst1qv:invalid{box-shadow:none}.css-1yst1qv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1yst1qv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1yst1qv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pcxq3l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pcxq3l{color-adjust:exact}}.css-1pcxq3l:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1pcxq3l:hover{background-color:transparent}}.css-1pcxq3l.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-1pcxq3l.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details StickyHeadTable.tsx（コード、149行）
```tsx:StickyHeadTable.tsx
import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';

interface Column {
  id: 'name' | 'code' | 'population' | 'size' | 'density';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'code', label: 'ISO\u00a0Code', minWidth: 100 },
  {
    id: 'population',
    label: 'Population',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'size',
    label: 'Size\u00a0(km\u00b2)',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'density',
    label: 'Density',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toFixed(2),
  },
];

interface Data {
  name: string;
  code: string;
  population: number;
  size: number;
  density: number;
}

function createData(
  name: string,
  code: string,
  population: number,
  size: number,
): Data {
  const density = population / size;
  return { name, code, population, size, density };
}

const rows = [
  createData('India', 'IN', 1324171354, 3287263),
  createData('China', 'CN', 1403500365, 9596961),
  createData('Italy', 'IT', 60483973, 301340),
  createData('United States', 'US', 327167434, 9833520),
  createData('Canada', 'CA', 37602103, 9984670),
  createData('Australia', 'AU', 25475400, 7692024),
  createData('Germany', 'DE', 83019200, 357578),
  createData('Ireland', 'IE', 4857000, 70273),
  createData('Mexico', 'MX', 126577691, 1972550),
  createData('Japan', 'JP', 126317000, 377973),
  createData('France', 'FR', 67022000, 640679),
  createData('United Kingdom', 'GB', 67545757, 242495),
  createData('Russia', 'RU', 146793744, 17098246),
  createData('Nigeria', 'NG', 200962417, 923768),
  createData('Brazil', 'BR', 210147125, 8515767),
];

export default function StickyHeadTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell
                          key={column.id}
                          component={column.id === 'name' ? 'th' : 'td'}
                          scope={column.id === 'name' ? 'row' : undefined}
                          align={column.align}
                        >
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
```
:::

## 列をまとめる（Column grouping）

テーブルの見出しの中に複数の行をレンダーすると、列の見出しをまとめられます。

```jsx
<TableHead>
  <TableRow />
  <TableRow />
</TableHead>
```

デモ「ColumnGroupingTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#column-grouping)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-18fwks1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="MuiTableContainer-root css-eswdjl"><table class="MuiTable-root MuiTable-stickyHeader css-sd4cp5" aria-label="sticky table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignCenter MuiTableCell-sizeMedium css-1cyrycp" scope="col" colspan="2">Country</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignCenter MuiTableCell-sizeMedium css-1cyrycp" scope="col" colspan="3">Details</th></tr><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-sizeMedium css-1bpwnh0" scope="col" style="top: 57px; min-width: 170px;">Name</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-sizeMedium css-1bpwnh0" scope="col" style="top: 57px; min-width: 100px;">ISO&nbsp;Code</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignRight MuiTableCell-sizeMedium css-dfj8dp" scope="col" style="top: 57px; min-width: 170px;">Population</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignRight MuiTableCell-sizeMedium css-dfj8dp" scope="col" style="top: 57px; min-width: 170px;">Size&nbsp;(km²)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader MuiTableCell-alignRight MuiTableCell-sizeMedium css-dfj8dp" scope="col" style="top: 57px; min-width: 170px;">Density</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">India</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">IN</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1,324,171,354</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3,287,263</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">402.82</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">China</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">CN</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1,403,500,365</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9,596,961</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">146.24</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Italy</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">IT</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">60,483,973</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">301,340</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">200.72</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">United States</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">US</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">327,167,434</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9,833,520</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">33.27</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Canada</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">CA</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">37,602,103</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9,984,670</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.77</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Australia</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">AU</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">25,475,400</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">7,692,024</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.31</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Germany</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">DE</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">83,019,200</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">357,578</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">232.17</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Ireland</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">IE</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4,857,000</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">70,273</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">69.12</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Mexico</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">MX</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">126,577,691</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1,972,550</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">64.17</td></tr><tr class="MuiTableRow-root MuiTableRow-hover css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Japan</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz">JP</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">126,317,000</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">377,973</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">334.20</td></tr></tbody></table></div><div class="MuiTablePagination-root css-7lf8ws"><div class="MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular MuiTablePagination-toolbar css-132752l"><div class="MuiTablePagination-spacer css-1f63zk"></div><p id="_r_2_" class="MuiTablePagination-selectLabel css-wqp0ve">Rows per page:</p><div class="MuiInputBase-root MuiInputBase-colorPrimary MuiTablePagination-select MuiSelect-root MuiTablePagination-input css-1a0w3g4"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_" id="_r_1_" class="MuiSelect-select MuiTablePagination-select MuiSelect-standard MuiInputBase-input css-1yst1qv">10</div><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium MuiSelect-icon MuiTablePagination-selectIcon css-3w3ejz" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="MuiTablePagination-displayedRows css-wqp0ve">1–10 of 15</p><div class="MuiTablePaginationActions-root MuiTablePagination-actions css-1xdhyk6"><span class="MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeMedium css-1pcxq3l" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-focus:rgba(0, 0, 0, 0.12);--mui-palette-action-activeChannel:0 0 0;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-focus:rgba(255, 255, 255, 0.12);--mui-palette-action-activeChannel:255 255 255;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.MuiInputBase-root:has(> .css-1yst1qv){--_endAdornment:0px}.MuiInputBase-root:has(> .css-1yst1qv){--_caret:24px}.MuiInputBase-root:has(> .css-1yst1qv ~ .MuiInputAdornment-root){--_endAdornment:28px}.css-1pcxq3l{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-18fwks1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%}.css-eswdjl{width:100%;overflow-x:auto;max-height:440px}.css-sd4cp5{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate}.css-sd4cp5 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1cyrycp{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:center;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.css-1bpwnh0{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.css-dfj8dp{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.css-y6j1my{display:table-row-group}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}.css-7lf8ws{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.css-7lf8ws:last-child{padding:0}.css-132752l{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}@media (min-width:600px){.css-132752l{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.css-132752l{min-height:48px}}}@media (min-width:600px){.css-132752l{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.css-132752l{min-height:52px}}@media (min-width:600px){.css-132752l{min-height:52px;padding-right:2px}}.css-132752l .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.css-1f63zk{flex:1 1 100%}.css-wqp0ve{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.css-1a0w3g4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;cursor:text;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.css-1a0w3g4.Mui-disabled{color:var(--mui-palette-text-disabled);cursor:default}.css-1a0w3g4 .MuiTablePagination-select:focus{background-color:var(--mui-palette-action-focus)}.css-1a0w3g4 .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.css-1yst1qv{-moz-appearance:none;-webkit-appearance:none;user-select:none;border-radius:0;cursor:pointer;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;-webkit-tap-highlight-color:transparent;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.css-1yst1qv:focus{border-radius:0}.css-1yst1qv.Mui-disabled{cursor:default}.css-1yst1qv[multiple]{height:auto}.css-1yst1qv:not([multiple]) option,.css-1yst1qv:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.css-1yst1qv~.MuiInputAdornment-root{position:absolute;top:50%;transform:translateY(-50%);right:calc(var(--_caret, 24px) + (var(--_endAdornment, 28px) - 1.5rem)/2)}.css-1yst1qv.css-1yst1qv.css-1yst1qv{padding-right:calc(var(--_caret, 24px) + var(--_endAdornment, 0px));min-width:16px}.css-1yst1qv.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.css-1yst1qv::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder);transition:opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1yst1qv:focus{outline:0}.css-1yst1qv:invalid{box-shadow:none}.css-1yst1qv::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv::-webkit-input-placeholder{opacity:0!important}label[data-shrink=false]+.MuiInputBase-formControl .css-1yst1qv:focus::-webkit-input-placeholder{opacity:var(--mui-opacity-inputPlaceholder)}.css-1yst1qv.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.css-1yst1qv:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.css-3w3ejz{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);pointer-events:none;color:var(--mui-palette-action-active)}.css-3w3ejz.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pcxq3l.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pcxq3l{color-adjust:exact}}.css-1pcxq3l:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-1pcxq3l:hover{background-color:transparent}}.css-1pcxq3l.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-1pcxq3l.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}@keyframes mui-auto-fill{0%{}}@keyframes mui-auto-fill-cancel{0%{}}</style>
```

:::details ColumnGroupingTable.tsx（コード、157行）
```tsx:ColumnGroupingTable.tsx
import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';

interface Column {
  id: 'name' | 'code' | 'population' | 'size' | 'density';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

const columns: Column[] = [
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'code', label: 'ISO\u00a0Code', minWidth: 100 },
  {
    id: 'population',
    label: 'Population',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'size',
    label: 'Size\u00a0(km\u00b2)',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'density',
    label: 'Density',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toFixed(2),
  },
];

interface Data {
  name: string;
  code: string;
  population: number;
  size: number;
  density: number;
}

function createData(
  name: string,
  code: string,
  population: number,
  size: number,
): Data {
  const density = population / size;
  return { name, code, population, size, density };
}

const rows = [
  createData('India', 'IN', 1324171354, 3287263),
  createData('China', 'CN', 1403500365, 9596961),
  createData('Italy', 'IT', 60483973, 301340),
  createData('United States', 'US', 327167434, 9833520),
  createData('Canada', 'CA', 37602103, 9984670),
  createData('Australia', 'AU', 25475400, 7692024),
  createData('Germany', 'DE', 83019200, 357578),
  createData('Ireland', 'IE', 4857000, 70273),
  createData('Mexico', 'MX', 126577691, 1972550),
  createData('Japan', 'JP', 126317000, 377973),
  createData('France', 'FR', 67022000, 640679),
  createData('United Kingdom', 'GB', 67545757, 242495),
  createData('Russia', 'RU', 146793744, 17098246),
  createData('Nigeria', 'NG', 200962417, 923768),
  createData('Brazil', 'BR', 210147125, 8515767),
];

export default function ColumnGroupingTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ width: '100%' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell align="center" colSpan={2}>
                Country
              </TableCell>
              <TableCell align="center" colSpan={3}>
                Details
              </TableCell>
            </TableRow>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ top: 57, minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell
                          key={column.id}
                          component={column.id === 'name' ? 'th' : 'td'}
                          scope={column.id === 'name' ? 'row' : undefined}
                          align={column.align}
                        >
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
```
:::

## 折りたためるテーブル（Collapsible table）

行を広げて、より多くの情報を表示できるテーブルの例です。[`Collapse`](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#collapse-api)コンポーネントを使っています。

デモ「CollapsibleTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#collapsible-table)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-g9gpk9" aria-label="collapsible table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeMedium css-zi75r8" scope="col"></th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeMedium css-zi75r8" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Calories</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-scvp4u"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="expand row" aria-expanded="false" aria-controls="_r_1_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4</td></tr><tr class="MuiTableRow-root css-11zrqgy" id="_r_1_" aria-hidden="true"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="MuiTableRow-root css-scvp4u"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="expand row" aria-expanded="false" aria-controls="_r_3_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">37</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root css-11zrqgy" id="_r_3_" aria-hidden="true"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="MuiTableRow-root css-scvp4u"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="expand row" aria-expanded="false" aria-controls="_r_5_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td></tr><tr class="MuiTableRow-root css-11zrqgy" id="_r_5_" aria-hidden="true"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="MuiTableRow-root css-scvp4u"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="expand row" aria-expanded="false" aria-controls="_r_7_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Cupcake</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">305</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.7</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">67</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root css-11zrqgy" id="_r_7_" aria-hidden="true"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="MuiTableRow-root css-scvp4u"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz"><span class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeSmall css-jf0jb0" aria-label="expand row" aria-expanded="false" aria-controls="_r_9_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-iguwhy" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Gingerbread</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">356</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">49</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">3.9</td></tr><tr class="MuiTableRow-root css-11zrqgy" id="_r_9_" aria-hidden="true"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0, 0, 0, 0.54);--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-activeChannel:0 0 0;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-activeChannel:255 255 255;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.css-jf0jb0{--IconButton-hoverBg:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)));display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0px;border:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:var(--mui-palette-action-active);transition:background-color 150ms cubic-bezier(0.4,0,0.2,1);padding:5px;font-size:1.125rem}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-g9gpk9{display:table;width:100%;border-collapse:collapse;border-spacing:0}.css-g9gpk9 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-zi75r8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500}.css-loca4d{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse}.css-y6j1my{display:table-row-group}.css-scvp4u{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-scvp4u.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-scvp4u.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-scvp4u.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-scvp4u>.MuiTableCell-root{border-bottom:unset}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-jf0jb0.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-jf0jb0{color-adjust:exact}}.css-jf0jb0:hover{background-color:var(--IconButton-hoverBg)}@media (hover: none){.css-jf0jb0:hover{background-color:transparent}}.css-jf0jb0.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.css-jf0jb0.MuiIconButton-loading{color:transparent}.css-iguwhy{user-select:none;width:1em;height:1em;display:inline-block;flex-shrink:0;transition:fill 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;fill:currentColor;font-size:1.5rem}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}</style>
```

:::details CollapsibleTable.tsx（コード、140行）
```tsx:CollapsibleTable.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
  price: number,
) {
  return {
    name,
    calories,
    fat,
    carbs,
    protein,
    price,
    history: [
      {
        date: '2020-01-05',
        customerId: '11091700',
        amount: 3,
      },
      {
        date: '2020-01-02',
        customerId: 'Anonymous',
        amount: 1,
      },
    ],
  };
}

function Row(props: { row: ReturnType<typeof createData> }) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);
  const detailsId = React.useId();

  return (
    <React.Fragment>
      <TableRow sx={{ '& > .MuiTableCell-root': { borderBottom: 'unset' } }}>
        <TableCell>
          <IconButton
            aria-label={open ? 'collapse row' : 'expand row'}
            aria-expanded={open}
            aria-controls={detailsId}
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {row.name}
        </TableCell>
        <TableCell align="right">{row.calories}</TableCell>
        <TableCell align="right">{row.fat}</TableCell>
        <TableCell align="right">{row.carbs}</TableCell>
        <TableCell align="right">{row.protein}</TableCell>
      </TableRow>
      <TableRow id={detailsId} aria-hidden={!open ? true : undefined}>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                History
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell align="right">Total price ($)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.history.map((historyRow) => (
                    <TableRow key={historyRow.date}>
                      <TableCell component="th" scope="row">
                        {historyRow.date}
                      </TableCell>
                      <TableCell>{historyRow.customerId}</TableCell>
                      <TableCell align="right">{historyRow.amount}</TableCell>
                      <TableCell align="right">
                        {Math.round(historyRow.amount * row.price * 100) / 100}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}
const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0, 3.99),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3, 4.99),
  createData('Eclair', 262, 16.0, 24, 6.0, 3.79),
  createData('Cupcake', 305, 3.7, 67, 4.3, 2.5),
  createData('Gingerbread', 356, 16.0, 49, 3.9, 1.5),
];
export default function CollapsibleTable() {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <Row key={row.name} row={row} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## セルを結合したテーブル（Spanning table）

行と列をまたぐセルを持つ簡単な例です。

デモ「SpanningTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#spanning-table)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-e5rfms" aria-label="spanning table"><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignCenter MuiTableCell-sizeMedium css-1oge0eo" scope="col" colspan="3">Details</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Price</th></tr><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeMedium css-zi75r8" scope="col">Desc</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Qty.</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Unit</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Sum</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Paperclips (Box)</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">100</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">1.15</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">115.00</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Paper (Case)</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">10</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">45.99</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">459.90</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Waste Basket</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">2</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">17.99</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">35.98</td></tr><tr class="MuiTableRow-root css-11zrqgy"><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" rowspan="3"></td><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row" colspan="2">Subtotal</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">610.88</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Tax</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">7 %</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">42.76</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row" colspan="2">Total</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">653.64</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-e5rfms{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:700px}.css-e5rfms caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-1oge0eo{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:center}.css-loca4d{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse}.css-zi75r8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500}.css-y6j1my{display:table-row-group}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}</style>
```

:::details SpanningTable.tsx（コード、98行）
```tsx:SpanningTable.tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const TAX_RATE = 0.07;

function ccyFormat(num: number) {
  return `${num.toFixed(2)}`;
}

function priceRow(qty: number, unit: number) {
  return qty * unit;
}

function createRow(desc: string, qty: number, unit: number) {
  const price = priceRow(qty, unit);
  return { desc, qty, unit, price };
}

interface Row {
  desc: string;
  qty: number;
  unit: number;
  price: number;
}

function subtotal(items: readonly Row[]) {
  return items.map(({ price }) => price).reduce((sum, i) => sum + i, 0);
}

const rows = [
  createRow('Paperclips (Box)', 100, 1.15),
  createRow('Paper (Case)', 10, 45.99),
  createRow('Waste Basket', 2, 17.99),
];

const invoiceSubtotal = subtotal(rows);
const invoiceTaxes = TAX_RATE * invoiceSubtotal;
const invoiceTotal = invoiceTaxes + invoiceSubtotal;

export default function SpanningTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="spanning table">
        <TableHead>
          <TableRow>
            <TableCell align="center" colSpan={3}>
              Details
            </TableCell>
            <TableCell align="right">Price</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Desc</TableCell>
            <TableCell align="right">Qty.</TableCell>
            <TableCell align="right">Unit</TableCell>
            <TableCell align="right">Sum</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.desc}>
              <TableCell component="th" scope="row">
                {row.desc}
              </TableCell>
              <TableCell align="right">{row.qty}</TableCell>
              <TableCell align="right">{row.unit}</TableCell>
              <TableCell align="right">{ccyFormat(row.price)}</TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell rowSpan={3} />
            <TableCell component="th" scope="row" colSpan={2}>
              Subtotal
            </TableCell>
            <TableCell align="right">{ccyFormat(invoiceSubtotal)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell component="th" scope="row">
              Tax
            </TableCell>
            <TableCell align="right">{`${(TAX_RATE * 100).toFixed(0)} %`}</TableCell>
            <TableCell align="right">{ccyFormat(invoiceTaxes)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell component="th" scope="row" colSpan={2}>
              Total
            </TableCell>
            <TableCell align="right">{ccyFormat(invoiceTotal)}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## 仮想化したテーブル（Virtualized table）

次の例では、[react-virtuoso](https://github.com/petyosi/react-virtuoso)を`Table`コンポーネントと組み合わせる方法を示します。200行をレンダーしていて、それ以上の行も楽に扱えます。仮想化は性能の問題の解決に役立ちます。

デモ「ReactVirtualizedTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#virtualized-table)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 css-6qcj18" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); height: 400px; width: 100%;"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" data-testid="virtuoso-scroller" data-virtuoso-scroller="true" tabindex="0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1); height: 100%; outline: none; overflow-y: auto; position: relative;"><div data-viewport-type="element" style="height: 100%; position: absolute; top: 0px; width: 100%;"><table class="MuiTable-root css-1vez2v9" style="border-spacing: 0px; overflow-anchor: none;"><thead class="MuiTableHead-root css-s4zxv0" style="position: sticky; top: 0px; z-index: 2;"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignLeft MuiTableCell-sizeMedium css-cjqk6e" scope="col" style="width: 100px;">First Name</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignLeft MuiTableCell-sizeMedium css-cjqk6e" scope="col" style="width: 100px;">Last Name</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-3r8mb" scope="col" style="width: 50px;">Age</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignLeft MuiTableCell-sizeMedium css-cjqk6e" scope="col" style="width: 110px;">State</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignLeft MuiTableCell-sizeMedium css-cjqk6e" scope="col" style="width: 130px;">Phone Number</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my" data-testid="virtuoso-item-list"><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="0" data-item-index="0" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">Seth</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Lucas</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">26</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Colorado</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(775) 614-2403</td></tr><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="1" data-item-index="1" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">Todd</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Kondo</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">34</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Oklahoma</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(617) 700-9729</td></tr><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="2" data-item-index="2" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">Ophelia</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Becucci</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">18</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Alabama</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(381) 636-5722</td></tr><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="3" data-item-index="3" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">David</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Colzi</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">43</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Hawaii</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(631) 229-4297</td></tr><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="4" data-item-index="4" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">Brian</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Browne</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">47</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Texas</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(335) 954-1418</td></tr><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="5" data-item-index="5" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">Alberta</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Patrick</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">39</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Maine</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(209) 995-8275</td></tr><tr class="MuiTableRow-root css-11zrqgy" item="[object Object]" data-index="6" data-item-index="6" data-known-size="53" style="overflow-anchor: none;"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv" scope="row">Michael</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Herrera</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">29</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">Tennessee</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignLeft MuiTableCell-sizeMedium css-1tj4fzv">(724) 716-5456</td></tr><tr><td style="border: 0px; height: 10229px; padding: 0px;"></td></tr></tbody></table></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-6qcj18{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-1vez2v9{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate;table-layout:fixed}.css-1vez2v9 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-cjqk6e{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:left;background-color:var(--mui-palette-background-paper)}.css-3r8mb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse;background-color:var(--mui-palette-background-paper)}.css-y6j1my{display:table-row-group}.css-1tj4fzv{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:left}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}</style>
```

```tsx
<Paper style={{ height: 400, width: '100%' }}>
  <TableVirtuoso
    data={rows}
    components={VirtuosoTableComponents}
    fixedHeaderContent={fixedHeaderContent}
    itemContent={rowContent}
  />
</Paper>
```

:::details ReactVirtualizedTable.tsx（コードの全体、135行）
```tsx:ReactVirtualizedTable.tsx
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import type { TableComponents } from 'react-virtuoso';
import { TableVirtuoso } from 'react-virtuoso';
import Chance from 'chance';

interface Data {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  phone: string;
  state: string;
}

interface ColumnData {
  dataKey: keyof Data;
  label: string;
  numeric?: boolean;
  width?: number;
}

const chance = new Chance(42);

function createData(id: number): Data {
  return {
    id,
    firstName: chance.first(),
    lastName: chance.last(),
    age: chance.age(),
    phone: chance.phone(),
    state: chance.state({ full: true }),
  };
}

const columns: ColumnData[] = [
  {
    width: 100,
    label: 'First Name',
    dataKey: 'firstName',
  },
  {
    width: 100,
    label: 'Last Name',
    dataKey: 'lastName',
  },
  {
    width: 50,
    label: 'Age',
    dataKey: 'age',
    numeric: true,
  },
  {
    width: 110,
    label: 'State',
    dataKey: 'state',
  },
  {
    width: 130,
    label: 'Phone Number',
    dataKey: 'phone',
  },
];

const rows: Data[] = Array.from({ length: 200 }, (_, index) => createData(index));

const VirtuosoTableComponents: TableComponents<Data> = {
  Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
    <TableContainer component={Paper} {...props} ref={ref} />
  )),
  Table: (props) => (
    <Table {...props} sx={{ borderCollapse: 'separate', tableLayout: 'fixed' }} />
  ),
  TableHead: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
    <TableHead {...props} ref={ref} />
  )),
  TableRow,
  TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
    <TableBody {...props} ref={ref} />
  )),
};

function fixedHeaderContent() {
  return (
    <TableRow>
      {columns.map((column) => (
        <TableCell
          key={column.dataKey}
          variant="head"
          align={column.numeric || false ? 'right' : 'left'}
          style={{ width: column.width }}
          sx={{ backgroundColor: 'background.paper' }}
        >
          {column.label}
        </TableCell>
      ))}
    </TableRow>
  );
}

function rowContent(_index: number, row: Data) {
  return (
    <React.Fragment>
      {columns.map((column) => (
        <TableCell
          key={column.dataKey}
          component={column.dataKey === 'firstName' ? 'th' : 'td'}
          scope={column.dataKey === 'firstName' ? 'row' : undefined}
          align={column.numeric || false ? 'right' : 'left'}
        >
          {row[column.dataKey]}
        </TableCell>
      ))}
    </React.Fragment>
  );
}

export default function ReactVirtualizedTable() {
  return (
    <Paper style={{ height: 400, width: '100%' }}>
      <TableVirtuoso
        data={rows}
        components={VirtuosoTableComponents}
        fixedHeaderContent={fixedHeaderContent}
        itemContent={rowContent}
      />
    </Paper>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAIのチュートリアル：<https://www.w3.org/WAI/tutorials/tables/>）

### 行と列の見出し（Row and column headers）

見出しのセルは、各行や各列のデータが何かを示します。スクリーンリーダーは、この対応を使い、利用者がテーブルの中を移動するときに文脈を伝えます。

`TableCell`は、`TableHead`の中に置くと自動で`<th>`としてレンダーされますが、`TableBody`の中では`<td>`としてレンダーされます。本体のセルが、その行を特定するラベルを持つ場合は、`component="th"`と`scope="row"`で行見出しとしてレンダーします。

```jsx
<TableRow>
  <TableCell component="th" scope="row">
    {row.name}
  </TableCell>
  <TableCell>{row.calories}</TableCell>
</TableRow>
```

行見出しには、適当な番号ではなく、人の名前や製品の名前のような意味のある値を選んでください。複数のセルを行見出しにすることもできます。たとえば、テーブルに名の列と姓の列の両方がある場合です。

Data Gridは、ネイティブのテーブルの要素ではなく、ARIAのロールを使います。行見出しの列の示し方は、[Data Gridの行見出しのガイド](https://mui.com/x/react-data-grid/accessibility/#row-headers)を参照してください。

### キャプション（Caption）

キャプションは、テーブルの見出しのように働きます。ほとんどのスクリーンリーダーは、キャプションの内容を読み上げます。キャプションは、利用者がテーブルを見つけ、何についてのテーブルかを理解し、読むかどうかを決めるのに役立ちます。

デモ「AccessibleTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#caption)）

```html-embed
<div class="mui-demo"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiTableContainer-root css-4p0ayi" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="MuiTable-root css-13lh0kr" aria-label="caption table"><caption>A basic table example with a caption</caption><thead class="MuiTableHead-root css-s4zxv0"><tr class="MuiTableRow-root MuiTableRow-head css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-sizeMedium css-zi75r8" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Calories</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-root MuiTableCell-head MuiTableCell-alignRight MuiTableCell-sizeMedium css-loca4d" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="MuiTableBody-root css-y6j1my"><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">159</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">237</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">9</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">37</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">4.3</td></tr><tr class="MuiTableRow-root css-11zrqgy"><th class="MuiTableCell-root MuiTableCell-body MuiTableCell-sizeMedium css-1543rmz" scope="row">Eclair</th><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">262</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">16</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">24</td><td class="MuiTableCell-root MuiTableCell-body MuiTableCell-alignRight MuiTableCell-sizeMedium css-1xxpabb">6</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0, 0, 0, 0.04);--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-selectedOpacity:0.08;--mui-palette-TableCell-border:rgba(224, 224, 224, 1);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255, 255, 255, 0.08);--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-selectedOpacity:0.16;--mui-palette-TableCell-border:rgba(81, 81, 81, 1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051), rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-4p0ayi{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.css-13lh0kr{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:650px}.css-13lh0kr caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.css-s4zxv0{display:table-header-group}.css-11zrqgy{color:inherit;display:table-row;vertical-align:middle;outline:0}.css-11zrqgy.MuiTableRow-hover:hover{background-color:var(--mui-palette-action-hover)}.css-11zrqgy.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.css-11zrqgy.Mui-selected:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity)))}.css-zi75r8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500}.css-loca4d{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);line-height:1.5rem;font-weight:500;text-align:right;flex-direction:row-reverse}.css-y6j1my{display:table-row-group}.css-1543rmz{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.css-1xxpabb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);text-align:right;flex-direction:row-reverse}</style>
```

:::details AccessibleTable.tsx（コード、55行）
```tsx:AccessibleTable.tsx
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
];

export default function AccessibleTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="caption table">
        <caption>A basic table example with a caption</caption>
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
            <TableRow key={row.name}>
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

# APIリファレンス

## Table API

ReactのTableコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import Table from '@mui/material/Table';
// or
import { Table } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 表の内容です。ふつうはTableHeadとTableBodyです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| padding | 'checkbox'\| 'none'\| 'normal' | 'normal' | TableCellがTableのpaddingを引き継げるようにします。 |
| size | 'medium'\| 'small'\| string | 'medium' | TableCellがTableのsizeを引き継げるようにします。 |
| stickyHeader | bool | false | ヘッダーを貼り付けた状態（sticky）にします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTable`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTable-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTable-stickyHeader | stickyHeader | stickyHeader={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Table/Table.js)を見ることを検討してください。

## TableBody API

ReactのTableBodyコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableBody from '@mui/material/TableBody';
// or
import { TableBody } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。通常はTableRowです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableBody`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableBody-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableBody/TableBody.js)を見ることを検討してください。

## TableCell API

ReactのTableCellコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableCell from '@mui/material/TableCell';
// or
import { TableCell } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

このコンポーネントは、親のcontextがヘッダーの場合は`<th>`要素を、それ以外の場合は`<td>`要素を描画します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| align | 'center'\| 'inherit'\| 'justify'\| 'left'\| 'right' | 'inherit' | 表のセルの内容のtext-alignを設定します。金額や一般に数値の欄は「右寄せにするべきです」。そうすると、小数点の位置を気にせずに頭の中で手早く足し合わせられます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| padding | 'checkbox'\| 'none'\| 'normal' | \- | セルに当てるpaddingを設定します。このpropの既定値は、親のTableコンポーネントから引き継いだ値（'default'）です。 |
| scope | string | \- | scope属性を設定します。 |
| size | 'medium'\| 'small'\| string | \- | セルの大きさを指定します。このpropの既定値は、親のTableコンポーネントから引き継いだ値（'medium'）です。 |
| sortDirection | 'asc'\| 'desc'\| false | \- | aria-sortの方向を設定します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'body'\| 'footer'\| 'head'\| string | \- | セルの種類を指定します。このpropの既定値は、親のTableHead、TableBody、TableFooterのコンポーネントから引き継いだ値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableCell`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableCell-alignCenter | alignCenter | align="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-alignJustify | alignJustify | align="justify"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-alignLeft | alignLeft | align="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-alignRight | alignRight | align="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-body | body | variant="body"またはcontext.table.bodyの場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-footer | footer | variant="footer"またはcontext.table.footerの場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-head | head | variant="head"またはcontext.table.headの場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-paddingCheckbox | paddingCheckbox | padding="checkbox"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-paddingNone | paddingNone | padding="none"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTableCell-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableCell-stickyHeader | stickyHeader | context.table.stickyHeader={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableCell/TableCell.js)を見ることを検討してください。

## TableContainer API

ReactのTableContainerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableContainer from '@mui/material/TableContainer';
// or
import { TableContainer } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの内容です。ふつうはTableです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableContainer`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableContainer-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableContainer/TableContainer.js)を見ることを検討してください。

## TableFooter API

ReactのTableFooterコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableFooter from '@mui/material/TableFooter';
// or
import { TableFooter } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。通常はTableRowです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableFooter`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableFooter-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableFooter/TableFooter.js)を見ることを検討してください。

## TableHead API

ReactのTableHeadコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableHead from '@mui/material/TableHead';
// or
import { TableHead } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。通常はTableRowです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-5)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableHead`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTableHead-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableHead/TableHead.js)を見ることを検討してください。

## TablePagination API

ReactのTablePaginationコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-navigation#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%EF%BC%88pagination%EF%BC%89)
- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TablePagination from '@mui/material/TablePagination';
// or
import { TablePagination } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`TableFooter`の中にページ送りのために置く、`TableCell`を元にしたコンポーネントです。

### Props
[TableCell](#tablecell-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | integer | \- | 行の総数です。項目の数が分からないサーバーサイドのページネーションを有効にするには、-1を渡します。 |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | integer | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | integer | \- | 1ページの行数です。-1にすると、すべての行を表示します。 |
| ActionsComponent | elementType | TablePaginationActions | アクションの表示に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| getItemAriaLabel | func\| function defaultGetAriaLabel(type) { return \`Go to ${type} page\`; }\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string) => stringtype The link or button type to format ('first' \| 'last' | 'next' | 'previous'). |
| labelDisplayedRows | func | function defaultLabelDisplayedRows({ from, to, count }) { return \`${formatNumber(from)}–${formatNumber(to)} of ${count !== -1 ? formatNumber(count) : \`more than ${formatNumber(to)}\`}\`; } | 表示している行のラベルをカスタマイズします。{ from, to, count, page }のオブジェクトを引数に呼ばれます。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| labelRowsPerPage | node | 'Rows per page:' | 1ページの行数のラベルをカスタマイズします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| onRowsPerPageChange | func | \- | 1ページの行数が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。 |
| rowsPerPageOptions | Array<number\| { label: string, value: number }> | \[10, 25, 50, 100\] | 1ページの行数を選ぶセレクトの選択肢をカスタマイズします。選択肢が2つより少ない場合、セレクトは表示されません。すべての行を表示する選択肢には、値に-1を使い、独自のラベルを付けます。 |
| showFirstButton | bool | false | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton | bool | false | trueの場合、最後のページへのボタンを表示します。 |
| slotProps | { actions?: { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object }, displayedRows?: func\| object, menuItem?: func\| object, root?: func\| object, select?: object, selectLabel?: func\| object, spacer?: func\| object, toolbar?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { actions?: { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType }, displayedRows?: elementType, menuItem?: elementType, root?: elementType, select?: elementType, selectLabel?: elementType, spacer?: elementType, toolbar?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TablePaginationでも[TableCell](#tablecell-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTablePagination`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTablePagination-root | TableCell | rootスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/table-cell/#props)を参照してください。 |
| toolbar | .MuiTablePagination-toolbar | Toolbar | toolbarスロットを描画するコンポーネントです。このコンポーネントに求められる条件は[このガイド](https://mui.com/material-ui/api/toolbar/#props)を参照してください。 |
| spacer | .MuiTablePagination-spacer | 'div' | spacerスロットを描画するタグです。 |
| selectLabel | .MuiTablePagination-selectLabel | 'p' | selectLabelスロットを描画するタグです。 |
| select | .MuiTablePagination-select | Select | selectスロットをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/api/select/#props)、このコンポーネントの要件を確かめてください。 |
| menuItem | .MuiTablePagination-menuItem | MenuItem | selectスロットをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/api/menu-item/#props)、このコンポーネントの要件を確かめてください。 |
| displayedRows | .MuiTablePagination-displayedRows | 'p' | displayedRowsスロットを描画するタグです。 |
| actions | .MuiTablePagination-actions |  | actionsスロットに渡すスロットです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePagination-input | input | Selectコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiTablePagination-selectIcon | selectIcon | Selectコンポーネントのiconのクラスに適用されるスタイルです。 |
| .MuiTablePagination-selectRoot | selectRoot | Selectコンポーネントのルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePagination/TablePagination.js)を見ることを検討してください。

## TablePaginationActions API

ReactのTablePaginationActionsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Pagination](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-navigation#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%EF%BC%88pagination%EF%BC%89)

### インポート（Import）
```jsx
import TablePaginationActions from '@mui/material/TablePaginationActions';
// or
import { TablePaginationActions } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| count\* | number | \- | 行の総数です。\-1は総数が分からないこと（サーバーサイドのページネーション）を表します。このとき、次のページへのボタンは有効のままで、最後のページへのボタンは無効になります。 |
| getItemAriaLabel\* | func\| \-\| Accepts a function which returns a string value that provides a user-friendly name for the current page. This is important for screen reader users.For localization purposes, you can use the provided [translations](https://mui.com/material-ui/guides/localization/).Signature:function(type: string) => stringtype The link or button type to format ('first' \| 'last' | 'next' | 'previous'). |
| onPageChange\* | func | \- | ページが変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void。event：コールバックのイベントの発生元です。page：選ばれたページです。 |
| page\* | number | \- | 現在のページの、0から数えるインデックスです。 |
| rowsPerPage\* | number | \- | 1ページの行数です。\-1は、すべての行を1ページに表示することを表します。 |
| showFirstButton\* | bool | \- | trueの場合、最初のページへのボタンを表示します。 |
| showLastButton\* | bool | \- | trueの場合、最後のページへのボタンを表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-7)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| slotProps | { firstButton?: object, firstButtonIcon?: object, lastButton?: object, lastButtonIcon?: object, nextButton?: object, nextButtonIcon?: object, previousButton?: object, previousButtonIcon?: object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { firstButton?: elementType, firstButtonIcon?: elementType, lastButton?: elementType, lastButtonIcon?: elementType, nextButton?: elementType, nextButtonIcon?: elementType, previousButton?: elementType, previousButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTablePaginationActions`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| firstButton |  | IconButton | 最初のページへのボタンを描画するコンポーネントです。 |
| lastButton |  | IconButton | 最後のページへのボタンを描画するコンポーネントです。 |
| nextButton |  | IconButton | 次へのボタンを描画するコンポーネントです。 |
| previousButton |  | IconButton | 前へのボタンを描画するコンポーネントです。 |
| firstButtonIcon |  | FirstPageIcon | 最初のページへのボタンのアイコンを描画するコンポーネントです。 |
| lastButtonIcon |  | LastPageIcon | 最後のページへのボタンのアイコンを描画するコンポーネントです。 |
| nextButtonIcon |  | KeyboardArrowRight | 次へのボタンのアイコンを描画するコンポーネントです。 |
| previousButtonIcon |  | KeyboardArrowLeft | 前へのボタンのアイコンを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTablePaginationActions-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TablePaginationActions/TablePaginationActions.js)を見ることを検討してください。

## TableRow API

ReactのTableRowコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableRow from '@mui/material/TableRow';
// or
import { TableRow } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

親のmaterialの表の要素（head、bodyなど）に応じて、行の高さを自動で動的に設定します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | TableCellのような、<tr>の子要素として正しいものにしてください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-8)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| hover | bool | false | trueの場合、ホバーしたときに表の行に陰影を付けます。 |
| selected | bool | false | trueの場合、表の行に選ばれた状態の陰影を付けます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTableRow`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableRow-footer | footer | テーブルがvariant="footer"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableRow-head | head | テーブルがvariant="head"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableRow-hover | hover | hover={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableRow-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableRow/TableRow.js)を見ることを検討してください。

## TableSortLabel API

ReactのTableSortLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Table](#%E3%83%86%E3%83%BC%E3%83%96%E3%83%AB%EF%BC%88table%EF%BC%89)

### インポート（Import）
```jsx
import TableSortLabel from '@mui/material/TableSortLabel';
// or
import { TableSortLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

列の並べ替えのために`TableCell`の中に置く、ボタンを元にしたラベルです。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| active | bool | false | trueの場合、ラベルにアクティブのスタイルを当てます（並べ替えている列ではtrueにします）。 |
| children | node | \- | ラベルの内容です。矢印は自動で後ろに付きます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-9)を参照してください。 |
| direction | 'asc'\| 'desc' | 'asc' | 現在の並べ替えの向きです。 |
| hideSortIcon | bool | false | activeがfalseのときに並べ替えのアイコンを隠します。 |
| IconComponent | elementType | ArrowDownwardIcon | 使う並べ替えのアイコンです。 |
| slotProps | { icon?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { icon?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TableSortLabelでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTableSortLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTableSortLabel-root | span | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiTableSortLabel-icon | ArrowDownwardIcon | iconスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | active={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTableSortLabel-directionAsc | directionAsc | direction="asc"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTableSortLabel-directionDesc | directionDesc | direction="desc"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TableSortLabel/TableSortLabel.js)を見ることを検討してください。
