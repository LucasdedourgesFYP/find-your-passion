import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from '@/hooks/useTheme';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  onPress: () => void;
  isSelected?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export function CategoryCard({
  category,
  onPress,
  isSelected = false,
  size = 'medium',
}: CategoryCardProps) {
  const { colors } = useTheme();

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: 'w-20 h-20',
          icon: 24,
          text: 'text-xs',
        };
      case 'large':
        return {
          container: 'w-32 h-32',
          icon: 48,
          text: 'text-base',
        };
      default:
        return {
          container: 'w-24 h-24',
          icon: 32,
          text: 'text-sm',
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className={`${sizeStyles.container} rounded-2xl overflow-hidden`}
    >
      <LinearGradient
        colors={isSelected ? [colors.primary[500], colors.primary[600]] : [category.color, `${category.color}CC`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1 items-center justify-center"
      >
        <View className={`${isSelected ? 'opacity-100' : 'opacity-90'} items-center`}>
          {/* Icon */}
          <Text style={{ fontSize: sizeStyles.icon }} className="text-white mb-1">
            {category.icon}
          </Text>
          
          {/* Name */}
          <Text
            className={`${sizeStyles.text} font-semibold text-white text-center`}
            numberOfLines={2}
          >
            {category.name}
          </Text>
        </View>
      </LinearGradient>
      
      {isSelected && (
        <View className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full items-center justify-center">
          <View className="w-2 h-2 bg-primary-500 rounded-full" />
        </View>
      )}
    </TouchableOpacity>
  );
}
