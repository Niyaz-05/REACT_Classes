import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PropsExample from './PropsExample.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PropsExample name="Niyaz" role="frontend developer" />
    <PropsExample name="Kiran" role="java developer"/>
  </StrictMode>,
)
