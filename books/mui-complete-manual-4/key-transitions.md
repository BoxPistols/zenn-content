---
title: "テーマのキー：transitions"
---

`transitions`は部品の動き（CSSの`transition`）の速さの変わり方と長さを決めるキーです。4つのイージング（`easing`）、7つの長さ（`duration`）と、その2つから`transition`の値を作る関数`create`、高さから長さを計算する関数`getAutoHeightDuration`を持ちます。動きを減らす設定の`motion.reducedMotion`も、この章で説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `transitions.getAutoHeightDuration` | 関数 | 関数 | なし |
| `transitions.create` | 関数 | 関数 | なし |
| `transitions.easing.easeInOut` | `cubic-bezier(0.4, 0, 0.2, 1)` | ライトと同じ | なし |
| `transitions.easing.easeOut` | `cubic-bezier(0.0, 0, 0.2, 1)` | ライトと同じ | なし |
| `transitions.easing.easeIn` | `cubic-bezier(0.4, 0, 1, 1)` | ライトと同じ | なし |
| `transitions.easing.sharp` | `cubic-bezier(0.4, 0, 0.6, 1)` | ライトと同じ | なし |
| `transitions.duration.shortest` | `150` | ライトと同じ | なし |
| `transitions.duration.shorter` | `200` | ライトと同じ | なし |
| `transitions.duration.short` | `250` | ライトと同じ | なし |
| `transitions.duration.standard` | `300` | ライトと同じ | なし |
| `transitions.duration.complex` | `375` | ライトと同じ | なし |
| `transitions.duration.enteringScreen` | `225` | ライトと同じ | なし |
| `transitions.duration.leavingScreen` | `195` | ライトと同じ | なし |
| `motion.reducedMotion` | `never` | ライトと同じ | なし |

既定値はライトとダークで同じです。

## イージング

イージングは、動きの始めから終わりまでの速さの変わり方です。値はCSSの`cubic-bezier()`で、`transition-timing-function`にそのまま使えます。

