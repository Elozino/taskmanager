import { useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import SideMenu from './SideMenu'
import BrandLogo from '../brand/BrandLogo'
import ThemeToggle from '../theme/ThemeToggle'

const Navbar = ({ activeMenu }: { activeMenu: string }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false)
  return (
    <div className='flex items-center gap-4 bg-white/80 border-b border-black/5 backdrop-blur-xl py-4 px-5 lg:px-7 sticky top-0 z-99 shadow-sm shadow-black/5 transition-colors duration-300 dark:bg-[#10121b]/86 dark:border-white/10 dark:shadow-black/30'>
      <button className="block lg:hidden text-ink rounded-lg border border-black/10 p-2 dark:text-white dark:border-white/10"
        onClick={() => setOpenSideMenu(!openSideMenu)}
      >
        {openSideMenu ? (
          <HiOutlineX size={25} />
        ) : (
          <HiOutlineMenu size={25} />
        )}
      </button>
      <BrandLogo />
      <div className='ml-auto hidden sm:flex items-center gap-2 rounded-full bg-tealcore/10 px-3 py-1.5 text-xs font-bold text-tealcore'>
        <span className='size-2 rounded-full bg-tealcore shadow-[0_0_0_4px_rgba(20,184,166,0.14)]' />
        Live workspace
      </div>
      <ThemeToggle />
      {
        openSideMenu && (
          <div className="fixed top-[72px] left-0 shadow-2xl shadow-black/30">
            <SideMenu activeMenu={activeMenu} />
          </div>
        )
      }
    </div>
  )
}

export default Navbar
