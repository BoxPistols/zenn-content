---
title: "連携：ルーティング・styled-components・テーマのスコープ（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Using styled-components](https://mui.com/material-ui/integrations/styled-components/)
- [Theme scoping](https://mui.com/material-ui/integrations/theme-scoping/)
:::

# styled-componentsを使う（Using styled-components）

Material UIで、Emotionの代わりにstyled-componentsを使う方法を説明します。

:::message alert
2021年の後半の時点で、[styled-components](https://github.com/styled-components/styled-components)は、サーバーでレンダーするMaterial UIのプロジェクトとは「互換性がありません」。`babel-plugin-styled-components`が、`@mui`のパッケージの中にある`styled()`ユーティリティを扱えないためです。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29742)を参照してください。

SSRのプロジェクトでは、Emotionを使うことを強く勧めます。
:::

:::message
【この本の注釈】このページの要点
- Material UIは既定で、Emotionを使ってCSSのスタイルを作ります
- `@mui/styled-engine`を`@mui/styled-engine-sc`に差し替えると、styled-componentsを使えます
- 差し替えは、yarnならpackage resolution、npmならバンドラーのエイリアスで行い、TypeScriptでは`tsconfig.json`の`paths`も直します
- サーバーでレンダーするプロジェクトではstyled-componentsは使えないため、Emotionを使います
:::

既定では、Material UIは[Emotion](https://github.com/emotion-js/emotion)を使ってCSSのスタイルを作ります。すべてのコンポーネントは、`styled()`のAPIを使ってCSSをページに入れています。このAPIは広く使われている複数のスタイルのライブラリが備えているので、Material UIではそれらを切り替えて使えます。

選んだスタイルの仕組みをMaterial UIと互換にするために、包むためのパッケージを2つ用意しています。

- `@mui/styled-engine`：Emotionの[`styled()`](https://emotion.sh/docs/styled)のAPIを薄く包んだもので、`<GlobalStyles />`コンポーネント、`css`と`keyframe`のヘルパーなど、必要なユーティリティを含みます。これが既定なので、インストールする必要はありません。
- `@mui/styled-engine-sc`：同じように包んだものですが、styled-componentsに合わせて作られています。Material UIでstyled-componentsを使うには、このパッケージをインストールして組み込む必要があります。

:::message
【この本の注釈】補足：MUI v9.6.0の`@mui/styled-engine`が書き出しているヘルパーの名前は`keyframes`です（根拠：MUI v9.6.0の型`@mui/styled-engine/index.d.ts`）。
:::

この2つのパッケージは同じインターフェースを実装しているので、入れ替えて使えます。

## バンドラーの設定（Bundler configuration）

既定では、`@mui/material`は`@mui/styled-engine`に依存しています。styled-componentsを使うには、これを`@mui/styled-engine-sc`に置き換えるようにバンドラーを設定する必要があります。

:::message
【この本の注釈】補足：インストールのコマンド（`@mui/material`、`@mui/styled-engine-sc`、`styled-components`を入れるもの）は、公式のInstallationのページに載っています（根拠：公式のInstallationのページ）。
:::

### yarnの場合（With yarn）

yarnを使っている場合は、package resolutionで設定できます。

```diff:package.json
 {
   "dependencies": {
-    "@mui/styled-engine": "latest"
+    "@mui/styled-engine": "npm:@mui/styled-engine-sc@latest"
   },
+  "resolutions": {
+    "@mui/styled-engine": "npm:@mui/styled-engine-sc@latest"
+  },
 }
```

### npmの場合（With npm）

npmではpackage resolutionが使えないので、バンドラーの設定を変えてこのエイリアスを足す必要があります。次の例は、webpackでの設定の仕方です。

```diff:webpack.config.js
 module.exports = {
   //...
+  resolve: {
+    alias: {
+      '@mui/styled-engine': '@mui/styled-engine-sc'
+    },
+  },
 };
```

TypeScriptでは、次のように`tsconfig.json`も変える必要があります。

```diff:tsconfig.json
 {
   "compilerOptions": {
+    "paths": {
+      "@mui/styled-engine": ["./node_modules/@mui/styled-engine-sc"]
+    }
   },
 }
```

### Next.js

```diff:next.config.js
+const withTM = require('next-transpile-modules')([
+  '@mui/material',
+  '@mui/system',
+  '@mui/icons-material', // If @mui/icons-material is being used
+]);

+module.exports = withTM({
 webpack: (config) => {
   config.resolve.alias = {
     ...config.resolve.alias,
+    '@mui/styled-engine': '@mui/styled-engine-sc',
    };
    return config;
  }
+});
```

:::message
バージョンの互換性：`@mui/styled-engine-sc`は、Material UIのパッケージと同じメジャーバージョンを使ってください。たとえば、`@mui/material@9.x`には`@mui/styled-engine-sc@9.x`を使います。

インストールする`styled-components`のバージョンは、`@mui/styled-engine-sc`のpeer dependencyを満たしていれば十分です。Material UI v7とv9では、`styled-components@^6.0.0`です。
:::

# テーマのスコープ（Theme scoping）

1つのMaterial UIのアプリで、複数のスタイルの仕組みを使う方法を説明します。

:::message alert
スタイルのライブラリを2つ以上使うと、プロジェクトが不必要に複雑になることがあります。そうするには、相応の理由が必要です。
:::

[v5.12.0](https://github.com/mui/material-ui/releases/tag/v5.12.0)から、Material UIは、Emotionやstyled-componentsに依存するほかのコンポーネントのライブラリと共存できます。これはテーマのスコープ（theme scoping）の仕組みによるものです。

:::message
【この本の注釈】このページの要点
- Material UIのテーマを`THEME_ID`のキーに入れて渡すと、Emotionやstyled-componentsを使うほかのライブラリのテーマと分けて持てます
- Material UIの`ThemeProvider`は、ほかのライブラリのプロバイダーの内側に置きます
- `styled`、`sx` prop、`useTheme`からは、ふだんどおりMaterial UIのテーマを参照できます
- この仕組みはv5.12.0で入りました。Theme UIとChakra UIでの例が載っています
:::

そのためには、次のように、Material UIの`ThemeProvider`を内側のプロバイダーとしてレンダーし、`THEME_ID`を使ってテーマを入れます。

```js
import { ThemeProvider, THEME_ID, createTheme } from '@mui/material/styles';
import { AnotherThemeProvider } from 'another-ui-library';

const materialTheme = createTheme(/* your theme */);

function App() {
  return (
    <AnotherThemeProvider>
      <ThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        {/* components from another library and Material UI */}
      </ThemeProvider>
    </AnotherThemeProvider>
  );
}
```

:::message
【この本の注釈】補足：`THEME_ID`は`@mui/material/styles`から書き出されている文字列の定数で、値は`'$$material'`です（根拠：MUI v9.6.0の`@mui/material/styles/identifier.js`）。
:::

Material UIのテーマはほかのライブラリのテーマと分けられるので、`styled`、`sx` prop、`useTheme`などのAPIを使うときは、ふだんどおりMaterial UIのテーマを参照できます。

## 必要なバージョン（Minimum version）

[テーマのスコープ](https://github.com/mui/material-ui/pull/36664)はMaterial UI v5.12.0で入ったので、そのバージョン以上を使っていることを確かめてください。

### Theme UIと使う（Using with Theme UI）

Material UIのテーマのプロバイダーをTheme UIのプロバイダーの下にレンダーし、`materialTheme`を`THEME_ID`のプロパティに割り当てます。

```js
import { ThemeUIProvider } from 'theme-ui';
import { createTheme as materialCreateTheme, THEME_ID } from '@mui/material/styles';

const themeUITheme = {
  fonts: {
    body: 'system-ui, sans-serif',
    heading: '"Avenir Next", sans-serif',
    monospace: 'Menlo, monospace',
  },
  colors: {
    text: '#000',
    background: '#fff',
    primary: '#33e',
  },
};

const materialTheme = materialCreateTheme();

function App() {
  return (
    <ThemeUIProvider theme={themeUITheme}>
      <MaterialThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        Theme UI components and Material UI components
      </MaterialThemeProvider>
    </ThemeUIProvider>
  );
}
```

:::message
【この本の注釈】補足：原文のこの例は`MaterialThemeProvider`をimportしていません。次のChakra UIの例と同じく、`@mui/material/styles`の`ThemeProvider`を`ThemeProvider as MaterialThemeProvider`としてimportする必要があります（根拠：公式のTheme scopingのページのChakra UIの例）。
:::

### Chakra UIと使う（Using with Chakra UI）

Material UIのテーマのプロバイダーをChakra UIのプロバイダーの下にレンダーし、`materialTheme`を`THEME_ID`のプロパティに割り当てます。

```js
import { ChakraProvider, extendTheme as chakraExtendTheme } from '@chakra-ui/react';
import {
  ThemeProvider as MaterialThemeProvider,
  createTheme as muiCreateTheme,
  THEME_ID,
} from '@mui/material/styles';

const chakraTheme = chakraExtendTheme();
const materialTheme = muiCreateTheme();

function App() {
  return (
    <ChakraProvider theme={chakraTheme} resetCSS>
      <MaterialThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        Chakra UI components and Material UI components
      </MaterialThemeProvider>
    </ChakraProvider>
  );
}
```
