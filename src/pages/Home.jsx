import { useState, useRef } from 'react';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Header from '../components/Header/Header.jsx';
import CategorySection from '../components/CategorySection/CategorySection.jsx';
import items from '../data/items.json';
import { groupByCategory, categoryColor, CATEGORY_ORDER } from '../utils/helpers.js';
import styles from './Home.module.css';

const grouped = groupByCategory(items);

// Sort categories by the preferred order, then alphabetically for any extras
const categories = [
  ...CATEGORY_ORDER.filter((c) => grouped[c]),
  ...Object.keys(grouped).filter((c) => !CATEGORY_ORDER.includes(c)).sort(),
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(categories[0]);
  const tabsRef = useRef(null);

  function scrollToCategory(category) {
    setActiveTab(category);
    const el = document.getElementById(`category-${category.toLowerCase()}`);
    if (el) {
      const headerHeight = 64 + 60; // sticky header + sticky tabs
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  return (
    <>
      <Header />

      {/* ─── Sticky category tabs ─────────────────── */}
      <div className={styles.tabsBar} ref={tabsRef}>
        <div className={styles.tabsInner}>
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            const color = categoryColor(cat);
            return (
              <button
                key={cat}
                className={styles.tabBtn}
                style={{ '--accent': color }}
                data-active={isActive}
                onClick={() => scrollToCategory(cat)}
                aria-label={`Jump to ${cat} section`}
              >
                {cat}
                <span className={styles.tabCount}>{grouped[cat].length}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── Main content ─────────────────────────── */}
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.hero}>
            <h1 className={styles.heroTitle}>
              Explore the <span className={styles.heroAccent}>Catalog</span>
            </h1>
            <p className={styles.heroSub}>
              {items.length} items across {categories.length} categories
            </p>
          </div>

          {categories.map((category, i) => (
            <div key={category}>
              <CategorySection
                category={category}
                items={grouped[category]}
              />
              {i < categories.length - 1 && (
                <Divider
                  sx={{
                    borderColor: 'var(--card-border)',
                    borderStyle: 'dashed',
                    opacity: 0.5,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <p>DMC Catalog — Built with React + Vite</p>
      </footer>
    </>
  );
}
