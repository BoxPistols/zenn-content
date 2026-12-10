---
title: "部品：Select・Number Field"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Select](https://mui.com/material-ui/react-select/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [NativeSelect API](https://mui.com/material-ui/api/native-select/)
- [Select API](https://mui.com/material-ui/api/select/)
:::

# セレクト（Select）

Selectコンポーネントは、選択肢の一覧から利用者が入力した情報を集めるのに使います。

:::message
【この本の注釈】このページの要点
- Selectはネイティブの`<select>`と置き換えて使えるように作られ、選んだバリアントに応じてOutlinedInput・Input・FilledInputを土台にします
- `placeholder` propは使えず、枠付きのバリアントではInputLabelとSelectの`label`の両方にラベルを渡します
- `multiple`で複数を選べ、`onChange`で受け取る値は常に配列です
- 開いた状態は`open`で制御でき、`defaultOpen`で非制御の初期の状態を決められます
- ラベルは、`InputLabel`の`id`とSelectの`labelId`を合わせて結び付けます
:::

## 基本のセレクト（Basic select）

メニューは、ビューポートの下端に近い場合を除き、開いた元の要素の下に配置されます。

デモ「BasicSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#basic-select)）

```tsx
<FormControl fullWidth>
  <InputLabel id="demo-simple-select-label">Age</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={age}
    label="Age"
    onChange={handleChange}
  >
    <MenuItem value={10}>Ten</MenuItem>
    <MenuItem value={20}>Twenty</MenuItem>
    <MenuItem value={30}>Thirty</MenuItem>
  </Select>
</FormControl>
```

:::details BasicSelect.tsx（コードの全体、34行）
```tsx:BasicSelect.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function BasicSelect() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value as string);
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
```
:::

## 高度な機能（Advanced features）

Selectコンポーネントは、ネイティブの`<select>`要素と置き換えて使えるように作られています。

コンボボックス、複数選択、オートコンプリート、非同期、新しい項目の作成への対応のような、より高度な機能を探しているなら、[`Autocomplete`コンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-autocomplete#%E3%82%AA%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%97%E3%83%AA%E3%83%BC%E3%83%88%EF%BC%88autocomplete%EF%BC%89)を見てください。Autocompleteは、"react-select"と"downshift"のパッケージを改良したものとして作られています。

## Props

Selectコンポーネントは、[InputBase](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#inputbase-api)の独自の`<input>`要素として実装されています。選んだバリアントに応じて、[テキストフィールドのコンポーネント](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E3%83%95%E3%82%A3%E3%83%BC%E3%83%AB%E3%83%89%EF%BC%88text-field%EF%BC%89)の部品である[OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#outlinedinput-api)、[Input](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#input-api)、[FilledInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#filledinput-api)のいずれかを拡張します。同じスタイルと、多くの同じpropsを共有します。詳しくは、それぞれのコンポーネントのAPIのページを見てください。

:::message alert
入力のコンポーネントと違い、Selectでは`placeholder` propを使えません。プレースホルダーを足すには、下の[プレースホルダー](#%E3%83%97%E3%83%AC%E3%83%BC%E3%82%B9%E3%83%9B%E3%83%AB%E3%83%80%E3%83%BC%EF%BC%88placeholder%EF%BC%89)の節を見てください。
:::

### バリアント（Variants）

デモ「SelectVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#variants)）

:::details SelectVariants.tsx（コード、68行）
```tsx:SelectVariants.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectVariants() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl variant="outlined" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-outlined-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-outlined-label"
          id="demo-simple-select-outlined"
          value={age}
          onChange={handleChange}
          label="Age"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-standard-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          value={age}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-filled-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-filled-label"
          id="demo-simple-select-filled"
          value={age}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

:::message alert
FormControlを枠付きのバリアントのSelectと一緒に使うときは、ラベルを2か所に渡す必要があることに注意してください。InputLabelコンポーネントと、Selectコンポーネントの`label` propです（上のデモを見てください）。これは、ラベルが浮き上がるアニメーションを正しく動かすために必要です。
:::

### ラベルと補助のテキスト（Labels and helper text）

Selectには、常にアクセシブルな名前が必要です。名前は、`labelId`で`Select`に結び付けた`InputLabel`のような、関連付けた目に見えるラベルから得られます。または、入力要素のprops（`inputProps`）に`aria-label` propを足しても得られます。さらに情報が必要なら、補助のテキストの要素を置き、`aria-describedby`で`Select`に結び付けます。

デモ「SelectLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#labels-and-helper-text)）

:::details SelectLabels.tsx（コード、62行）
```tsx:SelectLabels.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectLabels() {
  const id = React.useId();
  const noLabelId = React.useId();
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Age</InputLabel>
        <Select
          aria-describedby={`${id}-helper-text`}
          labelId={`${id}-label`}
          id={id}
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText id={`${id}-helper-text`}>
          Visible label and helper text
        </FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <Select
          aria-describedby={`${noLabelId}-helper-text`}
          value={age}
          onChange={handleChange}
          displayEmpty
          inputProps={{ 'aria-label': 'Age' }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText id={`${noLabelId}-helper-text`}>
          aria-label and helper text
        </FormHelperText>
      </FormControl>
    </div>
  );
}
```
:::

### 幅の自動調整（Auto width）

デモ「SelectAutoWidth」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#auto-width)）

```tsx:SelectAutoWidth.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectAutoWidth() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 80 }}>
        <InputLabel id="demo-simple-select-autowidth-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-autowidth-label"
          id="demo-simple-select-autowidth"
          value={age}
          onChange={handleChange}
          autoWidth
          label="Age"
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={21}>Twenty one</MenuItem>
          <MenuItem value={22}>Twenty one and a half</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```

### 小さいサイズ（Small Size）

デモ「SelectSmall」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#small-size)）

```tsx:SelectSmall.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectSmall() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
      <InputLabel id="demo-select-small-label">Age</InputLabel>
      <Select
        labelId="demo-select-small-label"
        id="demo-select-small"
        value={age}
        label="Age"
        onChange={handleChange}
      >
        <MenuItem value="">
          <em>None</em>
        </MenuItem>
        <MenuItem value={10}>Ten</MenuItem>
        <MenuItem value={20}>Twenty</MenuItem>
        <MenuItem value={30}>Thirty</MenuItem>
      </Select>
    </FormControl>
  );
}
```

### そのほかのprops（Other props）

デモ「SelectOtherProps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#other-props)）

:::details SelectOtherProps.tsx（コード、94行）
```tsx:SelectOtherProps.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function SelectOtherProps() {
  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }} disabled>
        <InputLabel id="demo-simple-select-disabled-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-disabled-label"
          id="demo-simple-select-disabled"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Disabled</FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }} error>
        <InputLabel id="demo-simple-select-error-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-error-label"
          id="demo-simple-select-error"
          value={age}
          label="Age"
          onChange={handleChange}
          renderValue={(value) => `⚠️  - ${value}`}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Error</FormHelperText>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-readonly-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-readonly-label"
          id="demo-simple-select-readonly"
          value={age}
          label="Age"
          onChange={handleChange}
          inputProps={{ readOnly: true }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Read only</FormHelperText>
      </FormControl>
      <FormControl required sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-required-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-required-label"
          id="demo-simple-select-required"
          value={age}
          label="Age *"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
        <FormHelperText>Required</FormHelperText>
      </FormControl>
    </div>
  );
}
```
:::

## ネイティブのセレクト（Native select）

モバイルでは、プラットフォームのネイティブのセレクトを使うと使い勝手を良くできるため、この形にも対応しています。

デモ「NativeSelectDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#native-select)）

```tsx
<FormControl fullWidth>
  <InputLabel variant="standard" htmlFor={`${id}-select`}>
    Age
  </InputLabel>
  <NativeSelect
    defaultValue={30}
    inputProps={{
      name: 'age',
      id: `${id}-select`,
    }}
  >
    <option value={10}>Ten</option>
    <option value={20}>Twenty</option>
    <option value={30}>Thirty</option>
  </NativeSelect>
