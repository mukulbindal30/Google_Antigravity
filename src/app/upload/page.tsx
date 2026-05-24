import styles from './Upload.module.css';

export default function UploadPage() {
  return (
    <div className="page-container fade-in">
      <div className={styles.uploadContainer}>
        <h1 className={styles.title}>Upload Document</h1>
        <p className={styles.subtitle}>Share your knowledge with the engineering community.</p>
        
        <form className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="title">Document Title</label>
            <input type="text" id="title" required placeholder="e.g. Introduction to Thermodynamics" />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="discipline">Engineering Discipline</label>
            <select id="discipline" required>
              <option value="">Select a discipline</option>
              <option value="cs">Computer Science</option>
              <option value="me">Mechanical Engineering</option>
              <option value="ee">Electrical Engineering</option>
              <option value="ce">Civil Engineering</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>PDF File</label>
            <div className={styles.fileDropZone}>
              <div className={styles.dropZoneContent}>
                <span className={styles.uploadIcon}>📄</span>
                <p>Drag and drop your PDF here</p>
                <p className={styles.fileHint}>or click to browse files (Max 50MB)</p>
                <input type="file" accept="application/pdf" className={styles.fileInput} required />
              </div>
            </div>
          </div>

          <button type="button" className="btn-primary" style={{width: '100%', marginTop: '1rem'}}>
            Upload Document
          </button>
        </form>
      </div>
    </div>
  );
}
