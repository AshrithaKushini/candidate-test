import dotenv from 'dotenv';
import { MongoClient, Db } from 'mongodb';

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'it_support';

let db = null;

export async function initDatabase() {
  try {
    const client = await MongoClient.connect(MONGO_URL);
    db = client.db(DB_NAME);
    
    await db.collection('requests').createIndex({ created_at: -1 });
    await db.collection('requests').createIndex({ employee_name: 1 });
    
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
}

export function getDb() {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
}