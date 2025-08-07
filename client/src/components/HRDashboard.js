import React from 'react';

const HRDashboard = () => {
  return (
    <div>
      <h2>Tableau de Bord RH</h2>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
          <h3>Employés Actifs</h3>
          <p>12</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
          <h3>Contrats en attente</h3>
          <p>3</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
          <h3>Bénévoles</h3>
          <p>25</p>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;
