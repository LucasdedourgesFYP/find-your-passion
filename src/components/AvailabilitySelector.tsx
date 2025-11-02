import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import { useTheme } from '@/hooks/useTheme';

import type { Availability } from '@/types';

interface AvailabilitySelectorProps {
  availability: Availability[];
  selected: string | null;
  onSelect: (availabilityId: string) => void;
}

export function AvailabilitySelector({
  availability,
  selected,
  onSelect,
}: AvailabilitySelectorProps) {
  const { colors } = useTheme();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderAvailability = ({ item }: { item: Availability }) => {
    const isSelected = selected === item.id;
    const isAvailable = item.spotsAvailable > 0;
    const isPast = new Date(item.startTime) < new Date();

    return (
      <TouchableOpacity
        onPress={() => !isPast && isAvailable && onSelect(item.id)}
        disabled={isPast || !isAvailable}
        className={`mr-3 p-4 rounded-lg border ${
          isSelected
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
            : isPast || !isAvailable
            ? 'border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 opacity-50'
            : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800'
        }`}
      >
        <Text
          className={`font-semibold mb-1 ${
            isSelected
              ? 'text-primary-500'
              : 'text-neutral-900 dark:text-white'
          }`}
        >
          {formatDate(item.startTime)}
        </Text>
        
        <Text
          className={`text-sm mb-2 ${
            isSelected
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-neutral-600 dark:text-neutral-400'
          }`}
        >
          {formatTime(item.startTime)} - {formatTime(item.endTime)}
        </Text>
        
        <View className="flex-row items-center justify-between">
          <Text
            className={`text-xs ${
              isSelected
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-neutral-500 dark:text-neutral-400'
            }`}
          >
            {item.spotsAvailable} / {item.spotsTotal} places
          </Text>
          
          {item.price && (
            <Text
              className={`text-sm font-semibold ${
                isSelected
                  ? 'text-primary-500'
                  : 'text-neutral-900 dark:text-white'
              }`}
            >
              {item.price.amount}€
            </Text>
          )}
        </View>
        
        {isSelected && (
          <View className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full items-center justify-center">
            <View className="w-2 h-2 bg-white rounded-full" />
          </View>
        )}
        
        {!isAvailable && (
          <View className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded">
            <Text className="text-xs text-white">Complet</Text>
          </View>
        )}
        
        {isPast && (
          <View className="absolute top-2 right-2 bg-neutral-500 px-2 py-1 rounded">
            <Text className="text-xs text-white">Passé</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  if (availability.length === 0) {
    return (
      <View className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
        <Text className="text-neutral-600 dark:text-neutral-400 text-center">
          Aucune disponibilité pour le moment
        </Text>
      </View>
    );
  }

  return (
    <View>
      <FlatList
        data={availability}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderAvailability}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      />
    </View>
  );
}
