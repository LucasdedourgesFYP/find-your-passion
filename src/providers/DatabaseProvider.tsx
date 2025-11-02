import React, { createContext, useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import * as SQLite from 'expo-sqlite';

import { databaseService } from '@/services/databaseService';

interface DatabaseContextType {
  db: SQLite.SQLiteDatabase | null;
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
  
  // Actions
  initializeDatabase: () => Promise<void>;
  executeSql: (sql: string, params?: any[]) => Promise<SQLite.SQLiteResultSet>;
  
  // Cache methods
  cacheActivity: (activity: any) => Promise<void>;
  getCachedActivity: (id: string) => Promise<any | null>;
  cacheSearchResults: (query: string, results: any[]) => Promise<void>;
  getCachedSearchResults: (query: string) => Promise<any[] | null>;
  clearCache: () => Promise<void>;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    initializeDatabase();
  }, []);

  const initializeDatabase = async () => {
    try {
      setIsLoading(true);
      
      // Open database
      const database = await SQLite.openDatabaseAsync('find-your-passion.db');
      setDb(database);

      // Create tables
      await createTables(database);
      
      // Run migrations
      await runMigrations(database);
      
      setIsInitialized(true);
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization error:', error);
      setError('Erreur lors de l\'initialisation de la base de données');
    } finally {
      setIsLoading(false);
    }
  };

  const createTables = async (database: SQLite.SQLiteDatabase) => {
    // Activities cache table
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS activities (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        category TEXT,
        location TEXT,
        images TEXT,
        price REAL,
        currency TEXT,
        duration INTEGER,
        difficulty TEXT,
        tags TEXT,
        host TEXT,
        availability TEXT,
        rating REAL,
        review_count INTEGER,
        capacity INTEGER,
        includes TEXT,
        requirements TEXT,
        created_at TEXT,
        updated_at TEXT,
        cached_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Search cache table
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS search_cache (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        query TEXT NOT NULL,
        results TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        expires_at TEXT NOT NULL
      );
    `);

    // User preferences table
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS user_preferences (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Bookings cache table
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        activity_id TEXT NOT NULL,
        activity_data TEXT,
        date_time TEXT NOT NULL,
        participants INTEGER NOT NULL,
        total_price REAL NOT NULL,
        status TEXT NOT NULL,
        payment_status TEXT NOT NULL,
        created_at TEXT,
        updated_at TEXT,
        cached_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Categories cache table
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        slug TEXT NOT NULL,
        icon TEXT,
        color TEXT,
        parent_id TEXT,
        cached_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes
    await database.execAsync(`
      CREATE INDEX IF NOT EXISTS idx_activities_category ON activities(category);
      CREATE INDEX IF NOT EXISTS idx_activities_location ON activities(location);
      CREATE INDEX IF NOT EXISTS idx_search_cache_query ON search_cache(query);
      CREATE INDEX IF NOT EXISTS idx_search_cache_expires ON search_cache(expires_at);
      CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
      CREATE INDEX IF NOT EXISTS idx_bookings_activity_id ON bookings(activity_id);
    `);
  };

  const runMigrations = async (database: SQLite.SQLiteDatabase) => {
    // Check current version
    const version = await database.getFirstAsync<{ version: number }>(
      'PRAGMA user_version'
    );
    
    const currentVersion = version?.version || 0;
    
    // Run migrations based on current version
    if (currentVersion < 1) {
      // Migration 1: Add new columns or indexes if needed
      await database.execAsync(`
        -- Add any new columns for version 1
      `);
      await database.execAsync('PRAGMA user_version = 1');
    }
    
    // Add more migrations as needed
  };

  const executeSql = async (sql: string, params?: any[]): Promise<SQLite.SQLiteResultSet> => {
    if (!db) {
      throw new Error('Database not initialized');
    }
    
    try {
      return await db.runAsync(sql, params);
    } catch (error) {
      console.error('SQL execution error:', error);
      throw error;
    }
  };

  const cacheActivity = async (activity: any): Promise<void> => {
    if (!db) return;
    
    try {
      await db.runAsync(
        `INSERT OR REPLACE INTO activities (
          id, title, description, category, location, images, price, currency,
          duration, difficulty, tags, host, availability, rating, review_count,
          capacity, includes, requirements, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          activity.id,
          activity.title,
          activity.description,
          JSON.stringify(activity.category),
          JSON.stringify(activity.location),
          JSON.stringify(activity.images),
          activity.price?.amount || 0,
          activity.price?.currency || 'EUR',
          activity.duration,
          activity.difficulty,
          JSON.stringify(activity.tags),
          JSON.stringify(activity.host),
          JSON.stringify(activity.availability),
          activity.rating,
          activity.reviewCount,
          activity.capacity,
          JSON.stringify(activity.includes),
          JSON.stringify(activity.requirements),
          activity.createdAt?.toISOString(),
          activity.updatedAt?.toISOString(),
        ]
      );
    } catch (error) {
      console.error('Cache activity error:', error);
      throw error;
    }
  };

  const getCachedActivity = async (id: string): Promise<any | null> => {
    if (!db) return null;
    
    try {
      const result = await db.getFirstAsync<any>(
        'SELECT * FROM activities WHERE id = ?',
        [id]
      );
      
      if (!result) return null;
      
      // Parse JSON fields
      return {
        ...result,
        category: JSON.parse(result.category),
        location: JSON.parse(result.location),
        images: JSON.parse(result.images),
        tags: JSON.parse(result.tags),
        host: JSON.parse(result.host),
        availability: JSON.parse(result.availability),
        includes: JSON.parse(result.includes),
        requirements: JSON.parse(result.requirements),
        price: {
          amount: result.price,
          currency: result.currency,
        },
      };
    } catch (error) {
      console.error('Get cached activity error:', error);
      return null;
    }
  };

  const cacheSearchResults = async (query: string, results: any[]): Promise<void> => {
    if (!db) return;
    
    try {
      const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
      
      await db.runAsync(
        'INSERT INTO search_cache (query, results, expires_at) VALUES (?, ?, ?)',
        [query, JSON.stringify(results), expiresAt.toISOString()]
      );
      
      // Clean up old cache entries
      await db.runAsync(
        'DELETE FROM search_cache WHERE expires_at < ?',
        [new Date().toISOString()]
      );
    } catch (error) {
      console.error('Cache search results error:', error);
      throw error;
    }
  };

  const getCachedSearchResults = async (query: string): Promise<any[] | null> => {
    if (!db) return null;
    
    try {
      const result = await db.getFirstAsync<any>(
        'SELECT results FROM search_cache WHERE query = ? AND expires_at > ?',
        [query, new Date().toISOString()]
      );
      
      if (!result) return null;
      
      return JSON.parse(result.results);
    } catch (error) {
      console.error('Get cached search results error:', error);
      return null;
    }
  };

  const clearCache = async (): Promise<void> => {
    if (!db) return;
    
    try {
      await db.runAsync('DELETE FROM activities');
      await db.runAsync('DELETE FROM search_cache');
      await db.runAsync('DELETE FROM bookings');
      await db.runAsync('DELETE FROM categories');
    } catch (error) {
      console.error('Clear cache error:', error);
      throw error;
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-neutral-900">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-4 text-neutral-600 dark:text-neutral-400">
          Initialisation de la base de données...
        </Text>
      </View>
    );
  }

  return (
    <DatabaseContext.Provider
      value={{
        db,
        isLoading,
        error,
        isInitialized,
        initializeDatabase,
        executeSql,
        cacheActivity,
        getCachedActivity,
        cacheSearchResults,
        getCachedSearchResults,
        clearCache,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (context === undefined) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
