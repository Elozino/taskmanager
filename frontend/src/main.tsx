import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App.tsx'
import { queryClient } from './config/tanstack-query.ts'
import './index.css'
import AuthContext from './context/AuthContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthContext>
        <App />
      </AuthContext>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
    </QueryClientProvider>
  </StrictMode>,
)
