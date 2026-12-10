---
title: "部品：Checkbox・Radio Group・Switch"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](https://mui.com/material-ui/react-switch/)
- [Checkbox API](https://mui.com/material-ui/api/checkbox/)
- [FormControlLabel API](https://mui.com/material-ui/api/form-control-label/)
- [FormGroup API](https://mui.com/material-ui/api/form-group/)
- [FormLabel API](https://mui.com/material-ui/api/form-label/)
- [Radio API](https://mui.com/material-ui/api/radio/)
- [RadioGroup API](https://mui.com/material-ui/api/radio-group/)
- [Switch API](https://mui.com/material-ui/api/switch/)
:::

# チェックボックス（Checkbox）

チェックボックスを使うと、利用者は組の中から1つ以上の項目を選べます。

チェックボックスは、選択肢をオンにしたりオフにしたりするのに使えます。

複数の選択肢をリストで表示する場合は、オン・オフのスイッチの代わりにチェックボックスを使うと、場所を節約できます。選択肢が1つだけの場合は、チェックボックスを避け、オン・オフのスイッチを使ってください。

:::message
【この本の注釈】このページの要点
- ラベルは`FormControlLabel`で付け、複数のチェックボックスは`FormGroup`でまとめます
- 制御された使い方では、`checked`と`onChange`を渡します
- 見た目だけの第3の状態として、未確定（indeterminate）を表示できます
- ラベルを使えないときは、`slotProps.input`で`aria-label`などをinput要素に付けます
:::

## 基本のチェックボックス（Basic checkboxes）

デモ「Checkboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#basic-checkboxes)）

```tsx
<Checkbox {...label} defaultChecked />
<Checkbox {...label} />
<Checkbox {...label} disabled />
<Checkbox {...label} disabled checked />
```

:::details Checkboxes.tsx（コードの全体、14行）
```tsx:Checkboxes.tsx
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function Checkboxes() {
  return (
    <div>
      <Checkbox {...label} defaultChecked />
      <Checkbox {...label} />
      <Checkbox {...label} disabled />
      <Checkbox {...label} disabled checked />
    </div>
  );
}
```
:::

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Checkbox`にラベルを付けられます。

デモ「CheckboxLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#label)）

```tsx
<FormGroup>
  <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
  <FormControlLabel required control={<Checkbox />} label="Required" />
  <FormControlLabel disabled control={<Checkbox />} label="Disabled" />
</FormGroup>
```

:::details CheckboxLabels.tsx（コードの全体、13行）
```tsx:CheckboxLabels.tsx
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function CheckboxLabels() {
  return (
    <FormGroup>
      <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
      <FormControlLabel required control={<Checkbox />} label="Required" />
      <FormControlLabel disabled control={<Checkbox />} label="Disabled" />
    </FormGroup>
  );
}
```
:::

## 大きさ（Size）

チェックボックスの大きさを変えるには、`size` propを使うか、SVGのアイコンのフォントの大きさをカスタマイズします。

デモ「SizeCheckboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#size)）

```tsx
<Checkbox {...label} defaultChecked size="small" />
<Checkbox {...label} defaultChecked />
<Checkbox
  {...label}
  defaultChecked
  sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
/>
```

:::details SizeCheckboxes.tsx（コードの全体、17行）
```tsx:SizeCheckboxes.tsx
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function SizeCheckboxes() {
  return (
    <div>
      <Checkbox {...label} defaultChecked size="small" />
      <Checkbox {...label} defaultChecked />
      <Checkbox
        {...label}
        defaultChecked
        sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
      />
    </div>
  );
}
```
:::

## 色（Color）

デモ「ColorCheckboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#color)）

```tsx
<Checkbox {...label} defaultChecked />
<Checkbox {...label} defaultChecked color="secondary" />
<Checkbox {...label} defaultChecked color="success" />
<Checkbox {...label} defaultChecked color="default" />
<Checkbox
  {...label}
  defaultChecked
  sx={{
    color: pink[800],
    '&.Mui-checked': {
      color: pink[600],
    },
  }}
/>
```

:::details ColorCheckboxes.tsx（コードの全体、25行）
```tsx:ColorCheckboxes.tsx
import { pink } from '@mui/material/colors';
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function ColorCheckboxes() {
  return (
    <div>
      <Checkbox {...label} defaultChecked />
      <Checkbox {...label} defaultChecked color="secondary" />
      <Checkbox {...label} defaultChecked color="success" />
      <Checkbox {...label} defaultChecked color="default" />
      <Checkbox
        {...label}
        defaultChecked
        sx={{
          color: pink[800],
          '&.Mui-checked': {
            color: pink[600],
          },
        }}
      />
    </div>
  );
}
```
:::

## アイコン（Icon）

デモ「IconCheckboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#icon)）

```tsx
<Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} />
<Checkbox
  {...label}
  icon={<BookmarkBorderIcon />}
  checkedIcon={<BookmarkIcon />}
/>
```

:::details IconCheckboxes.tsx（コードの全体、20行）
```tsx:IconCheckboxes.tsx
import Checkbox from '@mui/material/Checkbox';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function IconCheckboxes() {
  return (
    <div>
      <Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} />
      <Checkbox
        {...label}
        icon={<BookmarkBorderIcon />}
        checkedIcon={<BookmarkIcon />}
      />
    </div>
  );
}
```
:::

## 制御された使い方（Controlled）

`checked`と`onChange`のpropsで、チェックボックスを制御できます。

デモ「ControlledCheckbox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#controlled)）

```tsx
<Checkbox
  checked={checked}
  onChange={handleChange}
  slotProps={{
    input: { 'aria-label': 'controlled' },
  }}
/>
```

:::details ControlledCheckbox.tsx（コードの全体、20行）
```tsx:ControlledCheckbox.tsx
import * as React from 'react';
import Checkbox from '@mui/material/Checkbox';

export default function ControlledCheckbox() {
  const [checked, setChecked] = React.useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <Checkbox
      checked={checked}
      onChange={handleChange}
      slotProps={{
        input: { 'aria-label': 'controlled' },
      }}
    />
  );
}
```
:::

## 未確定（Indeterminate）

フォームの中で、チェックボックスのinputが持てる状態は、チェックありとチェックなしの2つだけです。値を送信するか、しないかのどちらかです。見た目の上では、チェックボックスは、チェックあり、チェックなし、未確定の3つの状態を取れます。

未確定のアイコンは、`indeterminateIcon` propで変えられます。

デモ「IndeterminateCheckbox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#indeterminate)）

```tsx
<FormControlLabel
  label="Parent"
  control={
    <Checkbox
      checked={checked[0] && checked[1]}
      indeterminate={checked[0] !== checked[1]}
      onChange={handleChange1}
    />
  }
/>
{children}
```

:::details IndeterminateCheckbox.tsx（コードの全体、49行）
```tsx:IndeterminateCheckbox.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function IndeterminateCheckbox() {
  const [checked, setChecked] = React.useState([true, false]);

  const handleChange1 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, event.target.checked]);
  };

  const handleChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, checked[1]]);
  };

  const handleChange3 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([checked[0], event.target.checked]);
  };

  const children = (
    <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
      <FormControlLabel
        label="Child 1"
        control={<Checkbox checked={checked[0]} onChange={handleChange2} />}
      />
      <FormControlLabel
        label="Child 2"
        control={<Checkbox checked={checked[1]} onChange={handleChange3} />}
      />
    </Box>
  );

  return (
    <div>
      <FormControlLabel
        label="Parent"
        control={
          <Checkbox
            checked={checked[0] && checked[1]}
            indeterminate={checked[0] !== checked[1]}
            onChange={handleChange1}
          />
        }
      />
      {children}
    </div>
  );
}
```
:::

:::message alert
未確定を設定したとき、`checked` propの値は、フォームで送信される値にしか影響しません。アクセシビリティやUXには影響しません。
:::

:::message
【この本の注釈】補足：未確定の状態は`indeterminate` propで設定します。`true`にすると、ネイティブのinput要素も未確定の状態になり、input要素には`data-indeterminate`属性が付きます（根拠：MUI v9.6.0のCheckboxの型と実装）。
:::

## FormGroup

`FormGroup`は、選択のコントロールのコンポーネントをまとめるのに役立つラッパーです。

デモ「CheckboxesGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#formgroup)）

:::details CheckboxesGroup.tsx（コード、85行）
```tsx:CheckboxesGroup.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';

