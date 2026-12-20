import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Layout } from './components/layout';
import { Home } from './pages/home';
import { Legal } from './pages/legal';
import { NotFound } from './pages/not-found';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <Layout>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Home />} />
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
