import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Search, MapPin, Clock, Star, Heart } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/providers/LocationProvider';
import { useAuthStore } from '@/stores/authStore';
import { useFilterStore } from '@/stores/filterStore';
import { activityService } from '@/services/activityService';

import type { Activity, Category } from '@/types';
import { CategoryCard } from '@/components/CategoryCard';
import { ActivityCard } from '@/components/ActivityCard';
import { HeroCarousel } from '@/components/HeroCarousel';
import { LocationButton } from '@/components/LocationButton';
import { SearchBar } from '@/components/SearchBar';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { colors } = useTheme();
  const { location } = useLocation();
  const { user } = useAuthStore();
  const { setFilters } = useFilterStore();
  
  const [activities, setActivities] = useState<Activity[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredActivities, setFeaturedActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    loadInitialData();
  }, [location]);

  const loadInitialData = async () => {
    try {
      setIsLoading(true);
      
      // Load categories
      const categoriesData = await activityService.getCategories();
      setCategories(categoriesData);
      
      // Load featured activities
      const featuredData = await activityService.getFeaturedActivities({
        location: location ? {
          latitude: location.latitude,
          longitude: location.longitude,
        } : undefined,
        limit: 5,
      });
      setFeaturedActivities(featuredData);
      
      // Load nearby activities
      if (location) {
        const nearbyData = await activityService.getNearbyActivities({
          latitude: location.latitude,
          longitude: location.longitude,
          radius: 10, // 10km
          limit: 10,
        });
        setActivities(nearbyData);
      } else {
        // Load popular activities if no location
        const popularData = await activityService.getPopularActivities({
          limit: 10,
        });
        setActivities(popularData);
      }
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadInitialData();
    setIsRefreshing(false);
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category.id);
    setFilters({
      categories: [category.id],
      sortBy: 'relevance',
      sortOrder: 'desc',
    });
    // Navigate to search results
    // router.push('/search');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setFilters({
        sortBy: 'relevance',
        sortOrder: 'desc',
      });
      // Navigate to search results
      // router.push({ pathname: '/search', params: { q: query } });
    }
  };

  const renderHeader = () => (
    <View className="px-4 py-6">
      {/* Welcome Section */}
      <View className="mb-6">
        <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
          Bonjour {user?.name || 'Explorateur'} 👋
        </Text>
        <Text className="text-neutral-600 dark:text-neutral-400">
          Prêt à découvrir de nouvelles passions ?
        </Text>
      </View>

      {/* Location Status */}
      <LocationButton />

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmit={handleSearch}
        placeholder="Que voulez-vous faire aujourd'hui ?"
        className="mb-6"
      />

      {/* Featured Activities Carousel */}
      {featuredActivities.length > 0 && (
        <View className="mb-8">
          <Text className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
            Activités à la une
          </Text>
          <HeroCarousel activities={featuredActivities} />
        </View>
      )}

      {/* Categories */}
      <View className="mb-8">
        <Text className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
          Catégories
        </Text>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryCard
              category={item}
              onPress={() => handleCategorySelect(item)}
              isSelected={selectedCategory === item.id}
            />
          )}
          ItemSeparatorComponent={() => <View className="w-3" />}
          contentContainerStyle={{ paddingHorizontal: 4 }}
        />
      </View>

      {/* Nearby/Personalized Section */}
      <View className="mb-4">
        <Text className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
          {location ? 'Activités près de vous' : 'Activités populaires'}
        </Text>
      </View>
    </View>
  );

  const renderActivity = ({ item }: { item: Activity }) => (
    <ActivityCard
      activity={item}
      onPress={() => {
        // Navigate to activity details
        // router.push(`/activity/${item.id}`);
      }}
      className="mb-4"
    />
  );

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary[500]} />
          <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
            Chargement des activités...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={renderActivity}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={() => (
          <View className="py-8">
            <Text className="text-center text-neutral-500 dark:text-neutral-400">
              {activities.length === 0
                ? 'Aucune activité trouvée'
                : 'Vous avez vu toutes les activités'}
            </Text>
          </View>
        )}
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
    </SafeAreaView>
  );
}
