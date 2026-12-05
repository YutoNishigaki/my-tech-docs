---
title: AWSアカウントのDay 1対応
description: 新規AWSアカウントの初日に行う認証、監査ログ、コスト監視の最小設定
outline: deep
article: true
date: 2026-12-05
category: AWS
cover: /images/aws-day1-cover.svg
readingTime: 7
excerpt: MFA、CloudTrail、請求アラートを中心に、新しいAWSアカウントの初日に整えるガードレールをチェックリストでまとめました。
---

# AWSアカウントのDay 1対応

新しいAWSアカウントを使い始める前に、認証・監査・コスト監視のガードレールを設定します。

::: tip 3行まとめ
- rootユーザーはMFAを設定し、日常作業には使わない。
- CloudTrailで全リージョンの管理イベントを記録する。
- AWS BudgetsとCloudWatchで請求超過を通知する。
:::

## 1. Day 1チェックリスト

| 領域 | 初日に行うこと | 完了条件 |
| :--- | :--- | :--- |
| 認証 | rootユーザーにMFAを設定する | rootユーザーのアクセスキーがなく、日常作業用IDが使える |
| 権限 | rootユーザー以外の日常作業用IDを用意する | 管理者・開発者・閲覧者の権限が分離されている |
| 監査 | CloudTrailを全リージョンで有効化する | 管理イベントが暗号化されたS3バケットに保存される |
| コスト | BudgetsとCloudWatchアラームを設定する | 通知先でテスト通知を受信できる |

```mermaid
flowchart LR
    U["利用者 + MFA"] --> I["IAMユーザー / Identity Center"]
    I --> A["AWSアカウント"]
    A --> C["CloudTrail → S3"]
    A --> B["Budgets / CloudWatch"]
    B --> N["メール / SNS"]
```

## 2. 認証設定

### rootユーザー

1. MFAを有効化する。
2. アクセスキーがないことを確認する。
3. 代替連絡先とMFAの復旧手段を確認する。
4. 日常作業用の管理者IDへ切り替えてサインアウトする。

::: warning
EC2、S3、IAMなどの日常管理にrootユーザーを使わないでください。利用はアカウント設定や緊急時に限定します。
:::

### IAM Identity Center

::: warning 個人アカウントでは初日対応から外す
単一の個人AWSアカウントでIAM Identity CenterのSSOを構成すると、組織の設定やIDソースの準備が必要となり、初期設定が大きくなります。このガイドでは個人アカウントには導入せず、日常作業用のIAMユーザーにMFAと必要最小限のポリシーを設定します。

IAM Identity Centerは、AWS Organizationsで複数アカウントや利用者を管理する場合に検討してください。
:::

IAM Identity Centerを採用する組織では、次のように最小限の権限へ分割します。

| 利用者 | 権限 |
| :--- | :--- |
| 緊急管理者 | 障害時だけ使用 |
| 日常管理者 | 管理対象を限定 |
| 開発者 | 対象サービスのみ |
| 監査担当 | 読み取り専用 |

全利用者にMFAを必須化し、CLIには長期アクセスキーではなくSSOを使用します。

```bash
aws sso login --profile my-account
aws sts get-caller-identity --profile my-account
```

`Account` と `Arn` が想定どおりか確認します。

## 3. CloudTrail

証跡では次を有効化します。

- マルチリージョン
- 管理イベントの読み取り・書き込み
- グローバルサービスイベント
- ログファイルの整合性検証

ログ用S3バケットには、暗号化、バージョニング、パブリックアクセスブロックを設定します。

```bash
aws cloudtrail start-logging \
  --name account-audit-trail

aws cloudtrail get-trail-status \
  --name account-audit-trail
```

::: warning
CloudTrailを有効化する前に、証跡から書き込める専用S3バケットとバケットポリシーを準備してください。
:::

データイベントはログ量と費用が増えるため、S3やLambdaの監査要件が確定してから追加します。

## 4. 請求アラート

### AWS Budgets

月額予算を設定し、次の条件で通知します。

- 実績額が予算の80%と100%に到達
- 予測額が予算の100%を超過

通知先はメールまたはSNSにし、設定後に受信を確認します。

### CloudWatch

請求メトリクスは `us-east-1` で作成します。Billing設定で請求アラートを有効化し、SNSトピックを準備してください。

```bash
aws cloudwatch put-metric-alarm \
  --region us-east-1 \
  --alarm-name estimated-monthly-charges \
  --metric-name EstimatedCharges \
  --namespace AWS/Billing \
  --statistic Maximum \
  --period 21600 \
  --evaluation-periods 1 \
  --threshold 100 \
  --comparison-operator GreaterThanThreshold \
  --dimensions Name=Currency,Value=USD \
  --alarm-actions <SNS_TOPIC_ARN>
```

`--threshold` と `<SNS_TOPIC_ARN>` は環境に合わせて変更します。

::: warning
予算やアラームは通知するだけで、利用料金を自動停止しません。通知が届くことまで確認してください。
:::

## 5. 最終確認

```text
[ ] rootユーザーにMFAを設定した
[ ] rootユーザーのアクセスキーがない
[ ] 日常作業にはrootユーザー以外のIDを使っている
[ ] 組織で複数アカウントを管理する場合はIAM Identity Centerを検討した
[ ] 全利用者にMFAを必須化した
[ ] CloudTrailが全リージョンで記録中
[ ] CloudTrailログが暗号化されたS3へ保存される
[ ] 予算通知を設定した
[ ] CloudWatch請求アラームを設定した
[ ] メールまたはSNSで通知を受信した
```

## 6. 参考リンク

- [rootユーザーのベストプラクティス](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
- [IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)
- [AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html)
- [CloudWatch請求アラーム](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html)
