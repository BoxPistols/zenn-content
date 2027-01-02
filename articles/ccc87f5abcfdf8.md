---
title: "MUI v6からv7へのアップデート、マイグレート方法"
emoji: "⤴️"
type: "tech"
topics: ["react", "design", "materialui", "package", "mui"]
published: true
---

:::message
2026-12-28に追記しました。この記事はv7が出た2025年5月時点の内容です。2026年12月28日時点の最新はv9.6.0です。

- v7からv9への移行は、公式の[Upgrade to v9](https://mui.com/material-ui/migration/upgrade-to-v9/)を見てください。
- v6より前からの移行も含めた日本語の早見表は、「MUI完全日本語マニュアル」の[移行の章](https://zenn.dev/ait/books/mui-complete-manual/viewer/migration-history)にまとめています。
:::

# MUI v7リリース

v6からのマイグレート

https://mui.com/material-ui/migration/upgrade-to-v7/

以下は、公式ドキュメント「Upgrade to v7」の内容を日本語に翻訳したものです。なお、このガイドは、Material UI v6からv7へのアップグレード方法および変更点（破壊的変更）について説明しています。

# v7へのアップグレード

このガイドでは、Material UI v6からv7へのアップグレード方法について説明します。

## なぜMaterial UI v7にアップグレードするのか

### 1. 改善されたESMサポート

- パッケージレイアウトの更新
  パッケージレイアウトが更新され、`package.json`の`exports`フィールドにより、有効なESM（ECMAScript Modules）とCommonJSの両方が明確にサポートされるようになりました。
  これにより、Viteやwebpackなどの人気バンドラーで発生していた問題が解決され、Node.js環境下でもESモジュールからMUIパッケージを正しく読み込むことが可能になります。
  詳細は[Node.jsのドキュメント](https://nodejs.org/api/packages.html)をご参照ください。

### 2. 品質向上の改善

Material UI v7では、以下のような品質向上の変更が行われています。

- スロットパターンの標準化
  すべてのコンポーネントで、スロット（slots）パターンが統一され、UIのカスタマイズがよりシンプルになりました。

- CSSレイヤーサポート
  クライアントサイドアプリでは`StyledEngineProvider`の`enableCssLayer`プロパティを、Next.js App Routerを利用する場合は`AppRouterCacheProvider`を介して、CSSレイヤーのサポートが追加されました。

- 非推奨APIの削減
  長年の互換性を保つために残されていた非推奨（deprecated）のAPIを削除し、APIの表面積を縮小、ドキュメントもより見やすくなっています。

また、以下のパッケージを使用している場合は、バージョンも`"7.0.0"`に更新してください：

- `@mui/icons-material`
- `@mui/system`
- `@mui/lab`
- `@mui/material-nextjs`
- `@mui/styled-engine`
- `@mui/styled-engine-sc`
- `@mui/utils`

※なお、MUI Xパッケージ（Data Grid、Date Pickersなど）は、Material UIとは異なるバージョン管理戦略が採用されており、以下のパッケージはアップグレード時に変更する必要はありません：

- `@mui/x-data-grid`
- `@mui/x-data-grid-pro`
- `@mui/x-data-grid-premium`
- `@mui/x-date-pickers`
- `@mui/x-date-pickers-pro`
- `@mui/x-charts`
- `@mui/x-tree-view`
- `@mui/x-tree-view-pro`

---

## 最低サポートTypeScriptバージョン

- TypeScriptの最低サポートバージョンがv4.7からv4.9に引き上げられました。

- また、`@types/react*`パッケージは、利用している`react`のメジャーバージョンと同一である必要があります。
  必要に応じ、以下のコマンドで更新してください：

  ```
  npm install @types/react@<version> @types/react-dom@<version>
  ```

---

## 破壊的変更（Breaking changes）

v7はメジャーリリースのため、パブリックAPIに影響する変更がいくつかあります。ここでは主要な変更点と、その対応方法について説明します。

### 1. パッケージレイアウトの更新

- ディープインポートの禁止
  以前は内部実装へ2階層以上のディープインポートも可能でしたが、これはプライベートAPIとみなされるため、v7では使用できなくなりました。

  例:

  ```
  - import createTheme from '@mui/material/styles/createTheme';
  + import { createTheme } from '@mui/material/styles';
  ```

- モダンバンドルの削除
  以前、特定のバンドル（例：`modern`エイリアスなど）を使用していた場合、これらのエイリアスは削除してください。

  例（webpackで設定していた場合）:

  ```
       resolve: {
         alias: {
  -      '@mui/material': '@mui/material/modern',
  -      '@mui/styled-engine': '@mui/styled-engine/modern',
  -      '@mui/system': '@mui/system/modern',
  -      '@mui/base': '@mui/base/modern',
  -      '@mui/utils': '@mui/utils/modern',
  -      '@mui/lab': '@mui/lab/modern',
         }
       }
  ```

### 2. GridおよびGrid2コンポーネントの名称変更

- Gridのリネーム
  非推奨の`Grid`コンポーネントは`GridLegacy`に名前が変更され、`Grid2`は`Grid`名前空間に移動しました。プロジェクトに合わせ、以下のいずれかの対応を行ってください。

  1. アップグレードする場合
     以下のcodemodを実行してください:

     ```
     npx @mui/codemod v7.0.0/grid-props <path/to/folder>
     ```

  2. 旧Gridを継続使用する場合
     変更後のインポート:

     ```
     - import Grid, { gridClasses, GridProps } from '@mui/material/Grid';
     + import Grid, { gridLegacyClasses, GridLegacyProps } from '@mui/material/GridLegacy';
     ```

     テーマの設定やCSSクラスの参照も合わせて更新してください。

  3. Grid2を使用している場合
     インポートは以下のように更新してください:

     ```
     - import Grid, { grid2Classes as gridClasses, Grid2Props as GridProps } from '@mui/material/Grid2';
     + import Grid, { gridClasses, GridProps } from '@mui/material/Grid';
     ```

### 3. InputLabelのサイズプロパティの標準化

- `InputLabel`コンポーネントで従来使われていた`size="normal"`は、`"medium"`に変更されています。もし`size="normal"`を使用している場合は、次のように更新してください。

  ```
  - <InputLabel size="normal">Label</InputLabel>
  + <InputLabel size="medium">Label</InputLabel>
  ```

### 4. SvgIconのdata-testid削除

- プロダクションバンドルでは、`@mui/icons-material`のアイコンにデフォルトで設定されていた`data-testid`プロパティが削除されました。これにより、テストで使用していた場合は必要に応じて対処してください。

### 5. テーマの動作の変更

- CSSテーマ変数を利用した場合の挙動
  CSSテーマ変数機能が有効な場合、`theme.palette.mode`はユーザーのカラースキーム（ライト・ダーク）の変更に合わせて動的に変化しなくなりました。
  例として、`useColorScheme`フックでモードを切り替えた場合、モード状態（例えば`'dark'`）は変わりますが、`theme.palette.mode`は初期値のままとなります。
  そのため、スタイル内で値を参照する際は、以下のように`theme.vars.*`を直接利用することが推奨されます。

  ```
  const Custom = styled('div')(({ theme }) => ({
    color: theme.vars.palette.text.primary,
    background: theme.vars.palette.primary.main,
  }));
  ```

  もし、JavaScriptでランタイム計算が必要な場合は、`theme.colorSchemes`オブジェクトを利用してライトとダークのスタイルを分岐させる方法もあります。

  ```
  const Custom = styled('div')(({ theme }) => ({
    color: alpha(theme.colorSchemes.light.palette.text.primary, 0.5),
    ...theme.applyStyles('dark', {
      color: alpha(theme.colorSchemes.dark.palette.text.primary, 0.5),
    }),
  }));
  ```

  また、必要に応じて`<ThemeProvider forceThemeRerender />`を利用してテーマの再レンダリングを強制することも可能です。

### 6. 非推奨APIの削除

- v5で非推奨とされていたAPIは、v7では完全に削除されています。例えば、従来の`createMuiTheme`関数は削除され、代わりに`createTheme`を利用してください。

  ```
  - import { createMuiTheme } from '@mui/material/styles';
  + import { createTheme } from '@mui/material/styles';
  ```

- また、`Dialog`や`Modal`コンポーネントの`onBackdropClick`プロパティは削除され、代わりに`onClose`コールバックが用意されています。以下は`Dialog`の例です。

  ```
  function Example() {
    const [open, setOpen] = React.useState(false);

    const handleClose = (event, reason) => {
      if (reason === 'backdropClick') {
        // バックドロップクリック時の処理
      }
      setOpen(false);
    };

    return (
      <Dialog open={open} onClose={handleClose}>
        {/* ダイアログの内容 */}
      </Dialog>
    );
  }
  ```

- さらに、非推奨だった`experimentalStyled`も削除され、通常の`styled`を使用するようにしてください。

  ```
  - import { experimentalStyled as styled } from '@mui/material/styles';
  + import { styled } from '@mui/material/styles';
  ```

---

## その他のアップグレード時の留意点

- パッケージのバージョンアップ
  上記以外にも、Material UI v7では内部APIやコンポーネントの細かい名称変更、インポートパスの変更など多数の修正が行われています。たとえば、Grid系のコンポーネントの名称変更や、テーマ拡張のためのインターフェースの更新など、移行にはcodemodツールを利用することで多くの変更を自動化できます。

- テストの確認
  すべてのcodemodを実行した後は、アプリケーションのビルドやテストを十分に行い、コンソールエラーが発生していないか確認してください。

- ドキュメントの再確認
  詳細な移行手順やその他の破壊的変更については、公式ドキュメントを参照してください。

---

## まとめ

Material UI v7では、ESMのサポート向上、品質向上、そして不要な非推奨APIの削除など、さまざまな改善が行われています。特にパッケージレイアウトの更新やGrid系のコンポーネントの名称変更、テーマの動作変更などは、アップグレード時に注意が必要です。公式codemodツールを活用し、十分なテストと検証を行った上でアップグレードを進めることをお勧めします。

この翻訳がアップグレードの参考になれば幸いです。公式ドキュメントの詳細な説明も併せてご確認ください。

---

※この翻訳は、公式ドキュメントの内容を元にしており、2025年5月時点のアップグレードガイドの内容を反映しています。各コード例はそのままお使いいただけるよう記載していますので、プロジェクトへの適用の際はご自身の環境や依存関係に合わせて適宜修正してください。
