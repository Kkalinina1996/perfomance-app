// src/App.js

import React from 'react';
import ListItems from './ListItems'; // Importēt jauno komponentu
import './App.css'; 

function App() {
  return (
    <div className="App" style={{ textAlign: 'center', paddingTop: '50px' }}>
      <h1>Veiktspējas Analīzes Lietotne</h1>
      <div style={{ display: 'inline-block', textAlign: 'left' }}>
        <ListItems />
      </div>
    </div>
  );
}

export default App;