import { useAuthContext } from '@/context/AuthContext'
import { PropsWithChildren } from 'react'
import Navbar from '../menubars/Navbar'
import SideMenu from '../menubars/SideMenu'

const DashboardLayout = ({ children, activeMenu }: PropsWithChildren & { activeMenu: string }) => {
  const { user } = useAuthContext()
  return (
    <div>
      <Navbar activeMenu={activeMenu} />
      {user && (
        <div className="flex">
          <div className='max-[100opx]:hidden'>
            <SideMenu activeMenu={activeMenu} />
          </div>
          <div className='grow mx-5'>{children}</div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayout