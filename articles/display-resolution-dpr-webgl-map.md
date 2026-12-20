---
title: "Retina・4K・Windowsの150%：液晶の画素からWebGLの地図まで、画面の解像度と描画のしくみを整理する"
emoji: "🖥️"
type: "tech"
topics: ["css", "canvas", "webgl", "frontend", "map"]
published: true
---
「Retinaだときれいなのに、普通のモニターだとぼやける」「Windowsのノートで見ると文字がにじむ」「外付けのモニターに移したら地図の文字が荒くなった」という報告を受けたことがあると思います。原因の多くは、画面の解像度とブラウザの描画の対応を取り違えていることにあります。

この記事では、液晶パネルの画素から、OSの拡大縮小、ブラウザの描画の流れ、canvasとWebGLの描画先と素材までを順にたどり、どの段で画像がぼやけるのかを整理します。最後に、表示の倍率を1か所で扱う設計と、確かめ方をまとめます。

## 例にするプロダクト

話を具体的にするため、架空の登山地図アプリを例にします。ブラウザで動き、次のものを1枚の地図に重ねて描きます。

| 描くもの | 描き方 | 解像度で困ること |
| --- | --- | --- |
| 地形の陰影と航空写真 | ラスター画像のタイル | 画面の画素数に合うタイルを選ぶ |
| 等高線・登山道・自分のルート | WebGLの線 | 1画素前後の細い線の太さがそろわない |
| 山頂・山小屋・分岐の名前 | canvasで文字を描き、WebGLのテクスチャとして貼る | 文字の輪郭がにじむ |
| 現在地と標高のパネル | HTMLとCSS | ほぼ困らない |

地図は、解像度の問題がいちばん出やすい画面のひとつです。細い線と小さな文字が多く、ズームや回転、傾きで、素材がいつも拡大か縮小されて表示されます。山の中では日差しの下で画面を見ることが多く、電池の持ちも気になります。料理の配達や荷物の運送で配達員が使う地図も、地図を描いて名前を重ね、現在地を動かすという構成は同じです。配達員の端末は安いものから高いものまで機種の幅が広いAndroidが多く、次に述べる端数の倍率の画面がふつうに混ざります。

## 解像度を表す3つの数

画面の「解像度」と呼ばれるものには、少なくとも3つの数があります。

| 数 | 意味 | 例 |
| --- | --- | --- |
| 物理の画素数 | パネルが持つ画素の数 | 2560x1600、3840x2160 |
| 画素の密度 | 1インチあたりの画素数（ppi） | 13インチで2560x1600なら約227ppi |
| CSSピクセル | Webの座標の単位。OSとブラウザが決める | 1440x900として扱う、など |

「2K」「4K」は物理の画素数の呼び方で、密度は表しません。同じ4Kでも、27インチのモニターと15インチのノートでは1画素の大きさが大きく違います。

「Retina」はAppleの呼び方で、通常の距離から見て画素の粒が見えない程度に密度が高いことを指します。仕組みとしては、1つのCSSピクセルを縦横2画素（またはそれ以上）で描く、という点が要です。

## 液晶パネルは画素の数が決まっている

ぼやけの話の出発点は、液晶パネルの画素の数が固定されていることです。ブラウン管のモニターは、送られた解像度に合わせて電子線の走らせ方を変えられました。液晶パネルは画素の数が製造時に決まっているので、それと違う画素数の画像は、どこかで拡大か縮小をしてからでないと表示できません。

拡大縮小では、元の画像の画素と表示先の画素が1対1に対応しなくなります。表示先の1画素の色は、元の画像の近くの数画素を混ぜて作ります（補間）。黒い1画素の線は、隣の画素と混ざって灰色の2画素の線になります。これが「にじみ」の正体です。

![1画素の黒い線を、1倍・0.76倍・1.25倍で描き直した結果を画素ごとに拡大した図。1倍以外では線が灰色の2画素になる](/images/display-resolution-dpr-webgl-map/interp.png)

この記事で扱うぼやけは、すべて次の形に言い換えられます。

- どこかの段で、画像の画素数と表示先の画素数が一致していない
- または、画像の画素の境目と表示先の画素の境目がずれている

### サブピクセル

液晶の1画素は、赤・緑・青の3つの細い区画（サブピクセル）が横に並んでできています。この並びを使って、文字の輪郭を3分の1画素の細かさで描く方法があります。Windowsでは「ClearType」と呼ばれ、文字の縁にうっすら色が付いて見えます。

