'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCollege } from '@/context/CollegeContext';
import styles from './Login.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [college, setCollege] = useState('global');
  
  const { setIsLoggedIn, setSelectedCollege, availableColleges } = useCollege();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    setIsLoggedIn(true);
    setSelectedCollege(college);
    router.push('/explore');
  };

  return (
    <div className="page-container fade-in">
      <div className={styles.loginContainer}>
        <div className={styles.loginHeader}>
          <h1>Welcome Back</h1>
          <p>Login to access your college's engineering materials</p>
        </div>

        <form onSubmit={handleLogin} className={styles.loginForm}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu" 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="college">Your College</label>
            <select 
              id="college" 
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            >
              {availableColleges.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
