import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import App from './App.jsx';
import { AppointmentProvider } from './context/AppointmentContext.jsx';
ReactDOM.createRoot(document.getElementById('root')).render(
  <HashRouter><AppointmentProvider><App /></AppointmentProvider></HashRouter>
);
