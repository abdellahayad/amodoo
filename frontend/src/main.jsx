import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {AuthProvider} from './features/auth/AuthContext.jsx'
import {BrowserRouter} from 'react-router-dom'
import ErrorBoundary from  './components/ErrorBoundary/Error-Boundary.jsx'
import  "./index.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary >
      <BrowserRouter >
        <AuthProvider >
          <App/>
        </AuthProvider >
      </BrowserRouter >
    </ErrorBoundary >
  </StrictMode>,
)
