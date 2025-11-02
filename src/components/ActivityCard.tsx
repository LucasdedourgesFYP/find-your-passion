import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Heart, MapPin, Clock, Star, Users } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import type { Activity } from '@/types';

interface ActivityCardProps {
  activity: Activity;
  onPress: () => void;
  className?: string;
  variant?: 'vertical' | 'horizontal';
}

const { width } = Dimensions.get('window');

export function ActivityCard({
  activity,
  onPress,
  className = '',
  variant = 'vertical',
}: ActivityCardProps) {
  const { colors } = useTheme();
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e: any) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const formatPrice = (price: Activity['price']) => {
    return `${price.amount}€`;
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h${remainingMinutes}` : `${hours}h`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return colors.secondary[500];
      case 'medium':
        return colors.accent[500];
      case 'hard':
        return colors.primary[500];
      default:
        return colors.neutral[500];
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'Facile';
      case 'medium':
        return 'Moyen';
      case 'hard':
        return 'Difficile';
      default:
        return difficulty;
    }
  };

  if (variant === 'horizontal') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className={`flex-row ${className}`}
      >
        {/* Image */}
        <View className="w-32 h-24 rounded-lg overflow-hidden">
          <Image
            source={{ uri: activity.images[0] }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.3)']}
            className="absolute inset-0"
          />
        </View>

        {/* Content */}
        <View className="flex-1 ml-3 justify-between">
          <View>
            <Text className="text-sm font-semibold text-neutral-900 dark:text-white" numberOfLines={1}>
              {activity.title}
            </Text>
            <Text className="text-xs text-neutral-600 dark:text-neutral-400 mt-1" numberOfLines={2}>
              {activity.description}
            </Text>
          </View>
          
          <View className="flex-row items-center justify-between">
            <Text className="text-lg font-bold text-primary-500">
              {formatPrice(activity.price)}
            </Text>
            <View className="flex-row items-center">
              <Star size={12} color={colors.accent[500]} fill={colors.accent[500]} />
              <Text className="text-xs text-neutral-600 dark:text-neutral-400 ml-1">
                {activity.rating}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      className={`bg-white dark:bg-neutral-800 rounded-2xl shadow-sm ${className}`}
    >
      {/* Image Section */}
      <View className="relative">
        <Image
          source={{ uri: activity.images[0] }}
          className="w-full h-48 rounded-t-2xl"
          resizeMode="cover"
        />
        
        {/* Gradient Overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.3)']}
          className="absolute inset-0 rounded-t-2xl"
        />

        {/* Top Badges */}
        <View className="absolute top-3 left-3 flex-row">
          {activity.rating >= 4.5 && (
            <View className="bg-accent-500 px-2 py-1 rounded-full mr-2">
              <Text className="text-xs font-semibold text-white">Top</Text>
            </View>
          )}
          <View
            className="px-2 py-1 rounded-full"
            style={{ backgroundColor: getDifficultyColor(activity.difficulty) }}
          >
            <Text className="text-xs font-semibold text-white">
              {getDifficultyLabel(activity.difficulty)}
            </Text>
          </View>
        </View>

        {/* Like Button */}
        <TouchableOpacity
          onPress={handleLike}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm items-center justify-center"
        >
          <Heart
            size={20}
            color="white"
            fill={isLiked ? colors.primary[500] : 'transparent'}
          />
        </TouchableOpacity>

        {/* Price Badge */}
        <View className="absolute bottom-3 left-3">
          <BlurView
            intensity={80}
            tint="dark"
            className="px-3 py-2 rounded-lg"
          >
            <Text className="text-white font-bold text-lg">
              {formatPrice(activity.price)}
            </Text>
          </BlurView>
        </View>
      </View>

      {/* Content Section */}
      <View className="p-4">
        {/* Title and Host */}
        <View className="mb-3">
          <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-1" numberOfLines={2}>
            {activity.title}
          </Text>
          <Text className="text-sm text-neutral-600 dark:text-neutral-400">
            avec {activity.host.name}
          </Text>
        </View>

        {/* Stats */}
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center">
            <Star size={16} color={colors.accent[500]} fill={colors.accent[500]} />
            <Text className="text-sm font-semibold text-neutral-900 dark:text-white ml-1">
              {activity.rating}
            </Text>
            <Text className="text-sm text-neutral-600 dark:text-neutral-400 ml-1">
              ({activity.reviewCount})
            </Text>
          </View>

          <View className="flex-row items-center">
            <Clock size={14} color={colors.neutral[500]} />
            <Text className="text-sm text-neutral-600 dark:text-neutral-400 ml-1">
              {formatDuration(activity.duration)}
            </Text>
          </View>

          <View className="flex-row items-center">
            <Users size={14} color={colors.neutral[500]} />
            <Text className="text-sm text-neutral-600 dark:text-neutral-400 ml-1">
              {activity.capacity} max
            </Text>
          </View>
        </View>

        {/* Location */}
        <View className="flex-row items-center">
          <MapPin size={14} color={colors.neutral[500]} />
          <Text className="text-sm text-neutral-600 dark:text-neutral-400 ml-1 flex-1" numberOfLines={1}>
            {activity.location.city}
          </Text>
        </View>

        {/* Tags */}
        {activity.tags.length > 0 && (
          <View className="flex-row flex-wrap mt-3">
            {activity.tags.slice(0, 3).map((tag, index) => (
              <View
                key={index}
                className="bg-neutral-100 dark:bg-neutral-700 px-2 py-1 rounded-full mr-2 mb-1"
              >
                <Text className="text-xs text-neutral-600 dark:text-neutral-300">
                  {tag}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
