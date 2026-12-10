---
title: "早わかり：アプリに組み込んで運用する（2/2）つまずきやすい点"
---

## つまずきやすい点

- 今の`Grid`は負のmarginを使わず、項目の間を`gap`で空けます。`Grid`の`container`は、既定では親の幅いっぱいに広がりません。広げるときは`sx={{ width: '100%' }}`か、親がflexなら`sx={{ flexGrow: 1 }}`を付けます
- `Grid`で縦に並べていた（`direction="column"`）箇所は、v9では`Stack`に替えます
- v7からは、`@mui/material/styles/createTheme`のような2段以上の深さのimportがバンドラーで止められます。`@mui/material/styles`から読み込みます。テーマの型を広げる`declare module`も、`@mui/material/styles`に向けます
- v9で削除された`ErrorOutline`のようなアイコンは、名前に`d`を足すだけでは同じ見た目にならないことがあります。`ErrorOutlined`は塗りつぶした円です。同じ見た目にするには`ErrorOutlineOutlined`を使います
- v9では、`<button>`を描く部品（`Button`など）の`component`に、`<div>`のようなボタンでない要素を描く部品を渡すとき、`nativeButton={false}`を付けます。付け忘れると開発中に警告が出ます

## 確かめ方

- 各段階で、型の検査とテストを実行し、アプリがエラーなしで動くことを確かめてからコミットします
- テストの書き換えが要ることがあります。v6では、波紋の表示が変わったため、`fireEvent`のクリックを`act`と`await`で包みます。v7では、本番のビルドで`@mui/icons-material`のアイコンに既定の`data-testid`が付かなくなりました。v9では、jsdomやhappy-domの判定のしかたが変わり、CIの結果が変わることがあります
- 開発中のコンソールに出る警告を見ます。公式は、次の大きなバージョンで壊れる変更を開発中の警告で知らせています
- 見た目の変化は、上げる前と後の画面を撮って比べます。mui-migrateの公開サイト https://mui-migrate.netlify.app/ には、変換の前後の画面を並べて比べる画面があります

## MUI公式のページ

- [Upgrade to v9](https://mui.com/material-ui/migration/upgrade-to-v9/)
- [Upgrade to v7](https://mui.com/material-ui/migration/upgrade-to-v7/)
- [Upgrade to v6](https://mui.com/material-ui/migration/upgrade-to-v6/)
- [Upgrade to Grid v2](https://mui.com/material-ui/migration/upgrade-to-grid-v2/)
- [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)
- [Material UI Versions](https://mui.com/material-ui/getting-started/versions/)
