---
title: "部品：Alert・Snackbar"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Alert](https://mui.com/material-ui/react-alert/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)
- [Alert API](https://mui.com/material-ui/api/alert/)
- [AlertTitle API](https://mui.com/material-ui/api/alert-title/)
- [Snackbar API](https://mui.com/material-ui/api/snackbar/)
- [SnackbarContent API](https://mui.com/material-ui/api/snackbar-content/)
:::

# アラート（Alert）

アラートは、アプリの利用を妨げずに、利用者へ短いメッセージを表示します。

:::message
【この本の注釈】このページの要点
- `severity`で`success`・`info`・`warning`・`error`の4つの状態を表し、状態ごとにアイコンと色が決まります
- `variant`で`filled`と`outlined`のスタイルを選べます
- `action`で操作を足せます。`onClose`だけを渡すと閉じるアイコンが出ます
- 既定では`role="alert"`の要素をレンダーします。急がないメッセージには`role="status"`を使います
:::

## はじめに（Introduction）

アラートは、短く、時間に関わる場合もある情報を、目立ちすぎない形で利用者に伝えます。

Material UIのAlertコンポーネントには、スタイルをすばやくカスタマイズするためのpropがいくつかあり、内容をひと目で分かる視覚的な手がかりを示せます。

デモ「SimpleAlert」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#introduction)）

```tsx
<Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
  Here is a gentle confirmation that your action was successful.
</Alert>
```

:::details SimpleAlert.tsx（コードの全体、10行）
```tsx:SimpleAlert.tsx
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';

export default function SimpleAlert() {
  return (
    <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
      Here is a gentle confirmation that your action was successful.
    </Alert>
  );
}
```
:::

:::message
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には載らなくなりましたが、Material UIは引き続き対応します。
:::

### 使い方（Usage）

アラートのパターンで大事な性質は、アプリでの利用者の体験を[妨げないこと](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)です。アラートを、アラートの「ダイアログ」（[ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)）と混同しないでください。アラートのダイアログは、利用者の操作を止めて応答を求めるためのものです。この動作が必要なときは、Material UIのDialogコンポーネント（[アラートのダイアログ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dialogs#%E8%AD%A6%E5%91%8A%EF%BC%88alerts%EF%BC%89)の例を参照）を使います。

## 基本（Basics）

```jsx
import Alert from '@mui/material/Alert';
```

Alertコンポーネントは内容を包み、囲んでいるコンテナーの幅いっぱいに広がります。

### 重要度（Severity）

`severity` propには、異なる状態を表す4つの値、`success`（既定）・`info`・`warning`・`error`を渡せます。値ごとに、対応するアイコンと色の組み合わせがあります。

デモ「BasicAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#severity)）

```tsx
<Alert severity="success">This is a success Alert.</Alert>
<Alert severity="info">This is an info Alert.</Alert>
<Alert severity="warning">This is a warning Alert.</Alert>
<Alert severity="error">This is an error Alert.</Alert>
```

:::details BasicAlerts.tsx（コードの全体、13行）
```tsx:BasicAlerts.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function BasicAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert severity="success">This is a success Alert.</Alert>
      <Alert severity="info">This is an info Alert.</Alert>
      <Alert severity="warning">This is a warning Alert.</Alert>
      <Alert severity="error">This is an error Alert.</Alert>
    </Stack>
  );
}
```
:::

### バリアント（Variants）

Alertコンポーネントには、`filled`と`outlined`の2つの別のスタイルがあり、`variant` propで設定します。

#### 塗りつぶし（Filled）

デモ「FilledAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#filled)）

```tsx
<Alert variant="filled" severity="success">
  This is a filled success Alert.
</Alert>
<Alert variant="filled" severity="info">
  This is a filled info Alert.
</Alert>
<Alert variant="filled" severity="warning">
  This is a filled warning Alert.
</Alert>
<Alert variant="filled" severity="error">
  This is a filled error Alert.
</Alert>
```

:::details FilledAlerts.tsx（コードの全体、21行）
```tsx:FilledAlerts.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function FilledAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert variant="filled" severity="success">
        This is a filled success Alert.
      </Alert>
      <Alert variant="filled" severity="info">
        This is a filled info Alert.
      </Alert>
      <Alert variant="filled" severity="warning">
        This is a filled warning Alert.
      </Alert>
      <Alert variant="filled" severity="error">
        This is a filled error Alert.
      </Alert>
    </Stack>
  );
}
```
:::

#### 枠線（Outlined）

デモ「OutlinedAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#outlined)）

```tsx
<Alert variant="outlined" severity="success">
  This is an outlined success Alert.
</Alert>
<Alert variant="outlined" severity="info">
  This is an outlined info Alert.
</Alert>
<Alert variant="outlined" severity="warning">
  This is an outlined warning Alert.
</Alert>
<Alert variant="outlined" severity="error">
  This is an outlined error Alert.
</Alert>
```

:::details OutlinedAlerts.tsx（コードの全体、21行）
```tsx:OutlinedAlerts.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function OutlinedAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert variant="outlined" severity="success">
        This is an outlined success Alert.
      </Alert>
      <Alert variant="outlined" severity="info">
        This is an outlined info Alert.
      </Alert>
      <Alert variant="outlined" severity="warning">
        This is an outlined warning Alert.
      </Alert>
      <Alert variant="outlined" severity="error">
        This is an outlined error Alert.
      </Alert>
    </Stack>
  );
}
```
:::

:::message alert
枠線のAlertを[Snackbar](#%E3%82%B9%E3%83%8A%E3%83%83%E3%82%AF%E3%83%90%E3%83%BC%EF%BC%88snackbar%EF%BC%89)コンポーネントと一緒に使うと、既定では背景の内容がAlertの下から透けて見えます。これを防ぐには、Alertコンポーネントの[`sx` prop](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#sx-prop%EF%BC%88the-sx-prop%EF%BC%89)に`bgcolor: 'background.paper'`を足します。

```jsx
<Alert sx={{ bgcolor: 'background.paper' }} />
```

この2つのコンポーネントを一緒に使う例は、[Snackbarのカスタマイズ](#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customization%EF%BC%89-1)のドキュメントを参照してください。
:::

### 色（Color）

`color` propを使うと、指定した[`severity`](#%E9%87%8D%E8%A6%81%E5%BA%A6%EF%BC%88severity%EF%BC%89)の既定の色を上書きできます。たとえば、`success`のAlertに`warning`の色を当てられます。

デモ「ColorAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#color)）

```tsx
<Alert severity="success" color="warning">
  This is a success Alert with warning colors.
</Alert>
```

:::details ColorAlerts.tsx（コードの全体、9行）
```tsx:ColorAlerts.tsx
import Alert from '@mui/material/Alert';

export default function ColorAlerts() {
  return (
    <Alert severity="success" color="warning">
      This is a success Alert with warning colors.
    </Alert>
  );
}
```
:::

### 操作（Actions）

`action` propで、Alertに操作を足します。HTMLのタグ、SVGのアイコン、Material UIのButtonのようなReactコンポーネントなど、どの要素でも、Alertのメッセージのあとに右寄せで入れられます。

`action` propを設定せずに`onClose`コールバックをAlertに渡すと、既定で閉じるアイコン（&#x2715;）を表示します。

デモ「ActionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#actions)）

```tsx
<Alert severity="warning" onClose={() => {}}>
  This Alert displays the default close icon.
</Alert>
<Alert
  severity="success"
  action={
    <Button color="inherit" size="small">
      UNDO
    </Button>
  }
>
  This Alert uses a Button component for its action.
</Alert>
```

:::details ActionAlerts.tsx（コードの全体、23行）
```tsx:ActionAlerts.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function ActionAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert severity="warning" onClose={() => {}}>
        This Alert displays the default close icon.
      </Alert>
      <Alert
        severity="success"
        action={
          <Button color="inherit" size="small">
            UNDO
          </Button>
        }
      >
        This Alert uses a Button component for its action.
      </Alert>
    </Stack>
  );
}
```
:::

### アイコン（Icons）

`icon` propを使うと、Alertのアイコンを上書きできます。[`action`](#%E6%93%8D%E4%BD%9C%EF%BC%88actions%EF%BC%89) propと同じく、`icon`にはHTMLの要素、SVGのアイコン、Reactコンポーネントを渡せます。このpropを`false`にすると、アイコンをまったく表示しません。

ある[`severity`](#%E9%87%8D%E8%A6%81%E5%BA%A6%EF%BC%88severity%EF%BC%89)のアイコンをすべて上書きしたいときは、代わりに`iconMapping` propを使えます。このpropは、アプリのテーマをカスタマイズしてアプリ全体に設定できます。詳しくは[テーマのコンポーネントの既定のprops](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)を参照してください。

デモ「IconAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#icons)）

```tsx
<Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
  This success Alert has a custom icon.
</Alert>
<Alert icon={false} severity="success">
  This success Alert has no icon.
</Alert>
<Alert
  iconMapping={{
    success: <CheckCircleOutlineIcon fontSize="inherit" />,
  }}
>
  This success Alert uses `iconMapping` to override the default icon.
</Alert>
```

:::details IconAlerts.tsx（コードの全体、24行）
```tsx:IconAlerts.tsx
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import Stack from '@mui/material/Stack';

export default function IconAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
        This success Alert has a custom icon.
      </Alert>
      <Alert icon={false} severity="success">
        This success Alert has no icon.
      </Alert>
      <Alert
        iconMapping={{
          success: <CheckCircleOutlineIcon fontSize="inherit" />,
        }}
      >
        This success Alert uses `iconMapping` to override the default icon.
      </Alert>
    </Stack>
  );
}
```
:::

## カスタマイズ（Customization）

### タイトル（Titles）

Alertにタイトルを足すには、AlertTitleコンポーネントをインポートします。

```jsx
import AlertTitle from '@mui/material/AlertTitle';
```

次のように、このコンポーネントをAlertの中のメッセージの上に入れると、整ったスタイルで正しく揃ったタイトルになります。

デモ「DescriptionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#titles)）

```tsx
<Alert severity="success">
  <AlertTitle>Success</AlertTitle>
  This is a success Alert with an encouraging title.
</Alert>
<Alert severity="info">
  <AlertTitle>Info</AlertTitle>
  This is an info Alert with an informative title.
</Alert>
<Alert severity="warning">
  <AlertTitle>Warning</AlertTitle>
  This is a warning Alert with a cautious title.
</Alert>
<Alert severity="error">
  <AlertTitle>Error</AlertTitle>
  This is an error Alert with a scary title.
</Alert>
```

:::details DescriptionAlerts.tsx（コードの全体、26行）
```tsx:DescriptionAlerts.tsx
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Stack from '@mui/material/Stack';

export default function DescriptionAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert severity="success">
        <AlertTitle>Success</AlertTitle>
        This is a success Alert with an encouraging title.
      </Alert>
      <Alert severity="info">
        <AlertTitle>Info</AlertTitle>
        This is an info Alert with an informative title.
      </Alert>
      <Alert severity="warning">
        <AlertTitle>Warning</AlertTitle>
        This is a warning Alert with a cautious title.
      </Alert>
      <Alert severity="error">
        <AlertTitle>Error</AlertTitle>
        This is an error Alert with a scary title.
      </Alert>
    </Stack>
  );
}
```
:::

### トランジション（Transitions）

[Collapse](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#collapse)のような[トランジションのコンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88transitions%EF%BC%89-2)を使うと、Alertが現れるときと消えるときに動きを付けられます。

デモ「TransitionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#transitions)）

```tsx:TransitionAlerts.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import Collapse from '@mui/material/Collapse';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';

export default function TransitionAlerts() {
  const [open, setOpen] = React.useState(true);

  return (
    <Box sx={{ width: '100%' }}>
      <Collapse in={open}>
        <Alert
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => {
                setOpen(false);
              }}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
          sx={{ mb: 2 }}
        >
          Click the close icon to see the Collapse transition in action!
        </Alert>
      </Collapse>
      <Button
        disabled={open}
        variant="outlined"
        onClick={() => {
          setOpen(true);
        }}
      >
        Re-open
      </Button>
    </Box>
  );
}
```

## アクセシビリティ（Accessibility）

Alertをアクセシブルにするために、次の点を考えてください。

- アラートはアプリの利用を妨げるためのものではないので、Alertコンポーネントがキーボードのフォーカスに影響することは決してあってはなりません。
- アラートに操作があるときは、キーボードだけで操作する利用者が届くように、その操作の`tabindex`を`0`にする必要があります。
- 欠かせないアラートは自動で消えないようにします。[時間制限のある操作](https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html)は、アラートを理解したり見つけたりするのに時間が要る利用者にとって、アプリを使えないものにすることがあります。
- 既定では、Alertは`role="alert"`の要素をレンダーします。これは`aria-live="assertive"`と`aria-atomic="true"`を使うのと同じです。この設定は、メッセージに利用者がすぐ気づく必要があることを前提にしています。急がないメッセージには、既定のroleを`role="status"`で上書きするなど、控えめな方法を使います。詳しくは[alertロールのページ](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role)を参照してください。
- アラートが頻繁に出ると、アプリの[使いやすさを損なう](https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html)ことがあります。
- 動的にレンダーしたアラートはスクリーンリーダーが読み上げます。一方で、ページを読み込んだ時点ですでにあるアラートは読み上げられません。
- 支援技術を必要とする利用者にとって、色はUIに意味を足しません。色で伝える情報は、アラートの文の中や、スクリーンリーダーが読む隠れた文など、ほかの方法でも必ず示してください。

## 構造（Anatomy）

Alertコンポーネントは、ルートの[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#%E7%B4%99%E3%81%AE%E9%9D%A2%EF%BC%88paper%EF%BC%89)コンポーネント（`<div>`としてレンダーされます）でできていて、その中にアイコン、メッセージ、任意の[操作](#%E6%93%8D%E4%BD%9C%EF%BC%88actions%EF%BC%89)を入れます。

```html
<div class="MuiPaper-root MuiAlert-root" role="alert">
  <div class="MuiAlert-icon">
    <!-- svg icon here -->
  </div>
  <div class="MuiAlert-message">This is how an Alert renders in the DOM.</div>
  <div class="MuiAlert-action">
    <!-- optional action element here -->
  </div>
</div>
```

# スナックバー（Snackbar）

スナックバー（トーストとも呼ばれます）は、行われた処理やこれから行われる処理を短く知らせるのに使います。

:::message
【この本の注釈】このページの要点
- Snackbarは画面の上に一時的に浮かぶ通知で、位置は`anchorOrigin`で決めます
- `autoHideDuration`で、決まった時間のあとに`onClose`を呼ばせて閉じられます
- 深刻さを伝えたいときは、Snackbarの中にAlertを置きます
- 利用者がEscapeキーで閉じられるようにします
:::

## はじめに（Introduction）

Snackbarコンポーネントは、一時的に現れてUIの上に浮かび、アプリの処理についての（重大ではない）知らせを利用者に伝えます。次のデモはGoogle Keepを参考にしたもので、文の要素と2つのアクションを持つ基本のSnackbarを示します。

デモ「SimpleSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#introduction)）

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar
  open={open}
  autoHideDuration={6000}
  onClose={handleClose}
  message="Note archived"
  action={action}
/>
```

:::details SimpleSnackbar.tsx（コードの全体、54行）
```tsx:SimpleSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export default function SimpleSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  const action = (
    <React.Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message="Note archived"
        action={action}
      />
    </div>
  );
}
```
:::

### 使い分け（Usage）

Snackbarは位置が固定され、z-indexが高いので、文書の流れから外れて表示されます。この点が[Alert](#%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%88%EF%BC%88alert%EF%BC%89)と違います。Alertは通常、文書の流れの一部です。ただし、[Snackbarの子として使う](#alert%E3%81%A8%E7%B5%84%E3%81%BF%E5%90%88%E3%82%8F%E3%81%9B%E3%82%8B%EF%BC%88use-with-alerts%EF%BC%89)場合は除きます。

Snackbarは[Dialog](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dialogs#%E3%83%80%E3%82%A4%E3%82%A2%E3%83%AD%E3%82%B0%EF%BC%88dialog%EF%BC%89)とも違います。Snackbarは、重大な情報を伝えたり、利用者がアプリのほかの部分を操作するのを妨げたりするためのものではありません。一方、Dialogは、閉じるのに利用者の入力が要ります。

## 基本（Basics）

### インポート（Import）

```jsx
import Snackbar from '@mui/material/Snackbar';
```

### 位置（Position）

画面の中でのSnackbarの位置は、`anchorOrigin`のpropで決めます。

デモ「PositionedSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#position)）

```tsx
{buttons}
<Snackbar
  anchorOrigin={{ vertical, horizontal }}
  open={open}
  onClose={handleClose}
  message="I love snacks"
  key={vertical + horizontal}
/>
```

:::details PositionedSnackbar.tsx（コードの全体、77行）
```tsx:PositionedSnackbar.tsx
import * as React from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import type { SnackbarOrigin } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';

interface State extends SnackbarOrigin {
  open: boolean;
}

export default function PositionedSnackbar() {
  const [state, setState] = React.useState<State>({
    open: false,
    vertical: 'top',
    horizontal: 'center',
  });
  const { vertical, horizontal, open } = state;

  const handleClick = (newState: SnackbarOrigin) => () => {
    setState({ ...newState, open: true });
  };

  const handleClose = () => {
    setState({ ...state, open: false });
  };

  const buttons = (
    <React.Fragment>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button onClick={handleClick({ vertical: 'top', horizontal: 'center' })}>
          Top-Center
        </Button>
      </Box>
      <Grid container sx={{ justifyContent: 'center' }}>
        <Grid size={6}>
          <Button onClick={handleClick({ vertical: 'top', horizontal: 'left' })}>
            Top-Left
          </Button>
        </Grid>
        <Grid sx={{ textAlign: 'right' }} size={6}>
          <Button onClick={handleClick({ vertical: 'top', horizontal: 'right' })}>
            Top-Right
          </Button>
        </Grid>
        <Grid size={6}>
          <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'left' })}>
            Bottom-Left
          </Button>
        </Grid>
        <Grid sx={{ textAlign: 'right' }} size={6}>
          <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'right' })}>
            Bottom-Right
          </Button>
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'center' })}>
          Bottom-Center
        </Button>
      </Box>
    </React.Fragment>
  );

  return (
    <Box sx={{ width: 500 }}>
      {buttons}
      <Snackbar
        anchorOrigin={{ vertical, horizontal }}
        open={open}
        onClose={handleClose}
        message="I love snacks"
        key={vertical + horizontal}
      />
    </Box>
  );
}
```
:::

### 内容（Content）

```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
```

Snackbarに文とアクションを足すには、Snackbar Contentコンポーネントを使います。

デモ「LongTextSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#content)）

```tsx:LongTextSnackbar.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import SnackbarContent from '@mui/material/SnackbarContent';

const action = (
  <Button color="secondary" size="small">
    lorem ipsum dolorem
  </Button>
);

export default function LongTextSnackbar() {
  return (
    <Stack spacing={2} sx={{ maxWidth: 600 }}>
      <SnackbarContent message="I love snacks." action={action} />
      <SnackbarContent
        message={
          'I love candy. I love cookies. I love cupcakes. \
          I love cheesecake. I love chocolate.'
        }
      />
      <SnackbarContent
        message="I love candy. I love cookies. I love cupcakes."
        action={action}
      />
      <SnackbarContent
        message={
          'I love candy. I love cookies. I love cupcakes. \
          I love cheesecake. I love chocolate.'
        }
        action={action}
      />
    </Stack>
  );
}
```

### 自動で閉じる（Automatic dismiss）

`autoHideDuration`のpropを使うと、決まった時間（ミリ秒）のあとに、Snackbarの`onClose`の関数が自動で呼ばれます。

表示された情報を利用者が読み取れるだけの[十分な時間を取って](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)ください。

デモ「AutohideSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#automatic-dismiss)）

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar
  open={open}
  autoHideDuration={5000}
  onClose={handleClose}
  message="This Snackbar will be dismissed in 5 seconds."
/>
```

:::details AutohideSnackbar.tsx（コードの全体、35行）
```tsx:AutohideSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';

export default function AutohideSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        message="This Snackbar will be dismissed in 5 seconds."
      />
    </div>
  );
}
```
:::

### トランジション（Transitions）

`slots.transition`と`slotProps.transition`を使うと、Snackbarのトランジションを、[Grow](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#grow)（既定）から[Slide](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#slide)などのほかのものに変えられます。

デモ「TransitionsSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#transitions)）

```tsx
<Button onClick={handleClick(GrowTransition)}>Grow Transition</Button>
<Button onClick={handleClick(Fade)}>Fade Transition</Button>
<Button onClick={handleClick(SlideTransition)}>Slide Transition</Button>
<Snackbar
  open={state.open}
  onClose={handleClose}
  slots={{ transition: state.Transition }}
  message="I love snacks"
  key={state.Transition.name}
  autoHideDuration={1200}
/>
```

:::details TransitionsSnackbar.tsx（コードの全体、69行）
```tsx:TransitionsSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Fade from '@mui/material/Fade';
import type { SlideProps } from '@mui/material/Slide';
import Slide from '@mui/material/Slide';
import type { GrowProps } from '@mui/material/Grow';
import Grow from '@mui/material/Grow';
import type { TransitionProps } from '@mui/material/transitions';

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

function GrowTransition(props: GrowProps) {
  return <Grow {...props} />;
}

export default function TransitionsSnackbar() {
  const [state, setState] = React.useState<{
    open: boolean;
    Transition: React.ComponentType<
      TransitionProps & {
        children: React.ReactElement<any, any>;
      }
    >;
  }>({
    open: false,
    Transition: Fade,
  });

  const handleClick =
    (
      Transition: React.ComponentType<
        TransitionProps & {
          children: React.ReactElement<any, any>;
        }
      >,
    ) =>
    () => {
      setState({
        open: true,
        Transition,
      });
    };

  const handleClose = () => {
    setState({
      ...state,
      open: false,
    });
  };

  return (
    <div>
      <Button onClick={handleClick(GrowTransition)}>Grow Transition</Button>
      <Button onClick={handleClick(Fade)}>Fade Transition</Button>
      <Button onClick={handleClick(SlideTransition)}>Slide Transition</Button>
      <Snackbar
        open={state.open}
        onClose={handleClose}
        slots={{ transition: state.Transition }}
        message="I love snacks"
        key={state.Transition.name}
        autoHideDuration={1200}
      />
    </div>
  );
}
```
:::

## カスタマイズ（Customization）

### 外側のクリックの既定の動きを止める（Preventing default click away event）

既定のonClickAwayの動きを止めたい場合は、イベントの`defaultMuiPrevented`のプロパティを`true`にします。

```jsx
<Snackbar
  slotProps={{
    clickAwayListener: {
      onClickAway: (event) => {
        // Prevent's default 'onClickAway' behavior.
        event.defaultMuiPrevented = true;
      },
    },
  }}
/>
```

### Alertと組み合わせる（Use with Alerts）

ある程度の深刻さを伝えるメッセージには、Snackbarの中でAlertを使います。

デモ「CustomizedSnackbars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-alerts)）

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
  <Alert
    onClose={handleClose}
    severity="success"
    variant="filled"
    sx={{ width: '100%' }}
  >
    This is a success Alert inside a Snackbar!
  </Alert>
</Snackbar>
```

:::details CustomizedSnackbars.tsx（コードの全体、40行）
```tsx:CustomizedSnackbars.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function CustomizedSnackbars() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event?: React.SyntheticEvent | Event | null,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          This is a success Alert inside a Snackbar!
        </Alert>
      </Snackbar>
    </div>
  );
}
```
:::

### フローティングアクションボタンと組み合わせる（Use with Floating Action Buttons）

モバイルで[フローティングアクションボタン](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#%E3%83%95%E3%83%AD%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%9C%E3%82%BF%E3%83%B3%EF%BC%88floating-action-button%EF%BC%89)を使っている場合、Material Designは、次のデモのように、スナックバーをそのすぐ上に置くことを勧めています。

デモ「FabIntegrationSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-floating-action-buttons)）

:::details FabIntegrationSnackbar.tsx（コード、69行）
```tsx:FabIntegrationSnackbar.tsx
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import Snackbar from '@mui/material/Snackbar';

export default function FabIntegrationSnackbar() {
  return (
    <React.Fragment>
      <CssBaseline />
      <GlobalStyles
        styles={(theme) => ({
          body: { backgroundColor: theme.palette.background.paper },
        })}
      />
      <div>
        <AppBar position="static" color="primary">
          <Toolbar>
            <IconButton
              edge="start"
              sx={{ mr: 2 }}
              color="inherit"
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              component="div"
              sx={{
                color: 'inherit',
              }}
            >
              App bar
            </Typography>
          </Toolbar>
        </AppBar>
        <Fab
          color="secondary"
          sx={(theme) => ({
            position: 'absolute',
            bottom: theme.spacing(2),
            right: theme.spacing(2),
          })}
        >
          <AddIcon />
        </Fab>
        <Snackbar
          open
          autoHideDuration={6000}
          message="Archived"
          action={
            <Button color="inherit" size="small">
              Undo
            </Button>
          }
          sx={{ bottom: { xs: 90, sm: 0 } }}
        />
      </div>
    </React.Fragment>
  );
}
```
:::

## よくある例（Common examples）

### Dialogと組み合わせる（Use with Dialogs）

[Dialog](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-dialogs#%E3%83%80%E3%82%A4%E3%82%A2%E3%83%AD%E3%82%B0%EF%BC%88dialog%EF%BC%89)の中でSnackbarが開いているときは、Dialogの`onClose`のコールバックで`escapeKeyDown`の理由を扱い、先にSnackbarを閉じます。Snackbarが閉じたあと、次に`Escape`を押すとDialogが閉じます。

デモ「DialogSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-dialogs)）

:::details DialogSnackbar.tsx（コード、64行）
```tsx:DialogSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Snackbar from '@mui/material/Snackbar';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';

export default function DialogSnackbar() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSnackbarOpen(false);
  };

  const handleSnackbarClose = (
    _event: React.SyntheticEvent | Event,
    reason: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <React.Fragment>
      <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
      <Dialog
        open={dialogOpen}
        onClose={(_event, reason) => {
          if (reason === 'escapeKeyDown' && snackbarOpen) {
            setSnackbarOpen(false);
            return;
          }
          handleDialogClose();
        }}
        aria-labelledby="snackbar-dialog-title"
        aria-describedby="snackbar-dialog-description"
      >
        <DialogTitle id="snackbar-dialog-title">Snackbar in a dialog</DialogTitle>
        <DialogContent>
          <DialogContentText id="snackbar-dialog-description">
            Show the snackbar, then press Escape to close it. Press Escape again to
            close the dialog.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Close</Button>
          <Button onClick={() => setSnackbarOpen(true)}>Show snackbar</Button>
        </DialogActions>
        <Snackbar
          open={snackbarOpen}
          onClose={handleSnackbarClose}
          message="Press Escape to close this snackbar"
        />
      </Dialog>
    </React.Fragment>
  );
}
```
:::

### 続けて出すSnackbar（Consecutive Snackbars）

このデモは、続けて出るアニメーションを使い、複数のSnackbarを積み重ねずに表示する方法を示します。

デモ「ConsecutiveSnackbars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#consecutive-snackbars)）

:::details ConsecutiveSnackbars.tsx（コード、79行）
```tsx:ConsecutiveSnackbars.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export interface SnackbarMessage {
  message: string;
  key: number;
}

