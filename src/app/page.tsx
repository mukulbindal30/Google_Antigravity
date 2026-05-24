import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const categories = [
    { id: 'cs', name: 'Computer Science', icon: '💻', count: 120 },
    { id: 'ee', name: 'Electrical Eng.', icon: '⚡', count: 85 },
    { id: 'me', name: 'Mechanical Eng.', icon: '⚙️', count: 94 },
    { id: 'ce', name: 'Civil Eng.', icon: '🏗️', count: 67 },
  ];

  return (
    <div className="page-container fade-in">
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          The Open Library for <span className="gradient-text">Engineering</span> Academics
        </h1>
        <p className={styles.heroSubtitle}>
          Discover, upload, and organize research papers, textbooks, and notes across all major engineering disciplines.
        </p>
        <div className={styles.heroActions}>
          <Link href="/explore" className="btn-primary">Browse Documents</Link>
          <Link href="/upload" className="btn-secondary">Upload a PDF</Link>
        </div>
      </section>

      <section className={styles.categoriesSection}>
        <h2 className={styles.sectionTitle}>Browse by Discipline</h2>
        <div className={styles.categoriesGrid}>
          {categories.map(cat => (
            <Link href={`/explore?category=${cat.id}`} key={cat.id} className={`${styles.categoryCard} glass-panel`}>
              <div className={styles.categoryIcon}>{cat.icon}</div>
              <h3 className={styles.categoryName}>{cat.name}</h3>
              <p className={styles.categoryCount}>{cat.count} documents</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
