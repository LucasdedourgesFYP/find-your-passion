import React, { createContext, useContext, useEffect, useState } from 'react';
import { View, Text, Alert, ActivityIndicator } from 'react-native';
import * as Location from 'expo-location';

import type { LocationObject } from '@/types';

interface LocationContextType {
  location: LocationObject | null;
  isLoading: boolean;
  error: string | null;
  getCurrentLocation: () => Promise<LocationObject | null>;
  requestPermission: () => Promise<boolean>;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<LocationObject | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeLocation();
  }, []);

  const initializeLocation = async () => {
    try {
      setIsLoading(true);
      
      // Request permissions
      const hasPermission = await requestPermission();
      if (!hasPermission) {
        setError('Permission de localisation refusée');
        setIsLoading(false);
        return;
      }

      // Get current location
      const currentLocation = await getCurrentLocation();
      if (currentLocation) {
        setLocation(currentLocation);
      }
    } catch (error) {
      console.error('Location initialization error:', error);
      setError('Erreur lors de la récupération de la position');
    } finally {
      setIsLoading(false);
    }
  };

  const requestPermission = async (): Promise<boolean> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== Location.PermissionStatus.GRANTED) {
        Alert.alert(
          'Permission refusée',
          'L\'accès à la localisation est nécessaire pour vous montrer les activités proches.',
          [
            { text: 'Annuler', style: 'cancel' },
            { text: 'Ouvrir les paramètres', onPress: () => Location.requestForegroundPermissionsAsync() }
          ]
        );
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Permission request error:', error);
      return false;
    }
  };

  const getCurrentLocation = async (): Promise<LocationObject | null> => {
    try {
      const currentPosition = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      // Reverse geocode to get address
      const [address] = await Location.reverseGeocodeAsync({
        latitude: currentPosition.coords.latitude,
        longitude: currentPosition.coords.longitude,
      });

      return {
        latitude: currentPosition.coords.latitude,
        longitude: currentPosition.coords.longitude,
        address: address ? `${address.name || ''} ${address.street || ''}, ${address.city || ''}` : '',
        city: address?.city || '',
        country: address?.country || '',
        postalCode: address?.postalCode || '',
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('Get current location error:', error);
      return null;
    }
  };

  // Watch location updates
  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;

    const watchLocation = async () => {
      try {
        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.Balanced,
            timeInterval: 30000, // Update every 30 seconds
            distanceInterval: 100, // Update every 100 meters
          },
          (newLocation) => {
            setLocation((prevLocation) => {
              if (!prevLocation) return null;
              
              return {
                ...prevLocation,
                latitude: newLocation.coords.latitude,
                longitude: newLocation.coords.longitude,
                timestamp: new Date(),
              };
            });
          }
        );
      } catch (error) {
        console.error('Location watch error:', error);
      }
    };

    if (location) {
      watchLocation();
    }

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [location]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-900">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
          Récupération de votre position...
        </Text>
      </View>
    );
  }

  return (
    <LocationContext.Provider
      value={{
        location,
        isLoading,
        error,
        getCurrentLocation,
        requestPermission,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
