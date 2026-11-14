import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import * as Sentry from '@sentry/react';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { LoadingFallback } from '@/components/common/LoadingFallback';
import { InstallPrompt } from '@/components/common/InstallPrompt';
import { OfflineIndicator } from '@/components/common/OfflineIndicator';
import { UpdatePrompt } from '@/components/common/UpdatePrompt';
import { ErrorFallback } from '@/components/common/ErrorFallback';
import { useAuthStore } from '@/stores/authStore';

// Route-based code splitting
// -------------------------------------------------------------
// 各ページを React.lazy でチャンク分割し、初回ロードを軽量化する。
// 全ページが named export のため、default export に橋渡しする形で lazy 化。
// 破壊的変更を避けるため、各ページ側の export 形式 (export function Xxx()) はそのまま維持。
//
// 主要ページ (Home / KnowledgeQuiz) は preload 対象。手動 preload は
// リンクホバー時に import() を叩くパターンもあるが、ここでは Vite の
// prefetch 挙動と初期表示のバランスを重視して静的な lazy のみで開始。
const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const KnowledgeQuiz = lazy(() =>
  import('@/pages/KnowledgeQuiz').then((m) => ({ default: m.KnowledgeQuiz })),
);
const KnowledgeQuizPlay = lazy(() =>
  import('@/pages/KnowledgeQuizPlay').then((m) => ({ default: m.KnowledgeQuizPlay })),
);
const PhotoQuiz = lazy(() => import('@/pages/PhotoQuiz').then((m) => ({ default: m.PhotoQuiz })));
const PhotoQuizPlay = lazy(() =>
  import('@/pages/PhotoQuizPlay').then((m) => ({ default: m.PhotoQuizPlay })),
);
const PhotoSubmit = lazy(() =>
  import('@/pages/PhotoSubmit').then((m) => ({ default: m.PhotoSubmit })),
);
const Result = lazy(() => import('@/pages/Result').then((m) => ({ default: m.Result })));
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));
const Signup = lazy(() => import('@/pages/Signup').then((m) => ({ default: m.Signup })));
const Login = lazy(() => import('@/pages/Login').then((m) => ({ default: m.Login })));
const PasswordReset = lazy(() =>
  import('@/pages/PasswordReset').then((m) => ({ default: m.PasswordReset })),
);
const Ranking = lazy(() => import('@/pages/Ranking').then((m) => ({ default: m.Ranking })));
const MyPage = lazy(() => import('@/pages/MyPage').then((m) => ({ default: m.MyPage })));
const Learn = lazy(() => import('@/pages/Learn').then((m) => ({ default: m.Learn })));
const LearnQuizPlay = lazy(() =>
  import('@/pages/LearnQuizPlay').then((m) => ({ default: m.LearnQuizPlay })),
);
const LearnPhotoQuizPlay = lazy(() =>
  import('@/pages/LearnPhotoQuizPlay').then((m) => ({ default: m.LearnPhotoQuizPlay })),
);
const Privacy = lazy(() => import('@/pages/Privacy').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('@/pages/Terms').then((m) => ({ default: m.Terms })));
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })));
const Faq = lazy(() => import('@/pages/Faq').then((m) => ({ default: m.Faq })));
const Glossary = lazy(() => import('@/pages/Glossary').then((m) => ({ default: m.Glossary })));
const Regions = lazy(() => import('@/pages/Regions').then((m) => ({ default: m.Regions })));
const RegionDetail = lazy(() =>
  import('@/pages/RegionDetail').then((m) => ({ default: m.RegionDetail })),
);
const Articles = lazy(() => import('@/pages/Articles').then((m) => ({ default: m.Articles })));
const ArticleDetail = lazy(() =>
  import('@/pages/ArticleDetail').then((m) => ({ default: m.ArticleDetail })),
);
const Blog = lazy(() => import('@/pages/Blog').then((m) => ({ default: m.Blog })));
const BlogDetail = lazy(() => import('@/pages/BlogDetail').then((m) => ({ default: m.BlogDetail })));
const NewsWeekly = lazy(() => import('@/pages/NewsWeekly').then((m) => ({ default: m.NewsWeekly })));
const NewsWeeklyDetail = lazy(() =>
  import('@/pages/NewsWeeklyDetail').then((m) => ({ default: m.NewsWeeklyDetail })),
);

function AppContent(): JSX.Element {
  const location = useLocation();
  const syncFromSession = useAuthStore((s) => s.syncFromSession);

  // 起動時に Supabase Auth のセッションと currentUser を同期する。
  // 未接続時 (VITE_SUPABASE_URL なし) は syncFromSession が即 return する。
  useEffect(() => {
    void syncFromSession();
  }, [syncFromSession]);

  return (
    <div className="flex min-h-screen flex-col">
      <OfflineIndicator />
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz/knowledge" element={<KnowledgeQuiz />} />
            <Route path="/quiz/knowledge/:categoryId" element={<KnowledgeQuizPlay />} />
            <Route path="/quiz/photo" element={<PhotoQuiz />} />
            <Route path="/quiz/photo/play" element={<PhotoQuizPlay />} />
            <Route path="/quiz/photo/submit" element={<PhotoSubmit />} />
            <Route path="/result" element={<Result />} />
            <Route path="/about" element={<About />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/password-reset" element={<PasswordReset />} />
            <Route path="/ranking" element={<Ranking />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/quiz" element={<LearnQuizPlay />} />
            <Route path="/learn/photo" element={<LearnPhotoQuizPlay />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/regions" element={<Regions />} />
            <Route path="/regions/:prefectureSlug" element={<RegionDetail />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<ArticleDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/news" element={<NewsWeekly />} />
            <Route path="/news/:slug" element={<NewsWeeklyDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <InstallPrompt />
      <UpdatePrompt />
      {/* Vercel Analytics: PV / 訪問者 / パス別トラフィックを収集。
          Vercel ダッシュボードの Analytics タブから確認できる。
          個人特定情報は送信されず、Cookie も使用しない (プライバシー配慮)。
          route / path を渡して、ページが変わるたびにこちらから記録する。自動計測は pushState と
          戻る・進むしか見ておらず、navigate(..., { replace: true }) で開く結果画面 (/result) が
          1 回も記録されていなかった (2026-10-24 判明)。クエリ文字列は送らない。 */}
      <Analytics route={location.pathname} path={location.pathname} />
    </div>
  );
}

/**
 * ルート App: Sentry.ErrorBoundary で AppContent をラップする。
 *
 * - React の描画中に未捕捉例外が発生した場合、ErrorFallback を表示
 * - Sentry (DSN 設定時) にはエラー詳細が自動送信される
 * - 未設定時も ErrorBoundary としては機能する (ホワイトスクリーン防止)
 */
function App(): JSX.Element {
  return (
    <Sentry.ErrorBoundary fallback={(props) => <ErrorFallback {...props} />}>
      <AppContent />
    </Sentry.ErrorBoundary>
  );
}

export default App;