export default function CheckboxesGroup() {
  const [state, setState] = React.useState({
    gilad: true,
    jason: false,
    antoine: false,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  const { gilad, jason, antoine } = state;
  const error = [gilad, jason, antoine].filter((v) => v).length !== 2;

  return (
    <Box sx={{ display: 'flex' }}>
      <FormControl sx={{ m: 3 }} component="fieldset" variant="standard">
        <FormLabel component="legend">Assign responsibility</FormLabel>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox checked={gilad} onChange={handleChange} name="gilad" />
            }
            label="Gilad Gray"
          />
          <FormControlLabel
            control={
              <Checkbox checked={jason} onChange={handleChange} name="jason" />
            }
            label="Jason Killian"
          />
          <FormControlLabel
            control={
              <Checkbox checked={antoine} onChange={handleChange} name="antoine" />
            }
            label="Antoine Llorca"
          />
        </FormGroup>
        <FormHelperText>Be careful</FormHelperText>
      </FormControl>
      <FormControl
        required
        error={error}
        component="fieldset"
        sx={{ m: 3 }}
        variant="standard"
      >
        <FormLabel component="legend">Pick two</FormLabel>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox checked={gilad} onChange={handleChange} name="gilad" />
            }
            label="Gilad Gray"
          />
          <FormControlLabel
            control={
              <Checkbox checked={jason} onChange={handleChange} name="jason" />
            }
            label="Jason Killian"
          />
          <FormControlLabel
            control={
              <Checkbox checked={antoine} onChange={handleChange} name="antoine" />
            }
            label="Antoine Llorca"
          />
        </FormGroup>
        <FormHelperText>You can display an error</FormHelperText>
      </FormControl>
    </Box>
  );
}
```
:::

## ラベルの位置（Label placement）

ラベルの位置を変えられます。

デモ「FormControlLabelPosition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#label-placement)）

```tsx:FormControlLabelPosition.tsx
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPosition() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Label placement</FormLabel>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Checkbox />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Checkbox />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}
```

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

デモ「CustomizedCheckbox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#customization)）

```tsx
<BpCheckbox />
<BpCheckbox defaultChecked />
<BpCheckbox disabled />
```

:::details CustomizedCheckbox.tsx（コードの全体、77行）
```tsx:CustomizedCheckbox.tsx
import { styled } from '@mui/material/styles';
import type { CheckboxProps } from '@mui/material/Checkbox';
import Checkbox from '@mui/material/Checkbox';

