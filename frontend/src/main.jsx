import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from "./app.routes" // ✅ Fixed: './router' ki jagah './app.routes' kiya

import { AuthProvider } from "./features/auth/auth.context" // ✅ Path perfectly correct hai aapka
import "./style.scss"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)