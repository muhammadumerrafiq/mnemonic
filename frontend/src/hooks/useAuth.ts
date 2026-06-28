import { useAuthContext } from '../context/AuthContext';

/**
 * Custom hook to access credentials, user profiles, and session events.
 */
export function useAuth() {
  const { user, token, isAuthenticated, isLoading, login, register, logout } = useAuthContext();
  
  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout
  };
}
export default useAuth;
