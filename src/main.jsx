import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import { CategoryProvider } from './context/CategoryContext'
import { TestimonialsProvider } from './context/TestimonialsContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <AuthProvider>
        <CategoryProvider>
          <CartProvider>
            <TestimonialsProvider>
              <App />
            </TestimonialsProvider>
          </CartProvider>
        </CategoryProvider>
      </AuthProvider>
    </ToastProvider>
  </StrictMode>,
)

