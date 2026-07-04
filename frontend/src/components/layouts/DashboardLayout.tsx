import { useAuthContext } from '@/context/AuthContext'
import { PropsWithChildren } from 'react'
import Navbar from '../menubars/Navbar'
import SideMenu from '../menubars/SideMenu'

const DashboardLayout = ({ children, activeMenu }: PropsWithChildren & { activeMenu: string }) => {
  const { user } = useAuthContext()
  return (
    <div className='min-h-screen bg-[linear-gradient(180deg,#f6f6fc_0%,#ffffff_42%,#f6f6fc_100%)] transition-colors duration-300 dark:bg-[linear-gradient(180deg,#0b0d14_0%,#10121b_48%,#0b0d14_100%)]'>
      <Navbar activeMenu={activeMenu} />
      {user && (
        <div className="flex">
          <div className='hidden lg:block'>
            <SideMenu activeMenu={activeMenu} />
          </div>
          <div className='grow mx-4 lg:mx-6 xl:mx-8'>{children}</div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayout
