import React from 'react';
import { View, Text, Image } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { colors } = useTheme();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <View className="bg-white dark:bg-neutral-800 rounded-lg p-4 mb-4">
      {/* User Info */}
      <View className="flex-row items-center mb-3">
        {review.user.avatar ? (
          <Image
            source={{ uri: review.user.avatar }}
            className="w-10 h-10 rounded-full mr-3"
          />
        ) : (
          <View className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-full mr-3 items-center justify-center">
            <Text className="text-neutral-600 dark:text-neutral-400 font-semibold">
              {review.user.name.charAt(0)}
            </Text>
          </View>
        )}
        
        <View className="flex-1">
          <Text className="font-semibold text-neutral-900 dark:text-white">
            {review.user.name}
          </Text>
          <Text className="text-sm text-neutral-600 dark:text-neutral-400">
            {formatDate(review.createdAt)}
          </Text>
        </View>
        
        {/* Rating */}
        <View className="flex-row items-center">
          {[...Array(5)].map((_, index) => (
            <Text
              key={index}
              className={`text-sm ${
                index < review.rating
                  ? 'text-accent-500'
                  : 'text-neutral-300 dark:text-neutral-600'
              }`}
            >
              ⭐
            </Text>
          ))}
        </View>
      </View>

      {/* Review Text */}
      <Text className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
        {review.comment}
      </Text>

      {/* Review Images */}
      {review.images && review.images.length > 0 && (
        <View className="mt-3">
          <Text className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
            Photos :
          </Text>
          <View className="flex-row flex-wrap">
            {review.images.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                className="w-16 h-16 rounded-lg mr-2 mb-2"
                resizeMode="cover"
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}
