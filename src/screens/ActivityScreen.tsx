import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import {
  MapPin,
  Clock,
  Users,
  Star,
  Heart,
  Share,
  Calendar,
  MessageCircle,
  ChevronLeft,
} from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { activityService } from '@/services/activityService';

import { Gallery } from '@/components/Gallery';
import { AvailabilitySelector } from '@/components/AvailabilitySelector';
import { ReviewCard } from '@/components/ReviewCard';
import { HostCard } from '@/components/HostCard';

import type { Activity } from '@/types';

const { width } = Dimensions.get('window');

export default function ActivityScreen({ route }: { route: any }) {
  const { colors } = useTheme();
  const { user } = useAuthStore();
  const { addItem } = useCartStore();
  
  const [activity, setActivity] = useState<Activity | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedAvailability, setSelectedAvailability] = useState<string | null>(null);
  const [participants, setParticipants] = useState(1);

  const activityId = route.params?.id;

  useEffect(() => {
    loadActivity();
  }, [activityId]);

  const loadActivity = async () => {
    try {
      setIsLoading(true);
      const activityData = await activityService.getActivity(activityId);
      setActivity(activityData);
    } catch (error) {
      console.error('Error loading activity:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    // Add to favorites logic here
  };

  const handleShare = () => {
    // Share activity logic here
    console.log('Share activity:', activity?.title);
  };

  const handleBook = () => {
    if (!activity || !selectedAvailability) return;

    const availability = activity.availability.find(a => a.id === selectedAvailability);
    if (!availability) return;

    // Add to cart
    const cartItem = {
      activityId: activity.id,
      activity,
      availabilityId: selectedAvailability,
      dateTime: availability.startTime,
      participants,
      price: availability.price?.amount || activity.price.amount,
    };

    addItem(cartItem);
    
    // Navigate to booking screen
    // router.push(`/booking/${activity.id}`);
  };

  const formatPrice = (price: number) => {
    return `${price}€`;
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h${remainingMinutes}` : `${hours}h`;
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary[500]} />
          <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
            Chargement de l'activité...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!activity) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        <View className="flex-1 items-center justify-center">
          <Text className="text-neutral-600 dark:text-neutral-400">
            Activité non trouvée
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View className="relative">
          <Gallery images={activity.images} />
          
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => {
              // Go back
              // router.back();
            }}
            className="absolute top-4 left-4 w-10 h-10 bg-black/20 rounded-full items-center justify-center"
          >
            <ChevronLeft size={24} color="white" />
          </TouchableOpacity>

          {/* Action Buttons */}
          <View className="absolute top-4 right-4 flex-row">
            <TouchableOpacity
              onPress={handleLike}
              className="w-10 h-10 bg-black/20 rounded-full items-center justify-center mr-2"
            >
              <Heart
                size={20}
                color="white"
                fill={isLiked ? colors.primary[500] : 'transparent'}
              />
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={handleShare}
              className="w-10 h-10 bg-black/20 rounded-full items-center justify-center"
            >
              <Share size={20} color="white" />
            </TouchableOpacity>
          </View>

          {/* Price Badge */}
          <View className="absolute bottom-4 left-4">
            <BlurView
              intensity={80}
              tint="dark"
              className="px-4 py-2 rounded-lg"
            >
              <Text className="text-white font-bold text-xl">
                {formatPrice(activity.price.amount)}
              </Text>
              <Text className="text-white/80 text-sm">
                par personne
              </Text>
            </BlurView>
          </View>
        </View>

        {/* Content */}
        <View className="px-4 py-6">
          {/* Title and Basic Info */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
              {activity.title}
            </Text>
            
            <View className="flex-row items-center mb-3">
              <Star size={16} color={colors.accent[500]} fill={colors.accent[500]} />
              <Text className="ml-1 font-semibold text-neutral-900 dark:text-white">
                {activity.rating}
              </Text>
              <Text className="ml-1 text-neutral-600 dark:text-neutral-400">
                ({activity.reviewCount} avis)
              </Text>
            </View>

            <Text className="text-neutral-600 dark:text-neutral-400 mb-4">
              {activity.description}
            </Text>

            {/* Quick Stats */}
            <View className="flex-row items-center justify-between bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
              <View className="items-center">
                <Clock size={20} color={colors.primary[500]} />
                <Text className="text-sm font-medium text-neutral-900 dark:text-white mt-1">
                  {formatDuration(activity.duration)}
                </Text>
              </View>
              
              <View className="items-center">
                <Users size={20} color={colors.primary[500]} />
                <Text className="text-sm font-medium text-neutral-900 dark:text-white mt-1">
                  {activity.capacity} max
                </Text>
              </View>
              
              <View className="items-center">
                <MapPin size={20} color={colors.primary[500]} />
                <Text className="text-sm font-medium text-neutral-900 dark:text-white mt-1">
                  {activity.location.city}
                </Text>
              </View>
            </View>
          </View>

          {/* What's Included */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
              Ce qui est inclus
            </Text>
            
            <View className="flex-row flex-wrap">
              {activity.includes.map((item, index) => (
                <View
                  key={index}
                  className="bg-secondary-50 dark:bg-secondary-900/20 px-3 py-2 rounded-lg mr-2 mb-2"
                >
                  <Text className="text-sm text-secondary-700 dark:text-secondary-300">
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Requirements */}
          {activity.requirements.length > 0 && (
            <View className="mb-6">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
                Prérequis
              </Text>
              
              <View className="flex-row flex-wrap">
                {activity.requirements.map((item, index) => (
                  <View
                    key={index}
                    className="bg-neutral-100 dark:bg-neutral-700 px-3 py-2 rounded-lg mr-2 mb-2"
                  >
                    <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                      {item}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Host Info */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
              Votre hôte
            </Text>
            <HostCard host={activity.host} />
          </View>

          {/* Reviews */}
          <View className="mb-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white">
                Avis ({activity.reviewCount})
              </Text>
              <TouchableOpacity
                onPress={() => {
                  // Navigate to all reviews
                  // router.push(`/activity/${activity.id}/reviews`);
                }}
              >
                <Text className="text-sm text-primary-500">Voir tous</Text>
              </TouchableOpacity>
            </View>
            
            {/* Mock reviews for now */}
            <ReviewCard
              review={{
                id: '1',
                userId: '1',
                user: {
                  id: '1',
                  name: 'Marie D.',
                  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
                },
                activityId: activity.id,
                rating: 5,
                comment: 'Expérience incroyable ! Marco est un hôte fantastique et les pâtes étaient délicieuses.',
                createdAt: new Date(),
                updatedAt: new Date(),
              }}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Booking Section */}
      <View className="bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 px-4 py-4">
        <View className="mb-4">
          <Text className="text-sm font-medium text-neutral-900 dark:text-white mb-2">
            Sélectionnez une date et heure
          </Text>
          <AvailabilitySelector
            availability={activity.availability}
            selected={selectedAvailability}
            onSelect={setSelectedAvailability}
          />
        </View>

        {selectedAvailability && (
          <View className="mb-4">
            <Text className="text-sm font-medium text-neutral-900 dark:text-white mb-2">
              Nombre de participants
            </Text>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => setParticipants(Math.max(1, participants - 1))}
                className="w-10 h-10 bg-neutral-100 dark:bg-neutral-700 rounded-lg items-center justify-center"
              >
                <Text className="text-lg font-semibold">-</Text>
              </TouchableOpacity>
              
              <Text className="mx-4 text-lg font-semibold text-neutral-900 dark:text-white">
                {participants}
              </Text>
              
              <TouchableOpacity
                onPress={() => setParticipants(Math.min(activity.capacity, participants + 1))}
                className="w-10 h-10 bg-neutral-100 dark:bg-neutral-700 rounded-lg items-center justify-center"
              >
                <Text className="text-lg font-semibold">+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <TouchableOpacity
          onPress={handleBook}
          disabled={!selectedAvailability}
          className={`py-4 rounded-lg ${
            selectedAvailability
              ? 'bg-primary-500'
              : 'bg-neutral-300 dark:bg-neutral-600'
          }`}
        >
          <Text className="text-white font-semibold text-center text-lg">
            Réserver pour {formatPrice(
              (activity.availability.find(a => a.id === selectedAvailability)?.price?.amount ||
                activity.price.amount) * participants
            )}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
