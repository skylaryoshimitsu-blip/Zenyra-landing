import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { LegacyHome } from './pages/LegacyHome';
import { ComingSoon } from './pages/ComingSoon';

export default function App() {
  return (
    <Routes>
      {/* The current landing page stays at / until the new Home replaces it later in this branch. */}
      <Route path="/" element={<LegacyHome />} />
      <Route element={<Layout />}>
        <Route path="/insurance" element={<ComingSoon title="Insurance" />} />
        <Route path="/audit" element={<ComingSoon title="Free Agency Revenue Leak Audit" />} />
        <Route path="/book" element={<ComingSoon title="Book a call" />} />
        <Route path="*" element={<ComingSoon title="Page not found" />} />
      </Route>
    </Routes>
  );
}
