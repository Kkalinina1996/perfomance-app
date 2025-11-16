// src/ListItems.js

import React, { useState, useEffect } from 'react';

function ListItems() {
  // 1. Stāvokļa mainīgie
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // 2. TĪŠI RADĪTĀ KĻŪDA: useEffect tiek izsaukts katru reizi, kad mainās 'items'.
  // Tas rada liekus konsoles ierakstus un, potenciāli, lieku pārstrādi.
  useEffect(() => {
    console.log("Komponents ListItems atjaunināts/pārrenderēts");
  }, [items]); // <--- Kļūdainā atkarība: [items]

  // 3. Funkcija jauna elementa pievienošanai
  const addItem = () => {
    if (inputValue.trim() !== '') {
      setItems([...items, inputValue]); // Pievienot jaunu elementu
      setInputValue(''); // Notīrīt ievades lauku
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>Elementu saraksts</h2>
      
      {/* Ievades lauks */}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Ievadiet elementu"
        style={{ marginRight: '10px', padding: '8px' }}
      />
      
      {/* Pievienošanas poga */}
      <button onClick={addItem} style={{ padding: '8px 15px', cursor: 'pointer' }}>
        Pievienot
      </button>

      {/* Saraksta attēlošana */}
      <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '15px' }}>
        {items.map((item, index) => (
          <li key={index} style={{ marginBottom: '5px' }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListItems;