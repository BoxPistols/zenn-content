---
title: "Formの構造とアクセシビリティ"
---

フォームはWebで最もインタラクティブな要素であり、アクセシビリティ上の問題が最も起きやすい箇所である。HTMLの構造から、ラベルの紐付け、バリデーション、エラーの伝達、送信時のUX、Reactでの実装までを扱う。

## フォームアクセシビリティの基本原則

フォームのアクセシビリティは4つの原則に集約される。

1. **すべてのフィールドにプログラム的に紐付いたラベルがある**
2. **エラーが明確に伝わる**
3. **キーボードだけで全操作が完結する**
4. **状態変化が支援技術に通知される**

これらが一つでも欠けると、スクリーンリーダーやキーボード操作のユーザーがフォームを正しく使えなくなる。

## フォームの基本HTML構造

`form`、`fieldset`、`legend`、`label`、`input` の正しい階層を理解することが、アクセシブルなフォーム作りの第一歩となる。

```html
<form>
  <fieldset>
    <legend>個人情報</legend>
    <label for="name">氏名 *</label>
    <input id="name" type="text" required />
    <label for="email">メールアドレス *</label>
    <input id="email" type="email" required />
  </fieldset>
  <fieldset>
    <legend>パスワード設定</legend>
    <label for="password">パスワード *</label>
    <input id="password" type="password" minlength="8" required />
  </fieldset>
  <button type="submit">登録する</button>
</form>
```

- form -- フォーム全体のコンテナ。JS制御でも必ず使う。オートコンプリート、Enter送信、バリデーションAPIの基盤
- fieldset + legend -- 関連するフォーム要素をグループ化。SRがグループ単位で読み上げる
- label -- 入力フィールドの説明。`for` 属性で `input` の `id` と紐付ける

## labelとinputの紐付け

**方法1: for/id（明示的ラベル -- 推奨）**

```html
<label for="username">ユーザー名</label>
<input type="text" id="username" name="username" />
```

**方法2: label内にネスト（暗黙的ラベル）**

```html
<label><input type="checkbox" /> 利用規約に同意する</label>
```

:::message alert
**明示的ラベルを推奨する理由**: labelとinputを離れた位置に配置できる、古いSRでの互換性が高い、Testing Libraryで検証しやすい。暗黙的ラベルはチェックボックスやラジオボタンなど密接に並ぶ場合に使う。
:::

## 視覚的なラベルが置けない場合

視覚的なラベルを置けない場合は、ARIAで名前を与える。

```html
<!-- aria-label: 視覚的ラベルがない場合 -->
<input type="search" aria-label="サイト内検索" placeholder="検索..." />

<!-- aria-labelledby: 別の要素をラベルとして参照 -->
<h2 id="billing-title">請求先住所</h2>
<form aria-labelledby="billing-title">
  <label for="address">住所</label>
  <input type="text" id="address" name="address" />
</form>

<!-- 複数の要素をラベルにする -->
<span id="card-label">カード番号</span>
<span id="card-hint">（ハイフンなし 16 桁）</span>
<input type="text" aria-labelledby="card-label card-hint"
       inputmode="numeric" />
```

多くのスクリーンリーダーは `placeholder` をラベルとして読み上げない。`label` か `aria-label` を必ず併用する。

## fieldset + legendの活用

SRは `fieldset` 内の各入力にフォーカスした際に `legend` を文脈として読み上げる。

```html
<!-- SR は「配送方法、通常配送、ラジオボタン」と読む -->
<fieldset>
  <legend>配送方法</legend>
  <label><input type="radio" name="shipping" value="standard" /> 通常配送</label>
  <label><input type="radio" name="shipping" value="express" /> 速達</label>
</fieldset>

<fieldset>
  <legend>配送先住所</legend>
  <label for="zip">郵便番号</label>
  <input type="text" id="zip" pattern="\d{3}-?\d{4}" placeholder="123-4567" />
  <label for="pref">都道府県</label>
  <select id="pref"><option value="">選択してください</option></select>
</fieldset>
```

:::details 理解度チェック: ラジオボタン群のグループ化
**問題**: ラジオボタン群をグループ化する最も適切なHTMLはどれか。

A. div + h3　B. fieldset + legend　C. section + aria-label　D. ul + li

**正解: B** -- SRはfieldset内のラジオにフォーカスした際legendを文脈として読み上げる。div + h3では関連を認識できない。
:::

