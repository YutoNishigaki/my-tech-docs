# 下書き（Drafts）ディレクトリ

このディレクトリ（`drafts/`）は、**調査中の技術情報・メモ・Web記事のスクラップ・アイデアの殴り書き**などを記録するための作業用スペースです。

## 本番サイトへの非公開設定について

VitePress の設定（`.vitepress/config.mts`）にて `srcExclude: ["drafts/**", "**/drafts/**"]` を定義しているため、このディレクトリ以下の Markdown ファイルは **VitePress のビルド対象から完全に除外されます**。

- `npm run docs:build` で本番用 HTML（`.vitepress/dist`）が生成されることはありません。
- GitHub Pages にデプロイされる公開サイトには一切含まれません。
- Git によるバージョン管理は可能なため、マシン間の同期や調査ログの履歴管理は安全に行えます。

## ディレクトリの使い方

1. **下書きを作成する**:
   - `drafts/template.md` をコピーして、新しい調査メモを作成します（例: `drafts/docker-rootless.md`）。
   - frontmatter の `status` で管理状態を表します。
     - `draft`: 調査・執筆中
     - `ready`: 本番記事への昇華準備が完了
     - `promoted`: 本番記事へ昇華済み
   - `status: promoted` の場合は、`promoted_to` に本番記事のルート（例: `/docker-rootless`）を記録します。昇華日時が分からない既存ファイルでは、`promoted_at` は `null` のままで構いません。
   - 調べたリンク、コマンド履歴、未検証の挙動などを自由にメモします。
2. **本番ページへ昇華する**:
   - 昇華対象は `/promote-draft drafts/docker-rootless.md` のようにファイルを明示するか、frontmatter を `status: ready` にします。
   - 情報が整理できたら、見返しやすさを意識した構成にリファインしてルートディレクトリ（例: `/docker-rootless.md`）に配置します。
   - Copilot CLI スキル `/promote-draft` または Copilot 指示を活用して下書きを整形できます。
   - `.vitepress/config.mts` の `sidebar` / `nav` にリンクを追加します。
   - 昇華に成功したら、下書きは調査ログとして残し、frontmatter を `status: promoted` に更新します。以後は通常の昇華対象から除外されます。
3. **品質検証**:
   - `npm run docs:check` を実行して、リンク切れやビルドエラーがないか確認します。
