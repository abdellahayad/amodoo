import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import "./styles/global.css"
import {Link,Routes,Route} from 'react-router-dom'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <li><Link to="/trips">Trips</Link></li>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
