import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from '@/hooks/useTheme';
import type { Activity } from '@/types';

interface MapViewProps {
  activities: Activity[];
  onActivitySelect: (activity: Activity) => void;
  showsUserLocation?: boolean;
  initialRegion?: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
}

export function MapView({
  activities,
  onActivitySelect,
  showsUserLocation = false,
  initialRegion,
}: MapViewProps) {
  const { colors } = useTheme();

  // Default region (Paris)
  const defaultRegion = {
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const region = initialRegion || defaultRegion;

  const getMarkerColor = (categoryId: string) => {
    const categoryColors: { [key: string]: string } = {
      '1': colors.primary[500],    // Sports
      '2': colors.secondary[500],  // Art
      '3': colors.accent[500],     // Cuisine
      '4': colors.primary[600],    // Musique
      '5': colors.secondary[600],  // Nature
      '6': colors.accent[600],     // Technologie
      '7': colors.primary[700],    // Bien-être
      '8': colors.secondary[700],  // Photographie
    };
    
    return categoryColors[categoryId] || colors.neutral[500];
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '⭐';
      case 'medium':
        return '⭐⭐';
      case 'hard':
        return '⭐⭐⭐';
      default:
        return '⭐';
    }
  };

  return (
    <View className="flex-1">
      <MapView
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFillObject}
        initialRegion={region}
        showsUserLocation={showsUserLocation}
        showsMyLocationButton={showsUserLocation}
        customMapStyle={[
          {
            elementType: 'geometry',
            stylers: [
              {
                color: colors.neutral[50],
              },
            ],
          },
          {
            elementType: 'labels.text.fill',
            stylers: [
              {
                color: colors.neutral[700],
              },
            ],
          },
          {
            elementType: 'labels.text.stroke',
            stylers: [
              {
                color: colors.neutral[50],
              },
            ],
          },
        ]}
      >
        {activities.map((activity) => (
          <Marker
            key={activity.id}
            coordinate={{
              latitude: activity.location.coordinates.latitude,
              longitude: activity.location.coordinates.longitude,
            }}
            onPress={() => onActivitySelect(activity)}
            tracksViewChanges={false}
          >
            <View
              style={[
                styles.markerContainer,
                { backgroundColor: getMarkerColor(activity.category.id) },
              ]}
            >
              <Text style={styles.markerText}>{activity.category.icon}</Text>
            </View>
            
            {/* Callout */}
            <MapView.Callout
              tooltip
              onPress={() => onActivitySelect(activity)}
            >
              <LinearGradient
                colors={['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.9)']}
                style={styles.calloutContainer}
              >
                <Text style={styles.calloutTitle} numberOfLines={2}>
                  {activity.title}
                </Text>
                <Text style={styles.calloutHost}>
                  avec {activity.host.name}
                </Text>
                <View style={styles.calloutStats}>
                  <Text style={styles.calloutPrice}>
                    {activity.price.amount}€
                  </Text>
                  <Text style={styles.calloutRating}>
                    ⭐ {activity.rating}
                  </Text>
                </View>
                <Text style={styles.calloutDifficulty}>
                  {getDifficultyIcon(activity.difficulty)} {activity.difficulty}
                </Text>
              </LinearGradient>
            </MapView.Callout>
          </Marker>
        ))}
      </MapView>

      {/* Map Controls */}
      <View style={styles.mapControls}>
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: colors.white }]}
          onPress={() => {
            // Zoom in
          }}
        >
          <Text style={styles.controlButtonText}>+</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: colors.white }]}
          onPress={() => {
            // Zoom out
          }}
        >
          <Text style={styles.controlButtonText}>-</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  markerContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  markerText: {
    fontSize: 18,
  },
  calloutContainer: {
    width: 200,
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  calloutTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  calloutHost: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 8,
  },
  calloutStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  calloutPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ef4444',
  },
  calloutRating: {
    fontSize: 12,
    color: '#6b7280',
  },
  calloutDifficulty: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  mapControls: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  controlButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
});
