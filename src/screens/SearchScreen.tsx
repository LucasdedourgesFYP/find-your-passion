import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter, Map, List } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useFilterStore } from '@/stores/filterStore';
import { activityService } from '@/services/activityService';

import { SearchBar } from '@/components/SearchBar';
import { ActivityCard } from '@/components/ActivityCard';
import { FilterModal } from '@/components/FilterModal';
import { MapView } from '@/components/MapView';

import type { Activity, SearchFilters } from '@/types';

export default function SearchScreen() {
  const { colors } = useTheme();
  const { filters, setFilters } = useFilterStore();
  
  const [activities, setActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadActivities();
  }, [filters]);

  const loadActivities = async (isRefresh = false) => {
    if (isLoading) return;

    try {
      setIsLoading(true);
      
      const searchFilters: SearchFilters = {
        ...filters,
        query: searchQuery || undefined,
      };

      const result = await activityService.searchActivities(searchFilters);
      
      if (isRefresh) {
        setActivities(result.activities);
      } else {
        setActivities(prev => [...prev, ...result.activities]);
      }
      
      setHasMore(result.hasMore);
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Debounce search
    setTimeout(() => {
      loadActivities(true);
    }, 500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadActivities(true);
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      loadActivities();
    }
  };

  const handleFilterApply = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    setShowFilters(false);
    loadActivities(true);
  };

  const renderHeader = () => (
    <View className="px-4 py-4">
      <SearchBar
        value={searchQuery}
        onChangeText={handleSearch}
        placeholder="Rechercher des activités..."
        showFilterButton
        onFilterPress={() => setShowFilters(true)}
      />
      
      {/* View Toggle */}
      <View className="flex-row items-center justify-between mt-4">
        <Text className="text-neutral-600 dark:text-neutral-400">
          {activities.length} activités trouvées
        </Text>
        
        <View className="flex-row bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1">
          <TouchableOpacity
            onPress={() => setViewMode('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-white dark:bg-neutral-700' : ''}`}
          >
            <List size={16} color={viewMode === 'list' ? colors.primary[500] : colors.neutral[500]} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setViewMode('map')}
            className={`p-2 rounded ${viewMode === 'map' ? 'bg-white dark:bg-neutral-700' : ''}`}
          >
            <Map size={16} color={viewMode === 'map' ? colors.primary[500] : colors.neutral[500]} />
          </TouchableOpacity>
        </View>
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
      className="mx-4 mb-4"
    />
  );

  const renderFooter = () => {
    if (!isLoading) return null;
    
    return (
      <View className="py-4">
        <ActivityIndicator size="large" color={colors.primary[500]} />
      </View>
    );
  };

  if (viewMode === 'map') {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        {renderHeader()}
        <MapView
          activities={activities}
          onActivitySelect={(activity) => {
            // Navigate to activity details
            // router.push(`/activity/${activity.id}`);
          }}
        />
        <FilterModal
          visible={showFilters}
          onClose={() => setShowFilters(false)}
          onApply={handleFilterApply}
          initialFilters={filters}
        />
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
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary[500]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
      
      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={handleFilterApply}
        initialFilters={filters}
      />
    </SafeAreaView>
  );
}
