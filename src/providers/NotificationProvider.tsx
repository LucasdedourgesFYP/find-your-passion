import React, { createContext, useContext, useEffect, useState } from 'react';
import { View, Text, Alert, ActivityIndicator, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

import { notificationService } from '@/services/notificationService';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

interface NotificationContextType {
  expoPushToken: string | null;
  notification: Notifications.Notification | null;
  isLoading: boolean;
  error: string | null;
  requestPermissions: () => Promise<boolean>;
  scheduleNotification: (options: ScheduleNotificationOptions) => Promise<string | null>;
  cancelNotification: (identifier: string) => Promise<void>;
  cancelAllNotifications: () => Promise<void>;
}

interface ScheduleNotificationOptions {
  title: string;
  body: string;
  data?: { [key: string]: any };
  trigger: Notifications.NotificationTriggerInput;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<Notifications.Notification | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeNotifications();
  }, []);

  const initializeNotifications = async () => {
    try {
      setIsLoading(true);
      
      // Request permissions
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        setError('Notifications permission refusée');
        setIsLoading(false);
        return;
      }

      // Get push token
      const token = await getPushToken();
      if (token) {
        setExpoPushToken(token);
        // Register token with backend
        await notificationService.registerToken(token);
      }

      // Set up notification listeners
      setupNotificationListeners();
    } catch (error) {
      console.error('Notification initialization error:', error);
      setError('Erreur lors de l\'initialisation des notifications');
    } finally {
      setIsLoading(false);
    }
  };

  const requestPermissions = async (): Promise<boolean> => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync({
          ios: {
            allowAlert: true,
            allowBadge: true,
            allowSound: true,
            allowAnnouncements: true,
          },
        });
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        Alert.alert(
          'Permission refusée',
          'Les notifications sont nécessaires pour vous tenir informé de vos réservations.',
          [
            { text: 'Annuler', style: 'cancel' },
            { text: 'Ouvrir les paramètres', onPress: () => Notifications.requestPermissionsAsync() }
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

  const getPushToken = async (): Promise<string | null> => {
    try {
      if (!Constants.isDevice) {
        console.log('Must use physical device for Push Notifications');
        return null;
      }

      const token = (await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig?.extra?.eas?.projectId,
      })).data;

      return token;
    } catch (error) {
      console.error('Get push token error:', error);
      return null;
    }
  };

  const setupNotificationListeners = () => {
    // Handle notification received in foreground
    const foregroundSubscription = Notifications.addNotificationReceivedListener(
      (notification) => {
        setNotification(notification);
        handleNotification(notification);
      }
    );

    // Handle notification response (user taps notification)
    const responseSubscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        handleNotificationResponse(response);
      }
    );

    return () => {
      foregroundSubscription.remove();
      responseSubscription.remove();
    };
  };

  const handleNotification = (notification: Notifications.Notification) => {
    const { request } = notification;
    const data = request.content.data;

    // Handle different notification types
    if (data?.type === 'booking_reminder') {
      // Handle booking reminder
      console.log('Booking reminder:', data);
    } else if (data?.type === 'booking_confirmation') {
      // Handle booking confirmation
      console.log('Booking confirmation:', data);
    } else if (data?.type === 'activity_update') {
      // Handle activity update
      console.log('Activity update:', data);
    }
  };

  const handleNotificationResponse = (response: Notifications.NotificationResponse) => {
    const data = response.notification.request.content.data;

    // Handle notification tap
    if (data?.type === 'booking') {
      // Navigate to booking details
      console.log('Navigate to booking:', data.bookingId);
    } else if (data?.type === 'activity') {
      // Navigate to activity details
      console.log('Navigate to activity:', data.activityId);
    }
  };

  const scheduleNotification = async (
    options: ScheduleNotificationOptions
  ): Promise<string | null> => {
    try {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: options.title,
          body: options.body,
          data: options.data,
        },
        trigger: options.trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule notification error:', error);
      return null;
    }
  };

  const cancelNotification = async (identifier: string): Promise<void> => {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Cancel notification error:', error);
    }
  };

  const cancelAllNotifications = async (): Promise<void> => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Cancel all notifications error:', error);
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-900">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
          Configuration des notifications...
        </Text>
      </View>
    );
  }

  return (
    <NotificationContext.Provider
      value={{
        expoPushToken,
        notification,
        isLoading,
        error,
        requestPermissions,
        scheduleNotification,
        cancelNotification,
        cancelAllNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
