import Chip from '@mui/material/Chip';
import { categoryColor } from '../../utils/helpers.js';
import ItemCard from '../ItemCard/ItemCard.jsx';
import styles from './CategorySection.module.css';

const CATEGORY_ICONS = {
  Cars: '🚗',
  Bikes: '🏍️',
  Phones: '📱',
  Computers: '💻',
};

export default function CategorySection({ category, items }) {
  const color = categoryColor(category);
  const icon = CATEGORY_ICONS[category] ?? '📦';

  return (
    <section
      id={`category-${category.toLowerCase()}`}
      className={styles.section}
      style={{ '--accent': color }}
    >
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.icon}>{icon}</span>
          <h2 className={styles.title}>{category}</h2>
          <Chip
            label={`${items.length} items`}
            size="small"
            sx={{
              backgroundColor: 'transparent',
              border: `1px solid ${color}`,
              color: color,
              fontWeight: 600,
              fontSize: '0.7rem',
              height: '22px',
            }}
          />
        </div>
        <div className={styles.accent} />
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <ItemCard key={item.itemname} item={item} />
        ))}
      </div>
    </section>
  );
}
