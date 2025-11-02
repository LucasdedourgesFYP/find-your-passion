import * as Notifications from 'expo-notifications';

import { API_CONFIG } from '@/config/api';

class NotificationService {
  private baseURL = API_CONFIG.baseURL;

  async registerToken(token: string): Promise<void> {
    try {
      // Register token with backend
      const response = await fetch(`${this.baseURL}/notifications/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      if (!response.ok) {
        throw new Error('Failed to register token');
      }
    } catch (error) {
      console.error('Register token error:', error);
      throw error;
    }
  }

  async scheduleBookingReminder(
    bookingId: string,
    activityTitle: string,
    dateTime: Date,
    notificationTime: '1hour' | '1day' | '1week' = '1day'
  ): Promise<string | null> {
    try {
      let trigger: Notifications.NotificationTriggerInput;

      switch (notificationTime) {
        case '1hour':
          trigger = new Date(dateTime.getTime() - 60 * 60 * 1000);
          break;
        case '1day':
          trigger = new Date(dateTime.getTime() - 24 * 60 * 60 * 1000);
          break;
        case '1week':
          trigger = new Date(dateTime.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        default:
          trigger = new Date(dateTime.getTime() - 24 * 60 * 60 * 1000);
      }

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Rappel de réservation',
          body: `N'oubliez pas votre activité "${activityTitle}" demain !`,
          data: {
            type: 'booking_reminder',
            bookingId,
          },
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule booking reminder error:', error);
      return null;
    }
  }

  async scheduleActivityUpdateNotification(
    activityId: string,
    activityTitle: string,
    updateMessage: string
  ): Promise<string | null> {
    try {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Mise à jour d\'activité',
          body: `L'activité "${activityTitle}" a été mise à jour : ${updateMessage}`,
          data: {
            type: 'activity_update',
            activityId,
          },
        },
        trigger: null, // Send immediately
      });

      return identifier;
    } catch (error) {
      console.error('Schedule activity update notification error:', error);
      return null;
    }
  }

  async sendPushNotification(
    expoPushToken: string,
    title: string,
    body: string,
    data?: { [key: string]: any }
  ): Promise<void> {
    try {
      const response = await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Accept-encoding': 'gzip, deflate',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: expoPushToken,
          sound: 'default',
          title,
          body,
          data,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send push notification');
      }
    } catch (error) {
      console.error('Send push notification error:', error);
      throw error;
    }
  }

  async cancelNotification(identifier: string): Promise<void> {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Cancel notification error:', error);
      throw error;
    }
  }

  async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Cancel all notifications error:', error);
      throw error;
    }
  }

  async getScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    try {
      return await Notifications.getScheduledNotificationsAsync();
    } catch (error) {
      console.error('Get scheduled notifications error:', error);
      return [];
    }
  }
}

export const notificationService = new NotificationService();
