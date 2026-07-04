/* eslint-disable react-refresh/only-export-components */
import { getItem, removeItem, setItem } from '@/config/storage';
import { GetProfileResponse, useGetProfile } from '@/service/hooks/auth.service';
import React, { PropsWithChildren, useEffect, useState } from 'react'

export type User = GetProfileResponse & { token?: string, role: string }
interface IAuthContext {
  user: User | null,
  appLoading: boolean,
  updateUser: (userData: GetProfileResponse & { token?: string }) => void,
  clearUser: () => void;
}
const AuthContextBase = React.createContext<IAuthContext | null>(null)

const AuthContext = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null);
  const [appLoading, setAppLoading] = useState(true);

  const { data, isError } = useGetProfile();

  useEffect(() => {
    if (user) return;

    const accessToken = getItem('token');

    if (!accessToken) {
      setAppLoading(false);
      return;
    }

    if (data) {
      setUser(data);
      setAppLoading(false);
      return;
    }

    if (isError) {
      setUser(null);
      removeItem('token');
      setAppLoading(false);
    }
  }, [data, isError, user])

  const updateUser = (userData: GetProfileResponse & { token?: string }) => {
    setUser(userData);
    if (userData.token) {
      setItem('token', userData.token);
    }
  }

  const clearUser = () => {
    setUser(null);
    removeItem('token');
  }

  return (
    <AuthContextBase.Provider
      value={{
        user,
        appLoading,
        updateUser,
        clearUser
      }}
    >
      {children}
    </AuthContextBase.Provider>
  )
}

export default AuthContext

export const useAuthContext = () => {
  const context = React.useContext(AuthContextBase)

  if (!context) {
    throw new Error('useAuthContext must be used within a AuthContextProvider')
  }

  return context
}