次の見本の左は、横を時間、縦を進み具合にした曲線です。点線は一定の速さ（`linear`）です。右は、同じ間隔の時刻ごとに、動くものがどこまで進んでいるかを点で並べたものです。点の間が広いところは速く、狭いところは遅く動いています。

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-kvtjtb"><div class="MuiStack-root css-1pqda0y"><svg class="MuiBox-root css-1ehusm5" viewBox="-4 -4 104 104" aria-label="easeInOut curve"><rect x="0" y="0" width="96" height="96" fill="none" stroke="currentColor" stroke-opacity="0.25"></rect><line x1="0" y1="96" x2="96" y2="0" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="3 3"></line><path d="M0 96 C 38.400000000000006 96 19.200000000000003 0 96 0" fill="none" stroke="currentColor" stroke-width="2.5"></path></svg><div class="MuiBox-root css-10f1flv"><code class="MuiTypography-root MuiTypography-body1 css-1jh5x0e">easing.easeInOut</code><code class="MuiTypography-root MuiTypography-body1 css-14rii94">cubic-bezier(0.4, 0, 0.2, 1)</code><div class="MuiBox-root css-120z1mi"><div class="MuiBox-root css-cae244"></div><div class="MuiBox-root css-1mhrey7"></div><div class="MuiBox-root css-tysnfc"></div><div class="MuiBox-root css-1eyq2p1"></div><div class="MuiBox-root css-1cxlzgw"></div><div class="MuiBox-root css-xfvued"></div><div class="MuiBox-root css-d4i5z5"></div><div class="MuiBox-root css-qv9wft"></div><div class="MuiBox-root css-bszrnl"></div><div class="MuiBox-root css-6bn7u8"></div><div class="MuiBox-root css-13yrutb"></div><div class="MuiBox-root css-11pguki"></div></div></div></div><div class="MuiStack-root css-1pqda0y"><svg class="MuiBox-root css-1ehusm5" viewBox="-4 -4 104 104" aria-label="easeOut curve"><rect x="0" y="0" width="96" height="96" fill="none" stroke="currentColor" stroke-opacity="0.25"></rect><line x1="0" y1="96" x2="96" y2="0" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="3 3"></line><path d="M0 96 C 0 96 19.200000000000003 0 96 0" fill="none" stroke="currentColor" stroke-width="2.5"></path></svg><div class="MuiBox-root css-10f1flv"><code class="MuiTypography-root MuiTypography-body1 css-1jh5x0e">easing.easeOut</code><code class="MuiTypography-root MuiTypography-body1 css-14rii94">cubic-bezier(0.0, 0, 0.2, 1)</code><div class="MuiBox-root css-120z1mi"><div class="MuiBox-root css-cae244"></div><div class="MuiBox-root css-1mhrey7"></div><div class="MuiBox-root css-rde4uu"></div><div class="MuiBox-root css-p026ve"></div><div class="MuiBox-root css-ynhf30"></div><div class="MuiBox-root css-gqz7pq"></div><div class="MuiBox-root css-1gw8077"></div><div class="MuiBox-root css-o563ev"></div><div class="MuiBox-root css-1ly4726"></div><div class="MuiBox-root css-z8lopq"></div><div class="MuiBox-root css-8yvde0"></div><div class="MuiBox-root css-11pguki"></div></div></div></div><div class="MuiStack-root css-1pqda0y"><svg class="MuiBox-root css-1ehusm5" viewBox="-4 -4 104 104" aria-label="easeIn curve"><rect x="0" y="0" width="96" height="96" fill="none" stroke="currentColor" stroke-opacity="0.25"></rect><line x1="0" y1="96" x2="96" y2="0" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="3 3"></line><path d="M0 96 C 38.400000000000006 96 96 0 96 0" fill="none" stroke="currentColor" stroke-width="2.5"></path></svg><div class="MuiBox-root css-10f1flv"><code class="MuiTypography-root MuiTypography-body1 css-1jh5x0e">easing.easeIn</code><code class="MuiTypography-root MuiTypography-body1 css-14rii94">cubic-bezier(0.4, 0, 1, 1)</code><div class="MuiBox-root css-120z1mi"><div class="MuiBox-root css-cae244"></div><div class="MuiBox-root css-1mhrey7"></div><div class="MuiBox-root css-za1m83"></div><div class="MuiBox-root css-fn4v7o"></div><div class="MuiBox-root css-1tl4sqy"></div><div class="MuiBox-root css-u4wetr"></div><div class="MuiBox-root css-1gaayxz"></div><div class="MuiBox-root css-11r9toi"></div><div class="MuiBox-root css-1c7a5qj"></div><div class="MuiBox-root css-pglhvp"></div><div class="MuiBox-root css-q48thd"></div><div class="MuiBox-root css-18e1iy7"></div></div></div></div><div class="MuiStack-root css-1pqda0y"><svg class="MuiBox-root css-1ehusm5" viewBox="-4 -4 104 104" aria-label="sharp curve"><rect x="0" y="0" width="96" height="96" fill="none" stroke="currentColor" stroke-opacity="0.25"></rect><line x1="0" y1="96" x2="96" y2="0" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="3 3"></line><path d="M0 96 C 38.400000000000006 96 57.599999999999994 0 96 0" fill="none" stroke="currentColor" stroke-width="2.5"></path></svg><div class="MuiBox-root css-10f1flv"><code class="MuiTypography-root MuiTypography-body1 css-1jh5x0e">easing.sharp</code><code class="MuiTypography-root MuiTypography-body1 css-14rii94">cubic-bezier(0.4, 0, 0.6, 1)</code><div class="MuiBox-root css-120z1mi"><div class="MuiBox-root css-cae244"></div><div class="MuiBox-root css-1mhrey7"></div><div class="MuiBox-root css-1hqs3bq"></div><div class="MuiBox-root css-fgi4v2"></div><div class="MuiBox-root css-9v0xiu"></div><div class="MuiBox-root css-5148xg"></div><div class="MuiBox-root css-ier20x"></div><div class="MuiBox-root css-g432es"></div><div class="MuiBox-root css-1e40lja"></div><div class="MuiBox-root css-eyafnh"></div><div class="MuiBox-root css-1vfibdt"></div><div class="MuiBox-root css-11pguki"></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-secondary:rgba(0, 0, 0, 0.6);--mui-palette-divider:rgba(0, 0, 0, 0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255, 255, 255, 0.7);--mui-palette-divider:rgba(255, 255, 255, 0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-kvtjtb{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:calc(3 * var(--mui-spacing));width:100%}.css-1pqda0y{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;align-items:center}.css-1ehusm5{width:96px;height:96px;flex:none;color:var(--mui-palette-primary-main)}.css-10f1flv{flex:1 1 200px;min-width:0}.css-1jh5x0e{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;font-family:monospace;font-size:13px}.css-14rii94{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:var(--mui-spacing);font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.css-120z1mi{position:relative;height:14px;margin-left:7px;margin-right:7px}.css-cae244{position:absolute;left:0;right:0;top:6px;height:2px;background-color:var(--mui-palette-divider)}.css-1mhrey7{position:absolute;top:0;left:calc(6.505213032893543e-17% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.35}.css-tysnfc{position:absolute;top:0;left:calc(2.58630150653582% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.415}.css-1eyq2p1{position:absolute;top:0;left:calc(13.394677496883206% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.48}.css-1cxlzgw{position:absolute;top:0;left:calc(36.72957083657044% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.5449999999999999}.css-xfvued{position:absolute;top:0;left:calc(61.359474605263806% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.61}.css-d4i5z5{position:absolute;top:0;left:calc(77.55613116306498% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.675}.css-qv9wft{position:absolute;top:0;left:calc(87.59679092844652% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.74}.css-bszrnl{position:absolute;top:0;left:calc(93.82454869854543% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.8049999999999999}.css-6bn7u8{position:absolute;top:0;left:calc(97.52675174608197% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.87}.css-13yrutb{position:absolute;top:0;left:calc(99.43539286732866% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.935}.css-11pguki{position:absolute;top:0;left:calc(100% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:1}.css-rde4uu{position:absolute;top:0;left:calc(30.384757704720595% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.415}.css-p026ve{position:absolute;top:0;left:calc(49.99999993015081% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.48}.css-ynhf30{position:absolute;top:0;left:calc(64.49902108599342% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.5449999999999999}.css-gqz7pq{position:absolute;top:0;left:calc(75.52628176979972% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.61}.css-1gw8077{position:absolute;top:0;left:calc(83.92450580955038% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.675}.css-o563ev{position:absolute;top:0;left:calc(90.2110895894185% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.74}.css-1ly4726{position:absolute;top:0;left:calc(94.73695581048156% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.8049999999999999}.css-z8lopq{position:absolute;top:0;left:calc(97.75593329010017% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.87}.css-8yvde0{position:absolute;top:0;left:calc(99.46014181723771% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.935}.css-za1m83{position:absolute;top:0;left:calc(1.8372884139115742% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.415}.css-fn4v7o{position:absolute;top:0;left:calc(6.615137425756043% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.48}.css-1tl4sqy{position:absolute;top:0;left:calc(13.593975158193173% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.5449999999999999}.css-u4wetr{position:absolute;top:0;left:calc(22.316678707633535% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.61}.css-1gaayxz{position:absolute;top:0;left:calc(32.48146102350692% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.675}.css-11r9toi{position:absolute;top:0;left:calc(43.88214826349799% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.74}.css-1c7a5qj{position:absolute;top:0;left:calc(56.37853299988191% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.8049999999999999}.css-pglhvp{position:absolute;top:0;left:calc(69.88430745842268% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.87}.css-q48thd{position:absolute;top:0;left:calc(84.3749999476131% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.935}.css-18e1iy7{position:absolute;top:0;left:calc(99.99999999999999% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:1}.css-1hqs3bq{position:absolute;top:0;left:calc(2.1337392666584334% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.415}.css-fgi4v2{position:absolute;top:0;left:calc(8.649724216076232% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.48}.css-9v0xiu{position:absolute;top:0;left:calc(19.415746873752376% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.5449999999999999}.css-5148xg{position:absolute;top:0;left:calc(33.693238748263724% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.61}.css-ier20x{position:absolute;top:0;left:calc(49.99999993015081% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.675}.css-g432es{position:absolute;top:0;left:calc(66.30676125173629% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.74}.css-1e40lja{position:absolute;top:0;left:calc(80.58425312624762% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.8049999999999999}.css-eyafnh{position:absolute;top:0;left:calc(91.35027578392376% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.87}.css-1vfibdt{position:absolute;top:0;left:calc(97.86626073334158% - 7px);width:14px;height:14px;border-radius:50%;background-color:var(--mui-palette-primary-main);opacity:0.935}</style>
```

```tsx:EasingCurves.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import type { Easing } from '@mui/material/styles';

