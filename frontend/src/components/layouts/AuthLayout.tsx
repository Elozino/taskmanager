import { PropsWithChildren } from 'react'
import BrandLogo from '../brand/BrandLogo'
import ThemeToggle from '../theme/ThemeToggle'

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className='min-h-screen flex bg-mist transition-colors duration-300 dark:bg-[#0b0d14]'>
      <section className='w-screen min-h-screen md:w-[58vw] px-6 sm:px-10 lg:px-14 pt-8 pb-12'>
        <div className='flex items-center justify-between'>
          <BrandLogo />
          <ThemeToggle />
        </div>
        {children}
      </section>
      <section className='hidden md:flex relative w-[42vw] min-h-screen items-center justify-center overflow-hidden bg-ink px-8'>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(108,92,231,0.32),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(245,165,36,0.22),transparent_26%),radial-gradient(circle_at_55%_78%,rgba(20,184,166,0.28),transparent_32%)]' />
        <div className='relative w-full max-w-[520px]'>
          <div className='mb-8'>
            <p className='text-sm font-bold uppercase text-white/55'>Team velocity, beautifully controlled</p>
            <h1 className='mt-3 text-4xl xl:text-5xl font-extrabold text-white leading-tight'>
              Work moves clearer when every orbit is visible.
            </h1>
          </div>
          <img src="/auth-illustration.svg" alt="StellarOps mission board preview" className='w-full drop-shadow-[0_30px_80px_rgba(0,0,0,0.35)]' />
        </div>
      </section>
    </main>
  )
}

export default AuthLayout
