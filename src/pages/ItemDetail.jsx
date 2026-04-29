import { useParams, useNavigate } from 'react-router-dom';
import Chip from '@mui/material/Chip';
import Header from '../components/Header/Header.jsx';
import items from '../data/items.json';
import { getItemBySlug, categoryColor } from '../utils/helpers.js';
import styles from './ItemDetail.module.css';

export default function ItemDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const item = getItemBySlug(items, slug);

  if (!item) {
    return (
      <>
        <Header />
        <div className={styles.notFound}>
          <span className={styles.notFoundCode}>404</span>
          <p className={styles.notFoundMsg}>Item not found in the catalog.</p>
          <button className={styles.backBtn} onClick={() => navigate('/')}>
            ← Back to Catalog
          </button>
        </div>
      </>
    );
  }

  const color = categoryColor(item.category);

  return (
    <>
      <Header />

      <main className={styles.main} style={{ '--accent': color }}>
        <div className={styles.container}>

          {/* ─── Back button ──────────────────────── */}
          <button className={styles.back} onClick={() => navigate(-1)}>
            ← Back to Catalog
          </button>

          <article className={styles.card}>

            {/* 1 ── Item name */}
            <h1 className={styles.name}>{item.itemname}</h1>

            {/* 2 ── Image */}
            <div className={styles.imageWrap}>
              <img
                src={item.image}
                alt={item.itemname}
                className={styles.image}
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop';
                }}
              />
            </div>

            {/* 3 ── Category label */}
            <div className={styles.categoryRow}>
              <Chip
                label={item.category}
                sx={{
                  backgroundColor: color,
                  color: '#0D0D13',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  height: '28px',
                  letterSpacing: '0.6px',
                  px: 0.5,
                }}
              />
              <span className={styles.dot} />
              <span className={styles.specCount}>
                {item.itemprops.length} spec{item.itemprops.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* ─── Divider ──────────────────────── */}
            <div className={styles.divider} />

            {/* 4 ── Iterate itemprops */}
            <section className={styles.specs}>
              <h2 className={styles.specsTitle}>
                Specifications
                <span className={styles.specsLine} />
              </h2>

              {item.itemprops.length === 0 ? (
                <p className={styles.noSpecs}>No specifications listed.</p>
              ) : (
                <div className={styles.specsGrid}>
                  {item.itemprops.map(({ label, value }) => (
                    <div key={label} className={styles.specCard}>
                      <span className={styles.specLabel}>{label}</span>
                      <span className={styles.specValue}>{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

          </article>
        </div>
      </main>
    </>
  );
}
