/**
 * 「誰が・どうやって・なぜ作ったか」（Who / How / Why）の開示文。サイト固有の事実と文言はこのファイルだけに書く。
 *
 * 根拠: Google「有用で信頼性の高い、ユーザー第一のコンテンツの作成」の Who, How, and Why 節
 *   https://developers.google.com/search/docs/fundamentals/creating-helpful-content （確認日: 2026-12-04）
 * 部品は さとコスパ（~/dev/sato-cospa）と共通。手順書 ~/Documents/SEO-Operations/playbooks/who-how-why-disclosure.md
 * 実在しない工程・人・資格は書かない。工程が変わったら文面と reviewedAt を同時に直す。
 * ops/check_seo.mjs の検査15が aboutPath / anchorId をこのファイルから読み、全記事ページへの描画を確かめる。
 *
 * このサイトの記事ごとの確認日 = frontmatter の reviewedAt（運営者が全文を読んで承認した日。reviewed:true には必須）。
 */
export const PROVENANCE = {
  /** 編集方針ページと、その中の節のid（記事の1行からここへリンクする） */
  aboutPath: "/policy/",
  anchorId: "how-we-make",
  /** 運営者に工程を確認した日（2026-12-04 Masaru回答: 下書きは主にClaude・運営者が全文を読んで承認） */
  reviewedAt: "2026-12-04",
  /** 記事の上部（更新日・レビュー日の下）に出す1行。日付はすぐ上に出ているので {date} は使わない（部品は {date} があれば置換する） */
  checkedNote:
    "この記事はAIが下書きし、運営者が全文を読んでレビューしたうえで公開しています。",
  uncheckedNote: "この記事はAIが下書きしました。運営者のレビューはまだ記録されていません。",
  noteLinkText: "作り方の詳細",
  heading: "記事の作り方（誰が・どうやって・なぜ）",
  who: "投資の学び舎は、匿名の運営者（編集部）が運営しています。個人名は掲載していません。",
  how: [
    "記事の下書きには、主にAI（Claude）を使っています。",
    "事実の主張には出典を付けます。出典の基準は上の「出典の等級制」のとおりで、出典のない記事は公開できない仕組みにしています。",
    "公開する前に、運営者が全文を読んでレビューし、承認した記事だけを公開します。レビュー日は各記事の上部に表示しています。",
  ],
  why: "投資・トレードを学ぶ人が、根拠を確かめながら学べるようにするためです。運営費の一部は、書籍紹介ページのアフィリエイト広告（Amazonアソシエイト）でまかなっています。",
  correction: { text: "誤りに気づいた場合の扱いは", linkText: "訂正について", href: "#correction", after: "をご覧ください。" },
} as const;
