import { login } from '../Services/AuthService';

export function useLogin() {

  const loginUser = async (email, password) => {
    try {
      const token = await login({ email, password });
      if (token) {
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  return { login: loginUser };
}