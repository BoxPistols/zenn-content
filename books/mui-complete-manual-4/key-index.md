---
title: "テーマのキー：全キーの索引（1/2）"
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

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.Chip.defaultBorder` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-700, #616161)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.chip.defaultborder) |
| `palette.Chip.defaultAvatarColor` | `var(--mui-palette-common-black, #000)`（ダーク: `var(--mui-palette-common-white, #fff)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.chip.defaultavatarcolor) |
| `palette.Chip.defaultIconColor` | `var(--mui-palette-grey-700, #616161)`（ダーク: `var(--mui-palette-grey-300, #e0e0e0)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.chip.defaulticoncolor) |
| `palette.FilledInput.bg` | `rgba(0, 0, 0, 0.06)`（ダーク: `rgba(255, 255, 255, 0.09)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.filledinput.bg) |
| `palette.FilledInput.hoverBg` | `rgba(0, 0, 0, 0.09)`（ダーク: `rgba(255, 255, 255, 0.13)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.filledinput.hoverbg) |
| `palette.FilledInput.disabledBg` | `rgba(0, 0, 0, 0.12)`（ダーク: `rgba(255, 255, 255, 0.12)`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.filledinput.disabledbg) |
| `palette.Input.autofillWebkitBoxShadow` | `none`（ダーク: `0 0 0 100px #266798 inset`） | [部品ごとの色（AlertからInputまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-1#palette.input.autofillwebkitboxshadow) |
| `palette.LinearProgress.primaryBg` | `rgb(167, 202, 237)`（ダーク: `rgb(72, 101, 124)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.linearprogress.primarybg) |
| `palette.LinearProgress.secondaryBg` | `rgb(217, 172, 224)`（ダーク: `rgb(103, 73, 108)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.linearprogress.secondarybg) |
| `palette.LinearProgress.errorBg` | `rgb(238, 175, 175)`（ダーク: `rgb(122, 33, 27)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.linearprogress.errorbg) |
| `palette.LinearProgress.infoBg` | `rgb(158, 209, 237)`（ダーク: `rgb(20, 91, 123)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.linearprogress.infobg) |
| `palette.LinearProgress.successBg` | `rgb(175, 205, 177)`（ダーク: `rgb(51, 93, 53)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.linearprogress.successbg) |
| `palette.LinearProgress.warningBg` | `rgb(248, 199, 158)`（ダーク: `rgb(127, 83, 19)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.linearprogress.warningbg) |
| `palette.Skeleton.bg` | `rgba(var(--mui-palette-text-primaryChannel,…`（ダーク: `rgba(var(--mui-palette-text-primaryChannel,…`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.skeleton.bg) |
| `palette.Slider.primaryTrack` | `rgb(167, 202, 237)`（ダーク: `rgb(72, 101, 124)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.slider.primarytrack) |
| `palette.Slider.secondaryTrack` | `rgb(217, 172, 224)`（ダーク: `rgb(103, 73, 108)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.slider.secondarytrack) |
| `palette.Slider.errorTrack` | `rgb(238, 175, 175)`（ダーク: `rgb(122, 33, 27)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.slider.errortrack) |
| `palette.Slider.infoTrack` | `rgb(158, 209, 237)`（ダーク: `rgb(20, 91, 123)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.slider.infotrack) |
| `palette.Slider.successTrack` | `rgb(175, 205, 177)`（ダーク: `rgb(51, 93, 53)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.slider.successtrack) |
| `palette.Slider.warningTrack` | `rgb(248, 199, 158)`（ダーク: `rgb(127, 83, 19)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.slider.warningtrack) |
| `palette.SnackbarContent.bg` | `rgb(50, 50, 50)`（ダーク: `rgb(250, 250, 250)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.snackbarcontent.bg) |
| `palette.SnackbarContent.color` | `#fff`（ダーク: `rgba(0, 0, 0, 0.87)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.snackbarcontent.color) |
| `palette.SpeedDialAction.fabHoverBg` | `rgb(216, 216, 216)`（ダーク: `rgb(53, 53, 53)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.speeddialaction.fabhoverbg) |
| `palette.StepConnector.border` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.stepconnector.border) |
| `palette.StepContent.border` | `var(--mui-palette-grey-400, #bdbdbd)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.stepcontent.border) |
| `palette.Switch.defaultColor` | `var(--mui-palette-common-white, #fff)`（ダーク: `var(--mui-palette-grey-300, #e0e0e0)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.defaultcolor) |
| `palette.Switch.defaultDisabledColor` | `var(--mui-palette-grey-100, #f5f5f5)`（ダーク: `var(--mui-palette-grey-600, #757575)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.defaultdisabledcolor) |
| `palette.Switch.primaryDisabledColor` | `rgb(167, 202, 237)`（ダーク: `rgb(64, 90, 112)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.primarydisabledcolor) |
| `palette.Switch.secondaryDisabledColor` | `rgb(217, 172, 224)`（ダーク: `rgb(92, 66, 97)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.secondarydisabledcolor) |
| `palette.Switch.errorDisabledColor` | `rgb(238, 175, 175)`（ダーク: `rgb(109, 30, 24)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.errordisabledcolor) |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `palette.Switch.infoDisabledColor` | `rgb(158, 209, 237)`（ダーク: `rgb(18, 81, 110)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.infodisabledcolor) |
| `palette.Switch.successDisabledColor` | `rgb(175, 205, 177)`（ダーク: `rgb(45, 84, 47)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.successdisabledcolor) |
| `palette.Switch.warningDisabledColor` | `rgb(248, 199, 158)`（ダーク: `rgb(114, 75, 17)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.switch.warningdisabledcolor) |
| `palette.TableCell.border` | `rgba(224, 224, 224, 1)`（ダーク: `rgba(81, 81, 81, 1)`） | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.tablecell.border) |
| `palette.Tooltip.bg` | `rgba(97, 97, 97, 0.92)` | [部品ごとの色（LinearProgressからTooltipまで）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-tokens-2#palette.tooltip.bg) |
| `palette.dividerChannel` | `0 0 0`（ダーク: `255 255 255`） | [palette.backgroundとpalette.divider](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-palette-background#palette.dividerchannel) |

## opacity（4個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `opacity.inputPlaceholder` | `0.42`（ダーク: `0.5`） | [colorSchemes・opacity・overlays](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-color-schemes#opacity.inputplaceholder) |
| `opacity.inputUnderline` | `0.42`（ダーク: `0.7`） | [colorSchemes・opacity・overlays](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-color-schemes#opacity.inputunderline) |
| `opacity.switchTrackDisabled` | `0.12`（ダーク: `0.2`） | [colorSchemes・opacity・overlays](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-color-schemes#opacity.switchtrackdisabled) |
| `opacity.switchTrack` | `0.38`（ダーク: `0.3`） | [colorSchemes・opacity・overlays](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-color-schemes#opacity.switchtrack) |

## typography（80個）

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `typography.htmlFontSize` | `16` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.htmlfontsize) |
| `typography.pxToRem` | （関数） | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.pxtorem) |
| `typography.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.fontfamily) |
| `typography.fontSize` | `14` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.fontsize) |
| `typography.fontWeightLight` | `300` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.fontweightlight) |
| `typography.fontWeightRegular` | `400` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.fontweightregular) |
| `typography.fontWeightMedium` | `500` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.fontweightmedium) |
| `typography.fontWeightBold` | `700` | [typographyの基本の値](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-base#typography.fontweightbold) |
| `typography.h1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h1.fontfamily) |
| `typography.h1.fontWeight` | `300` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h1.fontweight) |
| `typography.h1.fontSize` | `6rem` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h1.fontsize) |
| `typography.h1.lineHeight` | `1.167` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h1.lineheight) |
| `typography.h1.letterSpacing` | `-0.01562em` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h1.letterspacing) |
| `typography.h2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h2.fontfamily) |
| `typography.h2.fontWeight` | `300` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h2.fontweight) |
| `typography.h2.fontSize` | `3.75rem` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h2.fontsize) |
| `typography.h2.lineHeight` | `1.2` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h2.lineheight) |
| `typography.h2.letterSpacing` | `-0.00833em` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h2.letterspacing) |
| `typography.h3.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h3.fontfamily) |
| `typography.h3.fontWeight` | `400` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h3.fontweight) |
| `typography.h3.fontSize` | `3rem` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h3.fontsize) |
| `typography.h3.lineHeight` | `1.167` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h3.lineheight) |
| `typography.h3.letterSpacing` | `0em` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h3.letterspacing) |
| `typography.h4.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h4.fontfamily) |
| `typography.h4.fontWeight` | `400` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h4.fontweight) |
| `typography.h4.fontSize` | `2.125rem` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h4.fontsize) |
| `typography.h4.lineHeight` | `1.235` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h4.lineheight) |
| `typography.h4.letterSpacing` | `0.00735em` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h4.letterspacing) |
| `typography.h5.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h5.fontfamily) |
| `typography.h5.fontWeight` | `400` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h5.fontweight) |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `typography.h5.fontSize` | `1.5rem` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h5.fontsize) |
| `typography.h5.lineHeight` | `1.334` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h5.lineheight) |
| `typography.h5.letterSpacing` | `0em` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h5.letterspacing) |
| `typography.h6.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h6.fontfamily) |
| `typography.h6.fontWeight` | `500` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h6.fontweight) |
| `typography.h6.fontSize` | `1.25rem` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h6.fontsize) |
| `typography.h6.lineHeight` | `1.6` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h6.lineheight) |
| `typography.h6.letterSpacing` | `0.0075em` | [typographyの見出し（h1〜h6）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-headings#typography.h6.letterspacing) |
| `typography.subtitle1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle1.fontfamily) |
| `typography.subtitle1.fontWeight` | `400` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle1.fontweight) |
| `typography.subtitle1.fontSize` | `1rem` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle1.fontsize) |
| `typography.subtitle1.lineHeight` | `1.75` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle1.lineheight) |
| `typography.subtitle1.letterSpacing` | `0.00938em` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle1.letterspacing) |
| `typography.subtitle2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle2.fontfamily) |
| `typography.subtitle2.fontWeight` | `500` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle2.fontweight) |
| `typography.subtitle2.fontSize` | `0.875rem` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle2.fontsize) |
| `typography.subtitle2.lineHeight` | `1.57` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle2.lineheight) |
| `typography.subtitle2.letterSpacing` | `0.00714em` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.subtitle2.letterspacing) |
| `typography.body1.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body1.fontfamily) |
| `typography.body1.fontWeight` | `400` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body1.fontweight) |
| `typography.body1.fontSize` | `1rem` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body1.fontsize) |
| `typography.body1.lineHeight` | `1.5` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body1.lineheight) |
| `typography.body1.letterSpacing` | `0.00938em` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body1.letterspacing) |
| `typography.body2.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body2.fontfamily) |
| `typography.body2.fontWeight` | `400` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body2.fontweight) |
| `typography.body2.fontSize` | `0.875rem` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body2.fontsize) |
| `typography.body2.lineHeight` | `1.43` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body2.lineheight) |
| `typography.body2.letterSpacing` | `0.01071em` | [typographyの本文（subtitle・body）](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-body#typography.body2.letterspacing) |
| `typography.button.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.button.fontfamily) |
| `typography.button.fontWeight` | `500` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.button.fontweight) |

