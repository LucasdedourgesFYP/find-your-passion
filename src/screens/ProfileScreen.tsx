import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User,
  Settings,
  Heart,
  Clock,
  Star,
  CreditCard,
  Bell,
  Moon,
  LogOut,
  ChevronRight,
  MapPin,
} from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const handleLogout = async () => {
    try {
      await logout();
      // Navigation will be handled by the auth provider
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const menuItems = [
    {
      icon: Heart,
      title: 'Favoris',
      subtitle: 'Vos activités préférées',
      onPress: () => {
        // Navigate to favorites
        // router.push('/favorites');
      },
    },
    {
      icon: Clock,
      title: 'Historique',
      subtitle: 'Vos activités passées',
      onPress: () => {
        // Navigate to history
        // router.push('/history');
      },
    },
    {
      icon: Star,
      title: 'Points de fidélité',
      subtitle: `${user?.loyaltyPoints || 0} points disponibles`,
      onPress: () => {
        // Navigate to loyalty points
        // router.push('/loyalty');
      },
    },
    {
      icon: CreditCard,
      title: 'Moyens de paiement',
      subtitle: 'Gérer vos cartes bancaires',
      onPress: () => {
        // Navigate to payment methods
        // router.push('/payment-methods');
      },
    },
    {
      icon: MapPin,
      title: 'Adresses',
      subtitle: 'Vos adresses sauvegardées',
      onPress: () => {
        // Navigate to addresses
        // router.push('/addresses');
      },
    },
  ];

  const settingsItems = [
    {
      icon: Bell,
      title: 'Notifications',
      subtitle: 'Gérer vos notifications',
      toggle: true,
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      icon: MapPin,
      title: 'Localisation',
      subtitle: 'Autoriser l\'accès à la position',
      toggle: true,
      value: locationEnabled,
      onToggle: setLocationEnabled,
    },
    {
      icon: Moon,
      title: 'Mode sombre',
      subtitle: 'Activer le mode sombre',
      toggle: true,
      value: theme === 'dark',
      onToggle: toggleTheme,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 py-6">
          <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
            Profil
          </Text>

          {/* User Info */}
          <View className="flex-row items-center mb-6">
            <View className="w-16 h-16 bg-primary-500 rounded-full items-center justify-center mr-4">
              {user?.avatar ? (
                <Image
                  source={{ uri: user.avatar }}
                  className="w-16 h-16 rounded-full"
                />
              ) : (
                <User size={32} color="white" />
              )}
            </View>
            
            <View className="flex-1">
              <Text className="text-xl font-semibold text-neutral-900 dark:text-white">
                {user?.name || 'Utilisateur'}
              </Text>
              <Text className="text-neutral-600 dark:text-neutral-400">
                {user?.email}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  // Navigate to edit profile
                  // router.push('/profile/edit');
                }}
                className="mt-1"
              >
                <Text className="text-sm text-primary-500">Modifier le profil</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Loyalty Points Card */}
          <View className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-6 mb-6">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white text-lg font-semibold mb-1">
                  Points de fidélité
                </Text>
                <Text className="text-white text-3xl font-bold">
                  {user?.loyaltyPoints || 0}
                </Text>
                <Text className="text-white/80 text-sm mt-1">
                  Points disponibles
                </Text>
              </View>
              <Star size={48} color="white" fill="white" fillOpacity={0.3} />
            </View>
            
            <TouchableOpacity
              onPress={() => {
                // Navigate to loyalty details
                // router.push('/loyalty');
              }}
              className="mt-4 bg-white/20 rounded-lg py-2"
            >
              <Text className="text-white text-center font-medium">
                Voir les récompenses
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-4 mb-6">
          <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Mes activités
          </Text>
          
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={item.onPress}
              className="flex-row items-center bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 mb-3"
            >
              <View className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg items-center justify-center mr-4">
                <item.icon size={20} color={colors.primary[500]} />
              </View>
              
              <View className="flex-1">
                <Text className="font-medium text-neutral-900 dark:text-white">
                  {item.title}
                </Text>
                <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                  {item.subtitle}
                </Text>
              </View>
              
              <ChevronRight size={20} color={colors.neutral[400]} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings */}
        <View className="px-4 mb-6">
          <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Paramètres
          </Text>
          
          {settingsItems.map((item, index) => (
            <View
              key={index}
              className="flex-row items-center bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 mb-3"
            >
              <View className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-lg items-center justify-center mr-4">
                <item.icon size={20} color={colors.neutral[600]} />
              </View>
              
              <View className="flex-1">
                <Text className="font-medium text-neutral-900 dark:text-white">
                  {item.title}
                </Text>
                <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                  {item.subtitle}
                </Text>
              </View>
              
              {item.toggle && item.onToggle && (
                <Switch
                  value={item.value}
                  onValueChange={item.onToggle}
                  trackColor={{ false: colors.neutral[300], true: colors.primary[500] }}
                  thumbColor={item.value ? colors.primary[500] : colors.neutral[400]}
                />
              )}
              
              {!item.toggle && <ChevronRight size={20} color={colors.neutral[400]} />}
            </View>
          ))}
        </View>

        {/* Other Options */}
        <View className="px-4 mb-6">
          <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Autres
          </Text>
          
          <TouchableOpacity
            onPress={() => {
              // Navigate to help
              // router.push('/help');
            }}
            className="flex-row items-center bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 mb-3"
          >
            <View className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-lg items-center justify-center mr-4">
              <Settings size={20} color={colors.neutral[600]} />
            </View>
            
            <View className="flex-1">
              <Text className="font-medium text-neutral-900 dark:text-white">
                Aide & Support
              </Text>
              <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                FAQ, contact, assistance
              </Text>
            </View>
            
            <ChevronRight size={20} color={colors.neutral[400]} />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View className="px-4 mb-8">
          <TouchableOpacity
            onPress={handleLogout}
            className="flex-row items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-lg p-4"
          >
            <LogOut size={20} color={colors.primary[500]} />
            <Text className="ml-2 font-medium text-primary-500">
              Se déconnecter
            </Text>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View className="px-4 pb-8">
          <Text className="text-center text-sm text-neutral-500 dark:text-neutral-400">
            Find Your Passion v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
