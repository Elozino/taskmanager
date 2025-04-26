import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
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
      <ReactQueryDevtools initialIsOpen={process.env.NODE_ENV === 'development'} />
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
    </QueryClientProvider>
  </StrictMode>,
)
