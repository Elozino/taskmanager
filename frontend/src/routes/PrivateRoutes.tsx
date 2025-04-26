import { FC } from 'react'
import { Outlet } from 'react-router-dom';

export type Roles = 'admin' | 'member';

interface IPrivateRoutes {
  allowedRoles: Roles[]
}

const PrivateRoutes: FC<IPrivateRoutes> = ({ allowedRoles }) => {

  // if(!allowedRoles.includes('admin')) {
  //   return <h1>Access Denied</h1>
  // }

  return <Outlet />
}

export default PrivateRoutes