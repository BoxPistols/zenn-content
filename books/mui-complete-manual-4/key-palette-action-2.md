---
title: "テーマのキー：palette.action（2/2）palette.action.selected"
---

## `palette.action.selected`

選択中の地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.08)`、ダークが`rgba(255, 255, 255, 0.16)`です。

この色をそのまま使うのは、色を持たない部品です。

- `color="default"`で`variant="filled"`のChipの地（選択中でなくても、この色です）
- `color="standard"`のPaginationの、選択中のページの地
- Autocompleteで、選択中かつ選んでいる（`focused`）候補を、タッチの端末で描くときの地

`color="default"`の押せるChipにポインターを乗せたときは、この色の濃さを`selectedOpacity + hoverOpacity`（ライトで`0.12`）に置き換えた色になります。削除できるChip（`onDelete`あり）と押せるChipにフォーカスしたときは、濃さを`selectedOpacity + focusOpacity`に置き換えます。

## `palette.action.selectedOpacity`

選択中の地の濃さです。既定値は、ライトが`0.08`、ダークが`0.16`です。

選択中のListItemButton、MenuItem、TableRowの地は、`palette.primary.main`にこの濃さを掛けた色です。ほかに、選択中のToggleButton（`palette[color].main`か`palette.text.primary`に掛けます）と、Autocompleteで選択中の候補の地に使われます。

## `palette.action.disabled`

無効のときの文字とアイコンの色です。既定値は、ライトが`rgba(0, 0, 0, 0.26)`、ダークが`rgba(255, 255, 255, 0.3)`です。

v9.6.0の部品では、次のところに使われます。

- `disabled`のButton（すべての`variant`）とFabの文字
- `disabled`のIconButton、Checkbox、Radio、ToggleButton、NativeSelectの矢印の色
- `disabled`のOutlinedInputの枠、ButtonGroupの区切りの線
- `color="disabled"`のIconとSvgIcon
- Ratingの空の星、MobileStepperの`dots`の点（現在位置でない点）
- `loading`のButtonとIconButtonの、回る印の色
- PaginationItemで、選択中かつ無効のページの文字

文字の部品（TextFieldのラベル、Tabなど）の無効の色は、`palette.text.disabled`です。

## `palette.action.disabledBackground`

無効のときの地と枠の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

- `disabled`の`variant="contained"`のButtonとFabの地
- `disabled`の`variant="outlined"`のButtonとToggleButtonの枠
- `disabled`のAccordionの地
- `variant="outlined"`のPaginationで、選択中かつ無効のページの枠

## `palette.action.disabledOpacity`

無効のときに、部品の全体に掛ける透明度です。既定値は、ライトとダークのどちらも`0.38`です。

次の部品は、無効のとき文字や地の色を変えず、全体を`opacity`で薄くします。

- ListItemButton、MenuItem、Chip、AccordionSummary、PaginationItem、Rating
- Autocompleteの無効の候補（`aria-disabled="true"`）
- `textColor="inherit"`のTab

## `palette.action.focus`

フォーカスしたときの地の色です。既定値は、ライトが`rgba(0, 0, 0, 0.12)`、ダークが`rgba(255, 255, 255, 0.12)`です。

キーボードでフォーカスした（`focusVisible`）ListItemButton、MenuItem、AccordionSummary、PaginationItem、`variant="outlined"`の押せるChip、Autocompleteの候補の地に使われます。TablePaginationの行数のSelectにフォーカスしたときの地にも使われます。

テーマに`focusVisible`を指定すると、これらの部品はフォーカスの地の代わりに輪を描きます。既定のテーマには`focusVisible`が無いので、この地が使われます。

## `palette.action.focusOpacity`

フォーカスしたときの地の濃さです。既定値は、ライトとダークのどちらも`0.12`です。

- `color`を指定した押せるChipにフォーカスしたときの地。`palette[color].main`に掛けます
- 選択中のListItemButton、MenuItem、PaginationItem、Autocompleteの候補にフォーカスしたとき。`selectedOpacity`に足します
- `color="default"`の、削除できるChipと押せるChipにフォーカスしたとき。`selectedOpacity`に足し、`palette.action.selected`の濃さを置き換えます
- CardActionAreaにフォーカスしたときに重ねる層の透明度

## `palette.action.activatedOpacity`

有効になっている状態の濃さです。既定値は、ライトが`0.12`、ダークが`0.24`です。

v9.6.0の部品で使うのは2つです。

- `variant="outlined"`で`color`を指定したPaginationの、選択中のページの地。`palette[color].main`に掛けます。ポインターを乗せると、`hoverOpacity`を足します
- `enableTrackSlot`を付けたCircularProgressの、輪の下に敷く線の透明度

## 変え方

`createTheme()`の`palette.action`に、変えたいキーだけを渡します。色のキーと濃さのキーは互いに計算されないので、同じ状態の2つを合わせて変えます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    action: {
      hover: 'rgba(0, 0, 0, 0.06)',
      hoverOpacity: 0.06,
      selected: 'rgba(0, 0, 0, 0.12)',
      selectedOpacity: 0.12,
      focus: 'rgba(0, 0, 0, 0.16)',
      focusOpacity: 0.16,
      disabledOpacity: 0.5,
    },
  },
});
```

