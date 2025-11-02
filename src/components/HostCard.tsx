import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Star, MessageCircle } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';

import type { Host } from '@/types';

interface HostCardProps {
  host: Host;
}

export function HostCard({ host }: HostCardProps) {
  const { colors } = useTheme();

  return (
    <View className="bg-white dark:bg-neutral-800 rounded-lg p-4">
      <View className="flex-row items-center mb-4">
        {host.avatar ? (
          <Image
            source={{ uri: host.avatar }}
            className="w-16 h-16 rounded-full mr-4"
          />
        ) : (
          <View className="w-16 h-16 bg-neutral-200 dark:bg-neutral-700 rounded-full mr-4 items-center justify-center">
            <Text className="text-2xl font-bold text-neutral-600 dark:text-neutral-400">
              {host.name.charAt(0)}
            </Text>
          </View>
        )}
        
        <View className="flex-1">
          <View className="flex-row items-center mb-1">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white">
              {host.name}
            </Text>
            
            {host.verified && (
              <View className="ml-2 bg-blue-500 px-2 py-1 rounded-full">
                <Text className="text-xs text-white font-semibold">Vérifié</Text>
              </View>
            )}
          </View>
          
          <View className="flex-row items-center mb-1">
            <Star size={16} color={colors.accent[500]} fill={colors.accent[500]} />
            <Text className="ml-1 font-semibold text-neutral-900 dark:text-white">
              {host.rating}
            </Text>
            <Text className="ml-1 text-neutral-600 dark:text-neutral-400">
              ({host.reviewCount} avis)
            </Text>
          </View>
          
          {host.bio && (
            <Text className="text-sm text-neutral-600 dark:text-neutral-400">
              {host.bio}
            </Text>
          )}
        </View>
      </View>

      {host.languages && host.languages.length > 0 && (
        <View className="mb-4">
          <Text className="text-sm font-medium text-neutral-900 dark:text-white mb-2">
            Langues parlées
          </Text>
          <View className="flex-row flex-wrap">
            {host.languages.map((language, index) => (
              <View
                key={index}
                className="bg-neutral-100 dark:bg-neutral-700 px-3 py-1 rounded-full mr-2 mb-1"
              >
                <Text className="text-xs text-neutral-600 dark:text-neutral-400">
                  {language === 'fr' ? 'Français' : language === 'en' ? 'Anglais' : language === 'it' ? 'Italien' : language}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      <View className="flex-row space-x-3">
        <TouchableOpacity
          onPress={() => {
            // Navigate to host profile
            // router.push(`/host/${host.id}`);
          }}
          className="flex-1 bg-primary-500 py-3 rounded-lg"
        >
          <Text className="text-white text-center font-medium">
            Voir le profil
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => {
            // Open message dialog
            console.log('Message host:', host.name);
          }}
          className="flex-1 bg-neutral-100 dark:bg-neutral-700 py-3 rounded-lg"
        >
          <View className="flex-row items-center justify-center">
            <MessageCircle size={16} color={colors.neutral[600]} />
            <Text className="ml-2 text-neutral-600 dark:text-neutral-400 font-medium">
              Contacter
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}
