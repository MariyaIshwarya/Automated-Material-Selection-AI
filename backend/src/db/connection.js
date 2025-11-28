import { MongoClient } from 'mongodb';

const uri = 'mongodb://localhost:27017/';
const dbName = 'material_selection_ai';

let client;
let db;

export async function connectDB() {
  try {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db(dbName);
    console.log('Connected to MongoDB');
    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export function getDB() {
  if (!db) {
    throw new Error('Database not connected');
  }
  return db;
}

export async function checkConnection() {
  try {
    if (!db) return { connected: false, error: 'Database not initialized' };
    await db.admin().ping();
    return { connected: true };
  } catch (error) {
    return { connected: false, error: error.message };
  }
}