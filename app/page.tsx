import React from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';

const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to ZenUltim8</h1>
        <p>Your ultimate solution for zen productivity.</p>
      </header>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);

export default App;