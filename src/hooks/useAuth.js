import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

// Hook untuk menggunakan context autentikasi
export const useAuth = () => {
  return useContext(AuthContext);
};

export default useAuth;