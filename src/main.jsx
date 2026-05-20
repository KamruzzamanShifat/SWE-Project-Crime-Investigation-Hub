import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import Router from './components/routes/router.jsx'
import '@fontsource/cinzel-decorative/700.css';
import Authprovider from './provider/authprovider.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Authprovider>
    <RouterProvider router={Router} />
    </Authprovider>
  </StrictMode>,
)
