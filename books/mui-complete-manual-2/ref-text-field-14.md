---
title: "部品：Text Field・Textarea Autosize（14/14）Props"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので14章に分けています（これは14章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [TextField API](https://mui.com/material-ui/api/text-field/)
- [TextareaAutosize API](https://mui.com/material-ui/api/textarea-autosize/)
:::

### Props
[FormControl](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#formcontrol-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | false | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#textfield-api)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| error | bool | false | trueの場合、ラベルをエラーの状態で表示します。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| helperText | node | \- | ヘルパーテキストの内容です。 |
| id | string | \- | input要素のidです。このpropを使うと、labelとhelperTextがスクリーンリーダーで読み上げられるようになります。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| label | node | \- | ラベルの内容です。 |
| margin | 'dense'\| 'none'\| 'normal' | 'none' | denseまたはnormalの場合、このコンポーネントと中に含まれるコンポーネントの縦のスペーシングを調整します。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、input要素ではなくtextarea要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（string）で取り出せます。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| required | bool | false | trueの場合、ラベルを必須として表示し、input要素も必須にします。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| select | bool | false | Input要素をinputの引数としてSelectに渡しながら、[Select](https://mui.com/material-ui/api/select/)要素をレンダーします。このオプションを指定する場合は、セレクトの選択肢を子要素として渡す必要があります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { formHelperText?: func\| object, htmlInput?: func\| object, input?: func\| object, inputLabel?: func\| object, select?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { formHelperText?: elementType, htmlInput?: elementType, input?: elementType, inputLabel?: elementType, root?: elementType, select?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | \- | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

このコンポーネントはrefを保持できません。

#### 継承（Inheritance）
上には明記していませんが、TextFieldでも[FormControl](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-13#formcontrol-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiTextField`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTextField-root | FormControl | ルートをレンダーするコンポーネントです。 |
| input |  | OutlinedInput | inputをレンダーするコンポーネントです。 |
| inputLabel |  | InputLabel | 入力欄のラベルを描画するコンポーネントです。 |
| htmlInput |  | 'input' | HTMLのinput要素です。 |
| formHelperText |  | FormHelperText | ヘルパーテキストを描画するコンポーネントです。 |
| select |  | Select | selectを描画するコンポーネントです。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TextField/TextField.js)を見ることを検討してください。

## TextareaAutosize API

ReactのTextareaAutosizeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Textarea Autosize](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-text-field-12#%E9%AB%98%E3%81%95%E3%81%8C%E8%87%AA%E5%8B%95%E3%81%A7%E5%A4%89%E3%82%8F%E3%82%8B%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E3%82%A8%E3%83%AA%E3%82%A2%EF%BC%88textarea-autosize%EF%BC%89)

### インポート（Import）
```jsx
import TextareaAutosize from '@mui/material/TextareaAutosize';
// or
import { TextareaAutosize } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| maxRows | number\| string | \- | 表示する行の最大数です。 |
| minRows | number\| string | 1 | 表示する行の最小数です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TextareaAutosize/TextareaAutosize.tsx)を見ることを検討してください。