## 必須フィールドの表現

必須フィールドは視覚的な表示とプログラム的な通知の両方が必要である。

```html
<!-- 良い例: required + aria-required + 視覚的なアスタリスク -->
<p><span aria-hidden="true">*</span> は必須項目です</p>

<label for="fullname">
  名前 <span aria-hidden="true">*</span>
</label>
<input id="fullname" type="text" required aria-required="true" />

<!-- 任意フィールドは明示する -->
<label for="company">
  会社名 <span>（任意）</span>
</label>
<input id="company" type="text" />
```

:::message alert
アスタリスク（`*`）だけに頼ってはならない。`required` 属性でブラウザバリデーションを有効にし、`aria-required="true"` でスクリーンリーダーに必須であることを通知する。アスタリスク自体は `aria-hidden="true"` で装飾として扱い、スクリーンリーダーが「アスタリスク」と読み上げないようにする。
:::

## ヒントテキストの紐付け

`aria-describedby` でヒントテキストをフィールドに紐付ける。フォーカス時にスクリーンリーダーがラベルの後にヒントを読み上げる。

```html
<label for="username">ユーザー名</label>
<input type="text" id="username" aria-describedby="username-hint" />
<p id="username-hint">3〜20文字の半角英数字とアンダースコアが使用できます</p>
```

## よくあるHTML構造の間違い

### 1. divで囲むだけでfieldsetを使わない

```html
<!-- NG --> <div><h3>お支払い方法</h3><label><input type="radio" ...> カード</label></div>
<!-- OK --> <fieldset><legend>お支払い方法</legend>...</fieldset>
```

### 2. labelなしのinput

```html
<!-- NG --> <span>メール</span><input type="email" />
<!-- OK --> <label for="email">メール</label><input id="email" type="email" />
```

### 3. placeholderをラベル代わりにする

```html
<!-- NG --> <input placeholder="氏名を入力" /> <!-- 入力開始で消える、コントラスト比が低い -->
<!-- OK --> <label for="name">氏名</label><input id="name" placeholder="例: 山田 太郎" />
```

### 4. display:noneでラベルを隠す

```html
<!-- NG --> <label style="display:none">検索</label> <!-- SR からも見えなくなる -->
<!-- OK --> <label for="search" class="visually-hidden">検索</label><input id="search" type="search" />
```

```css
.visually-hidden {
  position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
```

:::message alert
`display: none` や `visibility: hidden` はSRからも隠される。視覚的に隠すには `visually-hidden` か `aria-label` を使うこと。
:::

## バリデーション: ネイティブvs JavaScript

HTML5はネイティブのバリデーション属性を提供しているが、デザインのカスタマイズが困難なため、実務ではJavaScriptバリデーションと組み合わせて使うのが一般的である。

### ネイティブバリデーション属性

```html
<input type="text" required />
<input type="email" required />
<input type="tel" pattern="\d{2,4}-\d{2,4}-\d{4}" title="例: 03-1234-5678" />
<input type="password" minlength="8" maxlength="128" required />
<input type="number" min="18" max="120" />
```

### JavaScriptバリデーション

```tsx
const errors: Record<string, string> = {};
if (!name) errors.name = '氏名は必須です';
if (email && !/^[^@]+@[^@]+\.[^@]+$/.test(email))
  errors.email = '有効なメールアドレスを入力してください';
```

:::message
**使い分け**: ネイティブはシンプル向き（デザインカスタマイズ困難）。JSは複雑な条件に対応可能。推奨はJSをメインにしつつ `required` や `type="email"` をセマンティクスとして残す方式。
:::

## エラーメッセージの伝達

### aria-describedby + aria-invalid

フィールドにエラーがある場合、`aria-invalid="true"` でフィールドが無効であることを示し、`aria-describedby` でエラーメッセージの要素を参照する。

```tsx
function EmailField() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validate = () => {
    if (!email) setError('メールアドレスは必須です');
    else if (!email.includes('@')) setError('有効なメールアドレスを入力してください');
    else setError('');
  };

  return (
    <div>
      <label htmlFor="email">メールアドレス</label>
      <input
        type="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={validate}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? 'email-error' : undefined}
        placeholder="example@mail.com"
      />
      {error && (
        <p id="email-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

### aria-errormessage

`aria-errormessage` は `aria-invalid="true"` の時だけ読み上げられるエラー専用属性である。ただしスクリーンリーダー対応がまだ不完全な場合がある。確実を期すなら `aria-describedby` + `role="alert"` を推奨する。

```tsx
<>
  <input
    type="password"
    id="password"
    aria-invalid={hasError ? 'true' : undefined}
    aria-errormessage={hasError ? 'password-error' : undefined}
  />
  {hasError && <p id="password-error">{errorText}</p>}