macOSは、10.14（Mojave）からサブピクセルを使う描き方を既定で止め、灰色の濃淡だけで輪郭をなめらかにしています（[macOS 10.14 Mojave Removes Subpixel Anti-aliasing](https://mjtsai.com/blog/2018/07/13/macos-10-14-mojave-removes-subpixel-anti-aliasing/)）。Retinaでは画素が細かいので、サブピクセルを使わなくても十分になめらかに見えます。

![文字の縁が1.67画素の位置にあるとき、灰色の濃淡で描くと縁の画素全体が灰色になり、サブピクセルで描くと赤・緑・青の区画が別々に点く図](/images/display-resolution-dpr-webgl-map/subpixel.png)

Webの描画では、この違いが次の形で出ます。

- HTMLの文字は、OSとブラウザの判断でサブピクセルを使って描かれることがある
- canvasに描いた文字は、canvasが不透明で、canvasの画素と画面の画素が1対1のときに限って、サブピクセルを使って描かれることがある。HTMLの仕様は、この条件のときにサブピクセルを使うことを実装に勧めている（[HTML Standard: canvas](https://html.spec.whatwg.org/multipage/canvas.html)）
- 透明な背景のcanvasに描いてWebGLのテクスチャにした文字は、灰色の濃淡だけで描かれる

そのためWindowsでは、同じ大きさのHTMLの文字とcanvasの文字を並べると、canvasの文字のほうがわずかに細く、ぼやけて見えることがあります。「にじむ」という報告がWindowsに偏るのは、後で述べる端数の倍率に加えて、この違いも効いています。

## 画面に表示されるまでの流れ

ブラウザがページを表示するまでには、いくつかの段があります。どの段で拡大縮小が入るかを知っておくと、ぼやけの原因を絞れます。

```mermaid
flowchart TD
  A["ページ<br>HTML・CSS・canvas・WebGL"] --> B["レイアウト<br>CSSピクセルで位置と大きさを決める"]
  B --> C["ラスタライズ<br>画素に描く。DPR倍の画素数で描く"]
  C --> D["ブラウザの合成<br>層を重ねる。GPUで動かす・拡大縮小する"]
  D --> E["OSの合成<br>macOSのWindowServer、WindowsのDWM"]
  E --> F["OSの拡大縮小<br>macOSの見かけの解像度を変えたとき"]
  F --> G["液晶パネル<br>物理の画素"]
```

それぞれの段で、ぼやけが入る理由は次のとおりです。

| 段 | ぼやけが入る理由 | 主に起きる場面 |
| --- | --- | --- |
| ラスタライズ | 描く画素数が表示の画素数と合っていない | canvasとWebGLの描画先の大きさ、ラスター画像、テクスチャ |
| ブラウザの合成 | 層を画素の途中の位置に置く、または拡大縮小して表示する | CSSの`transform`でのアニメーション |
| OSの合成 | DPIに対応していないアプリをOSが引き伸ばす（[High DPI Desktop Application Development on Windows](https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows)） | Windowsの古いアプリ。ブラウザでは通常は起きない |
| OSの拡大縮小 | 見かけの解像度の2倍で描いた画面を、パネルの画素数に縮める | macOSで「文字を大きく」「スペースを拡大」を選んだとき |
| 液晶パネル | パネルの画素数と違う解像度の信号を受けている | 外付けのモニターの解像度を下げて使うとき |

このうち、Webの開発者が直せるのは上の2段です。下の3段は利用者の環境で決まり、ページの側からは検知できないことが多いので、起きるものとして受け入れます。

## devicePixelRatio

ブラウザでは、1 CSSピクセルを何画素で描くかを`window.devicePixelRatio`（以下DPR）で知ることができます。

```js
console.log(window.devicePixelRatio); // Retinaなら2、普通のモニターなら1
```

画面上で幅100 CSSピクセルの要素は、DPR 2の画面では200画素、DPR 1の画面では100画素を使って描かれます。HTMLの文字やSVGは、ブラウザがこの比に合わせて描き直すので、何もしなくてもくっきり表示されます。問題が起きるのは、ラスター画像・canvas・WebGLのように、画素の数をこちらで決めるものです。

注意したいのは、DPRが表すのは上の図のラスタライズの段の倍率だけだという点です。その下でOSがさらに縮めているかどうかは、DPRからは分かりません。

## macOSとWindowsでDPRの決まり方が違う

### macOS

Retinaのディスプレイでは、DPRは基本的に2です。システム設定でディスプレイの解像度を「文字を大きく」や「スペースを拡大」に変えても、ブラウザが報告するDPRは2のままです。macOSは、選んだ見かけの大きさの2倍の画素数で画面全体を描き、それをパネルの画素数に縮めて表示しています。設定の場所はAppleの[Macのディスプレイの解像度を変更する](https://support.apple.com/ja-jp/guide/mac-help/mchl86d72b76/mac)にあります。描いてから縮めるしくみはAppleの文書には書かれておらず、ここでは[AppleInsiderの解説](https://appleinsider.com/inside/macos/tips/what-is-display-scaling-on-mac-and-why-you-probably-shouldnt-worry-about-it)と、上の表の計算に拠っています。

2560x1600のパネルで、見かけの解像度ごとの描き方を並べると次のようになります。

| 見かけの解像度 | 描く画素数 | パネル | パネルへの倍率 |
| --- | --- | --- | --- |
| 1024x640 | 2048x1280 | 2560x1600 | 1.25倍に拡大 |
| 1280x800 | 2560x1600 | 2560x1600 | 1倍（拡大縮小なし） |
| 1440x900 | 2880x1800 | 2560x1600 | 約0.89倍に縮小 |
| 1680x1050 | 3360x2100 | 2560x1600 | 約0.76倍に縮小 |

![2560x1600のパネルで見かけの解像度を4通りに変えたとき、macOSが描く画素数とパネルの画素数を同じ縮尺で並べた図](/images/display-resolution-dpr-webgl-map/macos.png)

パネルの画素数のちょうど半分を見かけの解像度にしたときだけ、拡大縮小が入りません。それ以外では、ページの側でどれだけ正確に画素をそろえても、最後にOSが画面全体を縮めます。それでも目立たないのは、画素が細かく、縮小で混ざる幅が目で見分けられないほど小さいからです。

外付けのモニターでは、事情が変わります。

| モニター | macOSの扱い | DPR | 見え方 |
| --- | --- | --- | --- |
| 27インチの2560x1440（約109ppi） | Retinaとして扱わない | 1 | 画素の粒が見える。文字の輪郭がやや荒い |
| 27インチの4K（3840x2160）で、見かけを1920x1080 | Retinaとして扱う | 2 | 拡大縮小なし。くっきりしているが、文字が大きい |
| 27インチの4Kで、見かけを2560x1440 | Retinaとして扱う | 2 | 5120x2880で描いて0.75倍に縮める |

1台のMacで、ウィンドウをノートの画面から外付けのモニターに動かすだけで、DPRが2から1に変わることがあります。「外付けのモニターに移したら地図の文字が荒くなった」という報告の多くはこれです。

### Windows

Windowsでは、ディスプレイの設定の「拡大縮小」の値がそのままDPRになります。

| 拡大縮小 | DPR |
| --- | --- |
| 100% | 1 |
| 125% | 1.25 |
| 150% | 1.5 |
| 175% | 1.75 |
| 200% | 2 |

macOSと違い、Windowsは見かけの2倍で描いてから縮める、ということをしません。ブラウザは最初からDPR 1.5の倍率で画素に描き、それがそのままパネルに出ます。最後の縮小が無いぶん、ページの側で画素をそろえれば、その結果がそのまま見えます。逆に、そろえていなければ、そのずれもそのまま見えます。

ノートPCでは、推奨の値が125%や150%になっている機種があります。つまりWindowsでは、DPRが整数でない画面がふつうにあります。macOSの画面だけで確かめていると、この端数のDPRを一度も見ないまま公開することになります。

端数のDPRでは、1 CSSピクセルの線が1.5画素になります。1.5画素の線は画面に描けないので、ブラウザは1画素か2画素に丸めるか、半端の画素を薄い色で描きます。HTMLの枠線は、ブラウザが画面の画素に合わせて丸めることがあり、丸め方はブラウザによって違います。canvasとWebGLでは、丸めるかどうかをこちらで決めます。

![幅1 CSSピクセルの線を、DPR 1・1.25・1.5・2でそのまま描いた場合と画素の境目にそろえた場合を、画素ごとに拡大した図](/images/display-resolution-dpr-webgl-map/fractional.png)

### モバイル

iPhoneのDPRは2か3です。Androidでは、2.625のような端数のDPRの機種があります。配達員の端末のように機種を選べない利用者が多いプロダクトでは、端数のDPRを前提にします。

### ブラウザのズーム

ページのズームを変えるとDPRも変わります（[MDN: Window.devicePixelRatio](https://developer.mozilla.org/ja/docs/Web/API/Window/devicePixelRatio)）。DPR 1の画面で125%にズームすると、DPRは1.25になります。スマートフォンの2本指での拡大は、ページのズームとは別の仕組みで、DPRは変わりません。

## 画像とタイル

ラスター画像は、表示サイズ×DPRの画素数を用意すると、縮小も拡大もされずに1対1で表示されます。`srcset`で複数の解像度を渡すと、ブラウザが画面に合うものを選びます。

```html
<img src="icon-64.png"
     srcset="icon-64.png 1x, icon-128.png 2x"
     width="64" height="64" alt="">
```

DPR 1.5の画面では、2xの画像を1.5分の1に縮めて表示することになります。写真ならほとんど気になりませんが、細い線や小さな文字を含む画像では、縮小で輪郭がにじむことがあります。

地図のタイルも同じ考え方です。256 CSSピクセル四方に表示するタイルを、DPR 2の画面では512画素四方で用意します。地図の配信では、これを「@2x」のタイルと呼ぶことが多いです。

登山地図で問題になるのは、等高線や山の名前を焼き込んだラスターのタイルです。DPR 1.5の画面で@2xのタイルを縮めると、焼き込んだ文字がにじみます。地形の陰影や航空写真はラスターのタイルで描き、線と文字は別に描く、という分け方にすると、線と文字だけを画面の画素に合わせて描けます。後で述べるWebGLの線とラベルがそれに当たります。

## canvas

canvasの`width`と`height`は、描画に使う画素の数です。CSSの表示サイズとは別に決まります。表示サイズのままにすると、DPR 2の画面では1画素を2倍に引き伸ばして表示するので、ぼやけます。

```js
const dpr = window.devicePixelRatio;
const cssWidth = 300;
const cssHeight = 150;

canvas.style.width = `${cssWidth}px`;
canvas.style.height = `${cssHeight}px`;
canvas.width = Math.round(cssWidth * dpr);
canvas.height = Math.round(cssHeight * dpr);

const ctx = canvas.getContext('2d');
ctx.scale(dpr, dpr); // 以降はCSSピクセルの座標で描ける
```

![DPR 2の画面で、表示サイズのcanvasを引き伸ばした文字と、表示サイズ×2のcanvasに描いた文字を、実寸と画素ごとの拡大で比べた図](/images/display-resolution-dpr-webgl-map/canvas-size.png)

### 端数のDPRでの丸め

DPRが端数のときは、`cssWidth * dpr`が整数にならないことがあります。丸めた結果、canvasの画素と画面の画素がずれ、全体がわずかにぼやけることがあります。

表示サイズがCSSのレイアウトで決まる場合は、`ResizeObserver`の`devicePixelContentBoxSize`を使うと、ブラウザが実際に割り当てた画面の画素数をそのまま受け取れます（[web.dev: Pixel-perfect rendering with devicePixelContentBox](https://web.dev/articles/device-pixel-content-box)）。ChromeとFirefoxは対応していますが、Safariは対応していません。対応していないブラウザでは、`contentBoxSize`にDPRを掛けて丸めます。Safariでは`device-pixel-content-box`を指定した監視そのものが例外になることがあるので、指定の有無も切り替えます。

```js
const observer = new ResizeObserver(([entry]) => {
  const size = entry.devicePixelContentBoxSize?.[0];
  if (size) {
    canvas.width = size.inlineSize;
    canvas.height = size.blockSize;
  } else {
    const box = entry.contentBoxSize[0];
    canvas.width = Math.round(box.inlineSize * window.devicePixelRatio);
    canvas.height = Math.round(box.blockSize * window.devicePixelRatio);
  }
  redraw();
});
try {
  observer.observe(canvas, { box: 'device-pixel-content-box' });
} catch {
  observer.observe(canvas, { box: 'content-box' });
}
```

### 線を画素の境目にそろえる

1画素の線をくっきり描きたいときは、座標を画面の画素の境目にそろえます。

```js
const snap = (x) => Math.round(x * dpr) / dpr;
```

太さが奇数の画素数の線は、中心を画素の中央に置かないと、2画素にまたがって薄く描かれます。1画素の線なら、画素の境目から0.5画素ずらした位置を通します。

```js
// 画面の画素で1画素の縦線を、CSSピクセルのx座標の近くに描く
const xInDevice = Math.round(x * dpr) + 0.5;
ctx.save();
ctx.setTransform(1, 0, 0, 1, 0, 0); // 画面の画素の座標に戻す
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(xInDevice, 0);
ctx.lineTo(xInDevice, canvas.height);
ctx.stroke();
ctx.restore();
```

ただし、動いているものを画素にそろえると、1画素ずつ跳ねるように動いて見えます。止まっている目盛りや枠線はそろえ、地図を動かしている間の現在地の印のように滑らかに動かしたいものはそろえない、と使い分けます。

## WebGLの描画先

WebGLでは、描画先の大きさと、貼る素材（テクスチャ）の大きさの両方を考えます。まず描画先です。

描画先は、canvasと同じく表示サイズ×DPRにします。three.jsなら`renderer.setPixelRatio(window.devicePixelRatio)`がこれに当たります。

描画先を大きくすると、塗る画素の数はDPRの2乗で増えます。DPR 3の画面で描画先を3倍にすると負荷が9倍になるので、上限を2にすることがよくあります。登山地図のように屋外で長く開いておくアプリでは、電池の持ちのためにもこの上限が効きます。

```js
const MAX_PIXEL_RATIO = 2;
const pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
```

上限で描画先を小さくした場合、その描画先はブラウザが画面の大きさに引き伸ばして表示します。DPR 3の画面で比を2にすると、1.5倍に引き伸ばされます。高密度の画面なので目立ちにくいですが、細い線は少し太く柔らかく見えます。

### 描画先の大きさは要求どおりにならないことがある

GPUには描画先の大きさの上限があります。大きな画面で比を高くすると、要求した大きさの描画先が作れず、小さく作られることがあります。実際の大きさは`gl.drawingBufferWidth`と`gl.drawingBufferHeight`で確かめます。後で述べる素材の倍率や、クリックした位置の換算には、`window.devicePixelRatio`ではなく、この実際の大きさから求めた比を使います。

```js
const effectiveRatio = gl.drawingBufferWidth / canvas.clientWidth;
```

### 線の太さ

WebGLの`gl.lineWidth`で使える太さの上限は実装に任されていて、1より大きな値が効かない環境があります。使える範囲は`gl.getParameter(gl.ALIASED_LINE_WIDTH_RANGE)`で確かめられます（[MDN: lineWidth()](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/lineWidth)）。等高線や登山道の線は、三角形を並べた細長い面として描き、太さをシェーダーで決めるのがふつうです。

このとき、太さはCSSピクセルで決めて、描画先の比を掛けてから画素にします。DPRを掛け忘れると、Retinaでは線が半分の細さになり、DPR 1の画面と見た目が変わります。

```glsl
uniform float u_pixelRatio;
uniform float u_lineWidthCss; // CSSピクセルでの線の太さ

float lineWidthPx = u_lineWidthCss * u_pixelRatio;
```

DPR 1.5で1 CSSピクセルの線は1.5画素になり、線の縁は半端な画素になります。等高線のように数が多い線は、1画素未満にならないように下限を決め、細さは透明度で表すと、DPRによる見た目の差が小さくなります。

## WebGLのテクスチャ

次に、貼る素材のほうです。山頂や山小屋の名前を、canvasで描いてテクスチャにする場合を考えます。

素材は、画面上で占める画素の数に合わせます。画面上で幅64 CSSピクセルに表示するラベルなら、素材の幅は64×比の画素にします。ここでの比は、`window.devicePixelRatio`ではなく、描画先の実際の比です。描画先の比を上限の2にしているなら、DPR 3の画面でも素材は2倍で作ります。素材の1画素が描画先の1画素に対応すれば、拡大縮小は起きません。

### ラベルを画面に正対させる

地図を回転したり傾けたりすると、地面に貼った素材は斜めになり、遠くのものは縮小されます。地名のラベルを地面に貼ると、どの倍率で作っても1対1にはなりません。

そこで、ラベルは画面に正対させ（ビルボード）、画面上の大きさを地図のズームによらず一定にします。こうすると、地図をどう動かしても、ラベルは画面上で常に同じ画素数を占めるので、素材を1対1で貼れます。位置だけを地図の座標から求め、大きさと向きは画面の座標で決める、という分け方です。

![傾けた地図で、ラベルを地面に貼ると奥ほど縮小されて斜めになり、画面に正対させるとどこでも同じ大きさになることを比べた図](/images/display-resolution-dpr-webgl-map/billboard.png)

地形の陰影や航空写真のように地面そのものに貼る素材は、傾けたときに縮小が起きるのを前提に、ミップマップと異方性フィルタに任せます。

### 素材を大きめに作るとかえってにじむ

「大きめに作って縮めればきれいになる」と考えて、ラベルの素材を表示の1.5倍で作ることがあります。テクスチャでは、これが逆効果になることがあります。

GPUは、縮小して貼るテクスチャに、あらかじめ半分・4分の1と縮めた画像（ミップマップ）を用意し、縮小率に応じて段を選びます（[OpenGL ES 3.0の仕様](https://registry.khronos.org/OpenGL/specs/es/3.0/es_spec_3.0.pdf)のTexture Minification）。縮小率が1.5倍のとき、選ばれる段はlog2(1.5) ≒ 0.58です。三線形フィルタ（`LINEAR_MIPMAP_LINEAR`）では、元の段と半分の解像度の段を、およそ4対6で混ぜて表示します。半分の解像度の画像が6割近く混ざるので、文字の輪郭は、1倍で作ったときよりにじみます。

![ラベルの素材の元の段・半分の段・4分の1の段と、素材の倍率ごとに選ばれる段の位置を数直線で示した図](/images/display-resolution-dpr-webgl-map/mip-levels.png)

素材をちょうど表示サイズ×比で作れば、縮小率は1で、元の段だけが使われます。拡大縮小が無いので、画面の画素と素材の画素がほぼ1対1になります。

| 素材の倍率 | 縮小率 | 使われるミップの段 |
| --- | --- | --- |
| 1.0 | 1 | 元の段だけ |
| 1.5 | 1.5 | 元の段と半分の段を約4対6 |
| 2.0 | 2 | 半分の段だけ（元の段は使われない） |

![WebGL 2で、素材を1倍・1.5倍・2倍で作って同じ大きさに貼った結果を画素ごとに拡大した図。1.5倍がいちばんにじむ](/images/display-resolution-dpr-webgl-map/mipmap.png)

文字列が長くて枠に収まらず、横に縮めて表示する場合のように、縮小がどうしても起きるときは、ミップマップと異方性フィルタ（`EXT_texture_filter_anisotropic`）に任せます。最初から大きめに作る理由にはなりません。

WebGL 1では、幅と高さが2のべき乗でないテクスチャにはミップマップを作れません（[MDN: Using textures in WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL)）。ラベルの素材のように大きさがまちまちのものは、アトラスにまとめて2のべき乗の大きさにするか、WebGL 2を使います。

### 1枚の面の中でUVが飛ぶとき

複数のラベルの素材を1枚の画像（アトラス）にまとめ、シェーダーの中でラベルごとに読み出す位置（UV）を切り替えることがあります。このときに`texture2D`をそのまま使うと、ラベルの境目でUVの変化が急に大きく見え、GPUがいちばん小さいミップの段を選んでしまいます。境目に灰色の線やギザギザが出ます。

GPUは、隣り合う画素どうしのUVの差（微分）からミップの段を決めています。分岐でUVが飛ぶと、この差が実際の縮小率と関係なく大きくなります。分岐の前にUVの微分（`dFdx`・`dFdy`）を取り、`textureGrad`に明示的に渡すと、境目でも正しい段が選ばれます。

### 文字を距離の場で描く方法

地図のライブラリの多くは、文字をそのままの画像ではなく、各画素から輪郭までの距離を記録した画像（符号付き距離場、SDF）で持ち、シェーダーで輪郭を描き直します。この方法なら、1つの素材をどの大きさで表示しても輪郭がくっきりします。回転や拡大縮小を多用する地図では有力な選択肢です。

一方で、小さな文字ではcanvasで直接描いた文字より形が粗くなりやすく、文字ごとの素材を用意する仕組みが要ります。日本語の地名のように字の種類が多い場合は、使う字だけを素材にする仕組みも要ります。ラベルの数が数百程度で、画面に正対させて大きさを固定できるなら、canvasで描いて1対1で貼る方法で足ります。

## ブラウザの合成で起きるぼやけ

canvasやWebGLの描画が正しくても、CSSでその要素を動かすとぼやけることがあります。

ブラウザは、`transform`でアニメーションする要素や`will-change: transform`を指定した要素を、独立した層としてGPUで動かします。層は一度画素に描いたものを使い回します。Chromeでは、`will-change: transform`を指定した層は、拡大しても原則として描き直さず、描いたときの画素数のまま引き伸ばします（[Chrome for Developers: Re-rastering composited layers on scale change](https://developer.chrome.com/blog/re-rastering-composite)）。小さく描いた状態から拡大すると、ぼやけたままになります。拡大を伴う要素には`will-change: transform`を付けたままにせず、拡大が終わったら外して描き直させます。

また、層を画素の途中の位置（例えば`translate(10.5px, 0)`をDPR 1で）に置くと、層全体が補間されてぼやけます。地図の上に重ねるパネルやツールチップを`transform`で中央に寄せている場合、要素の幅が奇数だと半端な位置になることがあります。

地図そのものを動かすときは、canvasの要素をCSSで動かすのではなく、canvasの中身を描き直します。CSSでの移動は、描き直しが間に合わない間のつなぎにとどめます。

## クリックした位置を換算する

ポインターのイベントの座標はCSSピクセルです。WebGLで「どの山頂をクリックしたか」を、描画先の画素を読んで調べる場合（`gl.readPixels`を使うピッキング）、座標を描画先の画素に換算します。

```js
function toDrawingBuffer(event, canvas, gl) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (gl.drawingBufferWidth / rect.width);
  // WebGLの画素の座標は左下が原点なので、上下を反転する
  const y = (rect.bottom - event.clientY) * (gl.drawingBufferHeight / rect.height);
  return { x: Math.floor(x), y: Math.floor(y) };
}
```

![CSSピクセルの(100, 40)が、DPR 2の描画先では原点が左下になり(200, 220)になることを示した図](/images/display-resolution-dpr-webgl-map/pointer.png)

ここでも`window.devicePixelRatio`を掛けるのではなく、実際の描画先の大きさと表示サイズの比を使います。上限で比を抑えたとき、丸めで1画素ずれたとき、描画先が要求より小さく作られたときにも、正しい位置になります。DPR 1の画面だけで確かめていると、換算を忘れていても気づきません。

## DPRの変化を追う

ウィンドウを別のディスプレイへ動かしたり、ブラウザのズームを変えたりすると、ページを開いたままDPRが変わります。最初に一度だけ`devicePixelRatio`を読んでいると、変わった後にぼやけます。

```js
function watchDevicePixelRatio(onChange) {
  let query;
  const listen = () => {
    query = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    query.addEventListener('change', handle, { once: true });
  };
  const handle = () => {
    onChange(window.devicePixelRatio);
    listen();
  };
  listen();
}
```

`devicePixelRatio`には、値が変わったことを知らせるイベントがありません。MDNもこの`matchMedia`の方法を紹介しています（[MDN: Window.devicePixelRatio](https://developer.mozilla.org/ja/docs/Web/API/Window/devicePixelRatio)）。

## 倍率を1か所で扱う設計

ここまでの話を設計にまとめます。要点は、描画に使う比を1か所で決め、描画先・線の太さ・素材・クリックの換算がすべてその値を参照することです。それぞれが`window.devicePixelRatio`を直接読むと、上限を入れたときや、DPRが変わったときに、一部だけが古い比のまま残ります。

```mermaid
flowchart LR
  S["倍率の管理<br>DPRを読み、上限を掛け、変化を知らせる"] --> R["描画先の大きさ"]
  R --> E["実際の比<br>drawingBufferWidth ÷ 表示の幅"]
  E --> L["線の太さ"]
  E --> T["ラベルの素材"]
  E --> P["クリックの換算"]
```

描画先を作り直した後の実際の比を、残りの3つに配る、という順番が大事です。要求した比ではなく、実際にできた描画先から比を求めます。

```ts
type PixelRatioListener = (pixelRatio: number) => void;

const MAX_PIXEL_RATIO = 2;

// 描画に使う比を1か所で決め、変わったら知らせる
export function createPixelRatioSource(max = MAX_PIXEL_RATIO) {
  const listeners = new Set<PixelRatioListener>();
  let current = Math.min(window.devicePixelRatio, max);

  const listen = () => {
    const query = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    query.addEventListener(
      'change',
      () => {
        current = Math.min(window.devicePixelRatio, max);
        listeners.forEach((listener) => listener(current));
        listen();
      },
      { once: true },
    );
  };
  listen();

  return {
    get: () => current,
    subscribe(listener: PixelRatioListener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
```

比が変わったときにすることは、重さで3つに分かれます。

| すること | 重さ | 方針 |
| --- | --- | --- |
| 描画先の大きさを変える | 軽い | 必ず追う |
| 線の太さのuniformを変える | 軽い | 必ず追う |
| ラベルの素材を描き直す | 重い。ラベルの数とアトラスの大きさによる | 見えている範囲から順に描き直す。追わないなら既知の制限として書く |

ラベルの素材を描き直さない場合、DPR 2の画面で作った素材を、DPR 1の画面に移ったときに半分に縮めて貼ることになり、上の表のとおり半分の段のミップだけが使われます。読めないほどではありませんが、くっきりはしません。どこまで追うかは、利用者がどれだけ画面をまたいで使うかで決めます。

### 動かしている間だけ比を下げる

地図を指でドラッグしている間は、描画先の比を一時的に下げ、指を離してから元の比で描き直す、という方法もあります。動いている間は細部を見ていないので、ぼやけは気になりにくく、塗る画素の数を減らせます。

この場合も、比を下げるのは描画先だけにし、ラベルの素材は作り直しません。描画先を小さくしたぶん、ラベルは一時的に縮小されますが、指を離した後に元の比に戻れば1対1に戻ります。

## 症状から原因を探す

| 症状 | 疑う段 | よくある原因 |
| --- | --- | --- |
| 地図全体がぼやける | ラスタライズ | canvasの`width`と`height`が表示サイズのまま |
| 外付けのモニターに移すとぼやける、または荒くなる | ラスタライズ | DPRの変化を追っていない |
| 文字だけがにじむ。線はくっきりしている | テクスチャ | 素材の倍率が描画先の比と違い、ミップの段が混ざっている |
| ラベルの境目に灰色の線が出る | テクスチャ | アトラスでUVが飛び、いちばん小さいミップの段が選ばれている |
| 等高線の太さが場所によってそろわない | ラスタライズ | 端数のDPRで、線の縁が半端な画素になっている |
| Retinaでだけ線が細い | ラスタライズ | 線の太さに比を掛けていない |
| Retinaでだけクリックの位置がずれる | クリックの換算 | CSSピクセルを描画先の画素に換算していない |
| 拡大した要素がぼやける | ブラウザの合成 | `will-change: transform`の層を、描いたときの画素数のまま引き伸ばしている |
| パネルの文字が少しだけぼやける | ブラウザの合成 | `transform`で半端な位置に置いている |
| Windowsでcanvasの文字がHTMLの文字より細い | 文字の描き方 | 透明なcanvasの文字はサブピクセルを使わずに描かれる |
| macOSの設定で見かけの解像度を変えると全体が少し柔らかい | OSの拡大縮小 | 見かけの2倍で描いて縮めている。ページの側では直せない |

## 確かめ方

| 方法 | 確かめられること | 注意 |
| --- | --- | --- |
| Chromeの開発者ツールのデバイスのエミュレーション | 任意のDPRでの見た目 | ページの描画だけを変える |
| Chromeを`--force-device-scale-factor=1.25`で起動する | 実際のGPUを通した端数のDPR | 起動中の別のChromeと分けるため`--user-data-dir`に空のフォルダを指定する |
| Playwrightの`deviceScaleFactor` | DPRごとの撮影と画像の比較 | ヘッドレスではGPUを使わないことがある |
| Windowsの実機 | 拡大縮小の設定と、OSの文字の描き方の違い | macOSとは文字の輪郭のなめらかさが違う |
| Androidの実機 | 端数のDPRと、高いDPRでの負荷 | 機種によってDPRが違う |

macOSで端数のDPRを実際のGPUで見るなら、ターミナルから次のように起動します。

```sh
open -na "Google Chrome" --args --force-device-scale-factor=1.25 --user-data-dir=/tmp/chrome-dpr-125
```

撮り比べるときは、DPRの1・1.25・1.5・2・3と、地図の回転や傾きの有無を組み合わせて撮ります。全部を毎回撮る必要はなく、DPR 1と1.5と2の3つで、ここまでの症状の多くは見つかります。

撮影で比べるときは、同じ条件で2回撮って差が0画素になることを先に確かめます。そうしないと、比べた差が変更によるものか、撮影のぶれかが分かりません。地図のタイルの読み込みやアニメーションが終わるまで待ってから撮ります。

## Windowsの実機で確かめた結果

Windowsのノートで、この記事のWindowsとWebGLに関わる主張を確かめました。ChromeとEdgeを開発者用の接続（CDP）で動かし、ページの値を読み、撮った画面の画素を数えて判定しています。

| 項目 | 内容 |
| --- | --- |
| OS | Windows 11、拡大縮小125% |
| 画面 | 2560×1600 |
| ブラウザ | Chrome 159、Edge 159 |
| WebGL | ANGLE（Direct3D 11）、Intel Iris Xe |
| DPR | OSの設定のまま（1.25）と、`--force-device-scale-factor`で1・1.5・2 |

ChromeとEdgeは、すべての項目で画素の単位まで同じ結果でした。

| 記事の主張 | 測った結果 |
| --- | --- |
| 拡大縮小の値がそのままDPRになる | 125%でDPRは1.25 |
| Windowsは描いてから縮めることをしない | `screen.width`×DPRが2048×1.25＝2560で、パネルの画素数と同じ |
| HTMLの文字はサブピクセルで描かれる | 文字の画素の約8割に色が付いていた |
| 不透明で1対1のcanvasの文字もサブピクセルで描かれる | DPR 1・1.5・2では、色の付いた画素の数がHTMLの文字と同じ |
| 透明なcanvasの文字は灰色の濃淡だけで描かれる | すべてのDPRで、色の付いた画素は0 |
| 端数のDPRでは丸めで全体がぼやける | DPR 1.25で高さ30pxのcanvasは、描画先が38画素、表示が37.5画素になり、灰色の画素がHTMLの文字の約3.4倍に増えた |
| 1 CSSピクセルの線は、端数のDPRで半端な画素になる | DPR 1.5では黒1行と灰1行、DPR 1.25では灰2行で黒の行が無い。画素の境目にそろえた線は、どのDPRでも黒1行 |
| `gl.lineWidth`で1より太い線が描けないことがある | `ALIASED_LINE_WIDTH_RANGE`は[1, 1] |
| 描画先は要求どおりの大きさにならないことがある | 16384×16384や20000×20000を要求すると、エラー無しで8192×8192になった。32767では作れなかった |
| WebGL 1では2のべき乗でない素材にミップマップを作れない | `generateMipmap`がINVALID_OPERATIONを返した |
| Chromeは`devicePixelContentBoxSize`を返す | 返した。DPR 1.5で451.5が452になり、`Math.round`の結果と同じ |

文字と線は、撮った画面をそのまま拡大して比べました。

![拡大縮小125%のWindowsで、HTMLの文字・不透明なcanvasの文字・透明なcanvasの文字を撮って12倍に拡大した図。色の付いた画素は、HTMLの文字と不透明なcanvasの文字で1344、透明なcanvasの文字で0](/images/display-resolution-dpr-webgl-map/win-text.png)

![DPR 1.25と1.5で、幅1 CSSピクセルの横線をそのまま描いた場合と画素の境目にそろえた場合を、撮った画面の画素ごとに拡大した図](/images/display-resolution-dpr-webgl-map/win-line.png)

ズームでのDPRの変化も確かめました。

![拡大縮小125%のWindowsで、ズーム90%・100%・110%・125%と2本指の拡大2倍のときのDPRを棒で比べた図。DPRはズーム90%で1.125、100%で1.25、110%で1.375、125%で1.5625になり、そのたびにmatchMediaのchangeが届く。2本指の拡大2倍ではDPRが1.25のままでイベントも無い](/images/display-resolution-dpr-webgl-map/win-zoom.png)

ズームを変えるたびに、`matchMedia`の`change`と`resize`が届きました。描画先を作り直さないと、canvasの`width`は最初の値のままで、実際の比は1.25から動きません。2本指の拡大は、CDPの`Emulation.setPageScaleFactor`で代わりに確かめています。

記事に書いていなかったことが2つ分かりました。

- 描画先の上限は`MAX_TEXTURE_SIZE`では分からない。この環境では16384と返るのに、描画先は8192で止まった。描画先の大きさは、作った後に`gl.drawingBufferWidth`で確かめる

  ![WebGL 2の描画先を8192・16384・20000・32767の正方形で要求したとき、実際の大きさを同じ縮尺で並べた図。16384と20000は8192に縮められ、32767は作れない](/images/display-resolution-dpr-webgl-map/win-buffer.png)

- `--force-device-scale-factor`で起動すると、`screen.width`がずれる。1.5を指定すると、2560を1.5で2回割った1138になった。この起動のしかたで確かめるときは、`screen`の値を使わない

macOS、Safari、Androidの実機では、ここに書いた確かめ方をしていません。

## まとめ

- 液晶パネルは画素の数が決まっている。画像の画素数と表示先の画素数が違うか、画素の境目がずれると、補間でにじむ
- 「2K」「4K」は画素の数、「Retina」は密度の高さ。Webで効くのは、1 CSSピクセルを何画素で描くか（DPR）
- macOSのRetinaではDPRは2のままで、見かけの解像度を変えるとOSが最後に画面全体を縮める。Windowsでは拡大縮小の設定がそのままDPRになり、1.25や1.5がふつうにある
- 画像・canvas・WebGLの描画先は、表示サイズ×比の画素数で作る。素材は描画先の実際の比に合わせ、大きめに作らない
- 地図のラベルは画面に正対させて大きさを固定すると、素材を1対1で貼れる。地面に貼るものはミップマップと異方性フィルタに任せる
- 描画に使う比は1か所で決め、描画先を作った後の実際の比を、線の太さ・素材・クリックの換算に配る
- DPRは開いている間にも変わる。描画先と線の太さは必ず追い、素材をどこまで追うかは決めて書いておく
- macOSだけで確かめない。DPR 1と、1.25・1.5のような端数のDPRでも見る

## おまけ：AIのコーディングエージェントに守らせる

ここまでの決まりは、知っていても書くときに抜けます。AIのコーディングエージェントにコードを書かせる場合は、なおさらです。そこで、決まりをClaude Codeのスキル（エージェントが読む指示書）にまとめ、書いたコードを検査するスクリプトをフックで動かしています。

スキルは、`~/.claude/skills/hidpi-rendering/SKILL.md`に置きます。descriptionに並べた語（にじむ、devicePixelRatioなど）が会話やコードに出ると、エージェントが読み込みます。本文には決まりだけを書き、理由はこの記事に任せます。

:::details SKILL.md（決まりの部分）
```markdown
---
name: hidpi-rendering
description: Retina・4K・Windowsの125%・150%の画面で、canvasとWebGLの文字や線がにじむ・太さが変わる・クリックがずれるのを防ぐ決まりと検査。Triggers: Retina, 高DPI, devicePixelRatio, DPR, にじむ, ぼやける, 線が太い, canvasがにじむ, WebGLがにじむ, setPixelRatio, drawingBufferWidth, lineWidth, ミップマップ, ラベルがにじむ, Windowsでぼやける, クリック位置がずれる, readPixels, will-change
---

# 高DPIの画面で、canvasとWebGLをにじませない

## canvas
- 画素数は表示サイズ×DPRを丸めた値にする。表示サイズはstyleで決める
- 画素数はResizeObserverのdevicePixelContentBoxSizeで取り、無ければcontentBoxSize×DPRを丸める
- 1画素の線は、画面の画素の境目から0.5ずらして描く

## WebGLの描画先
- 比には上限を決める（2が目安）
- 実際の比はgl.drawingBufferWidth / canvas.clientWidthで求める
- gl.viewportには描画先の画素数を渡す
- 線の太さはgl.lineWidthに頼らず、三角形で描いてシェーダーで決める
- 細い線は1画素未満にせず、細さは透明度で表す

## ラベルや文字の素材
- 素材は画面上で占める画素数（表示サイズ×実際の比）で作る。大きめに作って縮めない
- ラベルは画面に正対させ、大きさを固定する
- 地面に貼る素材は、ミップマップと異方性フィルタに任せる
- アトラスの中でUVを分岐で切り替えるときは、分岐の前の微分をtextureGradに渡す

## CSSの合成
- will-change: transformの要素を拡大しない。拡大が終わったら外す
- 層を画素の途中の位置に置かない

## ポインターとDPRの変化
- ポインターの座標はdrawingBufferWidth / rect.widthで換算し、WebGLでは上下を反転する
- DPRの変化はmatchMedia('(resolution: …dppx)')のchangeで追う
- 比は1か所で決めて配る

## 検査
- 書いたらscripts/hidpi-lint.mjsを当てる。意図どおりの箇所は「hidpi-ok: 理由」と書く
```
:::

検査のスクリプトは、上の決まりのうち、コードの文字の並びで見つけられるものを探します。canvasやWebGLを使っていないファイルは見ません。手元の約2,100ファイルに当てたところ、出たのは2件で、どちらもDPRの変化を追っていない箇所でした。文字の並びで探すだけなので、別のファイルで比を決めて渡している場合などは見落とします。見つからないことは、正しいことの証明にはなりません。

:::details scripts/hidpi-lint.mjs
```js
#!/usr/bin/env node
// canvasとWebGLのコードから、DPR（devicePixelRatio）の扱いでにじみやずれが出やすい書き方を探す。
// 使い方:
//   hidpi-lint.mjs <ファイルかフォルダ>...   見つかったものを行番号つきで出す。1つでもあれば終了コード1
//   hidpi-lint.mjs --hook                    Claude CodeのPostToolUseフックとして動く。標準入力のJSONから書いたファイルを読む
// 文字の並びで探すだけなので、型や実行時の値は見ない。見つけたものは「確かめる場所」として扱う。
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const EXTS = new Set([".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx", ".vue", ".svelte", ".html"]);
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".git", ".next", "coverage", "storybook-static"]);
// 描画に関わるファイルだけを見る。ほかのファイルで width や lineWidth が出ても関係が無いため
const RELEVANT = /getContext\(|WebGL|webgl|devicePixelRatio|<canvas|HTMLCanvasElement|THREE\.|three|maplibre|mapbox|deck\.gl|regl|pixi/i;

const RULES = [
  {
    id: "canvas-size-css-only",
    test: (src) => !/devicePixelRatio|devicePixelContentBox|pixelRatio|dpr/i.test(src),
    line: /\.(width|height)\s*=\s*[^;\n=]*\b(clientWidth|clientHeight|offsetWidth|offsetHeight|innerWidth|innerHeight)\b/,
    msg: "canvasの画素数を表示サイズ（CSSピクセル）のまま決めています。DPRが2の画面では2倍に引き伸ばされてにじみます。表示サイズ×DPRを丸めた値にし、style側で表示サイズを決めてください",
  },
  {
    id: "dpr-unclamped",
    line: /setPixelRatio\(\s*(window\.)?devicePixelRatio\s*\)|pixelRatio\s*:\s*(window\.)?devicePixelRatio\b|dpr=\{\s*(window\.)?devicePixelRatio\s*\}/,
    msg: "WebGLの描画先の比にDPRをそのまま渡しています。DPR 3の機種では描く画素が9倍になります。Math.min(devicePixelRatio, 2)のように上限を決め、実際の比はdrawingBufferWidth / clientWidthで求めてください",
  },
  {
    id: "gl-linewidth",
    line: /\b\w*gl\w*\.lineWidth\(\s*(?!1(?:\.0+)?\s*\))[^)\s]/i,
    msg: "gl.lineWidthで1以外の太さを指定しています。1より太い線を描けるかは実装しだいで、多くの環境で1に丸められます。線は三角形で描き、太さはシェーダーでCSSピクセル×比として決めてください",
  },
  {
    id: "viewport-css-size",
    line: /\.viewport\(\s*0\s*,\s*0\s*,\s*[^,)]*\b(clientWidth|offsetWidth|innerWidth)\b/,
    msg: "gl.viewportに表示サイズ（CSSピクセル）を渡しています。描画先の画素数（gl.drawingBufferWidth / drawingBufferHeight）を渡してください",
  },
  {
    id: "pointer-without-buffer-scale",
    test: (src) => /readPixels\(/.test(src) && !/drawingBufferWidth|devicePixelRatio|pixelRatio/i.test(src),
    line: /\b(offsetX|offsetY|clientX|clientY)\b/,
    msg: "ポインターの座標（CSSピクセル）で描画先の画素を読んでいます。drawingBufferWidth / rect.widthを掛けて換算し、WebGLでは上下を反転してください（原点が左下）",
  },
  {
    id: "dpr-not-watched",
    test: (src) => /devicePixelRatio/.test(src) && !/matchMedia|ResizeObserver|['"]resize['"]|onresize|subscribe/.test(src),
    line: /devicePixelRatio/,
    once: true,
    msg: "DPRを読んでいますが、変わったときに描き直す仕組みが見当たりません。ウィンドウを別の画面へ移す・ブラウザのズームでDPRは変わります。matchMedia(`(resolution: ${dpr}dppx)`)のchangeで追ってください",
  },
  {
    id: "will-change-scale",
    test: (src) => /scale\(/.test(src),
    line: /will-change\s*:\s*transform|willChange\s*[:=]\s*['"]transform['"]/,
    msg: "will-change: transformの要素を拡大していないか確かめてください。Chromeは原則として描き直さず、描いたときの画素数のまま引き伸ばすので、拡大後もぼやけます。拡大が終わったら外してください",
  },
];

function lintSource(src) {
  if (!RELEVANT.test(src)) return [];
  const lines = src.split("\n");
  const found = [];
  for (const rule of RULES) {
    if (rule.test && !rule.test(src)) continue;
    for (let i = 0; i < lines.length; i++) {
      if (/^\s*(\/\/|\*|#)/.test(lines[i])) continue;
      if (/hidpi-ok/.test(lines[i]) || (i > 0 && /hidpi-ok/.test(lines[i - 1]))) continue;
      if (rule.line.test(lines[i])) {
        found.push({ id: rule.id, line: i + 1, text: lines[i].trim().slice(0, 100), msg: rule.msg });
        if (rule.once) break;
      }
    }
  }
  return found.sort((a, b) => a.line - b.line);
}

function walk(p, out) {
  let st;
  // 権限の無いファイル（.envなど）で全体を止めない
  try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) if (!SKIP_DIRS.has(name)) walk(join(p, name), out);
  } else if (EXTS.has(extname(p))) out.push(p);
}

function format(file, found) {
  return found.map((f) => `${file}:${f.line} [${f.id}] ${f.msg}\n    ${f.text}`).join("\n");
}

if (process.argv.includes("--hook")) {
  // フックでは止めずに知らせる。誤検出で作業を止めないため、結果はClaudeへの追加の文脈として渡す
  let input = "";
  for await (const chunk of process.stdin) input += chunk;
  let file;
  try { file = JSON.parse(input)?.tool_input?.file_path; } catch { process.exit(0); }
  if (!file || !EXTS.has(extname(file)) || !existsSync(file) || file.includes("/node_modules/")) process.exit(0);
  const found = lintSource(readFileSync(file, "utf8"));
  if (found.length === 0) process.exit(0);
  const text = `hidpi-rendering: DPRの扱いで確かめる場所が${found.length}件あります。意図どおりなら行かその前の行に「hidpi-ok: 理由」と書くと出なくなります。\n${format(file, found)}`;
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: text } }));
  process.exit(0);
}

const targets = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (targets.length === 0) {
  console.error("使い方: hidpi-lint.mjs <ファイルかフォルダ>... | --hook");
  process.exit(2);
}
const files = [];
for (const t of targets) walk(t, files);
let total = 0;
for (const file of files) {
  const found = lintSource(readFileSync(file, "utf8"));
  if (found.length) { console.log(format(file, found)); total += found.length; }
}
console.log(`hidpi-lint: ${files.length}ファイルを見て、確かめる場所が${total}件`);
process.exit(total > 0 ? 1 : 0);
```
:::

フックには、ファイルを書いた直後に動くPostToolUseを使い、`~/.claude/settings.json`に登録します。見つかったときも作業は止めず、エージェントに知らせるだけにしています。誤検出で作業が止まると、検査そのものが外されてしまうためです。

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "command": "node \"$HOME/.claude/skills/hidpi-rendering/scripts/hidpi-lint.mjs\" --hook", "timeout": 10 }
        ]
      }
    ]
  }
}
```