export default function ConsecutiveSnackbars() {
  const [snackPack, setSnackPack] = React.useState<readonly SnackbarMessage[]>([]);
  const [open, setOpen] = React.useState(false);
  const [messageInfo, setMessageInfo] = React.useState<SnackbarMessage | undefined>(
    undefined,
  );

  React.useEffect(() => {
    if (snackPack.length && !messageInfo) {
      // Set a new snack when we don't have an active one
      setMessageInfo({ ...snackPack[0] });
      setSnackPack((prev) => prev.slice(1));
      setOpen(true);
    } else if (snackPack.length && messageInfo && open) {
      // Close an active snack when a new one is added
      setOpen(false);
    }
  }, [snackPack, messageInfo, open]);

  const handleClick = (message: string) => () => {
    setSnackPack((prev) => [...prev, { message, key: new Date().getTime() }]);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  const handleExited = () => {
    setMessageInfo(undefined);
  };

  return (
    <div>
      <Button onClick={handleClick('Message A')}>Show message A</Button>
      <Button onClick={handleClick('Message B')}>Show message B</Button>
      <Snackbar
        key={messageInfo ? messageInfo.key : undefined}
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        slotProps={{ transition: { onExited: handleExited } }}
        message={messageInfo ? messageInfo.message : undefined}
        action={
          <React.Fragment>
            <Button color="secondary" size="small" onClick={handleClose}>
              UNDO
            </Button>
            <IconButton
              aria-label="close"
              color="inherit"
              sx={{ p: 0.5 }}
              onClick={handleClose}
            >
              <CloseIcon />
            </IconButton>
          </React.Fragment>
        }
      />
    </div>
  );
}
```
:::

## 補助のコンポーネント（Supplementary components）

### notistack

![stars](https://img.shields.io/github/stars/iamhosseindhv/notistack.svg?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/notistack.svg)

[notistack](https://github.com/iamhosseindhv/notistack)は命令的なAPIを持ち、開いた状態と閉じた状態を扱わなくても、複数のSnackbarを縦に積み重ねられます。Material Designのガイドラインでは勧められていませんが、よく使われる形です。

デモ「IntegrationNotistack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#notistack)）

```tsx
<SnackbarProvider maxSnack={3}>
  <MyApp />
</SnackbarProvider>
```

:::details IntegrationNotistack.tsx（コードの全体、32行）
```tsx:IntegrationNotistack.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { VariantType } from 'notistack';
import { SnackbarProvider, useSnackbar } from 'notistack';

function MyApp() {
  const { enqueueSnackbar } = useSnackbar();

  const handleClick = () => {
    enqueueSnackbar('I love snacks.');
  };

  const handleClickVariant = (variant: VariantType) => () => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar('This is a success message!', { variant });
  };

  return (
    <React.Fragment>
      <Button onClick={handleClick}>Show snackbar</Button>
      <Button onClick={handleClickVariant('success')}>Show success snackbar</Button>
    </React.Fragment>
  );
}