const plain = createTheme();
const NAMES: (keyof Easing)[] = ['easeInOut', 'easeOut', 'easeIn', 'sharp'];

// 'cubic-bezier(0.4, 0, 0.2, 1)' から4つの数を取り出す
function parse(value: string) {
  const [x1, y1, x2, y2] = value.match(/-?[\d.]+/g)!.map(Number);
  return { x1, y1, x2, y2 };
}

// 時間t（0〜1）のときの進み具合。ベジェ曲線のxがtになる点を二分法で探す
function progress(value: string, t: number) {
  const { x1, y1, x2, y2 } = parse(value);
  const at = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s ** 2 * (1 - s) + s ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 30; i += 1) {
    const mid = (low + high) / 2;
    if (at(x1, x2, mid) < t) low = mid;
    else high = mid;
  }
  return at(y1, y2, (low + high) / 2);
}

const SIZE = 96;
const STEPS = Array.from({ length: 11 }, (_, index) => index / 10);

export default function EasingCurves() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 3, width: '100%' }}>
      {NAMES.map((name) => {
        const value = plain.transitions.easing[name];
        const { x1, y1, x2, y2 } = parse(value);
        return (
          <Stack key={name} direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            {/* 横が時間、縦が進み具合の曲線。点線は一定の速さ（linear） */}
            <Box component="svg" viewBox={`-4 -4 ${SIZE + 8} ${SIZE + 8}`} sx={{ width: SIZE, height: SIZE, flex: 'none', color: 'primary.main' }} aria-label={`${name} curve`}>
              <rect x={0} y={0} width={SIZE} height={SIZE} fill="none" stroke="currentColor" strokeOpacity={0.25} />
              <line x1={0} y1={SIZE} x2={SIZE} y2={0} stroke="currentColor" strokeOpacity={0.4} strokeDasharray="3 3" />
              <path
                d={`M0 ${SIZE} C ${x1 * SIZE} ${(1 - y1) * SIZE} ${x2 * SIZE} ${(1 - y2) * SIZE} ${SIZE} 0`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <Typography component="code" sx={{ display: 'block', fontFamily: 'monospace', fontSize: 13 }}>
                easing.{name}
              </Typography>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {value}
              </Typography>
              {/* 同じ間隔の時刻（0.1ごと）に、点がどこまで進んでいるか */}
              <Box sx={{ position: 'relative', height: 14, mx: '7px' }}>
                <Box sx={{ position: 'absolute', left: 0, right: 0, top: 6, height: 2, bgcolor: 'divider' }} />
                {STEPS.map((t) => (
                  <Box
                    key={t}
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: `calc(${progress(value, t) * 100}% - 7px)`,
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      opacity: 0.35 + t * 0.65,
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Stack>
        );
      })}
    </Box>
  );
}
```

### `transitions.easing.easeInOut`

既定値は`cubic-bezier(0.4, 0, 0.2, 1)`です。ゆっくり始まり、速くなり、ゆっくり止まります。ソースのコメントでは、いちばんよく使う曲線とされています。

`create()`で`easing`を渡さなかったときは、この曲線になります。そのため、`easing`を指定していない部品の動き（Buttonの色や影の変化、Paperの影の変化など）は、すべてこの曲線です。名前で使っているのは、Badgeの表示と非表示、ButtonBaseのリップル（押したときに広がる波紋）です。リップルの長さは550msで、テーマではなくButtonBaseの中の定数です。

### `transitions.easing.easeOut`

既定値は`cubic-bezier(0.0, 0, 0.2, 1)`です。最初から速く動き、ゆっくり止まります。ソースのコメントでは、画面の外から入ってきて止まるものに使う曲線とされています。

Slideの入るとき、InputLabelが上に縮んで動くとき、InputとFilledInputの下線の変化、OutlinedInputの枠のラベルの部分の切れ目の幅の変化、Radioの丸が大きくなるときに使われます。

### `transitions.easing.easeIn`

既定値は`cubic-bezier(0.4, 0, 1, 1)`です。ゆっくり動き始め、速いまま終わります。ソースのコメントでは、画面の外へ出ていくものに使う曲線とされています。

v9.6.0の部品では、選択を外したRadioの丸が小さくなるときだけに使われています。

### `transitions.easing.sharp`

既定値は`cubic-bezier(0.4, 0, 0.6, 1)`です。`easeInOut`より、止まる前の減速が短い曲線です。ソースのコメントでは、いつでも画面に戻ってくることがあるものに使う曲線とされています。

Slideの出ていくときに使われます。

## 長さ

長さはミリ秒の数です。次の見本は、7つの長さを棒の長さで比べたものです。

```html-embed
<div class="mui-demo"><div class="MuiStack-root css-1lqm7ov"><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">shortest</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-o1jzr1"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">150ms</code></div><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">shorter</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-6i849a"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">200ms</code></div><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">leavingScreen</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-1d4vibs"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">195ms</code></div><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">enteringScreen</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-uuilci"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">225ms</code></div><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">short</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-17i4df7"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">250ms</code></div><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">standard</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-hmsc1q"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">300ms</code></div><div class="MuiStack-root css-1u2zt8x"><code class="MuiTypography-root MuiTypography-body1 css-17cnqck">complex</code><div class="MuiBox-root css-1fjtzvx"><div class="MuiBox-root css-1nbgh2l"></div></div><code class="MuiTypography-root MuiTypography-body1 css-1o9t2hl">375ms</code></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1lqm7ov{display:flex;flex-direction:column;width:100%;max-width:560px}.css-1lqm7ov>:not(style):not(style){margin:0}.css-1lqm7ov>:not(style)~:not(style){margin-top:var(--mui-spacing)}.css-1u2zt8x{display:flex;flex-direction:row;align-items:center}.css-1u2zt8x>:not(style):not(style){margin:0}.css-1u2zt8x>:not(style)~:not(style){margin-left:calc(1.5 * var(--mui-spacing))}.css-17cnqck{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;width:120px;flex:none;font-family:monospace;font-size:13px}.css-1fjtzvx{flex:1;min-width:0}.css-o1jzr1{height:14px;width:40%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-1o9t2hl{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;width:52px;flex:none;text-align:right;font-family:monospace;font-size:13px}.css-6i849a{height:14px;width:53.333333333333336%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-1d4vibs{height:14px;width:52%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-uuilci{height:14px;width:60%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-17i4df7{height:14px;width:66.66666666666666%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-hmsc1q{height:14px;width:80%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}.css-1nbgh2l{height:14px;width:100%;background-color:var(--mui-palette-primary-main);border-radius:calc(0.5 * var(--mui-shape-borderRadius))}</style>
```

```tsx:Durations.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme } from '@mui/material/styles';
import type { Duration } from '@mui/material/styles';

const plain = createTheme();
const NAMES: (keyof Duration)[] = ['shortest', 'shorter', 'leavingScreen', 'enteringScreen', 'short', 'standard', 'complex'];
const LONGEST = Math.max(...NAMES.map((name) => plain.transitions.duration[name]));

export default function Durations() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 560 }}>
      {NAMES.map((name) => {
        const ms = plain.transitions.duration[name];
        return (
          <Stack key={name} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography component="code" sx={{ width: 120, flex: 'none', fontFamily: 'monospace', fontSize: 13 }}>
              {name}
            </Typography>
            {/* 棒の長さを時間に比例させる */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ height: 14, width: `${(ms / LONGEST) * 100}%`, bgcolor: 'primary.main', borderRadius: 0.5 }} />
            </Box>
            <Typography component="code" sx={{ width: 52, flex: 'none', textAlign: 'right', fontFamily: 'monospace', fontSize: 13 }}>
              {ms}ms
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}
```

### `transitions.duration.shortest`

既定値は`150`です。小さな部品の状態の変化に使われます。IconButton、ListItem、ListItemButtonの地の色、Switchのつまみ、Radioの丸、Sliderのつまみ、Ratingの星、Accordionの開いたときの外側の余白、AccordionSummaryの高さ・地の色・開閉のアイコンの回転、StepIcon、StepLabel、MobileStepperの点などです。Tooltipでは、動きの長さではなく、閉じたあとの内部の待ち時間として使われます。

### `transitions.duration.shorter`

既定値は`200`です。キーボードでフォーカスしたときに点滅するリップル（`focusRipple`）の1回の長さ、Tooltipの吹き出しが出入りする長さ、InputLabelの動き、InputBaseのプレースホルダーの表示の変化、InputとFilledInputの下線と地の色の変化、TableSortLabelの矢印、SpeedDialActionなどに使われます。

### `transitions.duration.short`

既定値は`250`です。ButtonとFabの地の色・影・枠の色の変化、CardActionArea、BottomNavigationAction、PaginationItem、SpeedDialIconに使われます。

### `transitions.duration.standard`

既定値は`300`です。ソースのコメントでは、いちばん基本の長さとされています。`create()`で`duration`を渡さなかったときは、この長さになります。Tabsの下線が動くときにも使われます。

Collapseの`timeout`の既定値も300msですが、これはテーマではなく`createTransitions`のモジュールの定数から読んでいます。テーマの`duration.standard`を変えても、Collapseの既定の長さは変わりません。

### `transitions.duration.complex`

既定値は`375`です。ソースのコメントでは、複雑なアニメーションに使う長さとされています。v9.6.0の部品のソースでは使われていません。

### `transitions.duration.enteringScreen`

既定値は`225`です。画面に入ってくるものの長さです。Fade、Slide、Zoomの入るときの既定の長さで、これらを使うDialog、Drawer、Snackbar、SwipeableDrawer、SpeedDial、Badgeの表示も、この長さになります。

### `transitions.duration.leavingScreen`

既定値は`195`です。画面から出ていくものの長さです。`enteringScreen`と同じ部品の、出ていくときの既定の長さです。

## `transitions.create`

`create(props, options)`は、CSSの`transition`の値の文字を作る関数です。

- `props`：動かすCSSのプロパティの名前。文字1つか、文字の配列。既定は`['all']`
- `options.duration`：長さ。数はミリ秒として扱い、整数に丸めて`ms`を付ける。文字はそのまま使う。既定は`duration.standard`
- `options.easing`：イージング。既定は`easing.easeInOut`
- `options.delay`：遅れ。数か文字。既定は`0`

| 呼び方 | 戻り値 |
| --- | --- |
| `create()` | `'all 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'` |
| `create(['color', 'background-color'], { duration: 150, delay: 100 })` | `'color 150ms cubic-bezier(0.4, 0, 0.2, 1) 100ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 100ms'` |
| `create('opacity', { duration: '1s', easing: theme.transitions.easing.sharp })` | `'opacity 1s cubic-bezier(0.4, 0, 0.6, 1) 0ms'` |

開発用のビルドでは、`options`に知らないキーを渡すと`MUI: Unrecognized argument(s)`という誤りが出ます。

自分で書くスタイルの動きも、`create()`を使うと部品の動きとそろいます。

```ts
import { styled } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  transition: theme.transitions.create(['background-color', 'transform'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    backgroundColor: (theme.vars || theme).palette.action.hover,
  },
}));
```

`createTheme()`の`transitions.create`に関数を渡すと、`create`をその関数に置き換えられます。`create()`を使う部品の動きがすべて変わります。

## `transitions.getAutoHeightDuration`

`getAutoHeightDuration(height)`は、要素の高さ（px）から、動きの長さ（ミリ秒）を計算する関数です。高いものほど長くなりますが、増え方は高さに比例しません。上限は3000msです。高さが`0`のときは`0`を返します。

| 高さ | 戻り値 |
| --- | --- |
| 36 | `192` |
| 100 | `239` |
| 200 | `281` |
| 500 | `357` |
| 1000 | `440` |
| 5000 | `833` |

`timeout="auto"`を渡したCollapseとGrowが、この関数で長さを決めます。Accordionの開閉（Collapseに`timeout="auto"`を渡している）と、PopoverとMenuの開閉（Growの`timeout`の既定が`'auto'`）がこれに当たります。Collapseは、横に開くときも、幅をこの関数に渡します。

`createTheme()`の`transitions.getAutoHeightDuration`に関数を渡すと、置き換えられます。

## `motion.reducedMotion`

部品の動きを減らすかどうかを決める値です。v9.1.0で足されました。既定値は`'never'`です。

| 値 | 挙動 |
| --- | --- |
| `'never'` | 動きを減らさない |
| `'system'` | OSの設定で動きを減らすように求められているとき（`prefers-reduced-motion: reduce`）だけ減らす |
| `'always'` | いつも減らす |

動きを減らすとき、部品は次のように変わります。

- Fade、Grow、Slide、Zoom、Collapseは、長さと遅れを0にして、すぐに表示と非表示を切り替える。DialogやMenuのように、これらを使う部品も同じ
- Tabsの下線は動かずに移る
- ButtonBaseのリップルのアニメーションが止まる
- Skeletonの`pulse`と`wave`のアニメーション、LinearProgressとCircularProgressの`indeterminate`のアニメーションが止まる
- `getTransitionStyles`で`transition`を書いている部品（Button、Paper、Switch、Sliderなど）は、`transition: none`になる

`'system'`のとき、CSSで書く部品の動きは`@media (prefers-reduced-motion: reduce)`の中に`transition: none`などを書いて止めます。Fadeなどのように時間をJavaScriptで決める部品は、`window.matchMedia()`でOSの設定を読みます。サーバーで描くときは、OSの設定が分からないので、動きを減らした状態で描きます。

Fade、Grow、Slide、Zoom、Collapseに`disablePrefersReducedMotion`を付けると、その部品だけ`motion.reducedMotion`を無視して、通常の長さで動きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  motion: {
    reducedMotion: 'system',
  },
});
```

`theme.transitions.create()`で自分で書いた動きは、`motion.reducedMotion`では止まりません。同じ値を読んで、自分で止めます。

```ts
import { styled } from '@mui/material/styles';

const TaskRow = styled('li')(({ theme }) => ({
  transition: theme.transitions.create('background-color'),
  ...(theme.motion.reducedMotion === 'always' && {
    transition: 'none',
  }),
  ...(theme.motion.reducedMotion === 'system' && {
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  }),
}));
```

`createTheme()`の`transitions`の下に`reducedMotion`を書いても、使われません。`transitions`を作るときに消されます。

## 変え方

`easing`と`duration`は、変えたいキーだけを渡します。渡さなかったキーは既定値のままです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  transitions: {
    duration: {
      shortest: 100,
      enteringScreen: 300,
    },
    easing: {
      sharp: 'cubic-bezier(0.2, 0, 0, 1)',
    },
  },
});

theme.transitions.duration.shortest; // 100
theme.transitions.duration.short; // 250
```

部品は`theme.transitions.duration`と`theme.transitions.easing`の値を読むので、ここを変えると、上の各キーの節に挙げた部品の動きが変わります。`transitions`のキーはCSSテーマ変数にはなりません。`cssVariables: true`にしても、`theme.vars.transitions`はありません。

## 型

```ts
interface Easing {
  easeInOut: string;
  easeOut: string;
  easeIn: string;
  sharp: string;
}

interface Duration {
  shortest: number;
  shorter: number;
  short: number;
  standard: number;
  complex: number;
  enteringScreen: number;
  leavingScreen: number;
}

interface Transitions {
  easing: Easing;
  duration: Duration;
  create: (
    props?: string | string[],
    options?: Partial<{ duration: number | string; easing: string; delay: number | string }>,
  ) => string;
  getAutoHeightDuration: (height: number) => number;
}

interface TransitionsOptions {
  easing?: Partial<Easing> | undefined;
  duration?: Partial<Duration> | undefined;
  create?: Transitions['create'] | undefined;
  getAutoHeightDuration?: ((height: number) => number) | undefined;
}

type ReducedMotionMode = 'never' | 'system' | 'always';

interface Motion {
  reducedMotion: ReducedMotionMode;
}

interface MotionOptions {
  reducedMotion?: ReducedMotionMode | undefined;
}
```

`TransitionsOptions`の`create`は、実際の宣言では、`props`を省略できる関数と省略できない関数のどちらも受け付ける形で書かれています。
