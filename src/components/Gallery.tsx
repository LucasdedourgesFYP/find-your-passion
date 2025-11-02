import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight, X } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';

const { width } = Dimensions.get('window');

interface GalleryProps {
  images: string[];
  height?: number;
}

export function Gallery({ images, height = 250 }: GalleryProps) {
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showFullScreen, setShowFullScreen] = useState(false);

  const handlePrevious = () => {
    setActiveIndex(Math.max(0, activeIndex - 1));
  };

  const handleNext = () => {
    setActiveIndex(Math.min(images.length - 1, activeIndex + 1));
  };

  const renderImage = ({ item, index }: { item: string; index: number }) => (
    <TouchableOpacity
      onPress={() => setShowFullScreen(true)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: item }}
        style={{ width, height }}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderFullScreenImage = ({ item }: { item: string }) => (
    <View style={{ width, height: '100%' }}>
      <Image
        source={{ uri: item }}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
      />
    </View>
  );

  return (
    <>
      <View className="relative">
        <FlatList
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderImage}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / width);
            setActiveIndex(index);
          }}
        />

        {/* Pagination Dots */}
        {images.length > 1 && (
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center">
            {images.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${
                  index === activeIndex
                    ? 'bg-white'
                    : 'bg-white/50'
                }`}
              />
            ))}
          </View>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <TouchableOpacity
              onPress={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 rounded-full items-center justify-center"
              disabled={activeIndex === 0}
            >
              <ChevronLeft size={20} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 rounded-full items-center justify-center"
              disabled={activeIndex === images.length - 1}
            >
              <ChevronRight size={20} color="white" />
            </TouchableOpacity>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <View className="absolute top-4 right-4 bg-black/20 rounded-full px-3 py-1">
            <Text className="text-white text-sm">
              {activeIndex + 1} / {images.length}
            </Text>
          </View>
        )}
      </View>

      {/* Full Screen Modal */}
      <Modal
        visible={showFullScreen}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFullScreen(false)}
      >
        <SafeAreaView className="flex-1 bg-black">
          <TouchableOpacity
            onPress={() => setShowFullScreen(false)}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full items-center justify-center"
          >
            <X size={24} color="white" />
          </TouchableOpacity>

          <FlatList
            data={images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderFullScreenImage}
            initialScrollIndex={activeIndex}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
          />

          {/* Full Screen Navigation */}
          {images.length > 1 && (
            <>
              <TouchableOpacity
                onPress={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 rounded-full items-center justify-center"
                disabled={activeIndex === 0}
              >
                <ChevronLeft size={24} color="white" />
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 rounded-full items-center justify-center"
                disabled={activeIndex === images.length - 1}
              >
                <ChevronRight size={24} color="white" />
              </TouchableOpacity>
            </>
          )}
        </SafeAreaView>
      </Modal>
    </>
  );
}