export default function IntegrationNotistack() {
  return (
    <SnackbarProvider maxSnack={3}>
      <MyApp />
    </SnackbarProvider>
  );
}
```
:::

:::message alert
notistackを使うと、Snackbarを[`Escape`を押して閉じる](#%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B7%E3%83%93%E3%83%AA%E3%83%86%E3%82%A3%EF%BC%88accessibility%EF%BC%89-1)ことができなくなる点に注意してください。
:::

## アクセシビリティ（Accessibility）

利用者は、`Escape`を押してSnackbarを閉じられるようにすべきです。同時に複数のSnackbarが表示されていて、`Escape`でいま開いている中で最も古いものだけを閉じたい場合は、`onClose`のpropの中で`event.preventDefault`を呼びます。

```jsx
export default function MyComponent() {
  const [open, setOpen] = React.useState(true);

  return (
    <React.Fragment>
      <Snackbar
        open={open}
        onClose={(event, reason) => {
          // `reason === 'escapeKeyDown'` if `Escape` was pressed
          setOpen(false);
          // call `event.preventDefault` to only close one Snackbar at a time.
        }}
      />
      <Snackbar open={open} onClose={() => setOpen(false)} />
    </React.Fragment>
  );
}
```

## 構造（Anatomy）

Snackbarコンポーネントは、ルートの`<div>`でできていて、その中にSnackbar Contentや、ほかの任意の部品（ボタンや装飾など）の要素を入れます。

```html
<div role="presentation" class="MuiSnackbar-root">
  <div class="MuiPaper-root MuiSnackbarContent-root" role="alert">
    <div class="MuiSnackbarContent-message">
      <!-- Snackbar content goes here -->
    </div>
  </div>
