import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Insurance } from './pages/Insurance';
import { Audit } from './pages/Audit';
import { Book } from './pages/Book';
import { Operators } from './pages/Operators';
import { Products } from './pages/Products';
import { Services } from './pages/Services';
import { Work } from './pages/Work';
import { About } from './pages/About';
import { Insights } from './pages/Insights';
import { InsightPost } from './pages/InsightPost';
import { ComingSoon } from './pages/ComingSoon';
import { Legal } from './pages/Legal';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/audit" element={<Audit />} />
        <Route path="/book" element={<Book />} />
        <Route path="/operators" element={<Operators />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<InsightPost />} />
        <Route path="/terms" element={<Legal doc="terms" />} />
        <Route path="/privacy" element={<Legal doc="privacy" />} />
        <Route path="*" element={<ComingSoon title="Page not found" />} />
      </Route>
    </Routes>
  );
}
