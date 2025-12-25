
import React, { createContext, useEffect } from 'react';
import { io } from 'socket.io-client';

export const SocketContext = createContext();

const BASE_URL = import.meta.env.VITE_BASE_URL;

let socket = null;
if (BASE_URL) {
  try {
    socket = io(BASE_URL);
  } catch (err) {
    // fail gracefully in dev if socket.io-client can't connect
    console.warn('Socket init failed:', err);
    socket = null;
  }
} else {
  // Avoid creating a socket with `undefined` URL which causes network errors
  console.warn('VITE_BASE_URL is not defined; socket connection disabled.');
}

const SocketProvider = ({ children }) => {
    useEffect(() => {
        if (!socket) return;

        socket.on('connect', () => {
            console.log('Connected to server');
        });

        socket.on('disconnect', () => {
            console.log('Disconnected from server');
        });

        return () => {
            if (!socket) return;
            socket.off('connect');
            socket.off('disconnect');
            socket.close();
        };
    }, []);

    return (
        <SocketContext.Provider value={{ socket }}>
            {children}
        </SocketContext.Provider>
    );
};

export default SocketProvider;