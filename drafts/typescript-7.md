---
title: "TypeScript 7 の変更点メモ（下書き）"
status: promoted
promoted_to: /frontend/typescript-7
promoted_at: 2026-12-14
---

# TypeScript 7 の変更点メモ（下書き）

- **調査日**: 2026-12-14
- **主な目的・動機**: TypeScript 7 で以前のバージョンから何が変わったかを把握し、React + Node.js + Apollo の構成で移行時に引っかかる点を先に押さえる

---

## 1. 概要・キーワード

- 言語仕様の大型追加ではなく、**コンパイラ基盤の刷新**が主役。TypeScript 7.0（2026-07-08）は、コンパイラと言語サービスを JavaScript 実装から Go へ移植したネイティブ版
- 型チェックのロジックは 6.0 と互換になるよう移植されており、6.0 で警告なしに通るコードは 7.0 でも同じ結果になるのが前提
- フルビルドは公式計測で概ね **8〜12倍**高速化（vscode: 125.7s → 10.6s など）。並列化は `--checkers`（既定4）/ `--builders` で調整でき、`--singleThreaded` で無効化も可能
- エディタ側は LSP（Language Server Protocol）対応になり、マルチスレッドで動作する
- 7.1 は 2026-12-04 に RC 公開。調査時点では正式版は未公開で、公式は「今後2週間以内」の見込みと案内

## 2. 調査ログ・コマンド履歴

```bash
# 7.0 の導入（通常の typescript パッケージでネイティブ tsc が入る）
npm install -D typescript
npx tsc --version

# 7.1 RC を試す場合
npm install -D typescript@rc
```

移行時にまず確認する `tsconfig.json` の明示指定:

```jsonc
{
  "compilerOptions": {
    // types の既定が [] になったため、必要なグローバル型を明示する
    "types": ["node"],
    // rootDir の既定が ./ になったため、src 配下が本体なら明示する
    "rootDir": "./src"
  },
  "include": ["./src"]
}
```

7.0 にはコンパイラ API がないため、`typescript` を直接 import するツール（typescript-eslint 等）用に 6.0 を併存させる公式の方法:

```jsonc
{
  "devDependencies": {
    "@typescript/native": "npm:typescript@^7.0.2",
    "typescript": "npm:@typescript/typescript6@^6.0.2"
  }
}
```

## 3. 分かったこと・要点まとめ

### 既定値の変更（6.0 の新既定値を引き継ぎ）

| オプション | 新しい既定値 | 影響 |
| :--- | :--- | :--- |
| `strict` | `true` | 未設定だったプロジェクトではエラーが増える |
| `module` | `esnext` | 出力モジュール形式が変わる |
| `target` | `esnext` の1つ前の安定版 ES | ダウンレベル変換が減る |
| `types` | `[]` | `@types/*` が自動で読み込まれない。Node 等の型は明示が必要 |
| `rootDir` | `./` | 出力先が `dist/src/...` のようにずれることがある |
| `noUncheckedSideEffectImports` | `true` | 副作用 import の解決失敗がエラーになる |
| `stableTypeOrdering` | `true`（無効化不可） | 並列チェックでも結果の順序が安定する |

### エラー化された旧オプション（6.0 の非推奨がハードエラーに）

- `target: es5`、`downlevelIteration`
- `moduleResolution: node / node10 / classic`（`bundler` か `nodenext` へ）
- `module: amd / umd / systemjs / none`
- `baseUrl`（`paths` はプロジェクトルート相対に書き換える）
- `esModuleInterop` / `allowSyntheticDefaultImports` / `alwaysStrict` を `false` にできない

### ツール連携

- **7.0**: コンパイラ API なし。typescript-eslint や Vue / Astro / Svelte / MDX / Angular のテンプレート型チェックは 6.0 併存が必要
- **7.1 RC**: 新 API が入った。`typescript/sync`・`typescript/async`・`typescript/fs`・`typescript/ast` など用途別エントリポイント構成で、旧 API とは別物
- **7.1 RC**: content mapper により、拡張子ごとに仮想ファイル表現を渡す仕組みが追加（Vue / Astro 等の埋め込み言語対応の土台）。CLI では `--runExternalCode` が必要
- **7.1 RC**: 7.0 比でさらに 1.2〜2.2倍高速、メモリ 27〜49%削減（公式計測、コードベース依存）。`--target es2026` も安定化

### 自分のスタック（React + Node.js + Apollo）で効く点

- 速度の恩恵はそのまま受けられる。特に CI の型チェックとエディタの応答
- 引っかかりやすいのは `types`（Node の型が消える）と `rootDir`（サーバー側の出力構成）の既定値変更
- typescript-eslint を使っている場合は、7.1 の新 API への対応状況次第で 6.0 併存期間が決まる

## 4. つまずいた点・未解決の疑問

- 未検証: 自分のプロジェクトでの実移行は未実施。`types` / `rootDir` の影響範囲は実測していない
- 未確認: typescript-eslint が 7.1 の新 API に対応済みかどうか（調査時点では公式ブログに記載なし）
- 未確認: 7.1 正式版の公開日。RC 公開時点の案内は「今後2週間以内」
- 昇華時のカテゴリは `frontend/` を新設して配置（2026-12-14決定）
- 7.1 の distributive type parameter への厳格化で、型レベルのユーティリティに新規エラーが出る可能性あり。該当コードがあるかは未確認

## 5. 参考URL・引用元

- [Announcing TypeScript 7.0（公式ブログ、2026-07-08）](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0)
- [Announcing TypeScript 7.1 RC（公式ブログ、2026-12-04）](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)
- [Announcing TypeScript 6.0（公式ブログ）](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0)
