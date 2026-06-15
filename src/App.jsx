/* eslint-disable no-unused-vars */
import React from 'react';
import Header from './components/Header';
import KnowledgeBase from './components/KnowledgeBase';
import ClinicSection from './components/ClinicSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ fontFamily: 'Noto Sans Lao, sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', color: '#1f2937' }}>
      <Header />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
        <KnowledgeBase />
        <ClinicSection />
      </div>

      <Footer />
    </div>
  );
}