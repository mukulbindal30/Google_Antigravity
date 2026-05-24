import Link from 'next/link';
import styles from './Document.module.css';

export default function DocumentPage({ params }: { params: { id: string } }) {
  // Mock document data
  const doc = { 
    id: params.id, 
    title: 'Introduction to Thermodynamics', 
    author: 'Yunus A. Çengel', 
    category: 'Mechanical Engineering', 
    views: '850', 
    date: 'Sep 28, 2024',
    description: 'A comprehensive guide to the core principles of thermodynamics, suitable for undergraduate engineering students.'
  };

  return (
    <div className="page-container fade-in">
      <div className={styles.header}>
        <div className={styles.backLink}>
          <Link href="/explore">← Back to Explore</Link>
        </div>
        <h1 className={styles.title}>{doc.title}</h1>
        <div className={styles.meta}>
          <span>By {doc.author}</span>
          <span>•</span>
          <span>{doc.category}</span>
          <span>•</span>
          <span>Uploaded {doc.date}</span>
          <span>•</span>
          <span>👁️ {doc.views} Views</span>
        </div>
        <p className={styles.description}>{doc.description}</p>
        
        <div className={styles.actions}>
          <button className="btn-primary">Download PDF</button>
          <button className="btn-secondary">Save to Collection</button>
        </div>
      </div>

      <div className={styles.viewerContainer}>
        {/* Placeholder for PDF Viewer */}
        <div className={styles.viewerPlaceholder}>
          <span className={styles.viewerIcon}>📄</span>
          <p>Interactive PDF Viewer</p>
          <p className={styles.viewerHint}>(The actual PDF would render here using react-pdf or an iframe)</p>
        </div>
      </div>
    </div>
  );
}
