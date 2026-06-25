import React from 'react';
import ReactDOM from 'react-dom/client';
import './core/styles/index.css';
import App from './App.jsx';
import { Provider } from 'react-redux';
import { Toaster } from 'sonner';
import { store, persistor } from './core/redux/store.js';
import { PersistGate } from 'redux-persist/integration/react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Toaster richColors position="bottom-right" closeButton />
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>,
);
