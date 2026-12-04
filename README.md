# WSJ 20th ANNIVERSARY PROJECT — 特設サイト Ver.08

「あのときの子どもたちは、いま。」ウィーラースクールジャパン20周年調査の特設サイト。
静的HTML（ビルド不要）。GitHub Pagesで公開し、公式サイト cyclingschool.jp からリンクする。

## 構成

```
index.html        1ページ構成（ページ内リンクで移動）
css/style.css     デザインシステム（色・書体・レイアウト）
js/main.js        アンケートURL設定・メニュー・共有ボタン・表示演出
assets/           ロゴ、写真、OGP画像
.nojekyll         GitHub PagesでJekyll処理を無効化
```

## 公開前にやること

1. **GoogleフォームのURLを設定**：`js/main.js` 先頭の `SURVEY_URL` に回答用URLを入れる。入れるとすべての「回答する」ボタンがフォームへ向き、「公開準備中」表示が「回答受付中」に変わる。
2. **黄色マーカーの項目を確定**：`data-todo` が付いた箇所（調査期間、個人情報方針、問い合わせ先、18歳未満の扱い）。
3. **OGP画像のURLを絶対パスに**：`index.html` の `og:image` を `https://（公開URL）/assets/ogp.jpg` に変更（SNSは相対パスを読まない）。
4. **写真**：`assets/` に追加し、「写真を探しています」の `.ph` を `<img>` に差し替える。雑誌写真は転載許諾の確認後に公開。

## GitHub Pagesでの公開

1. GitHubで新規リポジトリ（例：`wsj20`）を作り、このフォルダの中身をpush
2. Settings → Pages → Branch: `main` / `(root)` で公開
3. 独自ドメインを使う場合は `CNAME` ファイルに `20th.cyclingschool.jp` などを記載し、ドメイン側にCNAMEレコードを追加

## 版の記録

| 版 | 日付 | 内容 |
|---|---|---|
| 07 | 2026-12-04 | ChatGPT上での試作。章切り替え方式・画像埋め込み単一HTML |
| 08 | 2026-12-04 | 1ページ構成に変更。画像を分離。THEN/NOW構成、原点の言葉、共有ボタン（募集経路対策）、確認済み事項のみの年表、写真募集、調査概要欄を追加。Noto Sans JP／Montserrat／Noto Serif JPを実装 |
