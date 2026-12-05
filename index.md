---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "My Tech Docs"
  text: "技術ノート & ドキュメント"
  tagline: 調べた技術情報を素早く見返し、開発に活かすナレッジベース
  actions:
    - theme: brand
      text: AIDDの技術ノートを読む
      link: /aidd/
    - theme: alt
      text: AWSの技術ノートを見る
      link: /aws/

features:
  - title: 快適な下書き運用
    details: drafts/ ディレクトリで未完成のメモを安全に記録。本番サイトにはビルドされず安全に蓄積できます。
  - title: 技術領域ごとの整理
    details: AIDD、AWSなどの技術領域ごとに記事を分類し、関連する知識をひとつの入口から探せます。
  - title: 自動ガードレール & 高速検索
    details: Git pre-commit フックと VitePress ローカル検索で、常に壊れない・探しやすい環境を維持。
  - title: AWSアカウントのDay 1対応
    details: MFA、rootユーザー保護、CloudTrail、請求アラートを新規アカウントの初日に整える実践ガイド。
    link: /aws/day1
---

