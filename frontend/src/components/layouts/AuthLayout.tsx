import { PropsWithChildren } from 'react'

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className='flex'>
      <section className='w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12'>
        <div className='flex items-center gap-2.5'>
          <div className='size-8 rounded-lg bg-primary flex items-center justify-center'>
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path d="M9 16.5L13.5 21L23 11" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h2 className='text-lg font-semibold text-gray-900'>TaskFlow</h2>
        </div>
        {children}
      </section>
      <section className='hidden md:flex w-[40vw] h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 overflow-hidden px-8'>
        <img src="/auth-illustration.svg" alt="Task management illustration" className='w-64 lg:w-[85%] max-w-md' />
      </section>
    </main>
  )
}

export default AuthLayout