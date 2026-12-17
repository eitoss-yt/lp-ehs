# 指示書：「EU再生プラスチック規則 適合宣言書の記入例」資料DLフォームの作成（HubSpot）

関連PR：https://github.com/eitoss-yt/lp-ehs/pull/165
資料DLページ：https://eitoss.com/document/eu-recycled-plastic-declaration-example/ （PR #165 で作成済み、未公開）

BPA記入例（2026年12月）と同じ手順。複製元は「資料DL_BPA適合宣言書記入例」（e05b735e-5369-4b72-9617-6c8906dfaa17）と、そのお礼メール。

## 1. フォーム
- 「資料DL_BPA適合宣言書記入例」を複製し、名前を「資料DL_EU再生プラスチック規則適合宣言書記入例」に
- 入力項目・送信後のリダイレクト（https://eitoss.com/document/thanks/ ）・通知先（marketing@eitoss.com）は複製元のまま
- 公開し、フォームIDを控える

## 2. お礼メール
- 「お礼メール_資料送付_BPA適合宣言書記入例」（BPAのお礼メール）を複製し、名前を「お礼メール_資料送付_EU再生プラスチック規則適合宣言書記入例」に
- 件名：【資料送付】「EU再生プラスチック規則 適合宣言書の記入例」資料（エイトス）
- プレビューテキスト：宣言P・A・B・Cの書き分けと、宣言Cの日英の記入例をお送りします。
- ダウンロードボタンのリンク先：https://eitoss.com/assets/dl/EU_RecycledPlastic_DoC_example_eitoss.pdf
- 本文中に資料名があれば差し替えて公開

## 3. 自動送信
- 新しいフォームの「自動化」タブで、シンプルワークフロー「資料送付_EU再生プラスチック規則適合宣言書記入例」（フォーム送信 → 上のお礼メールを送信）を作成し、オン

## 4. サイト側（Web/LP）
- フォームIDを document/eu-recycled-plastic-declaration-example/index.html と document/thanks/index.html の REPLACE_WITH_HUBSPOT_FORM_ID に設定し、PR #165 をマージ
- 本番でテスト送信（送信 → お礼ページの即時DL → お礼メールの着信）
