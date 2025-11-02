import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Search, Filter } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  className?: string;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  showFilterButton?: boolean;
  onFilterPress?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Rechercher...',
  className = '',
  style,
  inputStyle,
  showFilterButton = false,
  onFilterPress,
}: SearchBarProps) {
  const { colors } = useTheme();

  return (
    <View
      className={`flex-row items-center bg-neutral-100 dark:bg-neutral-800 rounded-xl px-4 py-3 ${className}`}
      style={style}
    >
      {/* Search Icon */}
      <Search size={20} color={colors.neutral[500]} />

      {/* Input */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[500]}
        className="flex-1 ml-3 text-neutral-900 dark:text-white"
        style={inputStyle}
        returnKeyType="search"
      />

      {/* Filter Button */}
      {showFilterButton && onFilterPress && (
        <TouchableOpacity
          onPress={onFilterPress}
          className="ml-2 p-2"
        >
          <Filter size={20} color={colors.neutral[500]} />
        </TouchableOpacity>
      )}
    </View>
  );
}
