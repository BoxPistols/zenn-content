---
title: "テーマのキー：palette.commonとpalette.grey（1/3）"
---

`palette.common`は黒と白、`palette.grey`は灰色の14段の色です。どちらもライトとダークで値が変わらない、色の材料です。部品は、ライトとダークで別の段を選んで使います。この章では、この2つの下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.common.black` | `#000` | ライトと同じ | `--mui-palette-common-black` |
| `palette.common.white` | `#fff` | ライトと同じ | `--mui-palette-common-white` |
| `palette.common.background` | `#fff` | `#000` | `--mui-palette-common-background` |
| `palette.common.onBackground` | `#000` | `#fff` | `--mui-palette-common-onBackground` |
| `palette.common.backgroundChannel` | `255 255 255` | `0 0 0` | `--mui-palette-common-backgroundChannel` |
| `palette.common.onBackgroundChannel` | `0 0 0` | `255 255 255` | `--mui-palette-common-onBackgroundChannel` |
| `palette.grey.50` | `#fafafa` | ライトと同じ | `--mui-palette-grey-50` |
| `palette.grey.100` | `#f5f5f5` | ライトと同じ | `--mui-palette-grey-100` |
| `palette.grey.200` | `#eeeeee` | ライトと同じ | `--mui-palette-grey-200` |
| `palette.grey.300` | `#e0e0e0` | ライトと同じ | `--mui-palette-grey-300` |
| `palette.grey.400` | `#bdbdbd` | ライトと同じ | `--mui-palette-grey-400` |
| `palette.grey.500` | `#9e9e9e` | ライトと同じ | `--mui-palette-grey-500` |
| `palette.grey.600` | `#757575` | ライトと同じ | `--mui-palette-grey-600` |
| `palette.grey.700` | `#616161` | ライトと同じ | `--mui-palette-grey-700` |
| `palette.grey.800` | `#424242` | ライトと同じ | `--mui-palette-grey-800` |
| `palette.grey.900` | `#212121` | ライトと同じ | `--mui-palette-grey-900` |
| `palette.grey.A100` | `#f5f5f5` | ライトと同じ | `--mui-palette-grey-A100` |
| `palette.grey.A200` | `#eeeeee` | ライトと同じ | `--mui-palette-grey-A200` |
| `palette.grey.A400` | `#bdbdbd` | ライトと同じ | `--mui-palette-grey-A400` |
| `palette.grey.A700` | `#616161` | ライトと同じ | `--mui-palette-grey-A700` |

`palette.common`の`background`、`onBackground`、`backgroundChannel`、`onBackgroundChannel`の4つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。この4つはライトとダークで値が変わります（表のダークの欄は、ライトの値を写したものです。ダークの値は、それぞれの見出しの下に書きます）。

## `palette.common.black`

黒です。既定値は、ライトとダークのどちらも`#000`です（`@mui/material/colors`の`common.black`）。

v9.6.0の部品では、ライトのときに次のところに使われます。

- Switchの線（`track`）。この色を`0.38`の濃さにして描きます
- `color="default"`のChipの中のAvatarの文字

## `palette.common.white`

白です。既定値は、ライトとダークのどちらも`#fff`です。

v9.6.0の部品では、次のところに使われます。

- Tooltipの文字
- Sliderの値のラベル（`valueLabelDisplay`）の文字
- ImageListItemBarの文字
- 印刷するときの、CssBaselineの`body`の地
- ライトのときの、選択していないSwitchのつまみ
- ダークのときの、Switchの線と、`color="default"`のChipの中のAvatarの文字

## `palette.common.background`

CSSテーマ変数を有効にしたときに作られる、配色ごとの地の色です。既定値は、ライトが`#fff`、ダークが`#000`です。v9.6.0の部品のソースには、このキーを直接参照するところはありません。

## `palette.common.onBackground`

`common.background`の上に置く色です。既定値は、ライトが`#000`、ダークが`#fff`です。

CSSテーマ変数を使うとき、配色によって黒と白を切り替える線は、この色から作ります。

- OutlinedInputの枠と、`variant="outlined"`のPaginationの枠。この色を`0.23`の濃さにした色です
- `variant="text"`のButtonGroupの区切りの線。この色を`0.23`の濃さにした色です
- InputとFilledInputの下線。この色を、ライトでは`0.42`、ダークでは`0.7`の濃さにした色です
- Switchの線

CSSテーマ変数を使わないときは、同じところに、`palette.mode`で選んだ`common.black`か`common.white`、または部品に書かれた`rgba(0, 0, 0, 0.23)`のような値が使われます。

## `palette.common.backgroundChannel`

`common.background`の赤・緑・青の値です。既定値は、ライトが`255 255 255`、ダークが`0 0 0`です。

## `palette.common.onBackgroundChannel`

`common.onBackground`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。上の`onBackground`の線は、どれも`theme.alpha()`で濃さを掛けて作るので、このキーを通して`rgba(var(--mui-palette-common-onBackgroundChannel, 0 0 0) / 0.23)`のような値になります。

## `palette.grey`の14段