const BpIcon = styled('span')(({ theme }) => ({
  borderRadius: 3,
  width: 16,
  height: 16,
  boxShadow: 'inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)',
  backgroundColor: '#f5f8fa',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
  '.Mui-focusVisible &': {
    outline: '2px auto rgba(19,124,189,.6)',
    outlineOffset: 2,
  },
  'input:hover ~ &': {
    backgroundColor: '#ebf1f5',
    ...theme.applyStyles('dark', {
      backgroundColor: '#30404d',
    }),
  },
  'input:disabled ~ &': {
    boxShadow: 'none',
    background: 'rgba(206,217,224,.5)',
    ...theme.applyStyles('dark', {
      background: 'rgba(57,75,89,.5)',
    }),
  },
  ...theme.applyStyles('dark', {
    boxShadow: '0 0 0 1px rgb(16 22 26 / 40%)',
    backgroundColor: '#394b59',
    backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))',
  }),
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: '#137cbd',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
  '&::before': {
    display: 'block',
    width: 16,
    height: 16,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
      " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
      "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
    content: '""',
  },
  'input:hover ~ &': {
    backgroundColor: '#106ba3',
  },
});

// Inspired by blueprintjs
function BpCheckbox(props: CheckboxProps) {
  return (
    <Checkbox
      sx={{ '&:hover': { bgcolor: 'transparent' } }}
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon />}
      icon={<BpIcon />}
      slotProps={{ input: { 'aria-label': 'Checkbox demo' } }}
      {...props}
    />
  );
}

export default function CustomizedCheckbox() {
  return (
    <div>
      <BpCheckbox />
      <BpCheckbox defaultChecked />
      <BpCheckbox disabled />
    </div>
  );
}
```
:::

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/checkbox)を見てください。

## 使いどころ（When to use）

- [チェックボックスとラジオボタンの比較](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/)
- [チェックボックスとスイッチの比較](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/）

- すべてのフォームのコントロールにはラベルが必要です。ラジオボタン、チェックボックス、スイッチも同じです。ほとんどの場合、`<label>`要素（[FormControlLabel](#formcontrollabel-api)）を使ってラベルを付けます。
- ラベルを使えない場合は、inputのコンポーネントに直接属性を付ける必要があります。この場合は、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を`slotProps.input` propで設定できます。

```jsx
<Checkbox
  value="checkedA"
  slotProps={{
    input: { 'aria-label': 'Checkbox A' },
  }}
/>
```

# ラジオグループ（Radio Group）

Radio Groupを使うと、利用者は選択肢の集まりから1つを選べます。

利用者がすべての選択肢を見る必要があるときは、ラジオボタンを使います。選択肢をたたんでおけるなら、場所を取らない[Selectコンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-select#%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88select%EF%BC%89)を使うことを検討してください。

ラジオボタンでは、最もよく使われる選択肢を既定で選んでおくべきです。

:::message
【この本の注釈】このページの要点
- `RadioGroup`は`Radio`をまとめるラッパーで、扱いやすいAPIとグループのキーボード操作を備えます
- 横に並べるには`row`、制御するには`value`と`onChange`を使います
- ラベルの位置は`FormControlLabel`の`labelPlacement`で変えます
- `useRadioGroup()`フックで、親のラジオグループのコンテキストの値を読めます
- ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力要素に付けます
:::

## ラジオグループ（Radio group）

`RadioGroup`は、`Radio`コンポーネントをまとめるのに役立つラッパーです。扱いやすいAPIと、グループの適切なキーボードのアクセシビリティを備えます。

デモ「RadioButtonsGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#radio-group-2)）

```tsx
<FormControl component="fieldset">
  <FormLabel component="legend" id={`${id}-label`}>
    Gender
  </FormLabel>
  <RadioGroup
    aria-labelledby={`${id}-label`}
    defaultValue="female"
    name="radio-buttons-group"
  >
    <FormControlLabel value="female" control={<Radio />} label="Female" />
    <FormControlLabel value="male" control={<Radio />} label="Male" />
    <FormControlLabel value="other" control={<Radio />} label="Other" />
  </RadioGroup>
</FormControl>
```

:::details RadioButtonsGroup.tsx（コードの全体、26行）
```tsx:RadioButtonsGroup.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function RadioButtonsGroup() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup
        aria-labelledby={`${id}-label`}
        defaultValue="female"
        name="radio-buttons-group"
      >
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

### 向き（Direction）

ボタンを横に並べるには、`row` propを設定します。

デモ「RowRadioButtonsGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#direction)）

```tsx
<FormControl component="fieldset">
  <FormLabel component="legend" id={`${id}-label`}>
    Gender
  </FormLabel>
  <RadioGroup row aria-labelledby={`${id}-label`} name="row-radio-buttons-group">
    <FormControlLabel value="female" control={<Radio />} label="Female" />
    <FormControlLabel value="male" control={<Radio />} label="Male" />
    <FormControlLabel value="other" control={<Radio />} label="Other" />
    <FormControlLabel
      value="disabled"
      disabled
      control={<Radio />}
      label="other"
    />
  </RadioGroup>
</FormControl>
```

:::details RowRadioButtonsGroup.tsx（コードの全体、28行）
```tsx:RowRadioButtonsGroup.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function RowRadioButtonsGroup() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup row aria-labelledby={`${id}-label`} name="row-radio-buttons-group">
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
        <FormControlLabel
          value="disabled"
          disabled
          control={<Radio />}
          label="other"
        />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

### 制御する（Controlled）

`value`と`onChange`のpropsで、ラジオを制御できます。

デモ「ControlledRadioButtonsGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#controlled)）

```tsx
<FormControl component="fieldset">
  <FormLabel component="legend" id={`${id}-label`}>
    Gender
  </FormLabel>
  <RadioGroup
    aria-labelledby={`${id}-label`}
    name="controlled-radio-buttons-group"
    value={value}
    onChange={handleChange}
  >
    <FormControlLabel value="female" control={<Radio />} label="Female" />
    <FormControlLabel value="male" control={<Radio />} label="Male" />
  </RadioGroup>
