import { useNavigate } from 'react-router-dom';
import Chip from '@mui/material/Chip';
import { slugify, categoryColor } from '../../utils/helpers.js';
import styles from './ItemCard.module.css';

export default function ItemCard({ item }) {
  const navigate = useNavigate();
  const color = categoryColor(item.category);
  const slug = slugify(item.itemname);

  function handleClick() {
    navigate(`/item/${slug}`);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }

  return (
    <article
      className={styles.card}
      style={{ '--accent': color }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${item.itemname}`}
    >
      <div className={styles.imageWrapper}>
        <img
          src={item.image}
          alt={item.itemname}
          className={styles.image}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';
          }}
        />
        <div className={styles.overlay} />
        <div className={styles.chipWrapper}>
          <Chip
            label={item.category}
            size="small"
            sx={{
              backgroundColor: color,
              color: '#0D0D13',
              fontWeight: 700,
              fontSize: '0.65rem',
              height: '20px',
              letterSpacing: '0.5px',
            }}
          />
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{item.itemname}</h3>
        {item.itemprops.length > 0 && (
          <p className={styles.preview}>
            {item.itemprops[0].label}:{' '}
            <span className={styles.previewValue}>{item.itemprops[0].value}</span>
          </p>
        )}
        <span className={styles.cta}>View Details →</span>
      </div>

      <div className={styles.glow} />
    </article>
  );
}
