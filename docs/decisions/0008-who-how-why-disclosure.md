# ADR-0008: 記事の作り方（誰が・どうやって・なぜ）の開示

- 日付: 2026-12-04
- 状態: 実装済み・Masaru指示（2026-12-04「toushi-manabiya.jp も同様に最新のSEO・AIO対策を実装」）
- 関連: さとコスパ ADR-0011（同じ施策・同じ部品）、全サイト手順書 `~/Documents/SEO-Operations/playbooks/who-how-why-disclosure.md`

## 背景

- 2026-12-04時点のGoogle公式資料（creating-helpful-content の Who/How/Why、ai-optimization-guide・gen-ai-attribution-factuality）を確認した。AI専用のファイル・schemaは不要で、勧められているのは「誰が・どうやって・なぜ作ったか」が読者に分かること
- 当サイトの編集方針は出典の等級制と「人間のレビュー承認」を公開していたが、**AIで下書きしていることはどこにも書いていなかった**（How の欠落）

## 選択肢

1. 何もしない
2. 編集方針に節を足すだけ
3. 編集方針の節＋全記事の上部に1行（節へリンク）

## 決定

選択肢3。工程の事実はMasaruに確認した（2026-12-04: 下書きは主にClaude・運営者が全文を読んで承認）。

- 文面は `src/config/provenance.ts` だけに書き、`ProvenanceNote`（Article.astro のメタ情報の下）と `ProvenanceSection`（/policy/#how-we-make）が描画する
- 記事ごとの確認日は既存の `reviewedAt`（運営者が全文を読んで承認した日）を使う。新しいfrontmatterは足さない
- `ops/check_seo.mjs` 検査15で、全記事ページ（learn/playbook/charts/glossary/books）に1回・リンク先・本文・レビュー済みの文面、編集方針の節を確かめる（開示を外すとERRORになることを試験済み）

## 根拠

- https://developers.google.com/search/docs/fundamentals/creating-helpful-content （Who, How, and Why）
- https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality

## 注意

- CLAUDE.md v3 は「記事生成は EVO-X1 のローカルパイプラインが主」と書くが、運営者の回答（主にClaude）を正とした。工程が変わったら provenance.ts の文面を直す
- check_seo は deploy.sh ではゲートではない（dist入れ替え後に走るため）。公開前にローカルで `node ops/check_seo.mjs` を通す
