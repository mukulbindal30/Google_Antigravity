'use client';

import Link from 'next/link';
import { useCollege } from '@/context/CollegeContext';
import styles from './Explore.module.css';

// Clear mock data for production
const mockDocuments: any[] = [];

export default function ExplorePage() {
  const { selectedCollege, availableColleges } = useCollege();
  
  // Get college name for display
  const collegeName = availableColleges.find(c => c.id === selectedCollege)?.name || 'All Colleges';

  // Filter documents
  const filteredDocs = mockDocuments.filter(doc => 
    selectedCollege === 'global' ? true : (doc.college === selectedCollege || doc.college === 'global')
  );

  return (
    <div className="page-container fade-in">
      <div className={styles.header}>
        <div className={styles.headerTitles}>
          <h1 className={styles.title}>Explore Documents</h1>
          <p className={styles.subtitle}>Currently viewing materials for: <strong>{collegeName}</strong></p>
        </div>
        
        <div className={styles.filters}>
          <select className={styles.filterSelect}>
            <option value="all">All Disciplines</option>
            <option value="cs">Computer Science</option>
            <option value="me">Mechanical Engineering</option>
            <option value="ee">Electrical Engineering</option>
            <option value="ce">Civil Engineering</option>
          </select>
          <select className={styles.filterSelect}>
            <option value="recent">Most Recent</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      {filteredDocs.length === 0 ? (
        <div className={styles.emptyState}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '2px' }}>
            COMING SOON
          </h2>
          <p>We are currently gathering the best engineering resources for {collegeName}. Check back shortly!</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredDocs.map(doc => (
            <Link href={`/document/${doc.id}`} key={doc.id} className={`${styles.docCard} glass-panel`}>
              <div className={styles.docThumbnail}>
                <span className={styles.pdfIcon}>PDF</span>
              </div>
              <div className={styles.docInfo}>
                <h3 className={styles.docTitle}>{doc.title}</h3>
                <p className={styles.docAuthor}>{doc.author}</p>
                <div className={styles.docMeta}>
                  <span className={styles.categoryBadge}>{doc.category.toUpperCase()}</span>
                  <span className={styles.views}>👁️ {doc.views}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
