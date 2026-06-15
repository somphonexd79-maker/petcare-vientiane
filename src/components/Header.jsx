/* eslint-disable no-unused-vars */
import React from 'react';

export default function Header() {
  return (
    <header style={{ backgroundColor: '#10b981', color: 'white', padding: '20px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h1 style={{ margin: 0, fontSize: '28px' }}>🐱 PetCare Vientiane 🐶</h1>
      <p style={{ margin: '5px 0 0 0', opacity: 0.9 }}>ເວັບໄຊໃຫ້ຄວາມຮູ້ການຮັກສາສັດ ແລະ ແນະນຳຄລີນິກໃກ້ບ້ານທ່ານ ໃນນະຄອນຫຼວງວຽງຈັນ</p>
    </header>
  );
}