次の見本は、上のテーマで、状態ごとの見本と同じ部品を描いたものです。選択中の地が濃くなり、無効の項目が既定より濃く見えます。

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-117zlll"><div class="MuiPaper-root MuiPaper-outlined MuiPaper-rounded css-dh6sff"><ul class="MuiList-root css-11fhglq" aria-label="Task states"><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-10r1cpf" tabindex="0" role="button"><div class="MuiListItemText-root css-14rdsw0"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Default</span></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters css-9yio6e" tabindex="0" role="button"><div class="MuiListItemText-root MuiListItemText-multiline css-zaykrd"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Hover</span><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-secondary css-2zp2ut">rgba(0, 0, 0, 0.06)</p></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters Mui-focusVisible css-10r1cpf" tabindex="0" role="button"><div class="MuiListItemText-root MuiListItemText-multiline css-zaykrd"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Focus</span><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-secondary css-2zp2ut">rgba(0, 0, 0, 0.16)</p></div></div><div class="MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters Mui-selected css-10r1cpf" tabindex="0" role="button"><div class="MuiListItemText-root MuiListItemText-multiline css-zaykrd"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Selected</span><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-secondary css-2zp2ut">selectedOpacity: 0.12</p></div></div><div class="MuiButtonBase-root Mui-disabled MuiListItemButton-root MuiListItemButton-gutters Mui-disabled css-10r1cpf" tabindex="-1" role="button" aria-disabled="true"><div class="MuiListItemText-root MuiListItemText-multiline css-zaykrd"><span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-fyswvn">Disabled</span><p class="MuiTypography-root MuiTypography-body2 MuiListItemText-secondary css-2zp2ut">disabledOpacity: 0.5</p></div></div></ul></div><div class="MuiStack-root css-qt7axx"><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-qyrli6" role="button" style="text-align: center;">Save</span><span class="MuiButtonBase-root Mui-disabled MuiButton-root MuiButton-outlined MuiButton-sizeMedium MuiButton-colorPrimary css-1etokq4" role="button" style="text-align: center;">Cancel</span></div></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.css-qyrli6{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.css-1etokq4{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25, 118, 210, 0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-117zlll{padding:16px;border-radius:4px;background-color:#fff;width:100%;max-width:560px}.css-dh6sff{background-color:#fff;color:rgba(0, 0, 0, 0.87);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:4px;border:1px solid rgba(0, 0, 0, 0.12)}.css-11fhglq{list-style:none;margin:0;padding:0;position:relative}.css-10r1cpf{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px}.css-10r1cpf.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-10r1cpf{color-adjust:exact}}.css-10r1cpf:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.06)}@media (hover: none){.css-10r1cpf:hover{background-color:transparent}}.css-10r1cpf.Mui-selected{background-color:rgba(25, 118, 210, 0.12)}.css-10r1cpf.Mui-selected.Mui-focusVisible{background-color:rgba(25, 118, 210, 0.28)}.css-10r1cpf.Mui-selected:hover{background-color:rgba(25, 118, 210, 0.18)}@media (hover: none){.css-10r1cpf.Mui-selected:hover{background-color:rgba(25, 118, 210, 0.12)}}.css-10r1cpf.Mui-focusVisible{background-color:rgba(0, 0, 0, 0.16)}.css-10r1cpf.Mui-disabled{opacity:0.5}.css-14rdsw0{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-14rdsw0 .MuiListItemText-secondary){display:block}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-9yio6e{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;transition:background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;padding-left:16px;padding-right:16px;background-color:rgba(0, 0, 0, 0.06)}.css-9yio6e.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-9yio6e{color-adjust:exact}}.css-9yio6e:hover{text-decoration:none;background-color:rgba(0, 0, 0, 0.06)}@media (hover: none){.css-9yio6e:hover{background-color:transparent}}.css-9yio6e.Mui-selected{background-color:rgba(25, 118, 210, 0.12)}.css-9yio6e.Mui-selected.Mui-focusVisible{background-color:rgba(25, 118, 210, 0.28)}.css-9yio6e.Mui-selected:hover{background-color:rgba(25, 118, 210, 0.18)}@media (hover: none){.css-9yio6e.Mui-selected:hover{background-color:rgba(25, 118, 210, 0.12)}}.css-9yio6e.Mui-focusVisible{background-color:rgba(0, 0, 0, 0.16)}.css-9yio6e.Mui-disabled{opacity:0.5}.css-zaykrd{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.MuiTypography-root:where(.css-zaykrd .MuiListItemText-primary){display:block}.MuiTypography-root:where(.css-zaykrd .MuiListItemText-secondary){display:block}.css-2zp2ut{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:rgba(0, 0, 0, 0.6)}.css-qt7axx{display:flex;flex-direction:row;gap:8px;margin-top:16px;flex-wrap:wrap}.css-qyrli6.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-qyrli6{color-adjust:exact}}.css-qyrli6:hover{text-decoration:none}.css-qyrli6.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-qyrli6:hover{box-shadow:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}@media (hover: none){.css-qyrli6:hover{box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}}.css-qyrli6:active{box-shadow:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}.css-qyrli6.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.css-qyrli6.Mui-disabled{color:rgba(0, 0, 0, 0.26);box-shadow:none;background-color:rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-qyrli6:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.06);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.06)}}.css-1etokq4.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1etokq4{color-adjust:exact}}.css-1etokq4:hover{text-decoration:none}.css-1etokq4.Mui-disabled{color:rgba(0, 0, 0, 0.26)}.css-1etokq4.Mui-disabled{border:1px solid rgba(0, 0, 0, 0.12)}@media (hover: hover){.css-1etokq4:hover{--variant-containedBg:#1565c0;--variant-textBg:rgba(25, 118, 210, 0.06);--variant-outlinedBorder:#1976d2;--variant-outlinedBg:rgba(25, 118, 210, 0.06)}}</style>
```

```tsx:CustomAction.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// 色のキーと濃さのキーは互いに計算されないので、同じ状態の2つを合わせて変える
const theme = createTheme({
  palette: {
    action: {
      hover: 'rgba(0, 0, 0, 0.06)',
      hoverOpacity: 0.06,
      selected: 'rgba(0, 0, 0, 0.12)',
      selectedOpacity: 0.12,
      focus: 'rgba(0, 0, 0, 0.16)',
      focusOpacity: 0.16,
      disabledOpacity: 0.5,
    },
  },
});

