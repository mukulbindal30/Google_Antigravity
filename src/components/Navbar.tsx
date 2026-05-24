'use client';

import Link from 'next/link';
import { useCollege } from '@/context/CollegeContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { isLoggedIn, setIsLoggedIn, selectedCollege, setSelectedCollege, availableColleges } = useCollege();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSelectedCollege('global');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className="gradient-text">Eng</span>PDFs
        </Link>
        
        <div className={styles.searchContainer}>
          <input 
            type="text" 
            placeholder="Search papers, textbooks..." 
            className={styles.searchInput}
          />
        </div>

        <div className={styles.links}>
          <Link href="/explore" className={styles.navLink}>Explore</Link>
          
          {isLoggedIn ? (
            <>
              <div className={styles.collegeSelector}>
                <select 
                  value={selectedCollege} 
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className={styles.collegeSelect}
                >
                  {availableColleges.map(college => (
                    <option key={college.id} value={college.id}>
                      {college.name}
                    </option>
                  ))}
                </select>
              </div>
              <Link href="/upload" className="btn-primary">Upload PDF</Link>
              <button onClick={handleLogout} className="btn-secondary" style={{padding: '0.5rem 1rem'}}>Logout</button>
            </>
          ) : (
            <Link href="/login" className="btn-primary">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
