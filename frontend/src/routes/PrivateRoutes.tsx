import { FC } from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '@/context/AuthContext';
import { LoadingState } from '@/components/states/AsyncState';

export type Roles = 'admin' | 'member';

interface IPrivateRoutes {
  allowedRoles: Roles[]
}

const PrivateRoutes: FC<IPrivateRoutes> = ({ allowedRoles }) => {
  const { user, appLoading } = useAuthContext();

  if (appLoading) {
    return (
      <main className="min-h-screen bg-mist p-6 dark:bg-[#0b0d14]">
        <LoadingState
          title="Preparing StellarOps"
          description="Checking your session and permissions."
        />
      </main>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role as Roles)) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin/dashboard" : "/user/dashboard"}
        replace
      />
    );
  }

  return <Outlet />
}

export default PrivateRoutes
