import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { StructuredData } from '@/components/common/StructuredData';
import { SampleQuestions } from '@/components/quiz/SampleQuestions';
import { buildSiteUrl } from '@/config/site';
import { findBlogPost, formatJaDate, type BlogPost } from '@/content/blog';
import { OPERATOR_NAME } from '@/content/legalMeta';
import { findRegionalRamenBySlug } from '@/data/regionalRamen';
import { NotFound } from '@/pages/NotFound';

/**
 * 食べ歩き記録の詳細ページ (`/blog/:slug`)。
 *
 * クイズが主役のサイトなので、写真と導入のすぐ後に「この一杯にちなんだクイズ」を置き、
 * 感想の本文はその後に続ける。末尾にもクイズへの導線を置く。
 */
export function BlogDetail(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? findBlogPost(slug) : undefined;
  if (!post) return <NotFound />;
  return <BlogBody post={post} />;
}

function BlogBody({ post }: { post: BlogPost }): JSX.Element {
  const url = `/blog/${post.slug}`;
  const regions = (post.relatedRegions ?? [])
    .map((s) => findRegionalRamenBySlug(s))
    .filter((r): r is NonNullable<typeof r> => r !== undefined);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    image: post.photos.map((p) => buildSiteUrl(p.src)),
    author: { '@type': 'Person', name: OPERATOR_NAME },
    publisher: { '@type': 'Organization', name: 'ラーメンクイズ' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': buildSiteUrl(url) },
    about: { '@type': 'Restaurant', name: post.shopName, servesCuisine: 'ラーメン' },
  };

  return (
    <div className="space-y-6">
      <Seo
        title={post.title}
        description={post.description}
        url={url}
        ogType="article"
        ogImage={post.photos[0]?.src}
      />
      <StructuredData schema={schema} />

      <article className="card space-y-4">
        <header className="space-y-2">
          <p className="text-xs text-ramen-soy/60">
            <Link to="/blog" className="hover:text-ramen-chili hover:underline">
              運営者の食べ歩き記録
            </Link>
            <span className="mx-1">/</span>
            <span>{formatJaDate(post.publishedAt)}公開</span>
          </p>
          <h1 className="text-2xl font-black leading-snug text-ramen-soy">{post.title}</h1>
          <p className="text-xs text-ramen-soy/70">
            {formatJaDate(post.visitedOn)}訪問・{post.menu}・文と写真：{OPERATOR_NAME}（運営者）
          </p>
        </header>

        {post.photos.map((photo) => (
          <figure key={photo.src} className="space-y-1">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="mx-auto h-auto w-full max-w-md rounded-lg border border-ramen-soy/10"
            />
            {photo.caption ? (
              <figcaption className="text-center text-xs text-ramen-soy/60">{photo.caption}</figcaption>
            ) : null}
          </figure>
        ))}

        <p className="text-sm leading-relaxed text-ramen-soy/90">{post.lead}</p>
      </article>

      <SampleQuestions
        ids={post.relatedQuestionIds}
        heading="この一杯にちなんだクイズ"
        lead="読み進める前に、まずは腕試し。正解と解説は各問題の下で確認できます。"
      />
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/quiz/knowledge" className="btn-primary">
          知識クイズに挑戦する
        </Link>
        <Link to="/quiz/photo" className="btn-secondary">
          写真当てクイズに挑戦する
        </Link>
      </div>

      <article className="card space-y-5">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="border-b border-ramen-soy/10 pb-1 text-base font-bold text-ramen-soy">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-ramen-soy/90">
                {p}
              </p>
            ))}
          </section>
        ))}

        <section className="space-y-2 rounded-lg bg-ramen-broth/10 px-3 py-3">
          <h2 className="text-base font-bold text-ramen-soy">ひとことで言うと</h2>
          <p className="text-sm leading-relaxed text-ramen-soy/90">{post.verdict}</p>
        </section>

        <section className="space-y-2">
          <h2 className="border-b border-ramen-soy/10 pb-1 text-base font-bold text-ramen-soy">お店の情報</h2>
          <dl className="grid gap-x-3 gap-y-1 text-sm text-ramen-soy/90 sm:grid-cols-[6rem_1fr]">
            {post.shopInfo.map((row) => (
              <div key={row.label} className="contents">
                <dt className="font-bold text-ramen-soy/70">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-ramen-soy/60">
            ※ お店の情報は{post.checkedAt}に公式サイトで確認した内容です。営業時間やメニュー・価格は変わることがあるため、
            訪問前に最新の情報をご確認ください。
          </p>
          {(post.notes ?? []).map((note) => (
            <p key={note} className="text-xs text-ramen-soy/60">
              ※ {note}
            </p>
          ))}
        </section>

        <section className="text-xs text-ramen-soy/70">
          <p className="font-bold">出典</p>
          <ul className="list-disc pl-5">
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <section className="card space-y-3">
        <h2 className="text-base font-bold text-ramen-soy">関連するご当地ラーメン</h2>
        <ul className="flex flex-wrap gap-3 text-sm">
          {regions.map((r) => (
            <li key={r.prefectureSlug}>
              <Link to={`/regions/${r.prefectureSlug}`} className="font-bold text-ramen-chili hover:underline">
                {r.prefecture}のご当地ラーメン →
              </Link>
            </li>
          ))}
          <li>
            <Link to="/blog" className="text-ramen-soy/70 hover:underline">
              ほかの食べ歩き記録を見る
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
