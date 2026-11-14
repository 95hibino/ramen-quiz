import { Link } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { StructuredData } from '@/components/common/StructuredData';
import { buildSiteUrl } from '@/config/site';
import { BLOG_POSTS_SORTED, formatJaDate } from '@/content/blog';
import { OPERATOR_NAME } from '@/content/legalMeta';

/**
 * 運営者の食べ歩き記録の一覧 (`/blog`)。
 *
 * サイトの主役はクイズなので、ページの先頭にクイズへの導線を置き、記録の一覧はその後に並べる。
 */
export function Blog(): JSX.Element {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'ラーメンクイズ運営者の食べ歩き記録',
    url: buildSiteUrl('/blog'),
    author: { '@type': 'Person', name: OPERATOR_NAME },
    blogPost: BLOG_POSTS_SORTED.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      datePublished: p.publishedAt,
      url: buildSiteUrl(`/blog/${p.slug}`),
    })),
  };

  return (
    <div className="space-y-6">
      <Seo
        title="運営者の食べ歩き記録"
        description="ラーメンクイズの運営者が実際に食べたラーメンを、自分で撮った写真と感想で記録しています。お店の情報は公式サイトで確認したうえで掲載。"
        url="/blog"
        keywords={['ラーメン 食べ歩き', 'ラーメン 感想', 'ラーメン ブログ']}
      />
      <StructuredData schema={schema} />

      <section className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-ramen-soy">ラーメンクイズで腕試し</p>
          <p className="mt-1 text-xs text-ramen-soy/70">
            食べ歩きで出会った知識も、クイズで確かめてみましょう。
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/quiz/knowledge" className="btn-primary">
            知識クイズ
          </Link>
          <Link to="/quiz/photo" className="btn-secondary">
            写真当てクイズ
          </Link>
        </div>
      </section>

      <div className="card space-y-4">
        <header className="space-y-2">
          <h1 className="text-2xl font-black text-ramen-soy">運営者の食べ歩き記録</h1>
          <p className="text-sm leading-relaxed text-ramen-soy/80">
            ラーメンクイズの運営者が、実際にお店で食べたラーメンを記録しています。写真はすべて運営者が撮影したもので、
            感想は食べたときのメモをもとにしています。店名や住所、お店の歴史などの情報は、公式サイトなどで確認したうえで載せ、
            記事の末尾に出典を付けています。写真当てクイズの写真も、その多くはこうした食べ歩きで撮ったものです。
          </p>
        </header>

        <ul className="space-y-3">
          {BLOG_POSTS_SORTED.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/blog/${post.slug}`}
                className="flex gap-3 rounded-lg border border-ramen-soy/10 bg-white/60 p-3 hover:border-ramen-chili hover:bg-ramen-broth/10"
              >
                {post.photos[0] ? (
                  <img
                    src={post.photos[0].src}
                    alt=""
                    width={96}
                    height={128}
                    loading="lazy"
                    className="h-24 w-20 shrink-0 rounded-md object-cover"
                  />
                ) : null}
                <span className="flex flex-col">
                  <span className="text-sm font-bold leading-snug text-ramen-soy">{post.title}</span>
                  <span className="mt-1 text-xs text-ramen-soy/60">
                    {post.area}・{post.menu}・{formatJaDate(post.visitedOn)}訪問
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ramen-soy/70">{post.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
