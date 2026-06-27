import { useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import SideMenu from './SideMenu'

const Navbar = ({ activeMenu }: { activeMenu: string }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false)
  return (
    <div className='flex gap-5 bg-white border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-99'>
      <button className="block lg:hidden text-black"
        onClick={() => setOpenSideMenu(!openSideMenu)}
      >
        {openSideMenu ? (
          <HiOutlineX size={25} />
        ) : (
          <HiOutlineMenu size={25} />
        )}
      </button>
      <div className='flex items-center gap-2'>
        <div className='size-7 rounded-md bg-primary flex items-center justify-center'>
          <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
            <path d="M9 16.5L13.5 21L23 11" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-gray-900">TaskFlow</h2>
      </div>
      {
        openSideMenu && (
          <div className="fixed top-[41px] -ml-4 bg-white">
            <SideMenu activeMenu={activeMenu} />
          </div>
        )
      }
    </div>
  )
}

export default Navbar