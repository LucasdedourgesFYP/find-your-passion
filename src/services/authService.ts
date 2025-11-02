import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import * as AuthSession from 'expo-auth-session';
import * as AppleAuthentication from 'expo-apple-authentication';

import type { User, ApiResponse } from '@/types';
import { API_CONFIG } from '@/config/api';

interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

class AuthService {
  private api = axios.create({
    baseURL: API_CONFIG.baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  constructor() {
    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            const newToken = await this.refreshToken();
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return this.api(originalRequest);
            }
          } catch (refreshError) {
            await this.logout();
            return Promise.reject(refreshError);
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response = await this.api.post<ApiResponse<LoginResponse>>('/auth/login', {
        email,
        password,
      });

      const { token, refreshToken, user } = response.data.data!;
      
      // Store tokens securely
      await this.storeTokens(token, refreshToken);
      
      return { token, refreshToken, user };
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Échec de la connexion');
    }
  }

  async register(userData: RegisterData): Promise<LoginResponse> {
    try {
      const response = await this.api.post<ApiResponse<LoginResponse>>('/auth/register', userData);

      const { token, refreshToken, user } = response.data.data!;
      
      // Store tokens securely
      await this.storeTokens(token, refreshToken);
      
      return { token, refreshToken, user };
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error('Échec de l\'inscription');
    }
  }

  async logout(): Promise<void> {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      if (token) {
        await this.api.post('/auth/logout', {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear stored tokens
      await this.clearTokens();
    }
  }

  async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = await SecureStore.getItemAsync('refresh_token');
      if (!refreshToken) return null;

      const response = await this.api.post<ApiResponse<{ token: string; refreshToken: string }>>(
        '/auth/refresh',
        { refreshToken }
      );

      const { token, refreshToken: newRefreshToken } = response.data.data!;
      await this.storeTokens(token, newRefreshToken);
      
      return token;
    } catch (error) {
      console.error('Token refresh error:', error);
      return null;
    }
  }

  async validateToken(token: string): Promise<boolean> {
    try {
      const response = await this.api.post<ApiResponse<{ valid: boolean }>>('/auth/validate', {
        token,
      });
      return response.data.data?.valid || false;
    } catch (error) {
      console.error('Token validation error:', error);
      return false;
    }
  }

  async sendMagicLink(email: string): Promise<void> {
    try {
      await this.api.post('/auth/magic-link', { email });
    } catch (error) {
      console.error('Magic link error:', error);
      throw new Error('Échec de l\'envoi du lien magique');
    }
  }

  async loginWithGoogle(): Promise<LoginResponse> {
    try {
      // Configure Google OAuth
      const redirectUri = AuthSession.makeRedirectUri({
        scheme: 'findyourpassion',
        path: 'oauth/google',
      });

      const authRequest = new AuthSession.AuthRequest({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        redirectUri,
        scopes: ['openid', 'profile', 'email'],
        responseType: AuthSession.ResponseType.Code,
      });

      const result = await authRequest.promptAsync({
        authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
      });

      if (result.type === 'success') {
        const response = await this.api.post<ApiResponse<LoginResponse>>('/auth/google', {
          code: result.params.code,
          redirectUri,
        });

        const { token, refreshToken, user } = response.data.data!;
        await this.storeTokens(token, refreshToken);
        
        return { token, refreshToken, user };
      }

      throw new Error('Google authentication cancelled');
    } catch (error) {
      console.error('Google login error:', error);
      throw new Error('Échec de la connexion avec Google');
    }
  }

  async loginWithApple(): Promise<LoginResponse> {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const response = await this.api.post<ApiResponse<LoginResponse>>('/auth/apple', {
        identityToken: credential.identityToken,
        authorizationCode: credential.authorizationCode,
        fullName: credential.fullName,
        email: credential.email,
      });

      const { token, refreshToken, user } = response.data.data!;
      await this.storeTokens(token, refreshToken);
      
      return { token, refreshToken, user };
    } catch (error: any) {
      if (error.code === 'ERR_CANCELED') {
        throw new Error('Apple authentication cancelled');
      }
      console.error('Apple login error:', error);
      throw new Error('Échec de la connexion avec Apple');
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      if (!token) return null;

      const response = await this.api.get<ApiResponse<User>>('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });

      return response.data.data || null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      if (!token) throw new Error('No authentication token');

      const response = await this.api.patch<ApiResponse<User>>(`/users/${userId}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return response.data.data!;
    } catch (error) {
      console.error('Profile update error:', error);
      throw new Error('Échec de la mise à jour du profil');
    }
  }

  async updatePreferences(userId: string, preferences: User['preferences']): Promise<User> {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      if (!token) throw new Error('No authentication token');

      const response = await this.api.patch<ApiResponse<User>>(
        `/users/${userId}/preferences`,
        preferences,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return response.data.data!;
    } catch (error) {
      console.error('Preferences update error:', error);
      throw new Error('Échec de la mise à jour des préférences');
    }
  }

  private async storeTokens(token: string, refreshToken: string): Promise<void> {
    try {
      await SecureStore.setItemAsync('auth_token', token);
      await SecureStore.setItemAsync('refresh_token', refreshToken);
    } catch (error) {
      console.error('Token storage error:', error);
      throw new Error('Failed to store authentication tokens');
    }
  }

  private async clearTokens(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync('auth_token');
      await SecureStore.deleteItemAsync('refresh_token');
    } catch (error) {
      console.error('Token cleanup error:', error);
    }
  }
}

export const authService = new AuthService();
