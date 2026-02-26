import { useState } from 'react';
import './App.css';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';

function App() {
  return (
    <div className="split-screen-container">
      <LeftPanel />
      <RightPanel />
    </div>
  );
}

export default App;