</FormControl>
```

:::details NativeSelectDemo.tsx（コードの全体、29行）
```tsx:NativeSelectDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import NativeSelect from '@mui/material/NativeSelect';

export default function NativeSelectDemo() {
  const id = React.useId();
  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel variant="standard" htmlFor={`${id}-select`}>
          Age
        </InputLabel>
        <NativeSelect
          defaultValue={30}
          inputProps={{
            name: 'age',
            id: `${id}-select`,
          }}
        >
          <option value={10}>Ten</option>
          <option value={20}>Twenty</option>
          <option value={30}>Thirty</option>
        </NativeSelect>
      </FormControl>
    </Box>
  );
}
```
:::

## TextField

`TextField`のラッパーのコンポーネントは、ラベル、入力欄、補助のテキストを含む完全なフォームのコントロールです。セレクトのモードの例は、[この節](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#%E9%81%B8%E6%8A%9E%E5%BC%8F%EF%BC%88select%EF%BC%89)にあります。

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-customize#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%E3%81%AE%E6%96%B9%E6%B3%95%EF%BC%88how-to-customize%EF%BC%89)を見てください。

最初の手順は、`InputBase`コンポーネントにスタイルを当てることです。スタイルを当てたら、それをテキストフィールドとしてそのまま使うことも、セレクトの`input` propに渡して`select`の入力欄にすることもできます。`"standard"`のバリアントは、内容を`fieldset`/`legend`のマークアップで包まないため、カスタマイズしやすいことに注意してください。

デモ「CustomizedSelects」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#customization)）

:::details CustomizedSelects.tsx（コード、90行）
```tsx:CustomizedSelects.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import NativeSelect from '@mui/material/NativeSelect';
import InputBase from '@mui/material/InputBase';

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3),
  },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: (theme.vars ?? theme).palette.background.paper,
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 26px 10px 12px',
    transition: theme.transitions.create(['border-color', 'box-shadow']),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    '&:focus': {
      borderRadius: 4,
      borderColor: '#80bdff',
      boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)',
    },
  },
}));

