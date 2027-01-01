# マーケティング共有ボード

「admin | ○○」の3スレッド（Claude Codeセッション）で共有する、マーケティング施策の正本です。
進捗や決定事項が出たら、各スレッドがこのファイルを更新して main に反映します。

| スレッド | 担当範囲 |
|---|---|
| admin \| Web/LP | サイト・LP・コラム、GA4計測、UTMの着地確認 |
| admin \| HubSpot clone | メルマガの作成・配信、HubSpotの配信実績 |
| admin \| Adplanners | Meta広告の配信内容・予算・実績 |

---

## プロジェクト：Meta広告 × メルマガ 連動テスト（2026年10〜11月）

### 狙い

Meta広告で配信している訴求を、HubSpotのメルマガでも配信する。
メルマガの反応が良かったテーマは「刺さる訴求」と判断し、そのテーマのMeta広告予算を上げる。

### 対象テーマ（2本）

| | テーマ | ゴール（成果） | 主な着地先 |
|---|---|---|---|
| ① | 改正安衛法 個人ばく露測定（2026年10月1日施行） | コラム閲覧、EHS Research資料DL | https://eitoss.com/column/202610-kojin-bakuro-sokutei-anei-law-revision/ ／ https://eitoss.com/document/ehs-research/ |
| ② | ISO14001:2026改訂 オンライン面談獲得 | 面談予約（特典：改訂内容 完全解説書PDF＋セルフチェックシートWord） | Spir日程調整 https://app.spirinc.com/patterns/availability-sharing/67aba859-b660-40c6-b39f-22509224e0b1/confirm-guest |

②の広告用資料「ISO14001-2026_改訂対応のポイント_面談導線版.pptx」のP11に、上記SpirのQRコードとリンクを掲載済み。

### スケジュール

祝日：10/12(月) スポーツの日、11/3(火) 文化の日

| 日付 | フェーズ | やること | 担当 |
|---|---|---|---|
| 10/5(月) | 準備 | Meta広告の9月実績をCSVで取得し、ベースラインを記録（消化額・CTR・CPC・CV・CPA、テーマ別） | Adplanners |
| 10/6(火) | 準備 | メルマガ2本の未決事項を確定（下の「未決事項」参照）、本文リンクにUTM付与 | HubSpot clone |
| 10/7(水) | 準備 | テスト送信、社内確認（表示崩れ・リンク・Spir予約動作） | HubSpot clone |
| 10/8(木) | 準備 | GA4のキーイベント（CV_お問い合わせ、資料DL）とUTM流入の計測確認 | Web/LP |
| 10/9(金) | 準備 | 配信予約（①②とも） | HubSpot clone |
| **10/14(水) 10:00** | 配信 | **メルマガ① 個人ばく露**（施行直後で時事性が最も高いため先行） | HubSpot clone |
| 10/16(金) | 計測 | ①の一次集計（開封・クリック・配信停止） | HubSpot clone |
| **10/21(水) 10:00** | 配信 | **メルマガ② ISO面談獲得**／①の確定集計（配信7日後） | HubSpot clone |
| 10/23(金) | 計測 | ②の一次集計、Spir予約件数の確認 | HubSpot clone |
| **10/28(水)** | 判定 | ②の確定集計 → 判定基準に照らしてテーマ別に予算判断 | 全スレッド |
| 10/29(木) | 実行 | 基準クリアのテーマのMeta予算を **+20%** | Adplanners |
| 11/5(木) | 再評価 | 増額後1週間のCPA・CV数を確認 → 悪化がなければさらに+20% | Adplanners |
| 11/18(水) | 振り返り | 結果まとめ、次サイクルのテーマ決定 | 全スレッド |

### 判定基準

過去のHubSpot大型配信（約6,000〜6,800通、2026年1〜10月）の実績を基準にする。数値はボット除外値。

| 指標 | 過去実績 | 良好ライン |
|---|---|---|
| 開封率 | 中央値 約13%（12〜16%） | **15%以上** |
| クリック率 | 中央値 約1.3%（0.05〜2.9%） | **2%以上** |
| 配信停止率 | 0.6〜1.5% | 1%未満 |
| 成果（①） | なし（新規） | 資料DL 3件以上（仮） |
| 成果（②） | なし（新規） | 面談予約 1件以上（仮） |

判断ルール：

- 開封率・クリック率がともに良好ライン以上、かつ配信停止率1%未満 → そのテーマのMeta予算を+20%
- クリックは良好だが成果が0件 → 予算は据え置き、着地ページやCTAを改善
- 開封率・クリック率がともに過去中央値未満 → 予算は据え置き、件名と訴求を見直し
- Meta広告の予算は、学習のリセットを避けるため1回の増額を20%程度までに抑える

### UTM（GA4で媒体別に比較するため）

| 媒体 | utm_source | utm_medium | utm_campaign |
|---|---|---|---|
| メルマガ① | hubspot | email | 202610_kojin_bakuro |
| メルマガ② | hubspot | email | 202610_iso_mendan |
| Meta広告① | meta | paid_social | 202610_kojin_bakuro |
| Meta広告② | meta | paid_social | 202610_iso_mendan |

GA4では `document_request`（資料DL）と `contact_submit`（問い合わせ）を送信完了時に計測済み。
Spirの面談予約はGA4では計測できないため、Spir側の予約件数で数える。

### データの置き場所（BigQuery）

| データ | 場所 | 状態 |
|---|---|---|
| GA4 | `eitoss-marketing-510701.analytics_340482961`（毎日エクスポート、10/6〜） | 稼働中 |
| Search Console | `eitoss-marketing-510701.searchconsole`（一括データエクスポート、10/10設定） | 初回データ待ち |
| Meta広告 | `data-mining-510816.share_eitoss.meta_daily`（運用者の個人BigQueryから、Cayzen AIアカウント分だけを閲覧共有） | 共有済み。yuki.tomioka@eitoss.com で閲覧可。claude-bq への共有は依頼中 |

共有ビューは `eitoss-marketing-510701.marketing.meta_daily` にコピー済み（10/10、yuki.tomioka@eitoss.com の権限で実行）。

### Meta広告のベースライン（2026年9月実績、10/5のタスク）

キャンペーン「Cayzen-AI_001」。広告はリード獲得フォーム形式のため、リードはMeta内で完結し、サイト（GA4）には流入しない。

| 広告セット | 消化額 | インプレッション | リンククリック | CTR | CPC | リード | CPA |
|---|---|---|---|---|---|---|---|
| Cayzen_ISO_003（ISO14001資料） | 50,702円 | 18,580 | 168 | 0.90% | 302円 | 24 | 2,113円 |
| Cayzen-EHS-Research_004（EHS資料） | 58,102円 | 13,917 | 120 | 0.86% | 484円 | 11 | 5,282円 |
| 合計 | 108,804円 | 32,497 | 288 | 0.89% | 378円 | 35 | 3,109円 |

