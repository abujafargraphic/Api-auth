import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthContext.jsx'
import { BrowserRouter } from 'react-router'
import ApiAuthProvider from './apiAuth/context/ApiAuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <ApiAuthProvider> 


    <App />
      </ApiAuthProvider>

    </AuthProvider>
    </BrowserRouter>
  
  </StrictMode>,
)
