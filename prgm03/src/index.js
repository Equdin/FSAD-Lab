import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Header';
import Info from './Info';
import Education from './Education';
import './Resume.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Header />
    <Info />
    <Education />
  </React.StrictMode>
);
