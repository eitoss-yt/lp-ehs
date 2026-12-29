# コラム本文の画像

コラム本文の見出しの区切りに、図解と写真を入れるための制作データ。海外法規制ポータルの記事のように、文字だけの記事に画像を足して読みやすくする。

## 置き場所とルール

- 公開する画像：`assets/column/{記事ID}/`（JPG。図は幅1280px、スマホ用は幅720pxでファイル名の末尾に `-sp`）
- 図の元データ：`marketing/column-figures/{記事ID}/figures.html`。`node marketing/column-figures/{記事ID}/render.mjs` でJPGを書き出す（Playwright を使う）
- 本文への入れ方：`<figure>` に画像と `<figcaption>` を入れる。図は `<picture>` で、画面幅600px以下ではスマホ用の画像に切り替える
- 写真：Figma の画像生成（AI）で作成。人物・ロゴ・読める文字を入れない。キャプションに「（写真はイメージ）」と書く
- デザイン：片側だけに線を引く装飾は使わない。配色はサイトのティール系（#0b4e5b・#106878・#308098・#eef6f7）と、強調にオレンジ（#e8a13d）

## 記事ごとの記録

### ppwr-overview（PPWRとは？）

- 図1 指令と規則の違い（directive-regulation）、図2 4つの階層（four-layers）、図3 主なスケジュール（schedule）
- 写真：EUの倉庫の荷受け（eu-dock-photo）、工場の出荷エリアの包装（packing-photo）。Figma ファイル「コラム記事内の写真（PPWRとは）」で生成
