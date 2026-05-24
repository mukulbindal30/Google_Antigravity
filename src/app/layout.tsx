import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';
import { CollegeProvider } from '@/context/CollegeContext';

export const metadata: Metadata = {
  title: 'EngPDFs - Engineering Academic Documents',
  description: 'Upload, discover, and view PDFs across various engineering disciplines like Computer Science, Civil, Mechanical, and Electrical.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <CollegeProvider>
          <Navbar />
          <main>
            {children}
          </main>
          <Chatbot />
        </CollegeProvider>
      </body>
    </html>
  );
}
