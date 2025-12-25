import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css'; // ✅ IMPORTANT (Tailwind)
import UserContext from './context/UserContext';
import CaptainContext from './context/CapatainContext';
import SocketProvider from './context/SocketContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserContext>
      <CaptainContext>
        <SocketProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </SocketProvider>
      </CaptainContext>
    </UserContext>
  </React.StrictMode>
);
