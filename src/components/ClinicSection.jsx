/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { clinicsData } from '../Data/PetData';

export default function ClinicSection() {
  const [selectedDistrict, setSelectedDistrict] = useState('ທັງໝົດ');
  const [activeClinic, setActiveClinic] = useState(clinicsData[0]);

  const filteredClinics = selectedDistrict === 'ທັງໝົດ' 
    ? clinicsData 
    : clinicsData.filter(c => c.district === selectedDistrict);

  return (
    <section style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#059669', borderBottom: '2px solid #eee', paddingBottom: '10px', marginTop: 0 }}>🏥 ແນະນຳຄລີນິກຮັກສາສັດໃກ້ບ້ານ (ນະຄອນຫຼວງວຽງຈັນ)</h2>
      
      {/* ປຸ່ມເລືອກເມືອງ */}
      <div style={{ margin: '15px 0', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 'bold' }}>ເລືອກເມືອງ:</span>
        {['ທັງໝົດ', 'ໄຊເສດຖາ', 'ສີສັດຕະນາກ', 'ຈັນທະບູລີ'].map(district => (
          <button
            key={district}
            onClick={() => setSelectedDistrict(district)}
            style={{
              fontFamily: 'Noto Sans Lao, sans-serif',
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid #10b981',
              backgroundColor: selectedDistrict === district ? '#10b981' : 'white',
              color: selectedDistrict === district ? 'white' : '#10b981',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {district}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {/* ລາຍຊື່ຄລີນິກ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '450px', overflowY: 'auto' }}>
          {filteredClinics.map(clinic => (
            <div 
              key={clinic.id} 
              onClick={() => setActiveClinic(clinic)}
              style={{ 
                padding: '15px', borderRadius: '6px', 
                border: activeClinic.id === clinic.id ? '2px solid #10b981' : '1px solid #e5e7eb',
                backgroundColor: activeClinic.id === clinic.id ? '#f0fdf4' : 'white',
                cursor: 'pointer'
              }}
            >
              <h4 style={{ margin: '0 0 5px 0' }}>{clinic.name}</h4>
              <p style={{ margin: '3px 0', fontSize: '13px' }}>📍 {clinic.address}</p>
              <p style={{ margin: '3px 0', fontSize: '13px' }}>📞 ໂທ: {clinic.phone}</p>
            </div>
          ))}
        </div>

        {/* ແຜນທີ່ */}
        <div style={{ border: '1px solid #e5e7eb', borderRadius: '6px', padding: '15px', backgroundColor: '#f9fafb' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>🗺️ ແຜນທີ່: {activeClinic.name}</h3>
          <iframe src={activeClinic.embedUrl} width="100%" height="250px" style={{ border: 0 }} allowFullScreen="" loading="lazy"></iframe>
          <a href={activeClinic.mapUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textAlign: 'center', backgroundColor: '#2563eb', color: 'white', padding: '10px', borderRadius: '6px', textDecoration: 'none', marginTop: '10px', fontWeight: 'bold' }}>
            🗺️ ເປີດເບິ່ງໃນແອັບ Google Maps ຈິງ
          </a>
        </div>
      </div>
    </section>
  );
}