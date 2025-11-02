import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MapPin, Navigation } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/providers/LocationProvider';

interface LocationButtonProps {
  onPress?: () => void;
  showIcon?: boolean;
}

export function LocationButton({ onPress, showIcon = true }: LocationButtonProps) {
  const { colors } = useTheme();
  const { location, error, getCurrentLocation } = useLocation();

  const handlePress = async () => {
    if (onPress) {
      onPress();
    } else {
      // Refresh location
      await getCurrentLocation();
    }
  };

  const getLocationText = () => {
    if (error) {
      return 'Localisation indisponible';
    }
    
    if (location) {
      return location.city || 'Position actuelle';
    }
    
    return 'Localisation en cours...';
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className="flex-row items-center bg-neutral-50 dark:bg-neutral-800 rounded-lg px-4 py-3 mb-6"
    >
      {showIcon && (
        <MapPin
          size={20}
          color={location ? colors.primary[500] : colors.neutral[500]}
        />
      )}
      
      <View className="flex-1 ml-3">
        <Text className="text-sm font-medium text-neutral-900 dark:text-white">
          {getLocationText()}
        </Text>
        {location && (
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            Activités à proximité
          </Text>
        )}
      </View>
      
      <Navigation
        size={16}
        color={colors.neutral[500]}
      />
    </TouchableOpacity>
  );
}
