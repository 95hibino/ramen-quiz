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
      '大田区で屋台から始まり50年以上続く「さつまっこ」の大森山王店で、チャーシュー麺を食べた感想。クリーミーで臭みのない豚骨スープ、つるっとした中太麺、卓上の辛もやし。',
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
      '大森駅から少し歩いた MEGAドン・キホーテ大森山王店の別棟に入っている「さつまっこ」で、チャーシュー麺を食べてきました。家系ラーメンとも関係があると言われるお店だと聞き、興味を持って入ってみました。',
    sections: [
      {
        heading: '気になっていた理由',
        paragraphs: [
          '公式サイトによると、さつまっこは大田区で屋台から始まり、50年以上続いているお店です。いまは平和島店・MEGAドン・キホーテ大森山王店・田園調布店の3店舗を、すべて大田区内で営業しています。',
        ],
      },
      {
        heading: 'チャーシュー麺の感想',
        paragraphs: [
          'スープはクリーミーな豚骨です。豚骨にありがちな臭さはまったくなく、誰でも食べやすい、万人受けする味だと思います。公式サイトでも、豚骨の旨みを残しながら後味はあっさりさせた醤油豚骨スープだと紹介されていて、食べた印象とよく合っていました。',
          '「さつまっこ」という名前から、鹿児島・天文館の有名店「ラーメン小金太」を思い出しながら食べました。小金太と比べると香ばしさはないものの、コクはこちらの方がしっかりあるように感じます。',
          '麺は、豚骨ラーメンには珍しい中太麺です。表面がつるつるしていて、スープがよく絡みます。チャーシューは、ほどよく肉らしさが残る食べごたえでした。写真のとおり、丼の表面がチャーシューでほとんど見えなくなるくらいのっています。',
        ],
      },
      {
        heading: 'お店の雰囲気',
        paragraphs: [
          'スタッフさんの元気がとても良いお店です。卓上に辛もやしが置いてあるのも、ありがたいポイントでした。',
        ],
      },
    ],
    verdict: '値段とクオリティを考えると、かなり良いお店だと思います。豚骨の臭みが苦手な人にも勧めやすい一杯でした。',
    shopInfo: [
      { label: '店名', value: 'さつまっこ MEGAドン・キホーテ大森山王店' },
      { label: '住所', value: '東京都大田区山王3-6-5 MEGAドン・キホーテ大森山王店 別棟1F' },
      { label: 'アクセス', value: 'JR京浜東北線「大森駅」西口から徒歩8分' },
      { label: 'ほかの店舗', value: '平和島店、田園調布店（いずれも大田区）' },
    ],
    checkedAt: '2026年11月',
    notes: [
      '「家系ラーメンと関係がある」という話は、さつまっこの公式サイトには書かれておらず、確かめられていません。',
    ],
    sources: [
      { title: 'さつまっこ 公式サイト', url: 'https://www.satsumakko.com/' },
      { title: 'さつまっこ 公式サイト「こだわり」', url: 'https://www.satsumakko.com/ramen.html' },
      { title: 'さつまっこ 公式サイト「店舗案内」', url: 'https://www.satsumakko.com/access.html' },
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
