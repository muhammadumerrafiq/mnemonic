import { apiClient } from './apiClient';
import { User } from '../types';


export const authService = {
  /**
   * Registers a new account.
   */
  async register(email: string, password: string, fullName?: string): Promise<User> {
    return apiClient<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, full_name: fullName }),
    });
  },

  /**
   * Logs in a user, saving their JWT access token inside localStorage.
   */
  async login(email: string, password: string): Promise<string> {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await apiClient<{ access_token: string; token_type: string }>('/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    localStorage.setItem('mnemonic_token', response.access_token);
    return response.access_token;
  },

  /**
   * Gets current logged-in user details.
   */
  async getMe(): Promise<User> {
    return apiClient<User>('/auth/me');
  },

  /**
   * Cleans local credentials tokens on logout.
   */
  logout(): void {
    localStorage.removeItem('mnemonic_token');
  },
};