</FormControl>
```

:::details ControlledRadioButtonsGroup.tsx（コードの全体、32行）
```tsx:ControlledRadioButtonsGroup.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function ControlledRadioButtonsGroup() {
  const id = React.useId();
  const [value, setValue] = React.useState('female');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup
        aria-labelledby={`${id}-label`}
        name="controlled-radio-buttons-group"
        value={value}
        onChange={handleChange}
      >
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

## 単独のラジオボタン（Standalone radio buttons）

`Radio`は、RadioGroupのラッパーを使わずに単独でも使えます。

デモ「RadioButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#standalone-radio-buttons)）

```tsx
<Radio
  checked={selectedValue === 'a'}
  onChange={handleChange}
  value="a"
  name="radio-buttons"
  slotProps={{ input: { 'aria-label': 'A' } }}
/>
<Radio
  checked={selectedValue === 'b'}
  onChange={handleChange}
  value="b"
  name="radio-buttons"
  slotProps={{ input: { 'aria-label': 'B' } }}
/>
```

:::details RadioButtons.tsx（コードの全体、29行）
```tsx:RadioButtons.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';

export default function RadioButtons() {
  const [selectedValue, setSelectedValue] = React.useState('a');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div>
      <Radio
        checked={selectedValue === 'a'}
        onChange={handleChange}
        value="a"
        name="radio-buttons"
        slotProps={{ input: { 'aria-label': 'A' } }}
      />
      <Radio
        checked={selectedValue === 'b'}
        onChange={handleChange}
        value="b"
        name="radio-buttons"
        slotProps={{ input: { 'aria-label': 'B' } }}
      />
    </div>
  );
}
```
:::

## 大きさ（Size）

ラジオの大きさを変えるには、`size` propを使うか、SVGのアイコンのフォントの大きさをカスタマイズします。

デモ「SizeRadioButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#size)）

```tsx
<Radio {...controlProps('a')} size="small" />
<Radio {...controlProps('b')} />
<Radio
  {...controlProps('c')}
  sx={{
    '& .MuiSvgIcon-root': {
      fontSize: 28,
    },
  }}
/>
```

:::details SizeRadioButtons.tsx（コードの全体、32行）
```tsx:SizeRadioButtons.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';

export default function SizeRadioButtons() {
  const [selectedValue, setSelectedValue] = React.useState('a');
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  const controlProps = (item: string) => ({
    checked: selectedValue === item,
    onChange: handleChange,
    value: item,
    name: 'size-radio-button-demo',
    slotProps: { input: { 'aria-label': item } },
  });

  return (
    <div>
      <Radio {...controlProps('a')} size="small" />
      <Radio {...controlProps('b')} />
      <Radio
        {...controlProps('c')}
        sx={{
          '& .MuiSvgIcon-root': {
            fontSize: 28,
          },
        }}
      />
    </div>
  );
}
```
:::

## 色（Color）

デモ「ColorRadioButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#color)）

```tsx
<Radio {...controlProps('a')} />
<Radio {...controlProps('b')} color="secondary" />
<Radio {...controlProps('c')} color="success" />
<Radio {...controlProps('d')} color="default" />
<Radio
  {...controlProps('e')}
  sx={{
    color: pink[800],
    '&.Mui-checked': {
      color: pink[600],
    },
  }}
/>
```

:::details ColorRadioButtons.tsx（コードの全体、37行）
```tsx:ColorRadioButtons.tsx
import * as React from 'react';
import { pink } from '@mui/material/colors';
import Radio from '@mui/material/Radio';

export default function ColorRadioButtons() {
  const [selectedValue, setSelectedValue] = React.useState('a');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  const controlProps = (item: string) => ({
    checked: selectedValue === item,
    onChange: handleChange,
    value: item,
    name: 'color-radio-button-demo',
    slotProps: { input: { 'aria-label': item } },
  });

  return (
    <div>
      <Radio {...controlProps('a')} />
      <Radio {...controlProps('b')} color="secondary" />
      <Radio {...controlProps('c')} color="success" />
      <Radio {...controlProps('d')} color="default" />
      <Radio
        {...controlProps('e')}
        sx={{
          color: pink[800],
          '&.Mui-checked': {
            color: pink[600],
          },
        }}
      />
    </div>
  );
}
```
:::

## ラベルの位置（Label placement）

ラベルの位置は、`FormControlLabel`コンポーネントの`labelPlacement` propで変えられます。

デモ「FormControlLabelPlacement」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#label-placement)）

```tsx:FormControlLabelPlacement.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPlacement() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Label placement
      </FormLabel>
      <RadioGroup
        row
        aria-labelledby={`${id}-label`}
        name="position"
        defaultValue="top"
      >
        <FormControlLabel
          value="bottom"
          control={<Radio />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel value="end" control={<Radio />} label="End" />
      </RadioGroup>
    </FormControl>
  );
}
```

## エラーを表示する（Show error）

一般に、ラジオボタンでは既定で値を選んでおくべきです。そうでない場合は、フォームを送信したときに値が選ばれていなければ、エラーを表示できます。

デモ「ErrorRadios」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#show-error)）

:::details ErrorRadios.tsx（コード、64行）
```tsx:ErrorRadios.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Button from '@mui/material/Button';

export default function ErrorRadios() {
  const id = React.useId();
  const [value, setValue] = React.useState('');
  const [error, setError] = React.useState(false);
  const [helperText, setHelperText] = React.useState('Choose wisely');

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setError(false);
    setHelperText('Choose wisely');
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (value === 'best') {
      setHelperText('You got it!');
      setError(false);
    } else if (value === 'worst') {
      setHelperText('Sorry, wrong answer!');
      setError(true);
    } else {
      setHelperText('Please select an option.');
      setError(true);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormControl
        component="fieldset"
        sx={{ m: 3 }}
        error={error}
        variant="standard"
      >
        <FormLabel component="legend" id={`${id}-label`}>
          Pop quiz: MUI is…
        </FormLabel>
        <RadioGroup
          aria-labelledby={`${id}-label`}
          name="quiz"
          value={value}
          onChange={handleRadioChange}
        >
          <FormControlLabel value="best" control={<Radio />} label="The best!" />
          <FormControlLabel value="worst" control={<Radio />} label="The worst." />
        </RadioGroup>
        <FormHelperText>{helperText}</FormHelperText>
        <Button sx={{ mt: 1, mr: 1 }} type="submit" variant="outlined">
          Check Answer
        </Button>
      </FormControl>
    </form>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

デモ「CustomizedRadios」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#customization)）

:::details CustomizedRadios.tsx（コード、110行）
```tsx:CustomizedRadios.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { RadioProps } from '@mui/material/Radio';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

const BpIcon = styled('span')(({ theme }) => ({
  borderRadius: '50%',
  width: 16,
  height: 16,
  boxShadow: 'inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)',
  backgroundColor: '#f5f8fa',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
  '.Mui-focusVisible &': {
    outline: '2px auto rgba(19,124,189,.6)',
    outlineOffset: 2,
  },
  'input:hover ~ &': {
    backgroundColor: '#ebf1f5',
    ...theme.applyStyles('dark', {
      backgroundColor: '#30404d',
    }),
  },
  'input:disabled ~ &': {
    boxShadow: 'none',
    background: 'rgba(206,217,224,.5)',
    ...theme.applyStyles('dark', {
      background: 'rgba(57,75,89,.5)',
    }),
    '@media (forced-colors: active)': {
      outline: '1px solid GrayText',
    },
  },
  '@media (forced-colors: active)': {
    outline: '1px solid ButtonText',
  },
  ...theme.applyStyles('dark', {
    boxShadow: '0 0 0 1px rgb(16 22 26 / 40%)',
    backgroundColor: '#394b59',
    backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))',
  }),
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: '#137cbd',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
  '&::before': {
    display: 'block',
    width: 16,
    height: 16,
    backgroundImage: 'radial-gradient(#fff,#fff 28%,transparent 32%)',
    content: '""',
    '@media (forced-colors: active)': {
      backgroundImage: 'none',
      backgroundColor: 'ButtonText',
      borderRadius: '50%',
      width: 8,
      height: 8,
      margin: 4,
    },
  },
  'input:hover ~ &': {
    backgroundColor: '#106ba3',
  },
  '@media (forced-colors: active)': {
    outline: '2px solid ButtonText',
  },
});

