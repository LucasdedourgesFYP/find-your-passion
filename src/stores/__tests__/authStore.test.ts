import { renderHook, act } from '@testing-library/react-hooks';
import { useAuthStore } from '../authStore';

// Mock the auth service
jest.mock('@/services/authService', () => ({
  authService: {
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
    refreshToken: jest.fn(),
    validateToken: jest.fn(),
    loginWithGoogle: jest.fn(),
    loginWithApple: jest.fn(),
    sendMagicLink: jest.fn(),
    getCurrentUser: jest.fn(),
    updateProfile: jest.fn(),
    updatePreferences: jest.fn(),
  },
}));

describe('AuthStore', () => {
  beforeEach(() => {
    // Clear the store before each test
    const { result } = renderHook(() => useAuthStore());
    act(() => {
      result.current.clearAuth();
    });
  });

  it('should have initial state', () => {
    const { result } = renderHook(() => useAuthStore());

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.token).toBeNull();
  });

  it('should set user', () => {
    const { result } = renderHook(() => useAuthStore());
    const mockUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      preferences: {
        categories: [],
        priceRange: [0, 100],
        locationRadius: 10,
        notifications: {
          push: true,
          email: true,
          sms: false,
          bookings: true,
          promotions: false,
        },
        theme: 'auto',
      },
      loyaltyPoints: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    act(() => {
      result.current.setUser(mockUser);
    });

    expect(result.current.user).toEqual(mockUser);
  });

  it('should set loading state', () => {
    const { result } = renderHook(() => useAuthStore());

    act(() => {
      result.current.setLoading(true);
    });

    expect(result.current.isLoading).toBe(true);

    act(() => {
      result.current.setLoading(false);
    });

    expect(result.current.isLoading).toBe(false);
  });

  it('should handle login', async () => {
    const { result } = renderHook(() => useAuthStore());
    const mockResponse = {
      user: {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        preferences: {
          categories: [],
          priceRange: [0, 100],
          locationRadius: 10,
          notifications: {
            push: true,
            email: true,
            sms: false,
            bookings: true,
            promotions: false,
          },
          theme: 'auto',
        },
        loyaltyPoints: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      token: 'mock-token',
      refreshToken: 'mock-refresh-token',
    };

    const { authService } = require('@/services/authService');
    authService.login.mockResolvedValue(mockResponse);

    await act(async () => {
      await result.current.login('test@example.com', 'password');
    });

    expect(result.current.user).toEqual(mockResponse.user);
    expect(result.current.token).toBe(mockResponse.token);
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.isLoading).toBe(false);
  });

  it('should handle login error', async () => {
    const { result } = renderHook(() => useAuthStore());
    const { authService } = require('@/services/authService');
    authService.login.mockRejectedValue(new Error('Login failed'));

    await expect(
      act(async () => {
        await result.current.login('test@example.com', 'wrong-password');
      })
    ).rejects.toThrow('Login failed');

    expect(result.current.isLoading).toBe(false);
  });

  it('should handle logout', async () => {
    const { result } = renderHook(() => useAuthStore());

    // First login
    const mockResponse = {
      user: {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        preferences: {
          categories: [],
          priceRange: [0, 100],
          locationRadius: 10,
          notifications: {
            push: true,
            email: true,
            sms: false,
            bookings: true,
            promotions: false,
          },
          theme: 'auto',
        },
        loyaltyPoints: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      token: 'mock-token',
      refreshToken: 'mock-refresh-token',
    };

    const { authService } = require('@/services/authService');
    authService.login.mockResolvedValue(mockResponse);

    await act(async () => {
      await result.current.login('test@example.com', 'password');
    });

    expect(result.current.isAuthenticated).toBe(true);

    // Then logout
    authService.logout.mockResolvedValue(undefined);

    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should clear auth state', () => {
    const { result } = renderHook(() => useAuthStore());

    // Set some initial state
    act(() => {
      result.current.setUser({
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        preferences: {
          categories: [],
          priceRange: [0, 100],
          locationRadius: 10,
          notifications: {
            push: true,
            email: true,
            sms: false,
            bookings: true,
            promotions: false,
          },
          theme: 'auto',
        },
        loyaltyPoints: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      result.current.setToken('mock-token');
    });

    expect(result.current.user).not.toBeNull();
    expect(result.current.token).toBe('mock-token');
    expect(result.current.isAuthenticated).toBe(true);

    // Clear auth
    act(() => {
      result.current.clearAuth();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });
});
