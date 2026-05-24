'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type CollegeContextType = {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  selectedCollege: string;
  setSelectedCollege: (value: string) => void;
  availableColleges: { id: string; name: string }[];
};

const defaultColleges = [
  { id: 'global', name: 'Global (All Colleges)' },
  { id: 'jmi', name: 'Jamia Millia Islamia' },
  { id: 'iitd', name: 'IIT Delhi' },
  { id: 'dtu', name: 'Delhi Technological University' },
  { id: 'nsut', name: 'Netaji Subhas University of Technology' },
];

const CollegeContext = createContext<CollegeContextType | undefined>(undefined);

export function CollegeProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState('global');

  return (
    <CollegeContext.Provider value={{ 
      isLoggedIn, 
      setIsLoggedIn, 
      selectedCollege, 
      setSelectedCollege,
      availableColleges: defaultColleges
    }}>
      {children}
    </CollegeContext.Provider>
  );
}

export function useCollege() {
  const context = useContext(CollegeContext);
  if (context === undefined) {
    throw new Error('useCollege must be used within a CollegeProvider');
  }
  return context;
}