// Inspired by blueprintjs
function BpRadio(props: RadioProps) {
  return (
    <Radio
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon />}
      icon={<BpIcon />}
      {...props}
    />
  );
}

export default function CustomizedRadios() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup
        defaultValue="female"
        aria-labelledby={`${id}-label`}
        name="customized-radios"
      >
        <FormControlLabel value="female" control={<BpRadio />} label="Female" />
        <FormControlLabel value="male" control={<BpRadio />} label="Male" />
        <FormControlLabel value="other" control={<BpRadio />} label="Other" />
        <FormControlLabel
          value="disabled"
          disabled
          control={<BpRadio />}
          label="(Disabled option)"
        />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

## `useRadioGroup`

高度なカスタマイズのために、`useRadioGroup()`フックが公開されています。このフックは、親のラジオグループのコンテキストの値を返します。Radioコンポーネントは、内部でこのフックを使っています。

### API

```jsx
import { useRadioGroup } from '@mui/material/RadioGroup';
```

#### 返り値（Returns）

`value`（_object_）：

- `value.name`（_string_ [省略可]）：コントロールの値を参照するのに使う名前です。
- `value.onChange`（_func_ [省略可]）：ラジオボタンが選ばれたときに呼ばれるコールバックです。
- `value.value`（_any_ [省略可]）：選ばれたラジオボタンの値です。

#### 例（Example）

デモ「UseRadioGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#example)）

```tsx
<RadioGroup name="use-radio-group" defaultValue="first">
  <MyFormControlLabel value="first" label="First" control={<Radio />} />
  <MyFormControlLabel value="second" label="Second" control={<Radio />} />
</RadioGroup>
```

:::details UseRadioGroup.tsx（コードの全体、45行）
```tsx:UseRadioGroup.tsx
import { styled } from '@mui/material/styles';
import RadioGroup, { useRadioGroup } from '@mui/material/RadioGroup';
import type { FormControlLabelProps } from '@mui/material/FormControlLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';

interface StyledFormControlLabelProps extends FormControlLabelProps {
  checked: boolean;
}

const StyledFormControlLabel = styled((props: StyledFormControlLabelProps) => (
  <FormControlLabel {...props} />
))(({ theme }) => ({
  variants: [
    {
      props: { checked: true },
      style: {
        '.MuiFormControlLabel-label': {
          color: theme.palette.primary.main,
        },
      },
    },
  ],
}));

function MyFormControlLabel(props: FormControlLabelProps) {
  const radioGroup = useRadioGroup();

  let checked = false;

  if (radioGroup) {
    checked = radioGroup.value === props.value;
  }

  return <StyledFormControlLabel checked={checked} {...props} />;
}

export default function UseRadioGroup() {
  return (
    <RadioGroup name="use-radio-group" defaultValue="first">
      <MyFormControlLabel value="first" label="First" control={<Radio />} />
      <MyFormControlLabel value="second" label="Second" control={<Radio />} />
    </RadioGroup>
  );
}
```
:::

## 使う場面（When to use）

- [チェックボックスとラジオボタンの違い（Checkboxes vs. Radio Buttons）](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/)

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/radio/）