直近7日（10/3〜10/9）：ISOはリード5件（CPA 2,654円）、EHSはリード0件（消化13,811円）。EHSは9月中旬からCPAが悪化傾向。

### 未決事項（ユーザーの判断待ち）

- [x] ISO面談の予約URL → 上記Spir URLで確定（資料DL・お問い合わせのサンクスページに埋め込んだSpirも同じURLで確定）
- [ ] 配信リスト：資料DL者のみ（A）か、全リスト（B）か
- [ ] メール本文の修正点
- [ ] 送信者名：トミオカ氏か嶋田氏か

### メール原稿

メルマガ2本の原稿は `marketing/emails/` に保存する（HubSpot clone スレッドが作成）。

---

## Web/LP：サービスページ共通の仕様

新しいサービスページやLPを作るときは、次にそろえる。

- FVのボタン：左に「資料をダウンロード」（白地に青緑の文字）、右に「無料相談はこちら」（オレンジのグラデーション）
- ヘッダーのボタン：資料請求は白地に青緑の文字と枠、お問合せはオレンジのグラデーション（全ページと `scripts/build-columns.mjs` に同じCSSを持つため、変えるときは両方を直す）
- ページ下部のCTA：資料請求タブとお問い合わせタブの2つ。どちらも左にコンテンツ（資料の表紙と要点／ご相談内容の例と流れ）、右にフォームの2カラム。スマホでは、お問い合わせはフォームを先に表示
- 例外：EU（欧州）規制ページは資料請求タブなし、お問い合わせのみ

## Web/LP：保留・未対応の事項

### 決定：EU規制ページを「海外法規制対応」ページへ統合（2026-11-10提案、2026-12-28決定）

海外法規制LP https://eitoss.com/cayzen/overseasregulation/ を先に公開したため保留中。Notionにも下書きあり（ https://app.notion.com/p/414747bb38a381558da7ddb43dce65a4 ）。

- 対象ページ：https://eitoss.com/cayzen/euregulation/ （PR #117 で活用シーンの導線を外したため、サイト内からは未リンク。サイトマップのみ）
- 元資料：「Cayzen EHS Research」海外法規制対応支援 サービス資料（ https://eitoss.com/document/overseas-regulation/ ）

EU規制ページと資料の比較

| 項目 | EU規制ページ | 海外法規制の資料・LP |
|---|---|---|
| 課題 | 量・専門性・体制 | 把握・読み解き・変化（ほぼ同じ内容） |
| サービス | 適用規制の洗い出し／改正の定期調査・配信／個別の問い合わせ対応 | 左の3つにほぼ対応＋必要書類の作成支援 |
| 対象地域 | EUのみ | EU＋米国・英国・中国・韓国・台湾・ASEAN |
| 位置づけ | 調査の代行 | 方針から書類まで一貫した支援（伴走型） |
| 方針の決め方 | なし | 7つの論点で対応方針書にまとめる |
| 進め方 | 3ステップ | 導入3か月で土台づくり、月1〜2回の打合せ |
| 支援の範囲 | なし | 含むもの・含まないもの |
| EU規制ページにしかない内容 | 規制の年表（2025〜2030年）、規制ごとの確認ポイントの表、審議中の論点、PPWR資料への導線 | |

提案：2ページに分けると内容の半分以上が重なるため、EU規制ページは海外法規制LPに統合する。EUの年表と規制の表は海外法規制LPの「EU（欧州）の主な規制」として移し、旧URL /cayzen/euregulation/ は海外法規制LPへ転送する。別案は、EU規制ページを残して役割を分けること。

決めること

- [x] EU規制ページを海外法規制LPに統合するか、残して役割を分けるか → 統合（2026-12-28 ユーザー決定）

### 未対応

- [ ] 海外法規制の資料請求フォーム（615bad3a-9072-45e5-8e0c-b0db729fece6）の送信テスト：送信後に資料（PDF）が届くか確認する
- [ ] 海外法規制LPの資料DLページ /document/overseas-regulation/ から、LPへのリンクを張るか

## 進捗ログ

新しいものを上に追記する。

