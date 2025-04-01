import { FC } from 'react'
import { Outlet } from 'react-router-dom';

type Roles = 'admin' | 'user';

interface IPrivateRoutes {
  allowedRoles: Roles[]
}

const PrivateRoutes: FC<IPrivateRoutes> = ({ allowedRoles }) => {



  return <Outlet />
}

export default PrivateRoutes