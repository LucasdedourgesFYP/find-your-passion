import * as SQLite from 'expo-sqlite';

import type { Activity, Booking } from '@/types';

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async initialize(): Promise<void> {
    try {
      this.db = await SQLite.openDatabaseAsync('find-your-passion.db');
      await this.createTables();
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization error:', error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) return;

    // Activities table
    await this.db.execAsync(`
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
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS search_cache (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        query TEXT NOT NULL,
        results TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        expires_at TEXT NOT NULL
      );
    `);

    // Bookings table
    await this.db.execAsync(`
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

    // User preferences table
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS user_preferences (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }

  async cacheActivity(activity: Activity): Promise<void> {
    if (!this.db) return;

    try {
      await this.db.runAsync(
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
          activity.price.amount,
          activity.price.currency,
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
          activity.createdAt.toISOString(),
          activity.updatedAt.toISOString(),
        ]
      );
    } catch (error) {
      console.error('Cache activity error:', error);
      throw error;
    }
  }

  async getCachedActivity(id: string): Promise<Activity | null> {
    if (!this.db) return null;

    try {
      const result = await this.db.getFirstAsync<any>(
        'SELECT * FROM activities WHERE id = ?',
        [id]
      );

      if (!result) return null;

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
          type: 'per_person',
        },
        createdAt: new Date(result.created_at),
        updatedAt: new Date(result.updated_at),
      } as Activity;
    } catch (error) {
      console.error('Get cached activity error:', error);
      return null;
    }
  }

  async cacheSearchResults(query: string, results: any[]): Promise<void> {
    if (!this.db) return;

    try {
      const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

      await this.db.runAsync(
        'INSERT INTO search_cache (query, results, expires_at) VALUES (?, ?, ?)',
        [query, JSON.stringify(results), expiresAt.toISOString()]
      );

      // Clean up old cache entries
      await this.db.runAsync(
        'DELETE FROM search_cache WHERE expires_at < ?',
        [new Date().toISOString()]
      );
    } catch (error) {
      console.error('Cache search results error:', error);
      throw error;
    }
  }

  async getCachedSearchResults(query: string): Promise<any[] | null> {
    if (!this.db) return null;

    try {
      const result = await this.db.getFirstAsync<any>(
        'SELECT results FROM search_cache WHERE query = ? AND expires_at > ?',
        [query, new Date().toISOString()]
      );

      if (!result) return null;

      return JSON.parse(result.results);
    } catch (error) {
      console.error('Get cached search results error:', error);
      return null;
    }
  }

  async cacheBooking(booking: Booking): Promise<void> {
    if (!this.db) return;

    try {
      await this.db.runAsync(
        `INSERT OR REPLACE INTO bookings (
          id, user_id, activity_id, activity_data, date_time,
          participants, total_price, status, payment_status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          booking.id,
          booking.userId,
          booking.activityId,
          JSON.stringify(booking.activity),
          booking.dateTime.toISOString(),
          booking.participants,
          booking.totalPrice,
          booking.status,
          booking.paymentStatus,
          booking.createdAt.toISOString(),
          booking.updatedAt.toISOString(),
        ]
      );
    } catch (error) {
      console.error('Cache booking error:', error);
      throw error;
    }
  }

  async getCachedBookings(userId: string): Promise<Booking[]> {
    if (!this.db) return [];

    try {
      const results = await this.db.getAllAsync<any>(
        'SELECT * FROM bookings WHERE user_id = ? ORDER BY date_time DESC',
        [userId]
      );

      return results.map(result => ({
        ...result,
        activity: JSON.parse(result.activity_data),
        dateTime: new Date(result.date_time),
        createdAt: new Date(result.created_at),
        updatedAt: new Date(result.updated_at),
      })) as Booking[];
    } catch (error) {
      console.error('Get cached bookings error:', error);
      return [];
    }
  }

  async setUserPreference(key: string, value: any): Promise<void> {
    if (!this.db) return;

    try {
      await this.db.runAsync(
        'INSERT OR REPLACE INTO user_preferences (key, value) VALUES (?, ?)',
        [key, JSON.stringify(value)]
      );
    } catch (error) {
      console.error('Set user preference error:', error);
      throw error;
    }
  }

  async getUserPreference(key: string): Promise<any | null> {
    if (!this.db) return null;

    try {
      const result = await this.db.getFirstAsync<any>(
        'SELECT value FROM user_preferences WHERE key = ?',
        [key]
      );

      if (!result) return null;

      return JSON.parse(result.value);
    } catch (error) {
      console.error('Get user preference error:', error);
      return null;
    }
  }

  async clearCache(): Promise<void> {
    if (!this.db) return;

    try {
      await this.db.runAsync('DELETE FROM activities');
      await this.db.runAsync('DELETE FROM search_cache');
      await this.db.runAsync('DELETE FROM bookings');
      await this.db.runAsync('DELETE FROM user_preferences');
    } catch (error) {
      console.error('Clear cache error:', error);
      throw error;
    }
  }

  async executeSql(sql: string, params?: any[]): Promise<SQLite.SQLiteResultSet> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      return await this.db.runAsync(sql, params);
    } catch (error) {
      console.error('SQL execution error:', error);
      throw error;
    }
  }
}

export const databaseService = new DatabaseService();
