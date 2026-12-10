---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（4/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Portal API](https://mui.com/material-ui/api/portal/)
- [Slide API](https://mui.com/material-ui/api/slide/)
- [Zoom API](https://mui.com/material-ui/api/zoom/)
:::

## Portal API

ReactのPortalコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Portal](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-2#%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%AB%EF%BC%88portal%EF%BC%89)

### インポート（Import）
```jsx
import Portal from '@mui/material/Portal';
// or
import { Portal } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

ポータルを使うと、親のコンポーネントのDOMの階層の外にあるDOMのノードに、正式な方法で子要素をレンダーできます。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンテナーの中に描画するchildrenです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Portal/Portal.tsx)を見ることを検討してください。

## Slide API

ReactのSlideコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-dialogs#%E3%83%80%E3%82%A4%E3%82%A2%E3%83%AD%E3%82%B0%EF%BC%88dialog%EF%BC%89)
- [Transitions](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-2#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)

### インポート（Import）
```jsx
import Slide from '@mui/material/Slide';
// or
import { Slide } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

Slideトランジションは、[Drawer](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-drawer#%E3%83%89%E3%83%AD%E3%83%AF%E3%83%BC%EF%BC%88drawer%EF%BC%89)コンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#ref%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E6%B3%A8%E6%84%8F%EF%BC%88caveat-with-refs%EF%BC%89)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| container | HTML element\| func | \- | HTML要素、またはそれを返す関数です。Slideがどこから移動してくるかの基準となるコンテナを決めるのに使います。 |
| direction | 'down'\| 'left'\| 'right'\| 'up' | 'down' | 子ノードが入ってくる方向です。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | { enter: theme.transitions.easing.easeOut, exit: theme.transitions.easing.sharp, } | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Slideでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slide/Slide.js)を見ることを検討してください。

## Zoom API

ReactのZoomコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Transitions](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils-2#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89)

### インポート（Import）
```jsx
import Zoom from '@mui/material/Zoom';
// or
import { Zoom } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

Zoomトランジションは、[Button](https://zenn.dev/ait/books/mui-complete-manual-2/viewer/ref-buttons-5#%E3%82%A2%E3%83%8B%E3%83%A1%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88animation%EF%BC%89)コンポーネントの浮かぶバリアントに使えます。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#ref%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E6%B3%A8%E6%84%8F%EF%BC%88caveat-with-refs%EF%BC%89)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Zoomでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Zoom/Zoom.js)を見ることを検討してください。
