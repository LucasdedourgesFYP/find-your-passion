import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('activities.db');

const MOCK = [
  { id: 1, title: 'Yoga en plein air', price: 25, duration: '1h30', level: 'Débutant', description: 'Relaxation et stretching au parc.' },
  { id: 2, title: 'Cours de cuisine italienne', price: 45, duration: '2h', level: 'Tous niveaux', description: 'Pâtes fraîches et sauces maison.' },
  { id: 3, title: 'Atelier peinture', price: 35, duration: '1h30', level: 'Intermédiaire', description: 'Technique aquarelle et paysage.' },
];

export default function SearchScreen() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Crée la table si elle n’existe pas
    db.execSync(`CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY,
      title TEXT,
      price INTEGER,
      duration TEXT,
      level TEXT,
      description TEXT
    );`);

    // Insert les données mock (ignore si déjà présentes)
    MOCK.forEach(a =>
      db.runSync(
        'INSERT OR IGNORE INTO activities (id, title, price, duration, level, description) VALUES (?, ?, ?, ?, ?, ?)',
        [a.id, a.title, a.price, a.duration, a.level, a.description]
      )
    );

    // Récupère tout
    const rows = db.getAllSync('SELECT * FROM activities');
    setActivities(rows);
  }, []);

  const reserve = (id) => {
    alert(`Réservation activité #${id} enregistrée localement !`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => reserve(item.id)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.details}>{item.duration} · {item.level}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.price}>{item.price} €</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.stickyButton} onPress={() => reserve(1)}>
        <Text style={styles.stickyText}>Réserver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  card: { margin: 12, padding: 16, backgroundColor: '#f8f8f8', borderRadius: 8 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  details: { color: '#666', marginTop: 4 },
  description: { marginTop: 6, color: '#555' },
  price: { marginTop: 8, fontSize: 16, color: '#FF0055', fontWeight: 'bold' },
  stickyButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#FF0055',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 24,
    elevation: 5,
  },
  stickyText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