- 2027-01-01 海外法規制ポータルのフッターの郵便番号を471-0034に修正。PR #180 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/180 ）。ポータル（Vercelの ehs-overseas-portal）はマージだけでは自動で公開されなかったため、Vercelで本番のデプロイを手動で実行した。プライバシーポリシーの追記は下書きの PR #181（ https://github.com/eitoss-yt/lp-ehs/pull/181 ）で社内の確認待ち（Web/LP）
- 2026-12-29 サイト全ページの会社の郵便番号を471-0031から正しい471-0034に修正。PR #177 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/177 ）。残り：海外法規制ポータルのフッター（overseas-portal/components/Footer.tsx）が471-0031のまま（Web/LP）
- 2026-12-29 資料PDF 8件（ https://eitoss.com/dl/ で始まるもの）の実体を、HubSpotからサイトの assets/dl/ に移設。PR #176 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/176 ）。URLは同じ。HubSpotのお礼メール2通（PPWR適合宣言書 作成ガイド、Cayzen）のリンク先もサイトのURLに変更し、Cayzenの件名は「Cayzen ナレッジマネジメント」に変更（Web/LP）
- 2026-12-29 海外法規制ポータルのサイトマップで、日付として読めない値が1件でもあると全体がエラーになる問題を修正。PR #175 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/175 ）（Web/LP）
- 2026-12-29 海外法規制ポータルにサイトマップ（ https://ehs-overseas-portal.vercel.app/sitemap.xml 、29ページ）と robots.txt を追加。PR #174 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/174 ）。残り：Search Console に URLプレフィックスで登録してサイトマップを送信（Web/LP）
- 2026-12-29 海外法規制ポータルを公開。PR #143 をmainにマージし（ https://github.com/eitoss-yt/lp-ehs/pull/143 ）、Vercelの環境変数 SITE_PUBLIC=1 で検索エンジンに出る設定にして本番に反映（ https://ehs-overseas-portal.vercel.app ）。残り：仮の値（ウェビナー日時・申込URL、資料DL URL、メルマガフォーム）の差し替え、一次情報での事実確認、sitemap・robots.txt の追加、独自ドメインの検討、microCMSへの投入（Web/LP）
- 2026-12-29 海外法規制ポータルの韓国の内容を最新版（KR_法令解説 v0.8、基準日2026-12-29）に合わせて更新。国のページと解説記事「韓国の安全衛生法令の基本」の基準日、重大災害処罰法、産業安全保健法の改正（4本、2027年の施行予定）などを修正し、PR #143 に追加、Vercelに反映（ https://github.com/eitoss-yt/lp-ehs/pull/143 ）。サンプル版PDFは新しい版がないため据え置き（Web/LP）
- 2026-12-29 労働安全リスクアセスメントのサービス説明資料を、9ページ版から新しい17ページ版に差し替え（URLは同じ /assets/dl/JP_RiskAssessment_service_eitoss.pdf）。表紙のサムネイルとページ数の記載も更新。サービスページのFVから「労働安全リスクアセスメント」「リスクアセスメントの代行と、対策のフォロー」の2行を削除。PR #173 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/173 ）。FVの説明文に「リスクアセスメント」の言葉を追加（PR #178 をマージし本番反映 https://github.com/eitoss-yt/lp-ehs/pull/178 ）。残り：資料の最終ページに連絡先がないため追加するかを決める（Web/LP）
- 2026-12-28 新サービス「Cayzen EHS Research｜労働安全リスクアセスメント」のページ /cayzen/riskassessment/ と、資料DL /document/risk-assessment/（サービス説明・管理システム概要・サンプル報告書の3点）を作成。全ページのメニューとフッター、TOPのサービス一覧、お礼ページ、サイトマップに追加。HubSpot：フォーム「資料DL_労働安全リスクアセスメント」（93bea052-dc6b-4ab2-84e2-1580d1c5008e）、お礼メール「お礼メール_資料送付_労働安全リスクアセスメント」、シンプルワークフロー「資料送付_労働安全リスクアセスメント」（オン）。PR #172 をマージし本番反映（ https://github.com/eitoss-yt/lp-ehs/pull/172 ）。本番の表示とPDF3点のリンク、テスト送信（お礼ページ・お礼メール・社内通知）を確認済み。Search Console：サービスページは登録済み、資料DLページは登録をリクエスト済み。残り：資料の文言の確認（Web/LP）
- 2026-12-28 リスクアセスメント対象物のコラム5本（ピラー1本＋周辺4本）を公開（PR #171 をマージ。https://github.com/eitoss-yt/lp-ehs/pull/171 ）。本番の表示とサイトマップを確認し、Search Consoleで5本のインデックス登録をリクエスト済み。ピラーは /column/ra-target-substances-2027/、周辺は sds-label-cutoff-value・chemical-substances-manager・chemical-risk-assessment-steps・sds-update-obligation。CTAは /document/ra-substances-2027/ に統一。残り：インデックス登録の反映を確認（Web/LP）
- 2026-12-28 PR #168・#170 をマージし本番反映。海外法規制LPに「EU」セクション（#eu）を表示、/cayzen/euregulation と /cayzen/euregulation/ が #eu へ転送されることを本番で確認（#170 は末尾スラッシュありの転送漏れの修正）。残り：Search Consoleで旧URLの扱いを確認（Web/LP）
- 2026-12-28 PR #169 をマージし、「リスクアセスメント対象物の追加 対応ガイド」（資料DL /document/ra-substances-2027/、本編18ページと別冊「過去の追加分リスト」40ページ）を公開。物質名・CAS番号・裾切値は、厚生労働省の一覧（2026年6月5日更新）と照合。HubSpot：フォーム「資料DL_リスクアセスメント対象物追加ガイド」（0c3b50f5-1d5d-4563-9086-9593e4529d98）、お礼メール「お礼メール_資料送付_リスクアセスメント対象物追加ガイド」、シンプルワークフロー「資料送付_リスクアセスメント対象物追加ガイド」（オン）。テスト送信でお礼ページ・お礼メール・社内通知を確認済み。Search Consoleでインデックス登録をリクエスト済み。残り：コラム・メール配信・広告（Web/LP・HubSpot clone）
- 2026-12-28 EU規制ページを海外法規制LPに統合（PR作成）。EUの年表と「主な規制と確認のポイント」の表を /cayzen/overseasregulation/ の「EU」セクション（#eu）に移し、/cayzen/euregulation/ は #eu へ恒久リダイレクト（vercel.json）。旧ページのファイルとsitemapの行を削除。残り：マージ後に本番で転送と表示を確認、Search Consoleで旧URLの扱いを確認（Web/LP）
- 2026-12-21 PR #165 をマージし、EU再生プラスチック規則の適合宣言書の記入例（資料DL /document/eu-recycled-plastic-declaration-example/、コラム /column/eu-recycled-plastic-food-contact-declaration/）を公開。表紙は食品容器の写真（Figma生成）入りに変更。本番でページ・PDF・カード・sitemapを確認、Notion「DL資料」に追加。残り：テスト送信、Search Consoleのインデックス登録（Web/LP・HubSpot clone）
- 2026-12-22 BPA規制のMeta広告を下書きで入稿（Cayzen AI／キャンペーン Cayzen-AI_001）。PPWRの「Cayzen-PPWR-DoC_006_LP_Lead」を複製し、1枚バナー（Cayzen-BPA-DoC_001_LP_Lead_Single：パターンA・C）とカルーセル（Cayzen-BPA-DoC_002_LP_Lead_Carousel：6枚）の広告セットに分けてABテスト。リンク先は /document/eu-bpa-declaration-example/、UTMは utm_source=meta&utm_medium=paid_social&utm_campaign=202701_bpa_doc（utm_content は single_a／single_c／carousel）。日予算は各1万円、掲載期間は2027年1月20日〜2月19日（終了日は仮）。残り：予算と終了日の確定、公開（Adplanners）
- 2026-12-19 PR #166 をマージ（BPA規制の記入例の表紙差し替え：配布PDFの1ページ目、資料DLページのサムネイル、コラムのアイキャッチと記事内バナー）。Meta広告用のBPAバナー3パターンの「資料をダウンロード」ボタンをオレンジのグラデーションに変更（Web/LP・Adplanners）
- 2026-12-18 BPA規制の記入例WPの表紙を、写真入りの新デザイン（グラデーションと円の図形、食品接触材の写真。再生プラスチック規則の表紙と同じ配色）に差し替え。配布PDF（1ページ目のみ）、資料DLページのサムネイル、コラムのアイキャッチと記事内バナーを更新（PR #166、未マージ）。Meta広告用のBPAバナー3パターン（参考の解説資料DL広告のテイスト）にも新しい表紙を反映。残り：PR #166 のマージ、広告の主役パターンの決定とサイズ展開・広告文、2027年1月20日の配信開始（Web/LP・Adplanners）
- 2026-12-17 HubSpot：フォーム「資料DL_EU再生プラスチック規則適合宣言書記入例」（0258559b-406f-40fa-90fb-44c5ff16fb77、BPA記入例を複製、送信後はお礼ページへ）、お礼メール「お礼メール_資料送付_EU再生プラスチック規則適合宣言書記入例」（公開済み、ボタンは /assets/dl/EU_RecycledPlastic_DoC_example_eitoss.pdf）、シンプルワークフロー「資料送付_EU再生プラスチック規則適合宣言書記入例」（オン）を作成。PR #165 にフォームIDを設定し、プレビューのビルド成功。残り：内容確認とマージ、テスト送信（HubSpot clone・Web/LP）
- 2026-12-17 EU再生プラスチック規則（規則 (EU) 2026/2376）の適合宣言書の記入例WP（A4・8ページ、2026年12月版）、資料DLページ（/document/eu-recycled-plastic-declaration-example/）、お役立ち資料のカード、お礼ページの即時DL、コラム（eu-recycled-plastic-food-contact-declaration、図解2点・アイキャッチ）、記事内バナーを作成（PR #165、未マージ）。BPA記入例と同じ形式。残り：HubSpotのフォーム・お礼メール・シンプルワークフロー作成（指示書 marketing/hubspot-form-eu-recycled-plastic-declaration-example.md）、フォームIDの設定、マージ、テスト送信、Search Consoleのインデックス登録、Notion「DL資料」への追加（Web/LP・HubSpot）
- 2026-12-15 適合宣言書の記入例WP3本（BPA規制・EU電池規則・EU機械規則、各A4・8ページ）を公開（PR #164 をマージ、本番反映済み）。お役立ち資料に資料DLページ3つ（/document/eu-bpa-declaration-example/、eu-battery-declaration-example/、eu-machinery-declaration-update/）、一覧カード、sitemap、お礼ページの即時DL、配布PDF（/assets/dl/）を追加。コラム3本（eu-bpa-food-contact-declaration、eu-battery-declaration-of-conformity、eu-machinery-declaration-of-conformity）を data/column-local.json に追加し、図解2点ずつ（PC・スマホ）、アイキャッチ、記事内バナーを作成（写真はFigmaから取り込めず未掲載）。HubSpotのフォーム3つ・お礼メール3通・シンプルワークフローは作成・公開済みで、フォームIDはページに設定済み。残り：テスト送信（ユーザーが実施）、Search Consoleのインデックス登録、Notion「DL資料」への追加（Web/LP・HubSpot）
- 2026-12-11 microCMSのお知らせ3件のリンク切れをAPIで修正し、再ビルドで本番反映。2024/02/15 愛知県の第4期発表ページ（404）→名古屋市「J-Startup CENTRAL」ページ、2024/04/10 ものづくりワールドの旧LP（404）の見出しとリンクを削除、2023/10/13 SAP.iO（接続不可）→SAPジャパンの2022年度上期コホート発表、www.sap.com/japan をhttpsに。残り：2023/10/13 の紹介動画（YouTube EzZDZknYlRs）が非公開か削除で再生できない。公開に戻すか、リンクを外すかの判断（Web/LP）
- 2026-12-11 PR #163 をマージし本番反映（サイト点検ステップ2・3）。全ページにOGP画像（共通画像 /assets/og-default.jpg を新規作成、資料ページは表紙、記事はアイキャッチ）とTwitterカード、トップに会社情報（Organization・WebSite）の構造化データ、コラム・お知らせにArticle/NewsArticleとパンくず、セミナーにパンくずの構造化データを追加。記事の説明文を本文先頭120字に、トップの説明文を短縮。sitemapに記事ごとの更新日。無料公開が終わった官報（90日超）のリンクをビルド時に「官報 ○年○月○日号」の表記に置き換え。コラムのリンク切れ2件（EC PPWR FAQ、VerpackDG）を修正。プライバシーポリシーに「アクセス解析・広告配信のための外部サービスの利用について」（GA4・Google広告、Metaピクセル、HubSpot）を追加。残り：コラムの監修者表記（氏名・肩書き待ち）、EU規制ページの統合判断（Web/LP）
- 2026-12-11 PR #153 をマージし本番反映（サイト点検ステップ1）。/contact と /contact/ をトップの #contact（HubSpotフォーム）へ、/seminar/20250213/ を /seminar/20250213_cp/ へリダイレクト。microCMSの本文・お知らせのボタンにある旧URL（/service/cayzen-ai/ehs-reseach など）をビルド時に新しいURLへ付け替え（Web/LP）
- 2026-12-09 PR #162 をマージし本番反映。EU電池規則チェックリストをレビュー後の版に差し替え（LMT電池の取り外し・交換は独立した専門業者による、と修正。委任規則2026/1770の例外の確認項目、STEP2にSLI電池、期限カレンダーの日付、問い合わせ欄のQRコードとURL、表紙の見出しと枠）。サムネイル・CTAバナー・資料DLページの説明も更新。PDFのURLは同じため、HubSpotは変更なし（Web/LP）
- 2026-12-09 PR #161 をマージし本番反映。お役立ち資料に「EU電池規則 対応チェックリスト」（8ページ、2026年12月版）を追加（/document/eu-battery-checklist/、PDFは /assets/dl/EU_Battery_checklist_eitoss.pdf）。電池規則の記事のCTAを、14ページの要点まとめからチェックリストに差し替え（バナー画像 column_bnr_battery_checklist.jpg、本文中の資料リンクもビルド時に差し替え。元に戻すときは build-columns.mjs の EU_DOC_BANNERS の電池規則の行を戻す）。要点まとめのページはそのまま残す。HubSpot：フォーム「資料DL_EU電池規則チェックリスト」（f4de2ba4-1f03-477f-ba22-a2ddad0ec0e6、資料DL_EU電池規則を複製、送信後はサンクスページへ）、お礼メール「お礼メール_資料送付_EU電池規則チェックリスト」（公開済み）、シンプルワークフロー「資料送付_EU電池規則チェックリスト」（オン）。ねらいは、表示が多いのにDLが0件だった電池規則の記事で、チェックリストのほうがCVするかの検証。残り：テスト送信でお礼メールが届くかの確認、Search Consoleのインデックス登録、数週間後にCTAクリック率とDL数を要点まとめ期と比較（Web/LP）
- 2026-12-08 PR #160 をマージし本番反映（本番で安衛法改正の記事の新しい図と本文、WEEEの表の横スクロールを確認）。コラム本文の気になる点を修正：2026年の安衛法改正の施行日一覧・改正ポイントを厚労省資料に合わせて書き直し図も作り直し、EPRにCOM(2025)983を追記、「認定代理人」に統一、WEEE・電池規則の時点表記、混在作業の注文者の条文（第31条等）、ISO14001:2026のネイチャーポジティブと移行フェーズ、ISO気候変動追補とIAF/ISO共同コミュニケの区別、ダッシュ記号の削除。microCMSの4本は本文をAPIで修正済み。記事の表をスマホで横スクロールに。残り：なし
- 2026-12-08 PR #159 をマージ。作成時の記録。コラム24本（リポジトリ内19本＋microCMS公開済み6本、ppwr-overview以外の全記事）に図解2点（PC・スマホ版）と写真1点ずつを展開。本文は書き換えず、data/column-figures/<記事ID>.json の位置定義でビルド時に差し込む（位置が見つからないと警告して飛ばす）。Figmaの画像生成クレジットを約24回分使用。本文の気になる点（WEEEの時点表記の不一致、EPRとWEEEで引用する提案番号の違い、混在作業の記事の「第29条の2等」、ISO14001の「ネイチャーポジティブ」の説明など）は未修正。残り：確認後のマージ（Web/LP）
- 2026-12-08 PR #158 をマージ。海外法規制ポータルの記事にならい、コラム本文に画像を入れる試作をPPWRの全体像の記事（/column/ppwr-overview/）で実施。見出しの区切りに図解3点（指令と規則の違い・4つの階層・主なスケジュール）と写真2点（Figmaの画像生成、キャプションに「写真はイメージ」）を追加。図は画面幅600px以下でスマホ用の縦長の画像に切り替える。テンプレートに figure・figcaption のスタイルを追加。制作データと運用ルールは marketing/column-figures/。残り：確認後のマージと、ほかの記事への展開の判断（Web/LP）
- 2026-12-08 PR #157 をマージし本番反映。ファビコンをコーポレートロゴのシンボル（上下2つのリング）に差し替え（favicon.svg・favicon.ico・icon-192.png・apple-touch-icon.png、ファイル名は変更なし）。Google検索結果への反映待ち（Web/LP）
- 2026-12-08 PR #156 をマージし本番反映。サイト全体の本文見出し（h1〜h3）と資料DLページのフォーム見出しを言葉の切れ目で改行（word-break:auto-phrase）。CBAMの記事タイトルを「CBAMとは？2026年の本格適用と鉄鋼・アルミ製品の対応」に短縮（Web/LP）
- 2026-12-05 PR #155 をマージし本番反映。デザインのルールに合わせ、サイト全体の見出し（コラム・セミナー・ニュース本文のh2下線・h3左線、セミナー一覧・資料DL・ポリシーの見出しの左線）、出典の左線、ニュース一覧の行ごとの下線を外し、背景色と文字色で区切る形に変更。ヘッダー・フッターの境界線は対象外（Web/LP）
- 2026-12-05 PR #154 をマージし本番反映。EU規制の「対応 要点まとめ」6資料の資料DLページ（/document/eudr/ ほか）、お役立ち資料のカード、お礼ページのダウンロード欄、コラム5本（公開日は2026-12-05）と記事内バナー6種を公開。既存の電池規則コラムの修正も反映。HubSpot：フォーム6つ（資料DL_EUDR ほか）とお礼メール6通を作成・公開し、自動送信（シンプルワークフロー）はEUDR・EU電池規則・EU機械規則・CSRDをオン。残り：CBAM・WEEE指令の自動送信、CSRDのフォーム公開の確認、テスト送信（Web/LP・HubSpot clone）
- 2026-12-05 PR #150 をマージし本番反映。お役立ち資料に「韓国 EHS 法令の解説」サンプル版（/document/korea-ehs-sample/、PDF 10ページ）を公開。HubSpot フォーム「資料DL_韓国EHS法令サンプル」（029cead7-038d-4bfe-bda8-5527923a160e）、お礼メール公開済み。PDF は PR #151・#152 で先行公開（フォント修正済み）。海外法規制ポータルの韓国ページ・解説記事・お役立ち資料からこのページへ誘導（Web/LP）
- 2026-12-04 PR #154 を作成（未マージ）。EU規制の「対応 要点まとめ」6資料（EUDR・EU電池規則・EU機械規則・CSRD・CBAM・WEEE指令）の資料DLページ6つ（/document/eudr/ ほか）、お役立ち資料のカード、お礼ページのダウンロード欄、コラム5本（EUDR・EU機械規則・CSRD・CBAM・WEEE指令）とアイキャッチ、記事内バナー6種（タイトルの規制名で自動選択）を追加。既存のコラム「EU電池規則とは？」はCTAを電池規則の資料に変え、カーボンフットプリントの適用時期（産業用・LMT電池は委任法の発効から18か月後）などを修正。EUDRの資料は表紙写真を差し替え（対象外になったゴムのOリングを写さない）。残り：HubSpotで6資料のフォーム・お礼メール・自動送信を作成（指示書 marketing/hubspot-form-eu-regulation-guides.md）、フォームIDの設定、マージ（Web/LP・HubSpot clone）
- 2026-12-03 PR #150 を作成。お役立ち資料に「韓国 EHS 法令の解説」サンプル版の資料DLページ（/document/korea-ehs-sample/）を追加し、海外法規制ポータルの韓国のページ（/countries/kr）からの導線先にする。残り：HubSpotのフォーム・お礼メール作成とフォームIDの設定、サンプル版PDFの追加とサムネイルの差し替え、マージ後にポータルの sampleUrl を設定（Web/LP）
- 2026-12-02 PR #149 をマージし本番反映。Google検索結果でファビコンが出ていなかった（data URIのSVGのみでGoogleが取得できず、/favicon.ico も404）ため、/favicon.ico・/favicon.svg・/icon-192.png・/apple-touch-icon.png を追加し、全ページとコラムのビルドテンプレートの指定をファイル参照に変更。Search Consoleでトップの再クロールをリクエストし、検索結果への反映（数日〜数週間）を後日確認する（Web/LP）
- 2026-11-30 Meta（ビジネスマネージャ）で eitoss.com のドメイン認証が完了。PR #116 でトップページに追加した facebook-domain-verification の metaタグによるもの。認証が続くよう、このタグは削除しない（Web/LP・Adplanners）
- 2026-11-30 PR #146 をマージし本番反映。SEOキーワード「ppwr 罰則」向けのコラム「PPWRの罰則とは？罰金は国ごとに決定、販売禁止・回収のリスクと日本企業の備え」を公開（https://eitoss.com/column/ppwr-penalties/）。68条（罰金額は加盟国が2027年2月12日までに決定）、市場監視による是正命令・販売禁止・回収、形式的不適合（62条）、生産者登録（44条）を解説。ドイツの罰金額は旧包装法の公式情報を参考として記載。残り：Search Consoleでインデックス登録をリクエスト。Notion「マーケ実行」にタスクあり（Web/LP）
- 2026-11-26 PR #147 をマージ。PPWR適合宣言書 作成ガイドのMeta広告について、クリエイティブの元データ（採用6案：cr2・cr2p・cr3・cr3p・cr4p・cr6flat_black と検討用パターン）、書き出したJPG、文字を編集できるSVGへの書き出しツール（marketing/ppwr-declaration-of-conformity/meta-ads/svg-export/）を追加。作成ガイドの表紙を「PPWR／適合宣言書／作成ガイド」の3行タイトルに変更（資料PDFはPR #138で反映済み）。Coworkからpushできなかったため、gitバンドル経由で取り込んだ。Meta広告マネージャに入稿した画像は別途調整した版（ファイル名の末尾が _v4）で、リポジトリのJPGとは細部が異なる（Adplanners）
- 2026-11-26 PR #144 をマージし本番反映。SEOキーワード「ppwr 規制物質」向けのコラム「PPWRの規制物質とは？重金属100mg/kg・PFAS制限と懸念物質への備え」を公開（https://eitoss.com/column/ppwr-restricted-substances/）。PPWR 5条の重金属4物質の合計100mg/kg、食品接触包装のPFAS基準値、懸念物質の最小化と12条のデジタルマーキングを解説し、数値・期限はEUR-Lexの本文で確認済み。残り：Search Consoleでインデックス登録をリクエスト。Notion「マーケ実行」にタスクあり（Web/LP）
- 2026-11-26 PR #145 をマージし本番反映。資料DL・お問い合わせのお礼ページ（/document/thanks/、/form/thanks/）のSpirカレンダー埋め込みが灰色の枠のまま表示されていなかったため、埋め込みを外して「日程を選ぶ（別タブで開きます）」ボタンに置き換え。原因はSpirの共有リンクが他サイトへの埋め込みを禁止していること（正式な埋め込みは有料チームプランのみ）。今後、HubSpotのミーティング機能で嶋田さんの日程調整リンクを作成し、埋め込みに切り替える予定（嶋田さん本人のカレンダー接続待ち）（Web/LP）
- 2026-11-19 海外法規制ポータルの構成見直しの方針を決定：「地域軸」と「規制軸」を分けて混ぜない。地域軸は主要エリア（概要・サンプル資料DL・新着/主要法令の情報）と通常エリア（概要・サンプル資料DL）に分け、規制軸は規制の分類を定義して各分類に概要・サンプル資料DLを置く。未決：主要/通常エリアの切り分け、規制分類の定義、サンプル資料の用意、個別規制ページの置き場所。詳細はNotionのタスク（マーケ実行「海外法規制ポータル（microCMS）の構築と初期コンテンツ作成」）（Web/LP）
- 2026-11-17 Notionの検索・読み取り・作成・更新・移動を確認なしで実行できる許可ルール（.claude/settings.json）を main・既定のブランチ・claude/overseas-portal に追加（Web/LP）
- 2026-11-17 トップページ（/）会社概要の「認定・パートナー」に「BSI アソシエイト・コンサルタント・プログラム」を追記し本番反映（PRを作らずmainに直接反映）。BSIバッジ画像はサービスLP5ページに掲載済みのため差し替えなし。本番で表示を確認（Web/LP）
- 2026-11-17 PR #142 をマージし本番反映。サービスLP（/cayzen/ehsresearch/、chemicalmanagement/、overseasregulation/、knowledgemanagement/、iso/）の資料フォームから申し込んだときも、お礼ページにその資料のダウンロード欄を表示。本番で5ページとも表示を確認（Web/LP）
- 2026-11-17 PR #141 をマージし本番反映。お礼ページのダウンロード欄の対象に /document/ppwr-declaration-of-conformity/ を追加（作成ガイドのPDFとWordテンプレートの2ボタン）。本番で表示と2ファイルが開けることを確認（Web/LP）
- 2026-11-17 PR #140 をマージし本番反映。資料DLのお礼ページ /document/thanks/ に、申し込んだ資料をその場で開けるダウンロード欄を追加（お礼メールのHubSpot配信ドメインが大企業の社内ネットワークで止められる対策）。PDFは vercel.json の rewrites で eitoss.com/dl/ 配下から配信し、本番 /document/ppwr/ のテスト送信で表示とPDFを確認（Web/LP）
- 2026-11-12 PR #138 をマージし本番反映。PPWR適合宣言書 作成ガイドの表紙更新版PDFと、表紙を使う画像3点（資料DLページの画像、コラムのアイキャッチ、記事内の資料DLバナー）を公開。残り：HubSpotのファイルマネージャー（DLフォルダ）の同じPDFの差し替え（Web/LP・HubSpot）
- 2026-11-12 PPWR適合宣言書 作成ガイドの表紙を更新（タイトルに「PPWR」を大きく入れた版）。配布用PDF（assets/dl/PPWR_DoC_guide_eitoss.pdf）を差し替え、表紙を使っている画像3点（資料DLページの画像 assets/doc-ppwr-declaration-of-conformity.jpg、コラムのアイキャッチ assets/column/202611-ppwr-declaration-of-conformity.jpg、記事内の資料DLバナー assets/column_bnr_ppwr_doc.jpg）を作り直した（PR作成）。本文は変更なし。残り：HubSpotのファイルマネージャー（DLフォルダ）の同じPDFの差し替え（お礼メールはそちらにリンク）、marketing/ 内のWord版と figures/cover.html は旧表紙のまま（Web/LP・HubSpot）
- 2026-11-12 PPWR適合宣言書のコラム記事・資料DLのタスクを完了（Notion「マーケ実行」のタスクも完了に更新）（Web/LP）
- 2026-11-12 ニュース2件のリンク切れを解消。microCMSの「link」を空にし、「関連リンクはこちら」のボタンを削除（/news/62t5rrk_/ 中部経済新聞の掲載記事、/news/tsu2lkd_/ 生成AIセミナーの告知。リンク先の /news/20220512 と /seminar/20241024 は存在しなかった）。PPWR適合宣言書の資料DLページはSearch Consoleでインデックス登録済みを確認（Web/LP）
- 2026-11-12 PR #137 をマージし本番反映。旧サイトからの移行で二重登録されていたニュース7件をサイトに掲載しないようにした（本番で転送と一覧からの除外を確認、ニュースは75件）。旧URL（日付形式のID）の記事を残し、重複のURLは旧URLへ転送。microCMSの重複記事は管理画面から非公開にする必要あり（APIでは非公開にできないため）（Web/LP）
- 2026-11-11 PPWR適合宣言書の制作データを marketing/ppwr-declaration-of-conformity/ に保存（解説書のWord版、記事・資料DLページの原稿、アイキャッチ・記事内バナー・解説書の表紙と図のHTML、画像を作り直すスクリプト）（Web/LP）
- 2026-11-11 PR #135 をマージし本番反映。PPWR適合宣言書コラムのアイキャッチを、資料が主役のデザインに作り直した（コラム用の写真背景は使わず、作成ガイドの表紙・Wordテンプレート・中のページを大きく配置し、タイトルを3段で表示）（Web/LP）
- 2026-11-11 microCMSに残っていたPPWR適合宣言書コラムの下書き（ID 202611-ppwr-declaration-of-conformity）を削除。記事はリポジトリ内データ（data/column-local.json）で管理しており、公開中の記事には影響なし（Web/LP）
- 2026-11-11 PR #134 をマージし本番反映。サービス一覧に「Cayzen EHS Research｜海外法規制」を追加（全ページのヘッダーのサービスメニュー・フッター、コラム生成スクリプト、TOPのCayzenシリーズのカードとサムネイル。TOPのカードは5枚を3枚＋2枚の中央揃えに変更）（Web/LP）
- 2026-11-11 PR #132 をマージし本番反映。コラム https://eitoss.com/column/202611-ppwr-declaration-of-conformity/ と資料DLページ https://eitoss.com/document/ppwr-declaration-of-conformity/ を公開（HubSpotフォーム c4c81f83-8b66-48b3-a31b-b749afecf7eb、お礼メール「お礼メール_資料送付_PPWR適合宣言書作成ガイド」）。このフォームは送信後にその場でお礼メッセージを表示する設定で、ページ上にPDF・Wordのダウンロードボタンも出る（他の資料フォームのようにサンクスページへは移動しない。ユーザー判断）。残り：Search Consoleでインデックス登録をリクエスト。microCMSにある同じIDの下書きは公開しないこと（Web/LP）
- 2026-11-11 PR #131 をマージし本番反映。海外法規制対応支援のLP https://eitoss.com/cayzen/overseasregulation/ を公開（EU規制LPのデザインを踏襲。FVは日本中心の世界地図と貿易ルートのSVGイラスト。資料請求フォーム 615bad3a-9072-45e5-8e0c-b0db729fece6、お問い合わせはEU規制LPと共通）。サイト内からの導線は未設定（サイトマップのみ）、フォームの送信テストは未実施。EU規制ページを海外法規制ページへ拡張する案は保留（Notionに下書き保存）（Web/LP）
- 2026-11-11 PR #133 をマージし本番反映。資料一覧に新しい資料を掲載するスキル `add-document` が使えるようになった。資料をHubSpotのファイルマネージャーにアップロードし、URLを共有して実行する（Web/LP）
- 2026-11-11 資料一覧に新しい資料を掲載するためのスキル `add-document`（.claude/skills/add-document/）を追加（PR作成）。HubSpotにアップロードした資料のURLを受け取り、資料DLページ・一覧カード・サムネイル・sitemapを作成し、HubSpotフォームとお礼メールを作るClaude in Chrome用の指示書を出力する。フォームIDを受け取ったら設定して公開する。`.claude/` を公開対象から外した（Web/LP）
- 2026-11-11 PPWR適合宣言書のコラム記事と資料DLを公開準備（PR作成、未マージ）。コラム /column/202611-ppwr-declaration-of-conformity/ をリポジトリ内データ（data/column-local.json）で追加し、アイキャッチは assets/column/ に配置。資料DLページ /document/ppwr-declaration-of-conformity/（作成ガイドPDF 18ページ＋Wordテンプレート、assets/dl/）を新設し、お役立ち資料の一覧とsitemapに追加。タイトルに「適合宣言書」を含むPPWR記事のCTAバナーを新資料（assets/column_bnr_ppwr_doc.jpg）に切り替え（既存のDoC・技術文書コラムも対象）。DoC・技術文書コラム、要点まとめDLページと相互リンク。残り：HubSpotフォームの新設とLPのフォームID差し替え（現在は仮置き。手順は marketing/hubspot-form-ppwr-declaration-of-conformity.md）、お礼メールの作成、マージ後にSearch Consoleでインデックス登録をリクエスト。microCMSに同じIDの下書きがあり、公開するとアイキャッチが仮画像の版で上書きされるため、下書きは公開しないこと（Web/LP・HubSpot）
- 2026-11-10 PR #130 をマージし本番反映。全ページのヘッダーボタンをFVのCTAに揃え、資料請求を白地に青緑の文字と枠、お問合せをオレンジのグラデーションに変更（コラム生成スクリプトも同様）（Web/LP）
- 2026-11-10 PR #129 をマージし本番反映。サービスページFVのCTAボタンを「資料をダウンロード」（白）と「無料相談はこちら」（オレンジ）に統一。EU（欧州）規制ページは資料請求なしのため変更なし。（Web/LP）
- 2026-11-10 PR #122 をマージし本番反映。サービスページ5ページのCTAを、コンテンツとフォームを並べる2カラムに統一。資料請求はEHS Research・ISO・Knowledge Managementにも資料表紙と概要を配置、お問い合わせは全ページでご相談内容の例と流れを左に配置（スマホはフォームを先に表示）。EU（欧州）規制ページは問い合わせのみのまま（Web/LP）
- 2026-11-10 PR #128 をマージし本番反映。採用ページの募集職種からエンジニア職4件を外し（インターン、ビジネス職、UIUXデザイナーの計11件を掲載）、一覧を1列表示に戻した（Web/LP）
- 2026-11-10 PR #126 をマージし本番反映。採用ページの募集職種をHERP掲載の全15件に揃え（全件個別URLへリンク）、ビジネス寄りの9件を開発職より上に並べた。一覧はPCで2列にし、枠の高さを約3分の2に詰めて1画面に収まるようにした（Web/LP）
- 2026-11-10 PR #127 をマージし本番反映。資料ダウンロードに「Cayzen EHS Research」海外法規制対応支援 サービス資料を追加（/document/overseas-regulation/、一覧カード、sitemap。HubSpotフォーム 615bad3a-9072-45e5-8e0c-b0db729fece6）（Web/LP）
- 2026-11-10 PR #124 をマージし本番反映。資料ダウンロードに「Cayzen EHS Research」PPWR対応支援 サービス資料を追加（/document/ppwr-support/、一覧カード、sitemap）。HubSpotフォームはPPWR対応支援用を新設。お礼メール「お礼メール_資料送付_PPWR対応支援」は下書き作成済みで、ダウンロードボタンのPDF差し替えが残り（Web/LP・HubSpot）

