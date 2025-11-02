import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [markers, setMarkers] = useState([
    { id: 1, title: 'Yoga Studio', coordinate: { latitude: 48.8566, longitude: 2.3522 } },
    { id: 2, title: 'Cours de cuisine', coordinate: { latitude: 48.8606, longitude: 2.3376 } },
    { id: 3, title: 'Atelier peinture', coordinate: { latitude: 48.8522, longitude: 2.3488 } },
  ]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      setMarkers(prev => [...prev, { id: 4, title: 'Ma position', coordinate: loc.coords }]);
    })();
  }, []);

  return (
    <View style={styles.container}>
      {location ? (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          {markers.map(m => (
            <Marker key={m.id} coordinate={m.coordinate} title={m.title} />
          ))}
        </MapView>
      ) : (
        <Text style={styles.loading}>Chargement de la carte…</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { ...StyleSheet.absoluteFillObject },
  loading: { flex: 1, textAlign: 'center', textAlignVertical: 'center' },
});
