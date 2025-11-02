import axios from 'axios';

import type { Activity, Category, SearchFilters, SearchResult, ApiResponse } from '@/types';
import { API_CONFIG } from '@/config/api';

class ActivityService {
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
    // Request interceptor for auth
    this.api.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized access
          this.handleUnauthorized();
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | null {
    // Get token from auth store or secure storage
    return null;
  }

  private handleUnauthorized() {
    // Clear auth state and redirect to login
    console.error('Unauthorized access');
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    try {
      const response = await this.api.get<ApiResponse<Category[]>>('/categories');
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Return mock data for development
      return this.getMockCategories();
    }
  }

  // Featured activities
  async getFeaturedActivities(params?: {
    location?: { latitude: number; longitude: number };
    limit?: number;
  }): Promise<Activity[]> {
    try {
      const response = await this.api.get<ApiResponse<Activity[]>>('/activities/featured', {
        params,
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching featured activities:', error);
      // Return mock data for development
      return this.getMockFeaturedActivities();
    }
  }

  // Popular activities
  async getPopularActivities(params?: {
    limit?: number;
  }): Promise<Activity[]> {
    try {
      const response = await this.api.get<ApiResponse<Activity[]>>('/activities/popular', {
        params,
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching popular activities:', error);
      // Return mock data for development
      return this.getMockActivities();
    }
  }

  // Nearby activities
  async getNearbyActivities(params: {
    latitude: number;
    longitude: number;
    radius: number; // in kilometers
    limit?: number;
  }): Promise<Activity[]> {
    try {
      const response = await this.api.get<ApiResponse<Activity[]>>('/activities/nearby', {
        params,
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching nearby activities:', error);
      // Return mock data for development
      return this.getMockActivities();
    }
  }

  // Search activities
  async searchActivities(filters: SearchFilters): Promise<SearchResult> {
    try {
      const response = await this.api.get<ApiResponse<SearchResult>>('/activities/search', {
        params: filters,
      });
      return response.data.data || { activities: [], totalCount: 0, hasMore: false };
    } catch (error) {
      console.error('Error searching activities:', error);
      // Return mock data for development
      return {
        activities: this.getMockActivities(),
        totalCount: 20,
        hasMore: true,
      };
    }
  }

  // Get activity by ID
  async getActivity(id: string): Promise<Activity | null> {
    try {
      const response = await this.api.get<ApiResponse<Activity>>(`/activities/${id}`);
      return response.data.data || null;
    } catch (error) {
      console.error('Error fetching activity:', error);
      // Return mock data for development
      return this.getMockActivity(id);
    }
  }

  // Mock data for development
  private getMockCategories(): Category[] {
    return [
      {
        id: '1',
        name: 'Sports & Fitness',
        slug: 'sports-fitness',
        icon: '🏃‍♂️',
        color: '#ef4444',
      },
      {
        id: '2',
        name: 'Art & Créativité',
        slug: 'art-creativity',
        icon: '🎨',
        color: '#3b82f6',
      },
      {
        id: '3',
        name: 'Cuisine',
        slug: 'cooking',
        icon: '👨‍🍳',
        color: '#f59e0b',
      },
      {
        id: '4',
        name: 'Musique',
        slug: 'music',
        icon: '🎵',
        color: '#8b5cf6',
      },
      {
        id: '5',
        name: 'Nature',
        slug: 'nature',
        icon: '🌿',
        color: '#10b981',
      },
      {
        id: '6',
        name: 'Technologie',
        slug: 'technology',
        icon: '💻',
        color: '#6366f1',
      },
      {
        id: '7',
        name: 'Bien-être',
        slug: 'wellness',
        icon: '🧘‍♀️',
        color: '#ec4899',
      },
      {
        id: '8',
        name: 'Photographie',
        slug: 'photography',
        icon: '📸',
        color: '#14b8a6',
      },
    ];
  }

  private getMockFeaturedActivities(): Activity[] {
    const activities = this.getMockActivities();
    return activities.slice(0, 5);
  }

  private getMockActivities(): Activity[] {
    return [
      {
        id: '1',
        title: 'Cours de cuisine italienne authentique',
        description: 'Apprenez à préparer des pâtes fraîches et des sauces traditionnelles italiennes avec un chef professionnel.',
        category: this.getMockCategories()[2],
        location: {
          id: '1',
          name: 'Atelier Cuisine Paris',
          address: '123 Rue de la Paix, Paris',
          coordinates: { latitude: 48.8566, longitude: 2.3522 },
          city: 'Paris',
          country: 'France',
          postalCode: '75002',
        },
        images: [
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
          'https://images.unsplash.com/photo-1547592180-85f173990554?w=400',
        ],
        price: { amount: 65, currency: 'EUR', type: 'per_person' },
        duration: 180,
        difficulty: 'easy',
        tags: ['cuisine', 'italien', 'pâtes', 'traditionnel'],
        host: {
          id: '1',
          name: 'Marco Rossi',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
          bio: 'Chef italien avec 15 ans d\'expérience',
          rating: 4.9,
          reviewCount: 127,
          verified: true,
          languages: ['fr', 'it', 'en'],
        },
        availability: [
          {
            id: '1',
            startTime: new Date('2024-01-15T14:00:00Z'),
            endTime: new Date('2024-01-15T17:00:00Z'),
            spotsAvailable: 6,
            spotsTotal: 8,
          },
        ],
        rating: 4.9,
        reviewCount: 127,
        capacity: 8,
        includes: ['Ingrédients', 'Recettes', 'Tablier', 'Boissons'],
        requirements: ['Aucune expérience requise'],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      },
      {
        id: '2',
        title: 'Séance de yoga au coucher du soleil',
        description: 'Rejoignez-nous pour une séance de yoga relaxante sur les toits de Paris avec vue sur la tour Eiffel.',
        category: this.getMockCategories()[6],
        location: {
          id: '2',
          name: 'Terrasse Yoga Paris',
          address: '45 Avenue de la Bourdonnais, Paris',
          coordinates: { latitude: 48.8584, longitude: 2.2945 },
          city: 'Paris',
          country: 'France',
          postalCode: '75007',
        },
        images: [
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
          'https://images.unsplash.com/photo-1506629905607-d405b93e4c5f?w=400',
        ],
        price: { amount: 25, currency: 'EUR', type: 'per_person' },
        duration: 90,
        difficulty: 'easy',
        tags: ['yoga', 'bien-être', 'coucher-soleil', 'plein-air'],
        host: {
          id: '2',
          name: 'Sophie Martin',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
          bio: 'Instructrice de yoga certifiée avec 8 ans d\'expérience',
          rating: 4.8,
          reviewCount: 89,
          verified: true,
          languages: ['fr', 'en'],
        },
        availability: [
          {
            id: '2',
            startTime: new Date('2024-01-15T18:30:00Z'),
            endTime: new Date('2024-01-15T20:00:00Z'),
            spotsAvailable: 10,
            spotsTotal: 15,
          },
        ],
        rating: 4.8,
        reviewCount: 89,
        capacity: 15,
        includes: ['Tapis de yoga', 'Eau', 'Huiles essentielles'],
        requirements: ['Tenue confortable'],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      },
    ];
  }

  private getMockActivity(id: string): Activity | null {
    const activities = this.getMockActivities();
    return activities.find((activity) => activity.id === id) || null;
  }
}

export const activityService = new ActivityService();