`palette.grey`は`@mui/material/colors`の`grey`と同じ値で、`50`から`900`までの10段と、`A100`、`A200`、`A400`、`A700`の4段があります。`A`の付いた4段は、同じ値の段がほかにあります（`A100`は`100`、`A200`は`200`、`A400`は`400`、`A700`は`700`と同じ）。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.grey.50</code><div class="cell l"><span class="chip" style="background:#fafafa"></span><span class="val">#fafafa</span></div><div class="cell d"><span class="chip" style="background:#fafafa"></span><span class="val">#fafafa</span></div></div><div class="row"><code class="name">palette.grey.100</code><div class="cell l"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div><div class="cell d"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div></div><div class="row"><code class="name">palette.grey.200</code><div class="cell l"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div><div class="cell d"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div></div><div class="row"><code class="name">palette.grey.300</code><div class="cell l"><span class="chip" style="background:#e0e0e0"></span><span class="val">#e0e0e0</span></div><div class="cell d"><span class="chip" style="background:#e0e0e0"></span><span class="val">#e0e0e0</span></div></div><div class="row"><code class="name">palette.grey.400</code><div class="cell l"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div><div class="cell d"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div></div><div class="row"><code class="name">palette.grey.500</code><div class="cell l"><span class="chip" style="background:#9e9e9e"></span><span class="val">#9e9e9e</span></div><div class="cell d"><span class="chip" style="background:#9e9e9e"></span><span class="val">#9e9e9e</span></div></div><div class="row"><code class="name">palette.grey.600</code><div class="cell l"><span class="chip" style="background:#757575"></span><span class="val">#757575</span></div><div class="cell d"><span class="chip" style="background:#757575"></span><span class="val">#757575</span></div></div><div class="row"><code class="name">palette.grey.700</code><div class="cell l"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div><div class="cell d"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div></div><div class="row"><code class="name">palette.grey.800</code><div class="cell l"><span class="chip" style="background:#424242"></span><span class="val">#424242</span></div><div class="cell d"><span class="chip" style="background:#424242"></span><span class="val">#424242</span></div></div><div class="row"><code class="name">palette.grey.900</code><div class="cell l"><span class="chip" style="background:#212121"></span><span class="val">#212121</span></div><div class="cell d"><span class="chip" style="background:#212121"></span><span class="val">#212121</span></div></div><div class="row"><code class="name">palette.grey.A100</code><div class="cell l"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div><div class="cell d"><span class="chip" style="background:#f5f5f5"></span><span class="val">#f5f5f5</span></div></div><div class="row"><code class="name">palette.grey.A200</code><div class="cell l"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div><div class="cell d"><span class="chip" style="background:#eeeeee"></span><span class="val">#eeeeee</span></div></div><div class="row"><code class="name">palette.grey.A400</code><div class="cell l"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div><div class="cell d"><span class="chip" style="background:#bdbdbd"></span><span class="val">#bdbdbd</span></div></div><div class="row"><code class="name">palette.grey.A700</code><div class="cell l"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div><div class="cell d"><span class="chip" style="background:#616161"></span><span class="val">#616161</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

`sx`では、`bgcolor: 'grey.100'`や`color: 'grey.700'`のように書けます。

## どの段がどこに出るか

部品は、灰色を使うところで、ライトとダークで別の段を選びます。次の表は、v9.6.0の部品のソースで確かめた使われ方です。CSSテーマ変数を使うときは、同じ段が`palette.AppBar.defaultBg`のような部品ごとのキーに入ります。

| 部品のところ | ライト | ダーク |
| --- | --- | --- |
| `color="default"`のAppBarの地 | `grey.100` | `grey.900` |
| `color="default"`のAvatarの地（画像も文字も無いとき） | `grey.400` | `grey.600` |
| `variant="contained"`で`color="inherit"`のButtonの地 | `grey.300` | `grey.800` |
| 同じButtonにポインターを乗せたときの地 | `grey.A100` | `grey.700` |
| `color="default"`のFabの地 | `grey.300` | `grey.300` |
| 同じFabにポインターを乗せたときの地 | `grey.A100` | `grey.A100` |
| `variant="contained"`のButtonGroupの区切りの線 | `grey.400` | `grey.400` |
| `variant="outlined"`のChipの枠 | `grey.400` | `grey.700` |
| `icon`を付けたChipのアイコン（アイコンの色を指定しないとき） | `grey.700` | `grey.300` |
| Breadcrumbsの省略の印（`maxItems`で畳んだところ）の地と文字 | `grey.100`と`grey.700` | `grey.700`と`grey.100` |
| 同じ印にポインターを乗せたときとフォーカスしたときの地 | `grey.200` | `grey.600` |
| StepConnectorの線とStepContentの左の線 | `grey.400` | `grey.600` |
| 選択していないSwitchのつまみ | `common.white` | `grey.300` |
| `disabled`のSwitchのつまみ | `grey.100` | `grey.600` |
| `disabled`のSlider | `grey.400` | `grey.400` |
| Sliderの値のラベルの地 | `grey.600` | `grey.600` |
| Tooltipの地（`0.92`の濃さ）と矢印（`0.9`の濃さ） | `grey.700` | `grey.700` |

`grey.50`、`grey.500`、`grey.A200`、`grey.A400`、`grey.A700`の5段は、v9.6.0の部品のソースでは使われていません。