</>
```

参照先の要素が存在しないとこの属性は無視される。`hidden`属性や `display: none` で隠した要素を指しても読み上げられない。

### エラーサマリー

フォーム上部にエラー一覧を表示するパターンである。送信時に全フィールドを検証し、エラーがあれば一覧を表示してフォーカスを移動する。

```tsx
function FormWithErrorSummary() {
  const [errors, setErrors] = useState({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name) newErrors.name = '名前は必須です';
    if (!email) newErrors.email = 'メールアドレスは必須です';
    setErrors(newErrors);
  };

  const errKeys = Object.keys(errors);

  return (
    <form onSubmit={handleSubmit} noValidate>
      {errKeys.length > 0 && (
        <div role="alert" tabIndex={-1}>
          <h2>{errKeys.length} 件のエラーがあります</h2>
          <ul>
            {Object.entries(errors).map(([field, msg]) => (
              <li key={field}>
                <a href={'#' + field}>{msg}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* フォームフィールド */}
    </form>
  );
}
```

エラーサマリーの要点は以下の通りである。

- `role="alert"` でスクリーンリーダーに即座に通知する
- `tabIndex={-1}` + `focus()` でプログラム的にフォーカスを移動する
- 各エラーからフィールドへのアンカーリンクで該当箇所にジャンプできるようにする

:::details 理解度チェック: role="alert" の効果
**問題**: エラーメッセージに `role="alert"` を付ける効果はどれか。

A. 赤色で表示　B. アニメーション付き表示　C. SRが即座に読み上げ　D. コンソールにログ出力

**正解: C** -- ライブリージョンの一種。DOM挿入時にSRが自動的に内容を読み上げる。視覚的変化はなく支援技術向けの情報である。
:::

## フォーム送信のUX

### 送信中の状態表示

`aria-busy` でフォームが処理中であることを支援技術に通知する。

```tsx
<form onSubmit={handleSubmit} aria-busy={status === 'submitting'}>
  {/* フィールド */}
  <button
    type="submit"
    disabled={status === 'submitting'}
    aria-disabled={status === 'submitting'}
  >
    {status === 'submitting' ? '送信中...' : '送信する'}
  </button>
</form>
```

### フォーカス管理

送信結果（成功メッセージやエラーサマリー）にフォーカスを移動することで、スクリーンリーダーユーザーが結果を確実に認識できるようにする。

```tsx
<div tabIndex={-1} role="status" aria-live="polite">
  {status === 'success' && (
    <p>お問い合わせを受け付けました。</p>
  )}
  {status === 'error' && (
    <div role="alert">
      <p>送信に失敗しました。再度お試しください。</p>
    </div>
  )}
</div>
```

### ダブルサブミット防止

:::message alert
**disabledとaria-disabledの違い**

`disabled` はボタンをフォーカス不可にするため、キーボードユーザーが「送信中」を認識しにくくなる。`aria-disabled="true"` ならフォーカスは残りつつ操作を無効化できるが、クリックイベントは発火するためJavaScript側で重複送信を防ぐ必要がある。
:::

## 複雑なフォームパターン

### 条件付きフィールド

```tsx
<select id="method" value={method} onChange={(e) => setMethod(e.target.value)}>
  <option value="">選択してください</option>
  <option value="email">メール</option>
  <option value="phone">電話</option>
</select>
{method === 'email' && (
  <div><label htmlFor="cf-email">メールアドレス</label>
  <input type="email" id="cf-email" required /></div>
)}
```

### マルチステップフォーム

```tsx
function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const stepTitles = ['個人情報', 'お届け先', '確認'];

  return (
    <div>
      {/* 進捗インジケーター */}
      <nav aria-label="フォームの進捗">
        <ol>
          {stepTitles.map((title, i) => {
            const step = i + 1;
            return (
              <li key={step} aria-current={step === currentStep ? 'step' : undefined}>
                ステップ {step}: {title}
                {step < currentStep && <span className="sr-only">（完了）</span>}
                {step === currentStep && <span className="sr-only">（現在）</span>}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* ステップの内容 */}
      <div role="group"
           aria-label={`ステップ ${currentStep} / 3: ${stepTitles[currentStep - 1]}`}>
        <h2>ステップ {currentStep}: {stepTitles[currentStep - 1]}</h2>
        {/* フォームフィールド */}
      </div>

      <div>
        {currentStep > 1 && (
          <button type="button" onClick={() => setCurrentStep((s) => s - 1)}>
            前のステップに戻る
          </button>
        )}
        {currentStep < 3 ? (
          <button type="button" onClick={() => setCurrentStep((s) => s + 1)}>
            次のステップへ進む
          </button>
        ) : (
          <button type="submit">送信する</button>
        )}
      </div>
    </div>
  );
}
```

`aria-current="step"` で現在のステップを支援技術に明示し、`role="group"` と `aria-label` で各ステップの内容をグループ化する。

### 動的フィールドの追加 / 削除

```tsx
function DynamicPhoneFields() {
  const [phones, setPhones] = useState(['']);
  const lastInputRef = useRef<HTMLInputElement>(null);

  const addField = () => setPhones([...phones, '']);

  useEffect(() => {
    if (phones.length > 1) lastInputRef.current?.focus();
  }, [phones.length]);

  return (
    <fieldset>
      <legend>電話番号<span className="sr-only">（{phones.length} 件）</span></legend>
      {phones.map((phone, i) => (
        <div key={i} role="group" aria-label={`電話番号 ${i + 1}`}>
          <label htmlFor={`phone-${i}`}>電話番号 {i + 1}</label>
          <input type="tel" id={`phone-${i}`} value={phone}
                 ref={i === phones.length - 1 ? lastInputRef : undefined}
                 autoComplete="tel" onChange={/* ... */} />
          {phones.length > 1 && (
            <button type="button" aria-label={`電話番号 ${i + 1} を削除`}
                    onClick={() => setPhones(phones.filter((_, j) => j !== i))}>
              削除
            </button>
          )}
        </div>
      ))}
      <button type="button" onClick={addField}>電話番号を追加</button>
      <div aria-live="polite" className="sr-only">電話番号は {phones.length} 件です</div>
    </fieldset>
  );
}
```

フィールドが追加されたとき、新しいフィールドにフォーカスを移動し、`aria-live="polite"` で件数の変更を通知する。

`key` にインデックスを使うと、削除したときに残ったフィールドの値が入れ替わる。一意なIDを付けて `key` に渡す。

### バリデーションのタイミング

リアルタイム（入力中）バリデーションは即座のフィードバックが利点だが、入力途中にエラーが表示されて混乱やスクリーンリーダーの頻繁な読み上げの原因になる。

推奨は **onBlur（フォーカス移動時）+ 送信時** の組み合わせである。フィールドからフォーカスが外れたときにバリデーションし、送信時に全フィールドを再チェックしてエラーサマリーを表示する。パスワード強度メーターや文字数カウンターのように、入力中のフィードバックが自然な場面でのみリアルタイムを使う。

## よくあるフォームの課題と問題点

### disabled vs readonlyの使い分け

```html
<!-- disabled: Tab で飛ばされる、スクリーンリーダーが読み飛ばす場合あり、
     フォーム送信時に値が含まれない -->
<input type="text" id="plan1" value="スタンダード" disabled />

<!-- readonly: Tab で到達、スクリーンリーダーが読み上げる、
     フォーム送信時に値が含まれる -->
<input type="text" id="plan2" value="スタンダード" readonly />

<!-- 使い分け:
  disabled → そのフィールドが現在無関係（条件分岐で無効化）
  readonly → 値を見せたいが変更は不可（確認画面など） -->
```

### 日付入力のクロスブラウザ問題と代替

`<input type="date">` はブラウザ間でUIが大きく異なり、アクセシビリティの実装にもばらつきがある。確実な方法として、3つの `select` に分割するパターンがある。

```html
<fieldset>
  <legend>生年月日</legend>
  <label for="birth-year">年</label>
  <select id="birth-year" autocomplete="bday-year">
    <option value="">----</option>
  </select>
  <label for="birth-month">月</label>
  <select id="birth-month" autocomplete="bday-month">
    <option value="">--</option>
  </select>
  <label for="birth-day">日</label>
  <select id="birth-day" autocomplete="bday-day">
    <option value="">--</option>
  </select>
</fieldset>
```

### カスタムselectのアクセシビリティ

ネイティブの `<select>` を独自ドロップダウンに置き換えると、キーボード操作やスクリーンリーダー対応が欠落しがちである。カスタムselectの最低要件を以下に示す。

```tsx
<label id="color-label">好きな色</label>
<div
  role="combobox"
  aria-expanded={isOpen}
  aria-haspopup="listbox"
  aria-labelledby="color-label"
  aria-controls="color-listbox"
  tabIndex={0}
  onKeyDown={handleKeyDown}
>
  <span>{selectedOption || '選択してください'}</span>
</div>
{isOpen && (
  <ul id="color-listbox" role="listbox" aria-labelledby="color-label">
    {options.map((opt, i) => (
      <li key={opt.value} role="option" aria-selected={selectedIndex === i}>
        {opt.label}
      </li>
    ))}
  </ul>
)}
```

必要なキーボード操作は以下の通りである。

- Enter / Space: ドロップダウンの開閉
- 上下矢印: 選択肢の移動
- Home / End: 最初 / 最後の選択肢に移動
- Escape: 閉じる
- 文字キー: 一致する選択肢にジャンプ

現実的な推奨としては、Radix UI / Headless UI / React Ariaのようなアクセシブルなコンポーネントライブラリを使うことである。

### ファイルアップロード

```tsx
function AccessibleFileUpload() {
  const [fileName, setFileName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <label htmlFor="file-upload">添付ファイル</label>
      {/* sr-only で視覚的に隠す（display:none だとフォーカス不可） */}
      <input
        type="file"
        id="file-upload"
        ref={inputRef}
        onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
        className="sr-only"
        accept=".pdf,.doc,.docx"
        aria-describedby="file-hint"
      />
      <button type="button" onClick={() => inputRef.current?.click()}>
        ファイルを選択
      </button>
      <span aria-live="polite">
        {fileName ? `選択中: ${fileName}` : 'ファイル未選択'}
      </span>
      <p id="file-hint">PDF, DOC, DOCX 形式（最大 5MB）</p>
    </div>
  );
}
```

### CAPTCHAのアクセシビリティ

CAPTCHAの種類によってアクセシビリティへの影響は大きく異なる。

| 種類 | アクセシビリティ |
|------|-----------------|
| 画像CAPTCHA | 視覚障害者は読めない。最もアクセシブルでない |
| reCAPTCHA v3 | ユーザー操作不要で透過的。問題が最も少ない |
| Cloudflare Turnstile | 非対話型でプライバシーも良好 |
| ハニーポット | 隠しフィールドでボット検知。操作不要でアクセシブル |

### パスワードUX

表示/非表示の切り替えと強度インジケーターが重要なUX要素である。

```tsx
<input type={show ? 'text' : 'password'} id="pw"
       aria-describedby={pw ? 'pw-strength' : undefined} />
<button type="button" onClick={() => setShow(!show)}
        aria-label={show ? 'パスワードを隠す' : 'パスワードを表示'}>
  {show ? '隠す' : '表示'}
</button>
{pw && <p id="pw-strength" aria-live="polite">強度: {labels[score]}</p>}
```

`aria-describedby` で強度表示を紐付け、`aria-live="polite"` で変化時にSRが更新する。

## 要素をどこまで作り替えるか

`select` や `input type="date"` は見た目を揃えたくなるが、作り替えるほどキーボード操作と支援技術への対応を自前で持つことになる。必要になる対応は「よくあるフォームの課題と問題点」で扱う。

:::message
**カスタマイズの優先順位**: (1) ネイティブ要素そのまま (2) `appearance: none` + CSS (3) ヘッドレスUIライブラリ (4) フルカスタム（最後の手段）
:::

## autocomplete属性の正しい使い方

`autocomplete` を正しく設定すると、ブラウザの自動入力が適切に動作し、ユーザーの入力負担を大幅に軽減する。WCAG 2.1の達成基準1.3.5でも要求されている。

```html
<!-- 氏名 -->
<input type="text" id="name" autocomplete="name" />
<input type="text" id="family" autocomplete="family-name" />
<input type="text" id="given" autocomplete="given-name" />

<!-- 連絡先 -->
<input type="email" id="email" autocomplete="email" />
<input type="tel" id="tel" autocomplete="tel" />

<!-- 住所 -->
<input type="text" id="postal" autocomplete="postal-code" inputmode="numeric" />
<input type="text" id="addr1" autocomplete="address-level1" />
<input type="text" id="addr2" autocomplete="address-line1" />

<!-- クレジットカード -->
<input type="text" id="cc-name" autocomplete="cc-name" />
<input type="text" id="cc-number" autocomplete="cc-number" inputmode="numeric" />
<input type="text" id="cc-exp" autocomplete="cc-exp" placeholder="MM/YY" />
<input type="text" id="cc-csc" autocomplete="cc-csc" inputmode="numeric" />

<!-- ログイン / 新規登録 -->
<input type="text" id="user" autocomplete="username" />
<input type="password" id="pass" autocomplete="current-password" />
<input type="password" id="new-pass" autocomplete="new-password" />
```

:::message
**autocompleteと認知アクセシビリティ**

autocompleteの恩恵はスクリーンリーダーユーザーだけのものではない。認知障害や運動障害のあるユーザーにとって自動入力は入力負担を大きく軽減する。パスワードマネージャーが正しく動作するためにも `autocomplete="username"` と `autocomplete="current-password"` の設定は重要である。
:::

## Reactでのフォーム管理

| 方式 | 値の管理 | メリット | デメリット |
| --- | --- | --- | --- |
| **制御** | `value` + `onChange` + state | リアルタイムバリデーション、条件付きフィールド制御が容易 | フィールド数が多いとボイラープレートが増える |
| **非制御** | `defaultValue` + `ref` / `FormData` | コードがシンプル、再レンダリングが少ない | リアルタイムバリデーションが難しい |

### React Hook Form

大規模フォームに有効。非制御ベースで `ref` を使いDOMから直接値を取得するため、再レンダリングを最小限に抑える。

```tsx
const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();

<input {...register('name', { required: '氏名は必須です' })} aria-invalid={!!errors.name} />
{errors.name && <p role="alert">{errors.name.message}</p>}
```

`register()` が `ref` + `onChange` + `onBlur` を自動設定し、ボイラープレートを大幅に削減する。

:::details 理解度チェック: React Hook Formが非制御ベースの理由
**問題**: 主な理由はどれか。

A. コード記述量の削減　B. 入力ごとの再レンダリング回避　C. TS互換性　D. ネイティブバリデーション活用

**正解: B** -- 制御コンポーネントではonChangeのたびにフォーム全体が再描画される。非制御 + refで不要な再レンダリングを抑制する。
:::

## フォームアクセシビリティチェックリスト

### 基本チェック

- [ ] すべての入力フィールドに `label` が紐付いている
- [ ] `required` / `aria-required` で必須を明示
- [ ] エラーが `aria-invalid` + `aria-describedby` で伝わる
- [ ] `fieldset` / `legend` で関連フィールドをグループ化
- [ ] `autocomplete` 属性が適切に設定されている

### UXチェック

- [ ] Tabキーで全フィールドを順に移動できる
- [ ] 送信中の状態が `aria-busy` で通知される
- [ ] 送信結果にフォーカスが移動する
- [ ] ダブルサブミットが防止されている
- [ ] `placeholder` だけに依存していない

:::message
**テストの習慣を身につける**

フォームのアクセシビリティは「実装して終わり」ではない。(1) キーボードだけで全操作を完了できるか試す、(2) スクリーンリーダー（VoiceOver, NVDA）で実際に操作する、(3) axe DevToolsやLighthouseでチェックする、の3段階テストを習慣にする。特にカスタムUIコンポーネントはネイティブ要素と同等の操作性を必ず検証する。
:::

## まとめ

- HTML構造: `form` > `fieldset` > `legend` + `label` + `input` の階層を守る
- ラベル: すべての入力に `label` を紐付ける。`placeholder` はラベルの代替にならない
- グループ化: ラジオ群や関連フィールドは `fieldset` + `legend` で括る
- バリデーション: JSメインにネイティブ属性をセマンティクスとして併用。判定はonBlurと送信時に行う
- エラー: `aria-invalid` と `aria-describedby` で伝え、サマリーにフォーカスを移す
- 送信: `aria-busy` で処理中を示し、結果にフォーカスを移す
- 自動入力: `autocomplete` を設定する。入力負担の軽減は認知障害や運動障害のあるユーザーにも効く
- React: 大規模フォームにはReact Hook Form。非制御ベースで高パフォーマンス
- カスタマイズ: ネイティブ優先、ヘッドレスUI、フルカスタムの順で検討
