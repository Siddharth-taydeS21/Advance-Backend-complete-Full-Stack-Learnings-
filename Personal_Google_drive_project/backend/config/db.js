import { MongoClient } from 'mongodb';

const CONNECTION_STRING = 'mongodb://developer:developer123@localhost:27017/storageApp';
export const client = new MongoClient(CONNECTION_STRING);

export async function connectDB() {
    await client.connect();
    const db = client.db();
    return db;
}

process.on('SIGINT', () => {
    client.close();
    console.log('Client Disconnected!');
    process.exit(0);
})