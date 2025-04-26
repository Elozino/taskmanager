import { PropsWithChildren } from 'react'

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className='flex'>
      <section className='w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12'>
        <h2 className='text-lg font-medium text-black'>Task Manager</h2>
        {children}
      </section>
      <section className='hided md:flex w-[40vw] h-screen items-center justify-center bg-blue-50 bg-no-repeat bg-cover bg-center overflow-hidden px-8'>
        <img src="" alt="" className='w-64 lg:w-[90%]' />
      </section>
    </main>
  )
}

export default AuthLayout