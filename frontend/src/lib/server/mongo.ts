import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!process.env.USE_MOCK && !uri) {
  throw new Error('MONGODB_URI missing and USE_MOCK not set');
}

let client: MongoClient | undefined;

export async function getDb(name?: string) {
  if (process.env.USE_MOCK) throw new Error('Mock mode active');
  if (!client) {
    client = new MongoClient(uri as string);
    await client.connect();
  }
  const dbName = name ?? process.env.MONGODB_DB;
  return dbName ? client.db(dbName) : client.db();
}
