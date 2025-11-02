import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Filter } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';

import type { SearchFilters } from '@/types';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: SearchFilters) => void;
  initialFilters: SearchFilters;
}

export function FilterModal({
  visible,
  onClose,
  onApply,
  initialFilters,
}: FilterModalProps) {
  const { colors } = useTheme();
  
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const handleApply = () => {
    onApply(filters);
  };

  const handleReset = () => {
    setFilters({
      sortBy: 'relevance',
      sortOrder: 'desc',
    });
  };

  const toggleCategory = (categoryId: string) => {
    const currentCategories = filters.categories || [];
    const newCategories = currentCategories.includes(categoryId)
      ? currentCategories.filter(id => id !== categoryId)
      : [...currentCategories, categoryId];
    
    setFilters({ ...filters, categories: newCategories });
  };

  const categories = [
    { id: '1', name: 'Sports & Fitness', icon: '🏃‍♂️' },
    { id: '2', name: 'Art & Créativité', icon: '🎨' },
    { id: '3', name: 'Cuisine', icon: '👨‍🍳' },
    { id: '4', name: 'Musique', icon: '🎵' },
    { id: '5', name: 'Nature', icon: '🌿' },
    { id: '6', name: 'Technologie', icon: '💻' },
    { id: '7', name: 'Bien-être', icon: '🧘‍♀️' },
    { id: '8', name: 'Photographie', icon: '📸' },
  ];

  const difficulties = ['easy', 'medium', 'hard'];
  const timeSlots = ['morning', 'afternoon', 'evening'];
  const sortOptions = [
    { value: 'relevance', label: 'Pertinence' },
    { value: 'price', label: 'Prix' },
    { value: 'rating', label: 'Note' },
    { value: 'distance', label: 'Distance' },
    { value: 'date', label: 'Date' },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-4 border-b border-neutral-200 dark:border-neutral-700">
          <View className="flex-row items-center">
            <Filter size={24} color={colors.primary[500]} />
            <Text className="ml-2 text-xl font-semibold text-neutral-900 dark:text-white">
              Filtres
            </Text>
          </View>
          
          <TouchableOpacity onPress={onClose}>
            <X size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          {/* Categories */}
          <View className="px-4 py-6">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Catégories
            </Text>
            
            <View className="flex-row flex-wrap">
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  onPress={() => toggleCategory(category.id)}
                  className={`mr-3 mb-3 px-4 py-2 rounded-lg border ${
                    filters.categories?.includes(category.id)
                      ? 'bg-primary-500 border-primary-500'
                      : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700'
                  }`}
                >
                  <View className="flex-row items-center">
                    <Text className="mr-2">{category.icon}</Text>
                    <Text
                      className={`text-sm ${
                        filters.categories?.includes(category.id)
                          ? 'text-white'
                          : 'text-neutral-700 dark:text-neutral-300'
                      }`}
                    >
                      {category.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price Range */}
          <View className="px-4 py-6 border-t border-neutral-200 dark:border-neutral-700">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Fourchette de prix
            </Text>
            
            <View className="flex-row items-center">
              <TextInput
                value={filters.priceRange?.[0]?.toString() || ''}
                onChangeText={(value) => {
                  const min = parseInt(value) || 0;
                  const max = filters.priceRange?.[1] || 1000;
                  setFilters({ ...filters, priceRange: [min, max] });
                }}
                placeholder="Min"
                keyboardType="numeric"
                className="flex-1 bg-neutral-50 dark:bg-neutral-800 rounded-lg px-4 py-3 text-neutral-900 dark:text-white mr-2"
              />
              
              <Text className="text-neutral-600 dark:text-neutral-400">-</Text>
              
              <TextInput
                value={filters.priceRange?.[1]?.toString() || ''}
                onChangeText={(value) => {
                  const max = parseInt(value) || 1000;
                  const min = filters.priceRange?.[0] || 0;
                  setFilters({ ...filters, priceRange: [min, max] });
                }}
                placeholder="Max"
                keyboardType="numeric"
                className="flex-1 bg-neutral-50 dark:bg-neutral-800 rounded-lg px-4 py-3 text-neutral-900 dark:text-white ml-2"
              />
            </View>
          </View>

          {/* Difficulty */}
          <View className="px-4 py-6 border-t border-neutral-200 dark:border-neutral-700">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Niveau de difficulté
            </Text>
            
            <View className="flex-row flex-wrap">
              {difficulties.map((difficulty) => (
                <TouchableOpacity
                  key={difficulty}
                  onPress={() => {
                    const currentDifficulties = filters.difficulty || [];
                    const newDifficulties = currentDifficulties.includes(difficulty)
                      ? currentDifficulties.filter(d => d !== difficulty)
                      : [...currentDifficulties, difficulty];
                    
                    setFilters({ ...filters, difficulty: newDifficulties });
                  }}
                  className={`mr-3 mb-3 px-4 py-2 rounded-lg border ${
                    filters.difficulty?.includes(difficulty)
                      ? 'bg-primary-500 border-primary-500'
                      : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700'
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      filters.difficulty?.includes(difficulty)
                        ? 'text-white'
                        : 'text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {difficulty === 'easy' ? 'Facile' : difficulty === 'medium' ? 'Moyen' : 'Difficile'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Time of Day */}
          <View className="px-4 py-6 border-t border-neutral-200 dark:border-neutral-700">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Moment de la journée
            </Text>
            
            <View className="flex-row flex-wrap">
              {timeSlots.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  onPress={() => {
                    setFilters({ ...filters, timeOfDay: filters.timeOfDay === slot ? undefined : slot });
                  }}
                  className={`mr-3 mb-3 px-4 py-2 rounded-lg border ${
                    filters.timeOfDay === slot
                      ? 'bg-primary-500 border-primary-500'
                      : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700'
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      filters.timeOfDay === slot
                        ? 'text-white'
                        : 'text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {slot === 'morning' ? 'Matin' : slot === 'afternoon' ? 'Après-midi' : 'Soir'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Sort Options */}
          <View className="px-4 py-6 border-t border-neutral-200 dark:border-neutral-700">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Trier par
            </Text>
            
            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => {
                  setFilters({ ...filters, sortBy: option.value as any });
                }}
                className={`flex-row items-center justify-between py-3 px-4 rounded-lg mb-2 ${
                  filters.sortBy === option.value
                    ? 'bg-primary-50 dark:bg-primary-900/20'
                    : 'bg-transparent'
                }`}
              >
                <Text
                  className={`${
                    filters.sortBy === option.value
                      ? 'text-primary-500'
                      : 'text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  {option.label}
                </Text>
                
                {filters.sortBy === option.value && (
                  <View className="w-2 h-2 bg-primary-500 rounded-full" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Footer */}
        <View className="px-4 py-4 border-t border-neutral-200 dark:border-neutral-700">
          <View className="flex-row space-x-3">
            <TouchableOpacity
              onPress={handleReset}
              className="flex-1 py-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg"
            >
              <Text className="text-neutral-600 dark:text-neutral-400 text-center font-medium">
                Réinitialiser
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={handleApply}
              className="flex-1 py-3 bg-primary-500 rounded-lg"
            >
              <Text className="text-white text-center font-medium">
                Appliquer
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
