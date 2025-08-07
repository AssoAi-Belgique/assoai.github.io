import React from 'react';

const PersonnelManagement = () => {
  return (
    <div>
      <h2>Gestion du Personnel</h2>
      <p>
        Ici, vous pourrez gérer les profils de vos employés, suivre les présences, les maladies et les absences.
      </p>
      {/* Placeholder for future implementation */}
      <button>Ajouter un employé</button>
      <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ccc' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Nom</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Statut</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Example Row */}
          <tr>
            <td style={{ padding: '10px' }}>Jean Dupont</td>
            <td style={{ padding: '10px' }}>CDI</td>
            <td style={{ padding: '10px' }}>
              <button>Voir</button>
              <button>Modifier</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PersonnelManagement;
