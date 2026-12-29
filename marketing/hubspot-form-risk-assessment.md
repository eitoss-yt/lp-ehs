# 指示書：「労働安全リスクアセスメント」資料DLフォームの作成（HubSpot）

資料DLページ：https://eitoss.com/document/risk-assessment/

複製元は「Cayzen EHS Research」海外法規制対応支援のフォーム（615bad3a-9072-45e5-8e0c-b0db729fece6）と、サービス資料のお礼メール「お礼メール_資料送付_PPWR対応支援」。

## 1. フォーム
- 複製し、名前を「資料DL_労働安全リスクアセスメント」に
- 入力項目・送信後のリダイレクト（https://eitoss.com/document/thanks/ ）・通知先（marketing@eitoss.com）は複製元のまま
- 公開し、フォームIDを控える

## 2. お礼メール
- 複製し、名前を「お礼メール_資料送付_労働安全リスクアセスメント」に
- 件名：【資料送付】「Cayzen EHS Research」労働安全リスクアセスメント サービス資料（エイトス）
- プレビューテキスト：サービス説明、管理システムの概要、サンプル報告書の3点をお送りします。
- ダウンロードボタンのリンク先：https://eitoss.com/assets/dl/JP_RiskAssessment_service_eitoss.pdf
- 本文にリンクを2つ追加
  - 管理システムの概要：https://eitoss.com/assets/dl/JP_RiskAssessment_system_eitoss.pdf
  - サンプル報告書：https://eitoss.com/assets/dl/JP_RiskAssessment_report_sample_eitoss.pdf
- 本文中の資料名を差し替えて公開

## 3. 自動送信
- 新しいフォームの「自動化」タブで、シンプルワークフロー「資料送付_労働安全リスクアセスメント」（フォーム送信 → 上のお礼メールを送信）を作成し、オン

## 4. サイト側（Web/LP）
- フォームIDを、次の3ファイルの REPLACE_WITH_HUBSPOT_FORM_ID に設定
  - cayzen/riskassessment/index.html
  - document/risk-assessment/index.html
  - document/thanks/index.html
- 本番でテスト送信（送信 → お礼ページの即時DL → お礼メールの着信）
