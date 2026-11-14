/**
 * 運営者の食べ歩き記録 (`/blog`, `/blog/:slug`)。
 *
 * 運営者が実際に食べたラーメンの写真と感想。サイトの中で唯一の一次情報 (自分で撮った写真・自分の感想)
 * なので、次を守る:
 * - 感想 (味・印象・店の雰囲気) は運営者のメモにあることだけを書く。書き手が想像で足さない。
 * - 店の客観情報 (正式な店名・住所・歴史・店主名など) は公式サイト等の一次情報で確認したものだけを書き、
 *   `sources` に出典を残す。確認できなかった話は「〜と言われる」と書き、確認できなかったことも明記する。
 * - 営業時間・価格は変わりやすいので載せない (載せるなら確認日を添える)。
 * - 写真は位置情報 (EXIF) を消してから `public/blog/<slug>/` に置く。
 */

export interface BlogPhoto {
  /** `public/` からのパス。 */
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface BlogSection {
  heading: string;
  paragraphs: ReadonlyArray<string>;
}

export interface BlogSource {
  title: string;
  url: string;
}

export interface BlogPost {
  /** URL slug (`/blog/:slug`)。英小文字とハイフンのみ。 */
  slug: string;
  title: string;
  /** SEO description / 一覧のサマリ。 */
  description: string;
  /** 店名 (公式表記)。 */
  shopName: string;
  /** 一覧に出す場所 (例: 東京都大田区)。 */
  area: string;
  /** 食べたもの。 */
  menu: string;
  /** 訪問日 (YYYY-MM-DD)。写真の撮影日。 */
  visitedOn: string;
  /** 公開日 (YYYY-MM-DD)。 */
  publishedAt: string;
  photos: ReadonlyArray<BlogPhoto>;
  lead: string;
  sections: ReadonlyArray<BlogSection>;
  /** ひとことまとめ (感想の結論)。 */
  verdict: string;
  /** お店の情報 (公式サイトで確認した範囲)。 */
  shopInfo: ReadonlyArray<{ label: string; value: string }>;
  /** shopInfo を確認した時期 (例: 2026年11月)。 */
  checkedAt: string;
  /** 確認できなかった話などの注記。 */
  notes?: ReadonlyArray<string>;
  sources: ReadonlyArray<BlogSource>;
  /** 記事の途中に出す関連クイズ (questions.json の id)。 */
  relatedQuestionIds: ReadonlyArray<string>;
  /** regionalRamen の prefectureSlug。 */
  relatedRegions?: ReadonlyArray<string>;
}

export const BLOG_POSTS: ReadonlyArray<BlogPost> = [
  {
    slug: 'satsumakko-omori-sanno',
    title: 'さつまっこ MEGAドン・キホーテ大森山王店のチャーシュー麺｜大田区で50年続く醤油豚骨',
    description:
      '大田区で屋台から始まり50年以上続く「さつまっこ」の大森山王店で、チャーシュー麺を食べた感想。臭みのないクリーミーな豚骨スープと珍しい中太麺、丼を覆うチャーシュー。鹿児島の小金太との違いも。',
    shopName: 'さつまっこ MEGAドン・キホーテ大森山王店',
    area: '東京都大田区',
    menu: 'チャーシュー麺',
    visitedOn: '2026-10-18',
    publishedAt: '2026-11-15',
    photos: [
      {
        src: '/blog/satsumakko-omori-sanno/chashumen.jpg',
        alt: 'さつまっこのチャーシュー麺。白い丼にチャーシューが何枚も重なり、海苔とネギがのっている',
        caption: 'チャーシュー麺。丼の表面がチャーシューでほぼ埋まる（2026年10月18日撮影）',
        width: 900,
        height: 1200,
      },
    ],
    lead:
      '「さつまっこ」という名前なのに、場所は東京・大田区。しかも家系ラーメンと関係があるらしい。そんな話を聞いて、大森駅から歩いて MEGAドン・キホーテ大森山王店の別棟へ向かいました。鹿児島なのか、家系なのか。何が出てくるのか分からないまま、チャーシュー麺を注文しました。',
    sections: [
      {
        heading: 'どんなお店か',
        paragraphs: [
          '公式サイトによると、さつまっこは大田区で屋台から始まり、50年以上続くお店です。いまは平和島店、MEGAドン・キホーテ大森山王店、田園調布店の3店舗を、すべて大田区内で営業しています。目指しているのは「大田区のソウルフード」。スープは醤油豚骨で、豚骨の旨みを残しつつ後味はあっさりさせたものだと説明されています。',
          '「家系と関係がある」という話は、公式サイトには出てきません。ただ、地理的な縁はあります。家系の元祖・吉村家を開いた吉村実さんは、開業前に大田区平和島の京浜トラックターミナルにあった「ラーメンショップ」で働いていたと語っています。さつまっこの平和島店があるのも、その平和島のすぐそば。同じ街で、同じ時代に、豚骨醤油のラーメンが育っていたことになります。つながりがあるかどうかは分かりませんが、そう言われるのもうなずける土地柄です。',
        ],
      },
      {
        heading: 'チャーシュー麺を食べる',
        paragraphs: [
          'まず目に入るのは、丼の表面を覆いつくすチャーシュー。スープがほとんど見えません。チャーシュー麺と名乗るだけのことはある、堂々としたボリュームです。その上に海苔が一枚と刻みネギ。見た目は飾り気がなく、潔い。',
          'スープはクリーミーな豚骨。一口目で分かるのは、豚骨にありがちな獣臭さがまったくないことです。これなら豚骨が苦手な人でも抵抗なく飲めるでしょう。万人受けする味、という言葉がぴったりです。公式サイトが「後味はあっさり」とうたっているのは誇張ではなく、食べた印象もそのとおりでした。',
          '麺は中太。豚骨ラーメンといえば細麺が定番なので、これは珍しい組み合わせです。表面がつるつるしていて、口に入れると麺にスープがしっかり絡んでくる。この太さにしてスープが負けないのは、クリーミーさの中にコクがあるからでしょう。公式サイトによれば、麺は製麺所に特注し、気候や湿度に合わせて粉の配分を変えているとのこと。',
          'チャーシューは、ほどよく肉らしさが残る食べごたえ。とろける系ではなく、噛んで肉の味を楽しむタイプです。公式サイトでは肩ロースを大きく肉厚に切っていると説明されていて、写真の枚数と厚みを見れば納得がいきます。',
          '卓上には辛もやし。これがありがたい。クリーミーなスープに辛みと食感が加わり、味の変化がつけられます。スタッフさんの元気もとても良く、店の空気が明るいのも印象に残りました。',
        ],
      },
      {
        heading: '鹿児島の名店「小金太」と比べてみる',
        paragraphs: [
          '「さつまっこ」という名前から、食べている間ずっと頭にあったのが、鹿児島・天文館の人気店「ラーメン小金太」です。同じ豚骨でも、小金太には独特の香ばしさがあります。',
          'その香ばしさの正体は、スープに浮かぶ揚げネギです。小金太のラーメンには揚げネギがたっぷりのっていて、スープに香ばしさと甘みを足しています。鹿児島ラーメンには焦がしネギを使う店が多く、小金太もその系譜にある一杯です。スープ自体も、豚骨と鶏ガラに野菜や果物、魚介を合わせたもので、濃いめでありながらまろやかに仕上がっています。',
          'さつまっこのスープには、この揚げネギの香ばしさがありません。その代わり、豚骨のコクはさつまっこの方がしっかり感じられました。香ばしさで食べさせる小金太と、コクで食べさせるさつまっこ。名前は似ていても、別の方向を向いた豚骨です。',
        ],
      },
    ],
    verdict:
      '値段とクオリティを考えると、かなり良いお店です。豚骨の臭みが苦手な人にも勧めやすく、中太麺とチャーシューで食べごたえも十分。家系との関係はさておき、大田区のソウルフードを名乗るだけの一杯でした。',
    shopInfo: [
      { label: '店名', value: 'さつまっこ MEGAドン・キホーテ大森山王店' },
      { label: '住所', value: '東京都大田区山王3-6-5 MEGAドン・キホーテ大森山王店 別棟1F' },
      { label: 'アクセス', value: 'JR京浜東北線「大森駅」西口から徒歩8分' },
      { label: 'ほかの店舗', value: '平和島店、田園調布店（いずれも大田区）' },
    ],
    checkedAt: '2026年11月',
    notes: [
      '「家系ラーメンと関係がある」という話は、さつまっこの公式サイトには書かれておらず、確かめられていません。本文の平和島の話は地理的な近さを述べたもので、両店のつながりを示すものではありません。',
      'ラーメン小金太については、公式の情報が見当たらなかったため、複数の訪問記事で共通していた内容だけを書いています。',
    ],
    sources: [
      { title: 'さつまっこ 公式サイト', url: 'https://www.satsumakko.com/' },
      { title: 'さつまっこ 公式サイト「こだわり」', url: 'https://www.satsumakko.com/ramen.html' },
      { title: 'さつまっこ 公式サイト「店舗案内」', url: 'https://www.satsumakko.com/access.html' },
      { title: 'ラーカイブ「家系ラーメンのミッシングリンク」（吉村実さんとラーメンショップ）', url: 'https://note.com/takashi_w/n/nfef160163521' },
      { title: '国土交通省 関東運輸局「一般トラックターミナルの現況」（京浜トラックターミナルの所在地）', url: 'https://wwwtb.mlit.go.jp/kanto/content/000341248.pdf' },
      { title: 'レブナイズパスポート「鹿児島ラーメンとは？特徴や歴史について徹底解説」', url: 'https://kagoshima.rebnise.jp/column/4198/' },
      { title: 'ろいまんの鹿児島ラーメン「ラーメン小金太」', url: 'https://royman-ramen.sakura.ne.jp/2011-ramen-kokinta.htm' },
      { title: '美味しいもの食って写真撮って、あとで振り返ってのブログ「ラーメン小金太」', url: 'https://www.lockandgo65.jp/entry/2023/01/17/060000' },
    ],
    relatedQuestionIds: ['regional-004', 'regional-018', 'regional-037'],
    relatedRegions: ['tokyo', 'kagoshima'],
  },
];

/** 新しい順。 */
export const BLOG_POSTS_SORTED: ReadonlyArray<BlogPost> = [...BLOG_POSTS].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export function findBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** `2026-10-18` → `2026年10月18日` */
export function formatJaDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}