- 2026-11-10 PR #125 をマージし本番反映。採用ページの募集職種をインターン、ビジネス職、開発職の順に並べ替え、ビジネスインターンとビジネス職3件（カスタマーサクセス、ビジネスマーケティング、事業開発・法人営業）を追加。ビジネス職3件は個別URL未確認のためHERP一覧へリンク中で、URL判明後に差し替える（Web/LP）
- 2026-11-10 化学物質管理サービス資料の改訂（ロゴを「Cayzen EHS Research｜化学物質管理」に変更、全13ページ）にあわせ、PR #123 をマージし本番反映。資料サムネを新しい表紙に差し替え、LPと資料DLページのページ数・資料の内容紹介を更新。HubSpotで送付するPDFも新しい版に差し替え済み（Web/LP）
- 2026-11-10 資料DL・問い合わせのサンクスページにSpirの日程調整を埋め込み（PR #122 で本番反映）。予約URLはISO面談用のSpir URL（2026-11-12 に正式URLとして確定）（Web/LP）

- 2026-11-10 PR #121 をマージし本番反映。ISO Support と Knowledge Management のページ下部にあった会社概要セクションを削除し、ヘッダーの「会社概要」リンクをTOPの会社概要へ変更（Web/LP）

- 2026-11-03 PR #119 をマージし本番反映。TOPの資料ダウンロード・セミナーのカードをアイコン＋ブルー系グラデーションに、ニュース一覧ボタンをブルー系グラデーションに変更（Web/LP）

