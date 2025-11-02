import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from '@/hooks/useTheme';

export default function WelcomeScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Hero Section */}
        <View className="relative h-96">
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800' }}
            className="w-full h-full"
            resizeMode="cover"
          />
          
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            className="absolute inset-0"
          />
          
          <View className="absolute inset-0 flex items-center justify-center px-6">
            <Text className="text-4xl font-bold text-white text-center mb-4">
              Trouvez votre passion
            </Text>
            <Text className="text-lg text-white/90 text-center">
              Découvrez des milliers d'activités passionnantes près de chez vous
            </Text>
          </View>
        </View>

        {/* Features Section */}
        <View className="px-6 py-8">
          <Text className="text-2xl font-bold text-neutral-900 dark:text-white text-center mb-8">
            Pourquoi choisir Find Your Passion ?
          </Text>
          
          <View className="space-y-6">
            <View className="flex-row items-start">
              <View className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg items-center justify-center mr-4">
                <Text className="text-2xl">🎯</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  Activités uniques
                </Text>
                <Text className="text-neutral-600 dark:text-neutral-400">
                  Des expériences authentiques avec des hôtes passionnés
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-start">
              <View className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/20 rounded-lg items-center justify-center mr-4">
                <Text className="text-2xl">📍</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  Près de chez vous
                </Text>
                <Text className="text-neutral-600 dark:text-neutral-400">
                  Trouvez des activités à proximité grâce à la géolocalisation
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-start">
              <View className="w-12 h-12 bg-accent-100 dark:bg-accent-900/20 rounded-lg items-center justify-center mr-4">
                <Text className="text-2xl">🔒</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  Réservation sécurisée
                </Text>
                <Text className="text-neutral-600 dark:text-neutral-400">
                  Paiement sécurisé et assurance annulation incluse
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Categories Preview */}
        <View className="px-6 py-8 bg-neutral-50 dark:bg-neutral-800">
          <Text className="text-2xl font-bold text-neutral-900 dark:text-white text-center mb-8">
            Découvrez par catégories
          </Text>
          
          <View className="flex-row flex-wrap justify-center">
            {[
              { icon: '🏃‍♂️', name: 'Sports', color: colors.primary[500] },
              { icon: '🎨', name: 'Art', color: colors.secondary[500] },
              { icon: '👨‍🍳', name: 'Cuisine', color: colors.accent[500] },
              { icon: '🎵', name: 'Musique', color: colors.primary[600] },
              { icon: '🌿', name: 'Nature', color: colors.secondary[600] },
              { icon: '💻', name: 'Tech', color: colors.accent[600] },
            ].map((category, index) => (
              <View
                key={index}
                className="w-24 h-24 rounded-lg items-center justify-center m-2"
                style={{ backgroundColor: category.color + '20' }}
              >
                <Text className="text-2xl mb-1">{category.icon}</Text>
                <Text className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  {category.name}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View className="px-6 py-6 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700">
        <TouchableOpacity
          onPress={() => {
            // Navigate to login
            // router.push('/(auth)/login');
          }}
          className="bg-primary-500 py-4 rounded-lg mb-3"
        >
          <Text className="text-white font-semibold text-center text-lg">
            Commencer l'aventure
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => {
            // Navigate to explore without auth
            // router.replace('/(tabs)');
          }}
        >
          <Text className="text-center text-neutral-600 dark:text-neutral-400">
            Explorer sans compte
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
