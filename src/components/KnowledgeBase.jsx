/* eslint-disable no-unused-vars */
import React from 'react';
import { articlesData } from '../Data/PetData';

export default function KnowledgeBase() {
  return (
    <section style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#059669', borderBottom: '2px solid #eee', paddingBottom: '10px', marginTop: 0 }}>
        📚 ຄັງຄວາມຮູ້ກ່ຽວກັບການເບິ່ງແຍງ ແລະ ຮັກສາສັດ
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '15px' }}>
        
        {articlesData.map((article) => (
          <div key={article.id} style={{ border: '1px solid #e5e7eb', padding: '15px', borderRadius: '6px', backgroundColor: '#f9fafb' }}>
            <span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '3px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
              {article.category}
            </span>
            <h3 style={{ margin: '10px 0', fontSize: '18px', color: '#111827' }}>
              {article.title}
            </h3>
            <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: '1.5', margin: 0,whiteSpace: 'pre-line' }}>
              {article.content}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}