</div>
```

# APIリファレンス

## Alert API

ReactのAlertコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](#%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%88%EF%BC%88alert%EF%BC%89)

### インポート（Import）
```jsx
import Alert from '@mui/material/Alert';
// or
import { Alert } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#paper-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、アラートの末尾に描画されます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定のラベルを上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| color | 'error'\| 'info'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。渡されない場合は、severity propから値を取ります。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| icon | node | \- | 子要素の前に表示するアイコンを上書きします。指定しなければ、アイコンはseverity propの値に応じて決まります。falseにするとアイコンを取り除きます。 |
| iconMapping | { error?: node, info?: node, success?: node, warning?: node } | \- | このコンポーネントは、severity propの値をそれぞれのアイコンに対応させます。たとえばsuccessは<SuccessOutlined>です。この対応を変えたい場合は、独自の対応を渡せます。または、icon propで表示するアイコンを上書きできます。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。これを渡し、action propを指定していない場合は、閉じるアイコンのボタンが表示され、クリックするとこのコールバックが呼ばれます。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| severity | 'error'\| 'info'\| 'success'\| 'warning'\| string | 'success' | アラートの重要度です。使う色とアイコンが決まります。 |
| slotProps | { action?: func\| object, closeButton?: func\| object, closeIcon?: func\| object, icon?: func\| object, message?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { action?: elementType, closeButton?: elementType, closeIcon?: elementType, icon?: elementType, message?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Alertでも[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#paper-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiAlert`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAlert-root | Paper | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiAlert-icon | div | iconスロットをレンダーするコンポーネントです。 |
| message | .MuiAlert-message | div | messageスロットを描画するコンポーネントです。 |
| action | .MuiAlert-action | div | actionスロットをレンダーするコンポーネントです。 |
| closeButton |  | IconButton | 閉じるボタンを描画するコンポーネントです。 |
| closeIcon |  | svg | 閉じるアイコンを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlert-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Alert/Alert.js)を見ることを検討してください。

## AlertTitle API

ReactのAlertTitleコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](#%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%88%EF%BC%88alert%EF%BC%89)

### インポート（Import）
```jsx
import AlertTitle from '@mui/material/AlertTitle';
// or
import { AlertTitle } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、AlertTitleでも[Typography](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-typography#typography-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlertTitle-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AlertTitle/AlertTitle.js)を見ることを検討してください。

## Snackbar API

ReactのSnackbarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](#%E3%82%B9%E3%83%8A%E3%83%83%E3%82%AF%E3%83%90%E3%83%BC%EF%BC%88snackbar%EF%BC%89)

### インポート（Import）
```jsx
import Snackbar from '@mui/material/Snackbar';
// or
import { Snackbar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right', vertical: 'bottom'\| 'top' } | { vertical: 'bottom', horizontal: 'left' } | Snackbarの基準の位置です。小さい画面では、コンポーネントは使える幅いっぱいに広がり、横方向の配置は無視されます。 |
| autoHideDuration | number | null | onClose関数を自動で呼ぶまでに待つミリ秒数です。onCloseでは、open propの状態を変えてSnackbarを隠してください。この動作は、既定値のnullでは無効です。 |
| children | element | \- | SnackbarContentコンポーネントを置き換えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| disableWindowBlurListener | bool | false | trueの場合、ウィンドウにフォーカスが無くても、autoHideDurationのタイマーが切れます。 |
| key | any | \- | 親でレンダーする1つの<Snackbar/>で複数のスナックバーを続けて表示する場合は、key propを付けて、各メッセージが別々に扱われるようにしてください。たとえば<Snackbar key={message} />のように使います。そうしないと、メッセージがその場で更新され、autoHideDurationなどの機能に影響することがあります。 |
| message | node | \- | 表示するメッセージです。 |
| onClose | func\| \- | Callback fired when the component requests to be closed. Typically onClose is used to set state in the parent component, which is used to control the Snackbar open prop. The reason parameter can optionally be used to control the response to onClose, for example ignoring clickaway.Signature:function(event: React.SyntheticEvent<any> \| Event | null, reason: string) => void。eventはコールバックのイベントの発生元で、autoHideDurationが過ぎた場合はnullです。reasonは"timeout"（autoHideDurationが過ぎた）、"clickaway"、"escapeKeyDown"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| resumeHideDuration | number | \- | 利用者の操作のあと、閉じるまでに待つミリ秒数です。autoHideDuration propを指定していない場合は何もしません。autoHideDuration propを指定していてresumeHideDurationを指定していない場合は、autoHideDuration / 2ミリ秒を既定値にします。 |
| slotProps | { clickAwayListener?: func\| object, content?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { clickAwayListener?: elementType, content?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSnackbar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSnackbar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| content |  | SnackbarContent | contentスロットをレンダーするコンポーネントです。 |
| clickAwayListener |  | ClickAwayListener | clickAwayListenerスロットを描画するコンポーネントです。 |
| transition |  | Grow | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-utils#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%AE%E3%82%B9%E3%83%AD%E3%83%83%E3%83%88%EF%BC%88transition-slots%EF%BC%89)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbar-anchorOriginBottomCenter | anchorOriginBottomCenter | anchorOrigin={{ 'bottom', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopCenter | anchorOriginTopCenter | anchorOrigin={{ 'top', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)を見ることを検討してください。

## SnackbarContent API

ReactのSnackbarContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](#%E3%82%B9%E3%83%8A%E3%83%83%E3%82%AF%E3%83%90%E3%83%BC%EF%BC%88snackbar%EF%BC%89)

### インポート（Import）
```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
// or
import { SnackbarContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#paper-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| message | node | \- | 表示するメッセージです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SnackbarContentでも[Paper](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-cards#paper-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiSnackbarContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbarContent-action | action | actionが渡された場合に、actionのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-message | message | メッセージのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SnackbarContent/SnackbarContent.js)を見ることを検討してください。
