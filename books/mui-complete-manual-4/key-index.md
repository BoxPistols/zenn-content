---
title: "テーマのキー：全キーの索引（1/3）"
---

Material UI v9.6.0の既定のテーマ（CSSテーマ変数を有効にし、ライトとダークの配色を持たせたもの）のキーを、末端まで並べた索引です。キーは912個あります。右の列から、そのキーを説明している章へ移れます。

このうち509個は、ほかのキーの写しです。`colorSchemes.light.*`と`colorSchemes.dark.*`は配色ごとの値、`vars.*`は同じキーをCSS変数の参照にしたもので、「テーマのキー：colorSchemes・opacity・overlays」と「テーマのキー：CSSテーマ変数の設定と関数」の章で説明しています。下の表には、写しでない403個を載せています。

既定値の列は、ライトの値です。ダークで値が変わるキーは、かっこの中にダークの値を書いています。長い値は途中までにしています。

## palette（156個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.mode` | `light`（ダーク: `dark`） | [paletteの設定と関数](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-options#palette.mode) |
| `palette.common.black` | `#000` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.common.black) |
| `palette.common.white` | `#fff` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.common.white) |
| `palette.primary.main` | `#1976d2`（ダーク: `#90caf9`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.main) |
| `palette.primary.light` | `#42a5f5`（ダーク: `#e3f2fd`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.light) |
| `palette.primary.dark` | `#1565c0`（ダーク: `#42a5f5`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.dark) |
| `palette.primary.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.contrasttext) |
| `palette.secondary.main` | `#9c27b0`（ダーク: `#ce93d8`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.main) |
| `palette.secondary.light` | `#ba68c8`（ダーク: `#f3e5f5`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.light) |
| `palette.secondary.dark` | `#7b1fa2`（ダーク: `#ab47bc`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.dark) |
| `palette.secondary.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.contrasttext) |
| `palette.error.main` | `#d32f2f`（ダーク: `#f44336`） | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.main) |
| `palette.error.light` | `#ef5350`（ダーク: `#e57373`） | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.light) |
| `palette.error.dark` | `#c62828`（ダーク: `#d32f2f`） | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.dark) |
| `palette.error.contrastText` | `#fff` | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.contrasttext) |
| `palette.warning.main` | `#ed6c02`（ダーク: `#ffa726`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.main) |
| `palette.warning.light` | `#ff9800`（ダーク: `#ffb74d`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.light) |
| `palette.warning.dark` | `#e65100`（ダーク: `#f57c00`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.dark) |
| `palette.warning.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.contrasttext) |
| `palette.info.main` | `#0288d1`（ダーク: `#29b6f6`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.main) |
| `palette.info.light` | `#03a9f4`（ダーク: `#4fc3f7`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.light) |
| `palette.info.dark` | `#01579b`（ダーク: `#0288d1`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.dark) |
| `palette.info.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.contrasttext) |
| `palette.success.main` | `#2e7d32`（ダーク: `#66bb6a`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.main) |
| `palette.success.light` | `#4caf50`（ダーク: `#81c784`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.light) |
| `palette.success.dark` | `#1b5e20`（ダーク: `#388e3c`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.dark) |
| `palette.success.contrastText` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.contrasttext) |
| `palette.grey.50` | `#fafafa` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.50) |
| `palette.grey.100` | `#f5f5f5` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.100) |
| `palette.grey.200` | `#eeeeee` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.200) |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.grey.300` | `#e0e0e0` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.300) |
| `palette.grey.400` | `#bdbdbd` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.400) |
| `palette.grey.500` | `#9e9e9e` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.500) |
| `palette.grey.600` | `#757575` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.600) |
| `palette.grey.700` | `#616161` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.700) |
| `palette.grey.800` | `#424242` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.800) |
| `palette.grey.900` | `#212121` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.900) |
| `palette.grey.A100` | `#f5f5f5` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.a100) |
| `palette.grey.A200` | `#eeeeee` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.a200) |
| `palette.grey.A400` | `#bdbdbd` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.a400) |
| `palette.grey.A700` | `#616161` | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.grey.a700) |
| `palette.contrastThreshold` | `3` | [paletteの設定と関数](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-options#palette.contrastthreshold) |
| `palette.getContrastText` | （関数） | [paletteの設定と関数](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-options#palette.getcontrasttext) |
| `palette.augmentColor` | （関数） | [paletteの設定と関数](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-options#palette.augmentcolor) |
| `palette.tonalOffset` | `0.2` | [paletteの設定と関数](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-options#palette.tonaloffset) |
| `palette.text.primary` | `rgba(0, 0, 0, 0.87)`（ダーク: `#fff`） | [palette.text](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-text#palette.text.primary) |
| `palette.text.secondary` | `rgba(0, 0, 0, 0.6)`（ダーク: `rgba(255, 255, 255, 0.7)`） | [palette.text](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-text#palette.text.secondary) |
| `palette.text.disabled` | `rgba(0, 0, 0, 0.38)`（ダーク: `rgba(255, 255, 255, 0.5)`） | [palette.text](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-text#palette.text.disabled) |
| `palette.divider` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | [palette.backgroundとpalette.divider](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-background#palette.divider) |
| `palette.background.paper` | `#fff`（ダーク: `#121212`） | [palette.backgroundとpalette.divider](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-background#palette.background.paper) |
| `palette.background.default` | `#fff`（ダーク: `#121212`） | [palette.backgroundとpalette.divider](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-background#palette.background.default) |
| `palette.action.active` | `rgba(0, 0, 0, 0.54)`（ダーク: `#fff`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.active) |
| `palette.action.hover` | `rgba(0, 0, 0, 0.04)`（ダーク: `rgba(255, 255, 255, 0.08)`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.hover) |
| `palette.action.hoverOpacity` | `0.04`（ダーク: `0.08`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.hoveropacity) |
| `palette.action.selected` | `rgba(0, 0, 0, 0.08)`（ダーク: `rgba(255, 255, 255, 0.16)`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.selected) |
| `palette.action.selectedOpacity` | `0.08`（ダーク: `0.16`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.selectedopacity) |
| `palette.action.disabled` | `rgba(0, 0, 0, 0.26)`（ダーク: `rgba(255, 255, 255, 0.3)`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.disabled) |
| `palette.action.disabledBackground` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.disabledbackground) |
| `palette.action.disabledOpacity` | `0.38` | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.disabledopacity) |
| `palette.action.focus` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.focus) |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.action.focusOpacity` | `0.12` | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.focusopacity) |
| `palette.action.activatedOpacity` | `0.12`（ダーク: `0.24`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.activatedopacity) |
| `palette.common.background` | `#fff`（ダーク: `#000`） | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.common.background) |
| `palette.common.onBackground` | `#000`（ダーク: `#fff`） | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.common.onbackground) |
| `palette.common.backgroundChannel` | `255 255 255`（ダーク: `0 0 0`） | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.common.backgroundchannel) |
| `palette.common.onBackgroundChannel` | `0 0 0`（ダーク: `255 255 255`） | [palette.commonとpalette.grey](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-common-grey#palette.common.onbackgroundchannel) |
| `palette.primary.mainChannel` | `25 118 210`（ダーク: `144 202 249`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.mainchannel) |
| `palette.primary.lightChannel` | `66 165 245`（ダーク: `227 242 253`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.lightchannel) |
| `palette.primary.darkChannel` | `21 101 192`（ダーク: `66 165 245`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.darkchannel) |
| `palette.primary.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | [palette.primary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-primary#palette.primary.contrasttextchannel) |
| `palette.secondary.mainChannel` | `156 39 176`（ダーク: `206 147 216`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.mainchannel) |
| `palette.secondary.lightChannel` | `186 104 200`（ダーク: `243 229 245`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.lightchannel) |
| `palette.secondary.darkChannel` | `123 31 162`（ダーク: `171 71 188`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.darkchannel) |
| `palette.secondary.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | [palette.secondary](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-secondary#palette.secondary.contrasttextchannel) |
| `palette.error.mainChannel` | `211 47 47`（ダーク: `244 67 54`） | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.mainchannel) |
| `palette.error.lightChannel` | `239 83 80`（ダーク: `229 115 115`） | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.lightchannel) |
| `palette.error.darkChannel` | `198 40 40`（ダーク: `211 47 47`） | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.darkchannel) |
| `palette.error.contrastTextChannel` | `255 255 255` | [palette.error](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-error#palette.error.contrasttextchannel) |
| `palette.warning.mainChannel` | `237 108 2`（ダーク: `255 167 38`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.mainchannel) |
| `palette.warning.lightChannel` | `255 152 0`（ダーク: `255 183 77`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.lightchannel) |
| `palette.warning.darkChannel` | `230 81 0`（ダーク: `245 124 0`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.darkchannel) |
| `palette.warning.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | [palette.warning](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-warning#palette.warning.contrasttextchannel) |
| `palette.info.mainChannel` | `2 136 209`（ダーク: `41 182 246`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.mainchannel) |
| `palette.info.lightChannel` | `3 169 244`（ダーク: `79 195 247`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.lightchannel) |
| `palette.info.darkChannel` | `1 87 155`（ダーク: `2 136 209`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.darkchannel) |
| `palette.info.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | [palette.info](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-info#palette.info.contrasttextchannel) |
| `palette.success.mainChannel` | `46 125 50`（ダーク: `102 187 106`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.mainchannel) |
| `palette.success.lightChannel` | `76 175 80`（ダーク: `129 199 132`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.lightchannel) |
| `palette.success.darkChannel` | `27 94 32`（ダーク: `56 142 60`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.darkchannel) |
| `palette.success.contrastTextChannel` | `255 255 255`（ダーク: `0 0 0`） | [palette.success](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-success#palette.success.contrasttextchannel) |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.text.primaryChannel` | `0 0 0`（ダーク: `255 255 255`） | [palette.text](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-text#palette.text.primarychannel) |
| `palette.text.secondaryChannel` | `0 0 0`（ダーク: `255 255 255`） | [palette.text](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-text#palette.text.secondarychannel) |
| `palette.background.defaultChannel` | `255 255 255`（ダーク: `18 18 18`） | [palette.backgroundとpalette.divider](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-background#palette.background.defaultchannel) |
| `palette.background.paperChannel` | `255 255 255`（ダーク: `18 18 18`） | [palette.backgroundとpalette.divider](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-background#palette.background.paperchannel) |
| `palette.action.activeChannel` | `0 0 0`（ダーク: `255 255 255`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.activechannel) |
| `palette.action.selectedChannel` | `0 0 0`（ダーク: `255 255 255`） | [palette.action](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-action#palette.action.selectedchannel) |
| `palette.Alert.errorColor` | `rgb(95, 33, 32)`（ダーク: `rgb(244, 199, 199)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.errorcolor) |
| `palette.Alert.infoColor` | `rgb(1, 67, 97)`（ダーク: `rgb(184, 231, 251)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.infocolor) |
| `palette.Alert.successColor` | `rgb(30, 70, 32)`（ダーク: `rgb(204, 232, 205)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.successcolor) |
| `palette.Alert.warningColor` | `rgb(102, 60, 0)`（ダーク: `rgb(255, 226, 183)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.warningcolor) |
| `palette.Alert.errorFilledBg` | `var(--mui-palette-error-main, #d32f2f)`（ダーク: `var(--mui-palette-error-dark, #d32f2f)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.errorfilledbg) |
| `palette.Alert.infoFilledBg` | `var(--mui-palette-info-main, #0288d1)`（ダーク: `var(--mui-palette-info-dark, #0288d1)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.infofilledbg) |
| `palette.Alert.successFilledBg` | `var(--mui-palette-success-main, #2e7d32)`（ダーク: `var(--mui-palette-success-dark, #388e3c)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.successfilledbg) |
| `palette.Alert.warningFilledBg` | `var(--mui-palette-warning-main, #ed6c02)`（ダーク: `var(--mui-palette-warning-dark, #f57c00)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.warningfilledbg) |
| `palette.Alert.errorFilledColor` | `#fff` | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.errorfilledcolor) |
| `palette.Alert.infoFilledColor` | `#fff` | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.infofilledcolor) |
| `palette.Alert.successFilledColor` | `#fff` | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.successfilledcolor) |
| `palette.Alert.warningFilledColor` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.warningfilledcolor) |
| `palette.Alert.errorStandardBg` | `rgb(253, 237, 237)`（ダーク: `rgb(22, 11, 11)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.errorstandardbg) |
| `palette.Alert.infoStandardBg` | `rgb(229, 246, 253)`（ダーク: `rgb(7, 19, 24)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.infostandardbg) |
| `palette.Alert.successStandardBg` | `rgb(237, 247, 237)`（ダーク: `rgb(12, 19, 13)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.successstandardbg) |
| `palette.Alert.warningStandardBg` | `rgb(255, 244, 229)`（ダーク: `rgb(25, 18, 7)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.warningstandardbg) |
| `palette.Alert.errorIconColor` | `var(--mui-palette-error-main, #d32f2f)`（ダーク: `var(--mui-palette-error-main, #f44336)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.erroriconcolor) |
| `palette.Alert.infoIconColor` | `var(--mui-palette-info-main, #0288d1)`（ダーク: `var(--mui-palette-info-main, #29b6f6)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.infoiconcolor) |
| `palette.Alert.successIconColor` | `var(--mui-palette-success-main, #2e7d32)`（ダーク: `var(--mui-palette-success-main, #66bb6a)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.successiconcolor) |
| `palette.Alert.warningIconColor` | `var(--mui-palette-warning-main, #ed6c02)`（ダーク: `var(--mui-palette-warning-main, #ffa726)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.alert.warningiconcolor) |
| `palette.AppBar.defaultBg` | `var(--mui-palette-grey-100, #f5f5f5)`（ダーク: `var(--mui-palette-grey-900, #212121)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.appbar.defaultbg) |
| `palette.Avatar.defaultBg` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.avatar.defaultbg) |
| `palette.Button.inheritContainedBg` | `var(--mui-palette-grey-300, #e0e0e0)`（ダーク: `var(--mui-palette-grey-800, #424242)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.button.inheritcontainedbg) |
| `palette.Button.inheritContainedHoverBg` | `var(--mui-palette-grey-A100, #f5f5f5)`（ダーク: `var(--mui-palette-grey-700, #616161)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.button.inheritcontainedhoverbg) |