- 2026-11-03 PR #118 をマージし本番反映。TOPのCayzenシリーズを、実写・実画面のサムネイル＋ロゴをタイトルにしたコンパクトなカード4枚の横並び（ワンビュー）に変更（Web/LP）

- 2026-11-03 PR #117 をマージし本番反映。サービスを4つの並び（EHS Research／EHS Research｜化学物質管理／Knowledge Management／ISO Support）に整理し、活用シーンの導線を削除。ヘッダーのサービスメニューは見出し「Cayzenシリーズ」の下にCayzenを省いて表記（Web/LP）

- 2026-11-03 決定：ユースケース（活用シーン）の導線は、サービス×ユースケースの整理と各ページが揃うまで一旦なし。メニューの「サービス」を Cayzen EHS Research／Cayzen EHS Research｜化学物質管理／Cayzen Knowledge Management／Cayzen ISO Support の並びに変更。EU（欧州）規制LPはページのみ残し導線なし（Web/LP）

- 2026-11-03 PR #116 をマージし本番反映。トップページの head に Facebook ドメイン認証の metaタグ（facebook-domain-verification）を追加（Web/LP）

- 2026-11-02 PR #115 をマージし本番反映。活用シーン「EU（欧州）規制」LP https://eitoss.com/cayzen/euregulation/ を公開。TOP（Cayzenシリーズの下）とEHS Researchページに活用シーンを追加、全ページのヘッダーから採用情報を削除、名称を「EU（欧州）規制」に統一（Web/LP）

