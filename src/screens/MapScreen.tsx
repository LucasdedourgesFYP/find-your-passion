import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, List, Filter } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/providers/LocationProvider';
import { useFilterStore } from '@/stores/filterStore';
import { activityService } from '@/services/activityService';

import { MapView } from '@/components/MapView';
import { ActivityCard } from '@/components/ActivityCard';
import { FilterModal } from '@/components/FilterModal';

import type { Activity } from '@/types';

export default function MapScreen() {
  const { colors } = useTheme();
  const { location } = useLocation();
  const { filters, setFilters } = useFilterStore();
  
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  useEffect(() => {
    loadNearbyActivities();
  }, [location, filters]);

  const loadNearbyActivities = async () => {
    if (!location) return;

    try {
      const nearbyActivities = await activityService.getNearbyActivities({
        latitude: location.latitude,
        longitude: location.longitude,
        radius: 10, // 10km
        limit: 50,
      });
      
      setActivities(nearbyActivities);
    } catch (error) {
      console.error('Error loading nearby activities:', error);
    }
  };

  const handleFilterApply = (newFilters: any) => {
    setFilters(newFilters);
    setShowFilters(false);
    loadNearbyActivities();
  };

  const handleActivitySelect = (activity: Activity) => {
    setSelectedActivity(activity);
  };

  if (viewMode === 'list') {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        <View className="px-4 py-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-semibold text-neutral-900 dark:text-white">
              Activités à proximité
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
                <MapPin size={16} color={viewMode === 'map' ? colors.primary[500] : colors.neutral[500]} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        
        {/* List View */}
        <View className="flex-1">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onPress={() => {
                // Navigate to activity details
                // router.push(`/activity/${activity.id}`);
              }}
              className="mx-4 mb-4"
            />
          ))}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      {/* Header */}
      <View className="px-4 py-4 bg-white dark:bg-neutral-900">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-xl font-semibold text-neutral-900 dark:text-white">
            Carte des activités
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
              <MapPin size={16} color={viewMode === 'map' ? colors.primary[500] : colors.neutral[500]} />
            </TouchableOpacity>
          </View>
        </View>
        
        <TouchableOpacity
          onPress={() => setShowFilters(true)}
          className="flex-row items-center bg-neutral-100 dark:bg-neutral-800 rounded-lg px-4 py-2"
        >
          <Filter size={16} color={colors.neutral[500]} />
          <Text className="ml-2 text-neutral-600 dark:text-neutral-400">
            Filtres
          </Text>
        </TouchableOpacity>
      </View>

      {/* Map View */}
      <View className="flex-1">
        <MapView
          activities={activities}
          onActivitySelect={handleActivitySelect}
          showsUserLocation
        />
      </View>

      {/* Selected Activity Preview */}
      {selectedActivity && (
        <View className="absolute bottom-0 left-0 right-0 p-4 bg-white dark:bg-neutral-900">
          <ActivityCard
            activity={selectedActivity}
            onPress={() => {
              // Navigate to activity details
              // router.push(`/activity/${selectedActivity.id}`);
            }}
          />
        </View>
      )}

      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={handleFilterApply}
        initialFilters={filters}
      />
    </SafeAreaView>
  );
}
