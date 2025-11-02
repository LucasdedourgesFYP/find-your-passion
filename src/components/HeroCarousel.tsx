import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import PagerView from 'react-native-pager-view';

import { useTheme } from '@/hooks/useTheme';
import type { Activity } from '@/types';

interface HeroCarouselProps {
  activities: Activity[];
  onActivityPress?: (activity: Activity) => void;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.85;
const ITEM_HEIGHT = 200;

export function HeroCarousel({
  activities,
  onActivityPress,
  autoPlay = true,
  autoPlayInterval = 4000,
}: HeroCarouselProps) {
  const { colors } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const pagerRef = useRef<PagerView>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    if (autoPlay && activities.length > 1) {
      autoPlayRef.current = setInterval(() => {
        const nextIndex = (currentIndex + 1) % activities.length;
        pagerRef.current?.setPage(nextIndex);
        setCurrentIndex(nextIndex);
      }, autoPlayInterval);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [currentIndex, activities.length, autoPlay, autoPlayInterval]);

  const handlePageSelected = (e: any) => {
    setCurrentIndex(e.nativeEvent.position);
  };

  const handleActivityPress = (activity: Activity) => {
    if (onActivityPress) {
      onActivityPress(activity);
    }
  };

  const renderActivity = ({ item, index }: { item: Activity; index: number }) => (
    <TouchableOpacity
      onPress={() => handleActivityPress(item)}
      activeOpacity={0.9}
      className="mx-2"
    >
      <View
        style={{
          width: ITEM_WIDTH,
          height: ITEM_HEIGHT,
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        {/* Background Image */}
        <Image
          source={{ uri: item.images[0] }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />

        {/* Gradient Overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
          }}
        />

        {/* Content */}
        <View
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 16,
          }}
        >
          {/* Category Badge */}
          <View
            style={{
              backgroundColor: colors.primary[500],
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 12,
              alignSelf: 'flex-start',
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 12,
                fontWeight: '600',
              }}
            >
              {item.category.name}
            </Text>
          </View>

          {/* Title */}
          <Text
            style={{
              color: 'white',
              fontSize: 20,
              fontWeight: 'bold',
              marginBottom: 4,
            }}
            numberOfLines={2}
          >
            {item.title}
          </Text>

          {/* Host and Rating */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text
              style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: 14,
              }}
            >
              avec {item.host.name}
            </Text>
            
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: 'white',
                  fontSize: 14,
                  fontWeight: '600',
                  marginRight: 4,
                }}
              >
                {item.rating}
              </Text>
              <Text
                style={{
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: 12,
                }}
              >
                ({item.reviewCount})
              </Text>
            </View>
          </View>

          {/* Price */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 8,
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}
            >
              {item.price.amount}€
            </Text>
            <Text
              style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: 14,
                marginLeft: 4,
              }}
            >
              /personne
            </Text>
          </View>
        </View>

        {/* Special Badge for Featured */}
        {index === 0 && (
          <View
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              backgroundColor: colors.accent[500],
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 10,
                fontWeight: 'bold',
              }}
            >
              À LA UNE
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  if (activities.length === 0) {
    return null;
  }

  return (
    <View>
      {/* Pager View for smooth scrolling */}
      <PagerView
        ref={pagerRef}
        style={{
          width: '100%',
          height: ITEM_HEIGHT,
        }}
        initialPage={0}
        onPageSelected={handlePageSelected}
        scrollEnabled={activities.length > 1}
      >
        {activities.map((activity, index) => (
          <View key={activity.id} style={{ width: '100%' }}>
            {renderActivity({ item: activity, index })}
          </View>
        ))}
      </PagerView>

      {/* Page Indicators */}
      {activities.length > 1 && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 12,
          }}
        >
          {activities.map((_, index) => (
            <View
              key={index}
              style={{
                width: index === currentIndex ? 20 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor:
                  index === currentIndex
                    ? colors.primary[500]
                    : colors.neutral[300],
                marginHorizontal: 4,
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}
