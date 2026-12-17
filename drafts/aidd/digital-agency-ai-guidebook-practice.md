---
title: "デジタル庁『AI駆動開発実践ガイドブック』第2章メモ（下書き）"
status: promoted
promoted_to: /aidd/digital-agency-ai-guidebook-practice
promoted_at: 2026-12-18
---

# デジタル庁『AI駆動開発実践ガイドブック』第2章メモ（下書き）

- **調査日**: 2026-12-18
- **主な目的・動機**: DS-930第2章「実践のための参考例とチェックリスト」を整理し、GitHub CopilotとClaude Codeでの具体的な実践方法を含めてTech Notesへ投稿する

---

## 1. 概要・キーワード

- デジタル庁が2026-12-17に公表したDS-930初版1.0。第2章は2.1設定ファイル、2.2工程別プロンプト、2.3セキュリティ・CI/CD、2.4チェックリスト5種類で構成。
- 核となる考え方: `AGENTS.md` を指示の正本にし200行未満、調査→計画→合意→実装→検証、TDDと人間による期待結果確定、禁止は権限・サンドボックス・フック・CIで技術的に担保。

## 2. 調査ログ・コマンド履歴

- デジタル庁のプレスリリースからDS-930 PDFを取得し、第2章（2.1〜2.4）を通読。
- Copilotのカスタム指示（リポジトリ全体・パス別・エージェント指示）とcloud agentのリスク対策・ファイアウォールをGitHub公式ドキュメントで確認。
- Claude Codeの `CLAUDE.md` / `AGENTS.md` 読み込み、権限、組織向けmanaged settingsを公式ドキュメントで確認。

## 3. 分かったこと・要点まとめ

- 設定ファイルは指示であり保証ではないため、技術的制限と組み合わせる。
- Copilotは入口で読む指示ファイルが異なるため、正本参照とパス別指示の使い分けが必要。
- Claude Codeは `CLAUDE.md` から `@AGENTS.md` をimportし、`.claude/settings.json` で権限・サンドボックス・フックを共有設定にするのが実践的。

## 4. つまずいた点・未解決の疑問

- ツール仕様は頻繁に変わるため、設定項目名と読み込み仕様は導入時に公式ドキュメントで再確認が必要。
- 政府向けの機密性区分・調達・報告手続は、個人・民間開発では組織ルールへの読み替えが必要。

## 5. 参考URL・引用元

- [デジタル庁プレスリリース](https://www.digital.go.jp/press/f6c7d91a-85ac-48ce-b5d8-c6dbb2495c79)
- [DS-930 PDF](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/d6556305/20261217_resources_standard_guidelines_guideline_01.pdf)
- [GitHub Docs: Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Claude Code Docs: How Claude remembers your project](https://code.claude.com/docs/en/memory?os=0)