- ラジオボタン、チェックボックス、スイッチを含め、フォームのコントロールにはすべてラベルを付けるべきです。ほとんどの場合、これは`<label>`要素（[FormControlLabel](#formcontrollabel-api)）を使って行います。

- ラベルを使えないときは、入力のコンポーネントに直接属性を足す必要があります。この場合、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を`slotProps.input`のプロパティで当てられます。

```jsx
<Radio
  value="radioA"
  slotProps={{
    input: { 'aria-label': 'Radio A' },
  }}
/>
```

# スイッチ（Switch）

スイッチは、1つの設定の状態をオンとオフで切り替えます。

モバイルで設定を変えるときは、スイッチを使うのが望ましい方法です。スイッチが何を切り替えるのかと、いまどの状態なのかは、横に並べたラベルで明確に示してください。

:::message
【この本の注釈】このページの要点
- ラベルは`FormControlLabel`で付け、位置も変えられます
- 大きさは`size`、制御するには`checked`と`onChange`を使います
- 関連する複数の選択肢には、スイッチよりCheckboxが勧められています
- ラベルを使えないときは、`slotProps.input`で`aria-label`などを渡します
:::

## 基本のスイッチ（Basic switches）

デモ「BasicSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#basic-switches)）

```tsx
<Switch {...label} defaultChecked />
<Switch {...label} />
<Switch {...label} disabled defaultChecked />
<Switch {...label} disabled />
```

:::details BasicSwitches.tsx（コードの全体、14行）
```tsx:BasicSwitches.tsx
import Switch from '@mui/material/Switch';

const label = { slotProps: { input: { 'aria-label': 'Switch demo' } } };

export default function BasicSwitches() {
  return (
    <div>
      <Switch {...label} defaultChecked />
      <Switch {...label} />
      <Switch {...label} disabled defaultChecked />
      <Switch {...label} disabled />
    </div>
  );
}
```
:::

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Switch`にラベルを付けられます。

デモ「SwitchLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label)）

```tsx
<FormGroup>
  <FormControlLabel control={<Switch defaultChecked />} label="Label" />
  <FormControlLabel required control={<Switch />} label="Required" />
  <FormControlLabel disabled control={<Switch />} label="Disabled" />
</FormGroup>
```

:::details SwitchLabels.tsx（コードの全体、13行）
```tsx:SwitchLabels.tsx
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

export default function SwitchLabels() {
  return (
    <FormGroup>
      <FormControlLabel control={<Switch defaultChecked />} label="Label" />
      <FormControlLabel required control={<Switch />} label="Required" />
      <FormControlLabel disabled control={<Switch />} label="Disabled" />
    </FormGroup>
  );
}
```
:::

## 大きさ（Size）

スイッチの大きさを変えるには、`size`のpropを使います。

デモ「SwitchesSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#size)）

```tsx
<Switch {...label} defaultChecked size="small" />
<Switch {...label} defaultChecked />
```

:::details SwitchesSize.tsx（コードの全体、12行）
```tsx:SwitchesSize.tsx
import Switch from '@mui/material/Switch';

const label = { slotProps: { input: { 'aria-label': 'Size switch demo' } } };

export default function SwitchesSize() {
  return (
    <div>
      <Switch {...label} defaultChecked size="small" />
      <Switch {...label} defaultChecked />
    </div>
  );
}
```
:::

## 色（Color）

デモ「ColorSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#color)）

```tsx
<Switch {...label} defaultChecked />
<Switch {...label} defaultChecked color="secondary" />
<Switch {...label} defaultChecked color="warning" />
<Switch {...label} defaultChecked color="default" />
<PinkSwitch {...label} defaultChecked />
```

:::details ColorSwitches.tsx（コードの全体、29行）
```tsx:ColorSwitches.tsx
import { alpha, styled } from '@mui/material/styles';
import { pink } from '@mui/material/colors';
import Switch from '@mui/material/Switch';

const PinkSwitch = styled(Switch)(({ theme }) => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: pink[600],
    '&:hover': {
      backgroundColor: alpha(pink[600], theme.palette.action.hoverOpacity),
    },
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: pink[600],
  },
}));

const label = { slotProps: { input: { 'aria-label': 'Color switch demo' } } };

export default function ColorSwitches() {
  return (
    <div>
      <Switch {...label} defaultChecked />
      <Switch {...label} defaultChecked color="secondary" />
      <Switch {...label} defaultChecked color="warning" />
      <Switch {...label} defaultChecked color="default" />
      <PinkSwitch {...label} defaultChecked />
    </div>
  );
}
```
:::

## 制御（Controlled）

`checked`と`onChange`のpropsで、スイッチを制御できます。

デモ「ControlledSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#controlled)）

```tsx
<Switch
  checked={checked}
  onChange={handleChange}
  slotProps={{ input: { 'aria-label': 'controlled' } }}
/>
```

:::details ControlledSwitches.tsx（コードの全体、18行）
```tsx:ControlledSwitches.tsx
import * as React from 'react';
import Switch from '@mui/material/Switch';

export default function ControlledSwitches() {
  const [checked, setChecked] = React.useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <Switch
      checked={checked}
      onChange={handleChange}
      slotProps={{ input: { 'aria-label': 'controlled' } }}
    />
  );
}
```
:::

## FormGroupと組み合わせる（Switches with FormGroup）

`FormGroup`は、選択の操作のコンポーネントをまとめるのに使う便利なラッパーで、より簡単なAPIを提供します。ただし、関連する操作が複数要る場合は、代わりに[Checkbox](#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)を使うことを勧めます。（[使いどころ](#%E4%BD%BF%E3%81%84%E3%81%A9%E3%81%93%E3%82%8D%EF%BC%88when-to-use%EF%BC%89-1)を参照してください。）

デモ「SwitchesGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#switches-with-formgroup)）

```tsx:SwitchesGroup.tsx
import * as React from 'react';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Switch from '@mui/material/Switch';

