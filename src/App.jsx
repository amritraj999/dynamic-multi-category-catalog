import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ItemDetail from './pages/ItemDetail.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/item/:slug" element={<ItemDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      color: 'var(--text-muted)',
    }}>
      <span style={{ fontSize: '4rem' }}>404</span>
      <p style={{ fontSize: '1.2rem' }}>Page not found.</p>
      <a href="/" style={{ color: 'var(--phones)', textDecoration: 'underline' }}>Back to Catalog</a>
    </div>
  );
}
