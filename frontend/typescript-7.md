---
title: TypeScript 7の変更点と移行チェック
description: Go移植でネイティブ化したTypeScript 7の高速化、既定値変更、旧オプションのエラー化、ツール連携の注意点を整理
outline: deep
article: true
date: 2026-12-14
category: Frontend
cover: /images/frontend-typescript-7-cover.svg
readingTime: 6
excerpt: 言語そのものよりコンパイラ基盤が変わったTypeScript 7。移行で引っかかる既定値とツール連携をチェックリストでまとめました。
---

# TypeScript 7の変更点と移行チェック

TypeScript 7は、言語仕様の大型追加ではなくコンパイラ基盤の刷新です。移行前に押さえるべき変更を整理します（2026-12-14時点。7.1はRC）。

::: tip 3行まとめ
- コンパイラと言語サービスがGo移植され、フルビルドは公式計測で概ね8〜12倍高速化した。
- `types: []` と `rootDir: ./` など既定値が変わり、旧オプションは警告ではなくエラーになった。
- 7.0にはコンパイラAPIがないため、typescript-eslint等は6.0併存が必要。7.1 RCで新APIが入った。
:::

## 1. 何が変わったか

| 領域 | 以前（〜6.0） | TypeScript 7 |
| :--- | :--- | :--- |
| 実装 | JavaScript | Go移植のネイティブバイナリ |
| 型チェック | 単一スレッド中心 | 並列化（`--checkers` 既定4、`--builders` でプロジェクト参照も並列） |
| フルビルド | 基準 | 概ね8〜12倍高速（公式計測、vscodeは125.7s→10.6s） |
| エディタ連携 | 専用プロトコル | LSP対応、マルチスレッド |
| 型チェック結果 | 6.0の挙動 | 6.0と互換になるよう移植。6.0で警告なしに通るコードは同じ結果が前提 |

導入は通常どおりです。

```bash
npm install -D typescript
npx tsc --version
```

## 2. 既定値の変更

| オプション | 新しい既定値 | 移行時の確認 |
| :--- | :--- | :--- |
| `strict` | `true` | 未設定だったプロジェクトではエラーが増える |
| `module` | `esnext` | 出力モジュール形式の変化 |
| `target` | `esnext` の1つ前の安定版ES | ダウンレベル変換が減る |
| `types` | `[]` | `@types/*` が自動で読み込まれない |
| `rootDir` | `./` | 出力が `dist/src/...` にずれることがある |
| `noUncheckedSideEffectImports` | `true` | 副作用importの解決失敗がエラーになる |
| `stableTypeOrdering` | `true`（無効化不可） | 並列チェックでも結果の順序が安定する |

特に引っかかりやすい `types` と `rootDir` は明示指定で固定します。

```jsonc
{
  "compilerOptions": {
    // 必要なグローバル型を明示する（例: Node.js）
    "types": ["node"],
    // 本体が src 配下なら明示する
    "rootDir": "./src"
  },
  "include": ["./src"]
}
```

## 3. エラー化された旧オプション

6.0で非推奨だったものが、7.0ではハードエラーになります。

- `target: es5`、`downlevelIteration`
- `moduleResolution: node / node10 / classic`（`bundler` か `nodenext` へ）
- `module: amd / umd / systemjs / none`
- `baseUrl`（`paths` はプロジェクトルート相対に書き換える）
- `esModuleInterop` / `allowSyntheticDefaultImports` / `alwaysStrict` を `false` にできない

::: warning 移行は6.0経由が安全
公式も、まず6.0へ上げて非推奨警告を潰してから7.0へ進む手順を推奨しています。5.xから直接上げると、既定値変更とエラー化が一度に来ます。
:::

## 4. ツール連携の注意点

- **7.0にはコンパイラAPIがない**。`typescript` を直接importするツール（typescript-eslint等）や、Vue / Astro / Svelte / MDX / Angularのテンプレート型チェックは6.0併存が必要です
- 併存は公式の互換パッケージ `@typescript/typescript6` をnpmエイリアスで使う方法が案内されています

```jsonc
{
  "devDependencies": {
    "@typescript/native": "npm:typescript@^7.0.2",
    "typescript": "npm:@typescript/typescript6@^6.0.2"
  }
}
```

- **7.1 RC（2026-12-04公開）**で新APIが入りました。`typescript/sync`・`typescript/async`・`typescript/fs`・`typescript/ast` など用途別エントリポイント構成で、旧APIとは別物です
- 7.1ではcontent mapperにより、拡張子ごとに仮想ファイル表現を渡す仕組みも追加され、埋め込み言語対応の土台になっています（CLIでは `--runExternalCode` が必要）
- 7.1 RCは7.0比でさらに1.2〜2.2倍高速、メモリ27〜49%削減（公式計測）。`--target es2026` も安定化しました

## 5. 移行チェックリスト

- [ ] 6.0で非推奨警告がゼロになっている
- [ ] `types` に必要なグローバル型を明示した
- [ ] `rootDir` と出力先（`outDir`）の構成が変わっていない
- [ ] `baseUrl` 依存の `paths` をルート相対に書き換えた
- [ ] typescript-eslint等、APIを使うツールの対応状況を確認した（必要なら6.0併存）
- [ ] CIとエディタの両方で型チェックが通る

## 参考リンク

- [Announcing TypeScript 7.0（公式ブログ、2026-07-08）](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0)
- [Announcing TypeScript 7.1 RC（公式ブログ、2026-12-04）](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)
- [Announcing TypeScript 6.0（公式ブログ）](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0)