export default function CustomizedSelects() {
  const textboxId = React.useId();
  const selectId = React.useId();
  const nativeId = React.useId();
  const [age, setAge] = React.useState('');
  const handleChange = (event: { target: { value: string } }) => {
    setAge(event.target.value);
  };
  return (
    <div>
      <FormControl sx={{ m: 1 }} variant="standard">
        <InputLabel htmlFor={`${textboxId}-input`}>Age</InputLabel>
        <BootstrapInput id={`${textboxId}-input`} />
      </FormControl>
      <FormControl sx={{ m: 1 }} variant="standard">
        <InputLabel id={`${selectId}-label`}>Age</InputLabel>
        <Select
          labelId={`${selectId}-label`}
          id={`${selectId}-select`}
          value={age}
          onChange={handleChange}
          input={<BootstrapInput />}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1 }} variant="standard">
        <InputLabel htmlFor={`${nativeId}-select`}>Age</InputLabel>
        <NativeSelect
          id={`${nativeId}-select`}
          value={age}
          onChange={handleChange}
          input={<BootstrapInput />}
        >
          <option aria-label="None" value="" />
          <option value={10}>Ten</option>
          <option value={20}>Twenty</option>
          <option value={30}>Thirty</option>
        </NativeSelect>
      </FormControl>
    </div>
  );
}
```
:::

参考になるものを探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/select)を見てください。

## 複数選択（Multiple select）

`Select`コンポーネントは、複数の選択を扱えます。`multiple` propで有効にします。

1つだけを選ぶときと同じく、新しい値は`onChange`コールバックの中で`event.target.value`から取り出せます。この値は常に配列です。

### 既定（Default）

デモ「MultipleSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#default)）

:::details MultipleSelect.tsx（コード、85行）
```tsx:MultipleSelect.tsx
import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

