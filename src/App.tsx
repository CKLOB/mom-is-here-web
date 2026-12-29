import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Layout } from './components/layout';
import { Legal } from './pages/legal';
import { NotFound } from './pages/not-found';

const StartPage = lazy(() => import('./start/start-page').then((m) => ({ default: m.StartPage })));
const JpPage = lazy(() => import('./booth/jp-page').then((m) => ({ default: m.JpPage })));
const FilmPage = lazy(() => import('./booth/film-page').then((m) => ({ default: m.FilmPage })));

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Site() {
  return (
    <Layout>
      <ScrollTop />
      <Routes>
        <Route path="/terms" element={<Legal doc="terms" />} />
        <Route path="/privacy" element={<Legal doc="privacy" />} />
        <Route path="/ai-notice" element={<Legal doc="ai" />} />
        <Route path="/support" element={<Legal doc="support" />} />
        <Route path="/delete-account" element={<Legal doc="delete" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <Routes>
      <Route
        path="/start"
        element={
          <Suspense fallback={null}>
            <StartPage />
          </Suspense>
        }
      />
      <Route
        path="/jp"
        element={
          <Suspense fallback={null}>
            <JpPage />
          </Suspense>
        }
      />
      <Route
        path="/v"
        element={
          <Suspense fallback={null}>
            <FilmPage />
          </Suspense>
        }
      />
      <Route path="*" element={<Site />} />
    </Routes>
  );
}
