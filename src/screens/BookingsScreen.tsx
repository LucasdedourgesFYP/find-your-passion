import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, MapPin, Users } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/authStore';

import type { Booking } from '@/types';

export default function BookingsScreen() {
  const { colors } = useTheme();
  const { user } = useAuthStore();
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');

  useEffect(() => {
    loadBookings();
  }, [activeTab, user]);

  const loadBookings = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      
      // Mock bookings for now - in real app, this would come from API
      const mockBookings: Booking[] = [
        {
          id: '1',
          userId: user.id,
          activityId: '1',
          activity: {
            id: '1',
            title: 'Cours de cuisine italienne',
            description: 'Apprenez à préparer des pâtes fraîches',
            category: {
              id: '1',
              name: 'Cuisine',
              slug: 'cooking',
              icon: '👨‍🍳',
              color: '#f59e0b',
            },
            location: {
              id: '1',
              name: 'Atelier Cuisine Paris',
              address: '123 Rue de la Paix, Paris',
              coordinates: { latitude: 48.8566, longitude: 2.3522 },
              city: 'Paris',
              country: 'France',
              postalCode: '75002',
            },
            images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'],
            price: { amount: 65, currency: 'EUR', type: 'per_person' },
            duration: 180,
            difficulty: 'easy',
            tags: ['cuisine', 'italien'],
            host: {
              id: '1',
              name: 'Marco Rossi',
              rating: 4.9,
              reviewCount: 127,
              verified: true,
              languages: ['fr', 'it', 'en'],
            },
            availability: [],
            rating: 4.9,
            reviewCount: 127,
            capacity: 8,
            includes: ['Ingrédients', 'Recettes'],
            requirements: ['Aucune expérience'],
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          dateTime: new Date('2024-01-20T14:00:00Z'),
          participants: 2,
          totalPrice: 130,
          status: 'confirmed',
          paymentStatus: 'paid',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          userId: user.id,
          activityId: '2',
          activity: {
            id: '2',
            title: 'Yoga au coucher du soleil',
            description: 'Séance de yoga relaxante',
            category: {
              id: '2',
              name: 'Bien-être',
              slug: 'wellness',
              icon: '🧘‍♀️',
              color: '#ec4899',
            },
            location: {
              id: '2',
              name: 'Terrasse Yoga Paris',
              address: '45 Avenue de la Bourdonnais, Paris',
              coordinates: { latitude: 48.8584, longitude: 2.2945 },
              city: 'Paris',
              country: 'France',
              postalCode: '75007',
            },
            images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'],
            price: { amount: 25, currency: 'EUR', type: 'per_person' },
            duration: 90,
            difficulty: 'easy',
            tags: ['yoga', 'bien-être'],
            host: {
              id: '2',
              name: 'Sophie Martin',
              rating: 4.8,
              reviewCount: 89,
              verified: true,
              languages: ['fr', 'en'],
            },
            availability: [],
            rating: 4.8,
            reviewCount: 89,
            capacity: 15,
            includes: ['Tapis de yoga', 'Eau'],
            requirements: ['Tenue confortable'],
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          dateTime: new Date('2024-01-22T18:30:00Z'),
          participants: 1,
          totalPrice: 25,
          status: 'confirmed',
          paymentStatus: 'paid',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      // Filter by active tab
      let filteredBookings = mockBookings;
      const now = new Date();
      
      switch (activeTab) {
        case 'upcoming':
          filteredBookings = mockBookings.filter(b => b.dateTime > now && b.status !== 'cancelled');
          break;
        case 'past':
          filteredBookings = mockBookings.filter(b => b.dateTime <= now);
          break;
        case 'cancelled':
          filteredBookings = mockBookings.filter(b => b.status === 'cancelled');
          break;
      }
      
      setBookings(filteredBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadBookings();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return colors.secondary[500];
      case 'pending':
        return colors.accent[500];
      case 'cancelled':
        return colors.primary[500];
      default:
        return colors.neutral[500];
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmé';
      case 'pending':
        return 'En attente';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  const renderBooking = ({ item }: { item: Booking }) => (
    <TouchableOpacity
      onPress={() => {
        // Navigate to booking details
        // router.push(`/booking/${item.id}`);
      }}
      className="mx-4 mb-4 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm"
    >
      <View className="p-4">
        {/* Status Badge */}
        <View
          className="self-start px-3 py-1 rounded-full mb-3"
          style={{ backgroundColor: getStatusColor(item.status) }}
        >
          <Text className="text-xs font-semibold text-white">
            {getStatusLabel(item.status)}
          </Text>
        </View>

        {/* Activity Info */}
        <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-1" numberOfLines={2}>
          {item.activity.title}
        </Text>
        
        <Text className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
          avec {item.activity.host.name}
        </Text>

        {/* Date & Time */}
        <View className="flex-row items-center mb-2">
          <Calendar size={16} color={colors.neutral[500]} />
          <Text className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">
            {formatDate(item.dateTime)}
          </Text>
        </View>

        <View className="flex-row items-center mb-3">
          <Clock size={16} color={colors.neutral[500]} />
          <Text className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">
            {formatTime(item.dateTime)}
          </Text>
        </View>

        {/* Location & Participants */}
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center flex-1">
            <MapPin size={16} color={colors.neutral[500]} />
            <Text className="ml-2 text-sm text-neutral-600 dark:text-neutral-400 flex-1" numberOfLines={1}>
              {item.activity.location.city}
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <Users size={16} color={colors.neutral[500]} />
            <Text className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">
              {item.participants} {item.participants > 1 ? 'personnes' : 'personne'}
            </Text>
          </View>
        </View>

        {/* Price */}
        <View className="flex-row items-center justify-between border-t border-neutral-100 dark:border-neutral-700 pt-3">
          <Text className="text-lg font-bold text-primary-500">
            {item.totalPrice}€
          </Text>
          
          {item.qrCode && (
            <View className="bg-neutral-100 dark:bg-neutral-700 px-3 py-1 rounded">
              <Text className="text-xs text-neutral-600 dark:text-neutral-400">
                QR Code disponible
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary[500]} />
          <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
            Chargement de vos réservations...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      {/* Header */}
      <View className="px-4 py-6">
        <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
          Mes Réservations
        </Text>
        
        {/* Tab Navigation */}
        <View className="flex-row bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1">
          {[
            { key: 'upcoming', label: 'À venir' },
            { key: 'past', label: 'Passées' },
            { key: 'cancelled', label: 'Annulées' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key as any)}
              className={`flex-1 py-2 rounded ${activeTab === tab.key ? 'bg-white dark:bg-neutral-700' : ''}`}
            >
              <Text
                className={`text-center text-sm font-medium ${
                  activeTab === tab.key
                    ? 'text-primary-500'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Bookings List */}
      {bookings.length === 0 ? (
        <View className="flex-1 items-center justify-center px-4">
          <Calendar size={64} color={colors.neutral[300]} />
          <Text className="mt-4 text-lg font-semibold text-neutral-600 dark:text-neutral-400">
            Aucune réservation {activeTab === 'upcoming' ? 'à venir' : activeTab}
          </Text>
          <Text className="mt-2 text-center text-neutral-500 dark:text-neutral-500">
            {activeTab === 'upcoming'
              ? 'Réservez votre prochaine activité passionnante !'
              : 'Vos réservations passées apparaîtront ici.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBooking}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary[500]}
            />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </SafeAreaView>
  );
}
