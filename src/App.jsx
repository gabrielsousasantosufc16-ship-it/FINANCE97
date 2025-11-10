
import React, { useState } from 'react';

export default function App() {
  const [view, setView] = useState('dashboard');
  return (
    <div style={{ fontFamily: 'monospace', background: '#d4d0c8', height: '100vh', padding: '20px' }}>
      <h1>💾 Finance 97 - {view}</h1>
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => setView('dashboard')}>Dashboard</button>
        <button onClick={() => setView('transactions')}>Transações</button>
        <button onClick={() => setView('notes')}>Notas</button>
        <button onClick={() => setView('manual')}>Manual</button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <p>Aqui vai o conteúdo do app (manual, notas, transações, tema retrô)</p>
      </div>
    </div>
  );
}
