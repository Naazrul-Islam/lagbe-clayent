import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'

import { RouterProvider } from 'react-router'

import router from './route/Router.jsx'
import { AuthProvider } from './route/provider/AuthProvider.jsx'
import Navbar from './component/Navber.jsx'
import ModernFooter from './component/ModernFooter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>


   <AuthProvider>
    {/* <Navbar></Navbar> */}
     <RouterProvider router={router} />
     {/* <ModernFooter></ModernFooter> */}
   </AuthProvider>
  </StrictMode>,
)