export default function CustomAction() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default', width: '100%', maxWidth: 560 }}>
        <Paper variant="outlined">
          <List disablePadding aria-label="Task states">
            <ListItemButton>
              <ListItemText primary="Default" />
            </ListItemButton>
            <ListItemButton sx={{ bgcolor: 'action.hover' }}>
              <ListItemText primary="Hover" secondary={theme.palette.action.hover} />
            </ListItemButton>
            <ListItemButton className="Mui-focusVisible">
              <ListItemText primary="Focus" secondary={theme.palette.action.focus} />
            </ListItemButton>
            <ListItemButton selected>
              <ListItemText primary="Selected" secondary={`selectedOpacity: ${theme.palette.action.selectedOpacity}`} />
            </ListItemButton>
            <ListItemButton disabled>
              <ListItemText primary="Disabled" secondary={`disabledOpacity: ${theme.palette.action.disabledOpacity}`} />
            </ListItemButton>
          </List>
        </Paper>
        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" disabled>
            Save
          </Button>
          <Button variant="outlined" disabled>
            Cancel
          </Button>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
```

ダークの値は別に決まっているので、ダークも変えるときは`colorSchemes.dark`の下に書きます。ライトの`palette.action`だけを変えても、ダークは既定値のままです。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { action: { selectedOpacity: 0.12 } } },
    dark: { palette: { action: { selectedOpacity: 0.24 } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、`active`と`selected`について、赤・緑・青の数値を空白で区切った文字が作られます。元の色の透明度は含みません。濃さのキーは、CSS変数（`--mui-palette-action-hoverOpacity`など）になるので、選択中にポインターを乗せたときの濃さは`calc(var(--mui-palette-action-selectedOpacity) + var(--mui-palette-action-hoverOpacity))`のようにCSSの中で足されます。

### `palette.action.activeChannel`

`active`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。IconButton、Checkbox、Radio（`color="default"`）とSwitchにポインターを乗せたときの地が、このキーを通して描かれます。

### `palette.action.selectedChannel`

`selected`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`color="default"`のChipにポインターを乗せたときとフォーカスしたときの地、Paginationの選択中のページにポインターを乗せたときの地が、このキーを通して描かれます。

## 型

`palette.action`の型は`TypeAction`です。`createTheme()`に渡すときは`Partial<TypeAction>`で、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteActionChannel`）にあります。

```ts
interface TypeAction {
  active: string;
  hover: string;
  hoverOpacity: number;
  selected: string;
  selectedOpacity: number;
  disabled: string;
  disabledOpacity: number;
  disabledBackground: string;
  focus: string;
  focusOpacity: number;
  activatedOpacity: number;
}

interface PaletteActionChannel {
  activeChannel: string;
  selectedChannel: string;
}
```