| キー | 既定値 | 説明のある章 |
|---|---|---|
| `typography.button.fontSize` | `0.875rem` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.button.fontsize) |
| `typography.button.lineHeight` | `1.75` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.button.lineheight) |
| `typography.button.letterSpacing` | `0.02857em` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.button.letterspacing) |
| `typography.button.textTransform` | `uppercase` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.button.texttransform) |
| `typography.caption.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.caption.fontfamily) |
| `typography.caption.fontWeight` | `400` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.caption.fontweight) |
| `typography.caption.fontSize` | `0.75rem` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.caption.fontsize) |
| `typography.caption.lineHeight` | `1.66` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.caption.lineheight) |
| `typography.caption.letterSpacing` | `0.03333em` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.caption.letterspacing) |
| `typography.overline.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.overline.fontfamily) |
| `typography.overline.fontWeight` | `400` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.overline.fontweight) |
| `typography.overline.fontSize` | `0.75rem` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.overline.fontsize) |
| `typography.overline.lineHeight` | `2.66` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.overline.lineheight) |
| `typography.overline.letterSpacing` | `0.08333em` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.overline.letterspacing) |
| `typography.overline.textTransform` | `uppercase` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.overline.texttransform) |
| `typography.inherit.fontFamily` | `inherit` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.inherit.fontfamily) |
| `typography.inherit.fontWeight` | `inherit` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.inherit.fontweight) |
| `typography.inherit.fontSize` | `inherit` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.inherit.fontsize) |
| `typography.inherit.lineHeight` | `inherit` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.inherit.lineheight) |
| `typography.inherit.letterSpacing` | `inherit` | [typographyのbutton・caption・overline・inherit](https://zenn.dev/ait/books/mui-complete-manual-4/viewer/key-typography-labels#typography.inherit.letterspacing) |