export default function SwitchesGroup() {
  const [state, setState] = React.useState({
    gilad: true,
    jason: false,
    antoine: true,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  return (
    <FormControl component="fieldset" variant="standard">
      <FormLabel component="legend">Assign responsibility</FormLabel>
      <FormGroup>
        <FormControlLabel
          control={
            <Switch checked={state.gilad} onChange={handleChange} name="gilad" />
          }
          label="Gilad Gray"
        />
        <FormControlLabel
          control={
            <Switch checked={state.jason} onChange={handleChange} name="jason" />
          }
          label="Jason Killian"
        />
        <FormControlLabel
          control={
            <Switch checked={state.antoine} onChange={handleChange} name="antoine" />
          }
          label="Antoine Llorca"
        />
      </FormGroup>
      <FormHelperText>Be careful</FormHelperText>
    </FormControl>
  );
}
```

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を参照してください。

デモ「CustomizedSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#customization)）

コードは230行あるので載せていません。[CustomizedSwitches.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/switches/CustomizedSwitches.tsx)

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/switch)を見られます。

## ラベルの配置（Label placement）

ラベルの配置を変えられます。

デモ「FormControlLabelPosition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label-placement)）

```tsx:FormControlLabelPosition.tsx
import Switch from '@mui/material/Switch';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPosition() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Label placement</FormLabel>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Switch color="primary" />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Switch color="primary" />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}
```

## 使いどころ（When to use）

- [CheckboxとSwitchの使い分け](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

- フォームのすべての操作には、ラベルが要ります。ラジオボタン、チェックボックス、スイッチも含みます。多くの場合、ラベルは`<label>`の要素（[FormControlLabel](#formcontrollabel-api)）で付けます。
- ラベルを使えない場合は、入力のコンポーネントに直接属性を足す必要があります。その場合は、`slotProps.input`のpropを通して、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を渡せます。

```jsx
<Switch value="checkedA" slotProps={{ input: { 'aria-label': 'Switch A' } }} />
```

# APIリファレンス

## Checkbox API

ReactのCheckboxコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Transfer List](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-lists#%E3%83%88%E3%83%A9%E3%83%B3%E3%82%B9%E3%83%95%E3%82%A1%E3%83%BC%E3%83%AA%E3%82%B9%E3%83%88%EF%BC%88transfer-list%EF%BC%89)

### インポート（Import）
```jsx
import Checkbox from '@mui/material/Checkbox';
// or
import { Checkbox } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <CheckBoxIcon /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <CheckBoxOutlineBlankIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| indeterminate | bool | false | trueの場合、コンポーネントを不確定の状態で表示します。ネイティブのinput要素をindeterminateにし、inputにdata-indeterminate属性も付けます。 |
| indeterminateIcon | node | <IndeterminateCheckBoxIcon /> | コンポーネントが不確定（indeterminate）のときに表示するアイコンです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたチェックボックスのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Checkboxでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiCheckbox`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCheckbox-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-indeterminate | indeterminate | indeterminate={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiCheckbox-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Checkbox/Checkbox.js)を見ることを検討してください。

## FormControlLabel API

ReactのFormControlLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Radio Group](#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)
- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormControlLabel from '@mui/material/FormControlLabel';
// or
import { FormControlLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`Radio`、`Switch`、`Checkbox`コンポーネントをそのまま置き換えられるものです。追加のラベルを表示したいときにこのコンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| control\* | element | \- | コントロールの要素です。たとえばRadio、Switch、Checkboxです。 |
| checked | bool | \- | trueの場合、コンポーネントを選ばれた状態で表示します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| disabled | bool | \- | trueの場合、コントロールを無効にします。 |
| disableTypography | bool | \- | trueの場合、ラベルを渡されたとおりにレンダーし、タイポグラフィのノードを追加しません。 |
| label | node | \- | 囲みのlabel要素の中で使う文字列または要素です。 |
| labelPlacement | 'bottom'\| 'end'\| 'start'\| 'top' | 'end' | ラベルの位置です。 |
| name | string | \- | コントロールの名前です。コントロールが自身の名前を設定しないときに使われます。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。新しいチェックの状態はevent.target.checked（boolean）で取り出せます。 |
| required | bool | \- | trueの場合、ラベルはinputが必須であることを示します。 |
| slotProps | { typography?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { typography?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormControlLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| typography |  | Typography | ラベルを描画するコンポーネントです。disableTypographyがtrueの場合は使われません。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormControlLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormControlLabel-label | label | ラベルのTypographyコンポーネントに適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementBottom | labelPlacementBottom | labelPlacement="bottom"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementEnd | labelPlacementEnd | labelPlacement="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementStart | labelPlacementStart | labelPlacement="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-labelPlacementTop | labelPlacementTop | labelPlacement="top"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControlLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormControlLabel/FormControlLabel.js)を見ることを検討してください。

## FormGroup API

ReactのFormGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormGroup from '@mui/material/FormGroup';
// or
import { FormGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`FormGroup`は、`Checkbox`や`Switch`のようなコントロールを包みます。詰めた横並びのレイアウトにします。`Radio`には、このコンポーネントではなく`RadioGroup`コンポーネントを使ってください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| row | bool | false | 要素のまとまりを詰めた1行で表示します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFormGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormGroup/FormGroup.js)を見ることを検討してください。

## FormLabel API

ReactのFormLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](#%E3%83%81%E3%82%A7%E3%83%83%E3%82%AF%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88checkbox%EF%BC%89)
- [Number Field](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-select#%E6%95%B0%E5%80%A4%E3%81%AE%E5%85%A5%E5%8A%9B%E6%AC%84%EF%BC%88number-field%EF%BC%89)
- [Radio Group](#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)
- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import FormLabel from '@mui/material/FormLabel';
// or
import { FormLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| color | 'error'\| 'info'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | trueの場合、ラベルを無効の状態で表示します。 |
| error | bool | trueの場合、ラベルをエラーの状態で表示します。 |
| filled | bool | trueの場合、ラベルにfilledのclassesのキーを使います。 |
| focused | bool | trueの場合、このラベルの入力欄がフォーカスされています（FormGroupのコンポーネントで使います）。 |
| required | bool | trueの場合、ラベルはinputが必須であることを示します。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormLabel-asterisk | asterisk | アスタリスクの要素に適用されるスタイルです。 |
| .MuiFormLabel-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormLabel-filled | filled | filled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormLabel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormLabel/FormLabel.js)を見ることを検討してください。

## Radio API

ReactのRadioコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Radio Group](#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)

### インポート（Import）
```jsx
import Radio from '@mui/material/Radio';
// or
import { Radio } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | <RadioButtonIcon checked /> | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| icon | node | <RadioButtonIcon /> | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。event.target.checked（boolean）にアクセスすると、新しいチェックの状態を取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたラジオのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Radioでも[ButtonBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#buttonbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiRadio`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRadio-root | SwitchBase | ルートのスロットをレンダーするコンポーネントです。 |
| input |  | SwitchBase's input | inputスロットをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | checked={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiRadio-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRadio-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRadio-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Radio/Radio.js)を見ることを検討してください。

## RadioGroup API

ReactのRadioGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Radio Group](#%E3%83%A9%E3%82%B8%E3%82%AA%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%EF%BC%88radio-group%EF%BC%89)

### インポート（Import）
```jsx
import RadioGroup from '@mui/material/RadioGroup';
// or
import { RadioGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[FormGroup](#formgroup-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| defaultValue | any | 既定値です。コンポーネントが制御されていないときに使います。 |
| name | string | コントロールの値を参照するのに使う名前です。このpropを渡さない場合は、ランダムに作った名前が使われます。 |
| onChange | func | ラジオボタンが選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>, value: string) => voidevent: コールバックの元になったイベントです。value: 選ばれたラジオボタンの値です。新しい値はevent.target.value（string）で取り出せます。 |
| value | any | 選択されたラジオボタンの値です。DOMのAPIはこれを文字列に変換します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、RadioGroupでも[FormGroup](#formgroup-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiRadioGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiRadioGroup-root | root | ルート要素に適用されるスタイルです。 |
| .MuiRadioGroup-row | row | row={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/RadioGroup/RadioGroup.js)を見ることを検討してください。

## Switch API

ReactのSwitchコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Switch](#%E3%82%B9%E3%82%A4%E3%83%83%E3%83%81%EF%BC%88switch%EF%BC%89)

### インポート（Import）
```jsx
import Switch from '@mui/material/Switch';
// or
import { Switch } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[IconButton](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#iconbutton-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| checked | bool | \- | trueの場合、コンポーネントはチェックされた状態になります。 |
| checkedIcon | node | \- | コンポーネントがチェックされているときに表示するアイコンです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-6)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultChecked | bool | \- | 既定のチェックの状態です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。 |
| edge | 'end'\| 'start'\| false | false | 指定すると、負のマージンで片側のパディングを打ち消します（境界線のサイズと形を崩さずに、アイコンの左端や右端を上下のコンテンツとそろえるときによく役立ちます）。 |
| icon | node | \- | コンポーネントがチェックされていないときに表示するアイコンです。 |
| id | string | \- | input要素のidです。 |
| onChange | func | \- | 状態が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。event.target.checked（boolean）にアクセスすると、新しいチェックの状態を取り出せます。 |
| required | bool | false | trueの場合、input要素は必須になります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。smallは、詰めたスイッチのスタイルにあたります。 |
| slotProps | { input?: func\| object, root?: func\| object, switchBase?: func\| object, thumb?: func\| object, track?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, root?: elementType, switchBase?: elementType, thumb?: elementType, track?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | コンポーネントの値です。DOMのAPIはこれを文字列に変換します。ブラウザーは既定値として"on"を使います。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Switchでも[IconButton](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-buttons#iconbutton-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSwitch-root | 'span' | ルートのスロットをレンダーするコンポーネントです。 |
| track | .MuiSwitch-track | 'span' | trackスロットを描画するコンポーネントです。 |
| thumb | .MuiSwitch-thumb | 'span' | thumbスロットを描画するコンポーネントです。 |
| switchBase | .MuiSwitch-switchBase | SwitchBase | switchBaseスロットを描画するコンポーネントです。 |
| input | .MuiSwitch-input | SwitchBaseInput | switchBaseのinputスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-checked |  | 内部のSwitchBaseコンポーネントのcheckedのクラスに適用される状態のクラスです。 |
| .Mui-disabled |  | 内部のSwitchBaseコンポーネントのdisabledのクラスに適用される状態のクラスです。 |
| .MuiSwitch-colorPrimary | colorPrimary | color="primary"の場合に、内部のSwitchBaseコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiSwitch-colorSecondary | colorSecondary | color="secondary"の場合に、内部のSwitchBaseコンポーネントのルート要素に適用されるスタイルです。 |
| .MuiSwitch-edgeEnd | edgeEnd | edge="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-edgeStart | edgeStart | edge="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSwitch-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Switch/Switch.js)を見ることを検討してください。