- 2026-11-02 PR #114 をマージし本番反映。活用シーン「化学物質」LP https://eitoss.com/cayzen/chemicalmanagement/ と資料DLページ https://eitoss.com/document/chemical-management/ を公開。全ページのメニューを「サービス」「活用シーン」に分割（Web/LP）

- 2026-11-02 化学物質管理のLPを独立サービスではなく「Cayzen EHS Research の活用シーン」として位置づけ直し。全ページのヘッダーメニューを「サービス」（EHS Research／Knowledge Management／ISO）と「活用シーン」（化学物質／欧州規制：PPWR）に分割。TOPのサービス一覧は3サービスに戻した（Web/LP）

- 2026-10-31 新サービス「Cayzen Chemical Management」（化学物質管理・リスクアセスメント・SDS作成の代行）のLP /cayzen/chemicalmanagement/ を作成。全ページのナビ・フッター、TOPのサービス一覧、サイトマップに追加。あわせて資料DLページ /document/chemical-management/ を作成（HubSpotフォーム aad7f3d4-684e-4e7b-94ea-70040e23b5e0）。LPはFVを抽象デザインに刷新し、イラスト・図解を追加、テキスト量を約6割に削減（Web/LP）

- 2026-10-27 Meta広告からLPへ遷移した資料請求を、Meta・GA4・HubSpotの3か所で計測できるようにする準備。全ページにHubSpotの計測コードを追加（HubSpotに登録済みのMetaピクセル 735101431770371 もこれで全ページに配信される）し、フォーム送信時にMetaへイベントを送るよう追加（資料請求はLead、お問い合わせはContact、PR #113）。GA4は contact_submit と document_request がキーイベント（CV_お問い合わせ、CV_資料ダウンロード）として設定済みで、meta / paid_social の流入は Paid Social に分類されることを確認。同日マージして本番反映し、eitoss.com でピクセルの読み込みとPageView送信、フォーム送信時のLead送信処理を確認。残り：Metaのドメイン認証、広告セット Cayzen-PPWR_004_LP の最適化先をウェブサイトのリードに変更（Web/LP）
- 2026-10-26 競合Enhesaのコンプライアンス特集に合わせ、PFAS・REACH・電池規則・ESPR・EPR・米国大気浄化法のコラム6本を公開（PR #111）。出典URLは執筆時に開けなかったため、公開後に一次情報で日付を確認する。Notion「マーケ実行」に各記事のタスクあり（Web/LP）
- 2026-10-23 コラムの計測を追加。記事内の資料CTAの表示（cta_view）とクリック（cta_click）をGA4に送信し、BigQueryに記事別・日別の集計ビュー `eitoss-marketing-510701.marketing.column_kpi_daily` を作成（検索の表示回数・クリック・平均掲載順位、PV、CTA表示・クリック、記事閲覧後の資料請求）（Web/LP）
- 2026-10-23 PPWRコラム6本を公開準備（PR #106）。本番はコミット済みのcolumn/のHTMLを配信しており、microCMSからの再生成が動いていないことを確認（Web/LP）
- 2026-10-22 PPWR資料「PPWR規制 対応まとめ」（A4縦13ページ）とDLページ /document/ppwr/ を公開。VercelのProduction Branchを main に変更（Web/LP）

- 2026-10-10 Meta広告の実績を会社のBigQueryにコピーし、9月のベースラインを記録（ISOのCPA 2,113円、EHSのCPA 5,282円）（Web/LP）

- 2026-10-10 Meta広告の実績を、運用者の個人BigQueryからビュー共有で受け取れることを確認（Cayzen AI、531行、費用502,660円）。運用者の元データは閲覧できないことも確認済み（Web/LP）
- 2026-10-10 Search ConsoleのBigQueryエクスポートを設定。BigQueryの使用量アラート（毎朝9時、月500GiB超でメール）と1日のクエリ上限（30GiB）を設定（Web/LP）

- 2026-10-03 共有ボードを作成。スケジュールと判定基準を設定（Web/LP）