function getStyles(name: string, personName: string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function MultipleSelect() {
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-name-label">Name</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput label="Name" />}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem
              key={name}
              value={name}
              style={getStyles(name, personName, theme)}
            >
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### 選択の表示（Selection indicators）

この例は、リストボックスの各項目が選ばれているかどうかを、アイコンで示す方法を示します。

デモ「MultipleSelectCheckmarks」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#selection-indicators)）

:::details MultipleSelectCheckmarks.tsx（コード、83行）
```tsx:MultipleSelectCheckmarks.tsx
import * as React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ListItemText from '@mui/material/ListItemText';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

export default function MultipleSelectCheckmarks() {
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-checkbox-label">Tag</InputLabel>
        <Select
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput label="Tag" />}
          renderValue={(selected) => selected.join(', ')}
          MenuProps={MenuProps}
        >
          {names.map((name) => {
            const selected = personName.includes(name);
            const SelectionIcon = selected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

            return (
              <MenuItem key={name} value={name}>
                <SelectionIcon
                  fontSize="small"
                  style={{ marginRight: 8, padding: 9, boxSizing: 'content-box' }}
                />
                <ListItemText primary={name} />
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### チップ（Chip）

デモ「MultipleSelectChip」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#chip)）

:::details MultipleSelectChip.tsx（コード、94行）
```tsx:MultipleSelectChip.tsx
import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import Chip from '@mui/material/Chip';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

function getStyles(name: string, personName: readonly string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function MultipleSelectChip() {
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-chip-label">Chip</InputLabel>
        <Select
          labelId="demo-multiple-chip-label"
          id="demo-multiple-chip"
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput id="select-multiple-chip" label="Chip" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem
              key={name}
              value={name}
              style={getStyles(name, personName, theme)}
            >
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### プレースホルダー（Placeholder）

デモ「MultipleSelectPlaceholder」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#placeholder)）

:::details MultipleSelectPlaceholder.tsx（コード、93行）
```tsx:MultipleSelectPlaceholder.tsx
import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

function getStyles(name: string, personName: readonly string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function MultipleSelectPlaceholder() {
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
        <Select
          multiple
          displayEmpty
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput />}
          renderValue={(selected) => {
            if (selected.length === 0) {
              return <em>Placeholder</em>;
            }

            return selected.join(', ');
          }}
          MenuProps={MenuProps}
          inputProps={{ 'aria-label': 'Without label' }}
        >
          <MenuItem disabled value="">
            <em>Placeholder</em>
          </MenuItem>
          {names.map((name) => (
            <MenuItem
              key={name}
              value={name}
              style={getStyles(name, personName, theme)}
            >
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

### ネイティブ（Native）

デモ「MultipleSelectNative」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#native)）

:::details MultipleSelectNative.tsx（コード、59行）
```tsx:MultipleSelectNative.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

export default function MultipleSelectNative() {
  const id = React.useId();
  const [personName, setPersonName] = React.useState<string[]>([]);
  const handleChangeMultiple = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { options } = event.target;
    const value: string[] = [];
    for (let i = 0, l = options.length; i < l; i += 1) {
      if (options[i].selected) {
        value.push(options[i].value);
      }
    }
    setPersonName(value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120, maxWidth: 300 }}>
        <InputLabel shrink htmlFor={`${id}-select`}>
          Native
        </InputLabel>
        <Select<string[]>
          multiple
          native
          value={personName}
          // @ts-ignore Typings are not considering `native`
          onChange={handleChangeMultiple}
          label="Native"
          inputProps={{
            id: `${id}-select`,
          }}
        >
          {names.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

## 開いた状態を制御する（Controlling the open state）

セレクトの開いた状態は、`open` propで制御できます。または、`defaultOpen` propで、コンポーネントの開いた状態の初期値（非制御）を設定することもできます。

:::message

- コンポーネントが親からpropsで管理されるとき、そのコンポーネントは「制御された」コンポーネントです。
- コンポーネントが自身のローカルな状態で管理されるとき、そのコンポーネントは「非制御の」コンポーネントです。

制御されたコンポーネントと非制御のコンポーネントについて詳しくは、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)を見てください。
:::

デモ「ControlledOpenSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#controlling-the-open-state)）

:::details ControlledOpenSelect.tsx（コード、52行）
```tsx:ControlledOpenSelect.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';

export default function ControlledOpenSelect() {
  const [age, setAge] = React.useState<string | number>('');
  const [open, setOpen] = React.useState(false);

  const handleChange = (event: SelectChangeEvent<typeof age>) => {
    setAge(event.target.value);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div>
      <Button sx={{ display: 'block', mt: 2 }} onClick={handleOpen}>
        Open the select
      </Button>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-controlled-open-select-label">Age</InputLabel>
        <Select
          labelId="demo-controlled-open-select-label"
          id="demo-controlled-open-select"
          open={open}
          onClose={handleClose}
          onOpen={handleOpen}
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```
:::

## ダイアログと一緒に使う（With a dialog）

Material Designのガイドラインでは勧められていませんが、ダイアログの中でセレクトを使えます。

デモ「DialogSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#with-a-dialog)）

:::details DialogSelect.tsx（コード、89行）
```tsx:DialogSelect.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';

export default function DialogSelect() {
  const nativeId = React.useId();
  const selectId = React.useId();
  const [open, setOpen] = React.useState(false);
  const [age, setAge] = React.useState<number | string>('');

  const handleChange = (event: SelectChangeEvent<typeof age>) => {
    setAge(Number(event.target.value) || '');
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleDialogClose = (
    _event: React.SyntheticEvent<unknown>,
    reason: string,
  ) => {
    if (!['backdropClick', 'escapeKeyDown'].includes(reason)) {
      setOpen(false);
    }
  };

  const handleActionButtonClick = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClickOpen}>Open select dialog</Button>
      <Dialog open={open} onClose={handleDialogClose}>
        <DialogTitle>Fill the form</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ display: 'flex', flexWrap: 'wrap' }}>
            <FormControl sx={{ m: 1, minWidth: 120 }}>
              <InputLabel htmlFor={`${nativeId}-select`}>Age</InputLabel>
              <Select
                native
                value={age}
                onChange={handleChange}
                input={<OutlinedInput label="Age" id={`${nativeId}-select`} />}
              >
                <option aria-label="None" value="" />
                <option value={10}>Ten</option>
                <option value={20}>Twenty</option>
                <option value={30}>Thirty</option>
              </Select>
            </FormControl>
            <FormControl sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id={`${selectId}-label`}>Age</InputLabel>
              <Select
                labelId={`${selectId}-label`}
                id={`${selectId}-select`}
                value={age}
                onChange={handleChange}
                input={<OutlinedInput label="Age" />}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleActionButtonClick}>Cancel</Button>
          <Button onClick={handleActionButtonClick}>Ok</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
```
:::

## グループ分け（Grouping）

分類は、`ListSubheader`コンポーネントか、ネイティブの`<optgroup>`要素で表示します。

デモ「GroupedSelect」（[公式サイトで動きを見る](https://mui.com/material-ui/react-select/#grouping)）

```tsx:GroupedSelect.tsx
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import ListSubheader from '@mui/material/ListSubheader';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function GroupedSelect() {
  const nativeId = React.useId();
  const id = React.useId();
  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel htmlFor={`${nativeId}-select`}>Grouping</InputLabel>
        <Select native defaultValue="" id={`${nativeId}-select`} label="Grouping">
          <option aria-label="None" value="" />
          <optgroup label="Category 1">
            <option value={1}>Option 1</option>
            <option value={2}>Option 2</option>
          </optgroup>
          <optgroup label="Category 2">
            <option value={3}>Option 3</option>
            <option value={4}>Option 4</option>
          </optgroup>
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id={`${id}-label`}>Grouping</InputLabel>
        <Select
          defaultValue=""
          id={`${id}-select`}
          label="Grouping"
          SelectDisplayProps={{
            'aria-labelledby': `${id}-label`,
          }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <ListSubheader>Category 1</ListSubheader>
          <MenuItem value={1}>Option 1</MenuItem>
          <MenuItem value={2}>Option 2</MenuItem>
          <ListSubheader>Category 2</ListSubheader>
          <MenuItem value={3}>Option 3</MenuItem>
          <MenuItem value={4}>Option 4</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
```

## アクセシビリティ（Accessibility）

`Select`の入力欄に正しくラベルを付けるには、ラベルを含み`id`を持つ要素がもう1つ必要です。その`id`は、`Select`の`labelId`と一致させる必要があります。たとえば次のようにします。

```jsx
<InputLabel id="label">Age</InputLabel>
<Select labelId="label" id="select" value="20">
  <MenuItem value="10">Ten</MenuItem>
  <MenuItem value="20">Twenty</MenuItem>
</Select>
```

または、`id`と`label`を持つ`TextField`を使うと、適切なマークアップとidが作られます。

```jsx
<TextField id="select" label="Age" value="20" select>
  <MenuItem value="10">Ten</MenuItem>
  <MenuItem value="20">Twenty</MenuItem>
</TextField>
```

[ネイティブのセレクト](#%E3%83%8D%E3%82%A4%E3%83%86%E3%82%A3%E3%83%96%E3%81%AE%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88native-select%EF%BC%89)では、select要素の`id`属性の値を`InputLabel`の`htmlFor`属性に渡して、ラベルを示すべきです。

```jsx
<InputLabel htmlFor="select">Age</InputLabel>
<NativeSelect id="select">
  <option value="10">Ten</option>
  <option value="20">Twenty</option>
</NativeSelect>
```

# 数値の入力欄（Number Field）

利用者から数値の入力を受け取るためのReactコンポーネントです。

:::message
【この本の注釈】このページの要点
- Material UIには数値の入力欄のコンポーネントが含まれておらず、このページはBase UIの`NumberField`で組み立てた見本を示します
- 使う前にBase UI（`@base-ui/react`）を入れ、デモのコードをプロジェクトに写して使います
- 枠付きの入力欄と、ボタンを入力欄の横に置くスピナーの入力欄の2種類があります
- 単位や通貨の記号は、入力欄の装飾ではなく`format` propで表します
:::

数値の入力欄は、利用者から数値の入力を受け取るための、増やすボタンと減らすボタンを持つ入力欄です。

Material UIには、数値の入力欄のコンポーネントがはじめから含まれてはいません。このページでは、[Base UIの`NumberField`](https://base-ui.com/react/components/number-field)で組み立て、Material Design（MD2）の仕様に合わせてスタイルを当てたコンポーネントを示します。これらはMaterial UIと一緒に使えます。

そのため、先にBase UIを入れる必要があります。そのあと、以下の例をアプリにそのまま写して貼り付けられます。Base UIはツリーシェイキングできるので、最終的なバンドルにはプロジェクトで使ったコンポーネントだけが含まれることに注意してください。

## 導入（Installation）

```bash:npm
npm install @base-ui/react
```

```bash:pnpm
pnpm add @base-ui/react
```

```bash:yarn
yarn add @base-ui/react
```

## 使い方（Usage）

1. 以下のデモから、見た目の要件に合うものを1つ選びます。
2. ツールバーの「Expand code」を押します。
3. `./components/`で始まるファイルを選びます。
4. コードを写して、プロジェクトに貼り付けます。

## 枠付きの入力欄（Outlined field）

枠付きの入力欄は、Material UIの枠付きの`TextField`と同じ構成部品のコンポーネント（`FormControl`、`OutlinedInput`、`InputLabel`、`FormHelperText`）を使い、末尾の装飾に増やすボタンと減らすボタンを置きます。詳しくは[Text Field（コンポーネント）](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%88components%EF%BC%89)を見てください。

デモ「FieldDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#outlined-field)）

```tsx
<NumberField label="Number Field" min={10} max={40} />
<NumberField label="Number Field (Small)" size="small" />
<NumberField
  label="Number Field with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details FieldDemo.tsx（コードの全体、20行）
```tsx:FieldDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberField from './components/NumberField';

export default function FieldDemo() {
  return (
    <Box sx={{ display: 'grid', gap: 4 }}>
      <NumberField label="Number Field" min={10} max={40} />
      <NumberField label="Number Field (Small)" size="small" />
      <NumberField
        label="Number Field with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## スピナーの入力欄（Spinner field）

スピナーの入力欄のコンポーネントでは、増やすボタンと減らすボタンを枠付きの入力欄の横に置きます。タッチの端末や、値の範囲が狭い場合に向いています。

デモ「SpinnerDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#spinner-field)）

```tsx
<NumberSpinner label="Number Spinner" min={10} max={40} />
<NumberSpinner label="Number Spinner (Small)" size="small" />
<NumberSpinner
  label="Spinner with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details SpinnerDemo.tsx（コードの全体、27行）
```tsx:SpinnerDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberSpinner from './components/NumberSpinner';

export default function SpinnerDemo() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        justifyContent: 'center',
      }}
    >
      <NumberSpinner label="Number Spinner" min={10} max={40} />
      <NumberSpinner label="Number Spinner (Small)" size="small" />
      <NumberSpinner
        label="Spinner with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## 単位と通貨（Units and currency）

上の2つの入力欄は、どちらも入力欄の末尾の装飾を増やすボタンと減らすボタンに使っているため、そのスロットを単位や通貨の記号には使えません。代わりに[`format`](https://base-ui.com/react/components/number-field#NumberFieldRoot-format) propを使ってください。このpropは[`Intl.NumberFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options)を受け取り、Base UIの`NumberField.Root`へ渡されます。

```jsx
<NumberField label="Price" format={{ style: 'currency', currency: 'USD' }} />
```

## Base UIのAPI（Base UI API）

すべてのpropsの完全なリファレンスは、次のドキュメントを見てください。

- [`NumberField`](https://base-ui.com/react/components/number-field#api-reference)

# APIリファレンス

## NativeSelect API

ReactのNativeSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](#%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88select%EF%BC%89)

### インポート（Import）
```jsx
import NativeSelect from '@mui/material/NativeSelect';
// or
import { NativeSelect } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

`<Select native />`の代わりになるもので、バンドルの大きさがずっと小さく済みます。

### Props
[Input](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#input-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | selectに入れる選択肢の要素です。<option>要素を渡せます。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| input | element | <Input /> | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | select要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select#attributes)です。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLSelectElement>) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（string）で取り出せます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 入力の値です。DOMのAPIはこれを文字列に変換します。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、NativeSelectでも[Input](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#input-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiNativeSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | selectコンポーネントのerrorのクラスに適用される状態のクラスです。 |
| .MuiNativeSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconFilled | iconFilled | variant="filled"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconOutlined | iconOutlined | variant="outlined"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconStandard | iconStandard | variant="standard"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiNativeSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiNativeSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NativeSelect/NativeSelect.js)を見ることを検討してください。

## Select API

ReactのSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](#%E3%82%BB%E3%83%AC%E3%82%AF%E3%83%88%EF%BC%88select%EF%BC%89)

### インポート（Import）
```jsx
import Select from '@mui/material/Select';
// or
import { Select } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-performance#%E3%83%90%E3%83%B3%E3%83%89%E3%83%AB%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E5%B0%8F%E3%81%95%E3%81%8F%E3%81%99%E3%82%8B%EF%BC%88minimizing-bundle-size%EF%BC%89)を読んで、違いを確かめてください。

### Props
[OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#outlinedinput-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoWidth | bool | false | trueの場合、ポップオーバーの幅をメニューの中の項目に合わせて自動で決めます。そうでなければ、少なくともセレクトの入力欄の幅になります。 |
| children | node | \- | selectに入れる選択肢の要素です。nativeがfalseのときはMenuItemを、nativeがtrueのときはoptionを渡せます。⚠️nativeがfalseのとき、MenuItem要素は直接の子孫でなければなりません。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| defaultOpen | bool | false | trueの場合、コンポーネントを最初から開いた状態にします。コンポーネントの開閉の状態を制御しないとき（つまりopen propを指定しないとき）に使います。native propがfalse（既定）のときだけ使えます。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| displayEmpty | bool | false | trueの場合、何も選ばれていなくても値を表示します。意味のある値を表示するには、何も選ばれていないときに表示する値を返す関数をrenderValue propに渡せます。⚠️ このpropを使うときは、ラベルが空の表示値と重ならないようにしてください。ラベルは隠すか、縮んだ状態に固定してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| id | string | \- | ラッパー要素のid、またはnativeの場合はselect要素のidです。 |
| input | element | \- | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | input要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。nativeがtrueの場合は、select要素に適用されます。 |
| label | node | \- | [OutlinedInput#label](https://mui.com/material-ui/api/outlined-input/#props)を見てください。 |
| labelId | string | \- | 追加のラベルとして働く要素のIDです。Selectには、この追加のラベルと選択された値がラベルとして付きます。 |
| MenuProps | object | \- | [Menu](https://mui.com/material-ui/api/menu/)要素に適用されるpropsです。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| native | bool | false | trueの場合、コンポーネントはネイティブのselect要素を使います。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: SelectChangeEvent<Value>, child?: object) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: ブラウザの自動入力で起きた場合を除き、これはchangeイベントではなく汎用のイベントです。child nativeがfalse（既定）のときに選ばれたReact要素です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが閉じたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが開いたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントを表示します。native propがfalse（既定）のときだけ使えます。 |
| renderValue | func | \- | 選ばれた値をレンダーします。native propがfalse（既定）のときだけ使えます。シグネチャ:function(value: any) => ReactNodevalue: コンポーネントに渡された値です。 |
| SelectDisplayProps | object | \- | クリックできるdiv要素に適用されるpropsです。 |
| size | 'medium'\| 'small'\| string | \- | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | ''\| any | \- | 入力の値です。空の文字列を渡すと、どの選択肢も選択されません。使える選択肢をどれも選択したくない場合は、空の文字列''にしてください。値がオブジェクトの場合、選択されるには選択肢と参照として等しい必要があります。値がオブジェクトでない場合、選択されるには、その文字列表現が選択肢の文字列表現と一致する必要があります。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Selectでも[OutlinedInput](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-text-field#outlinedinput-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-api-composition#%E5%B1%95%E9%96%8B%EF%BC%88spread%EF%BC%89)。

#### テーマの既定のprops（Theme default props）
`MuiSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E6%97%A2%E5%AE%9A%E3%81%AEprops%EF%BC%88theme-default-props%EF%BC%89)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスがある場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-iconOpen | iconOpen | ポップアップが開いている場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-interoperability#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://zenn.dev/ait/books/mui-complete-manual/viewer/ref-theme-components#%E3%83%86%E3%83%BC%E3%83%9E%E3%81%AE%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%88theme-style-overrides%EF%BC%89)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Select/Select.js)を見ることを検討してください。
