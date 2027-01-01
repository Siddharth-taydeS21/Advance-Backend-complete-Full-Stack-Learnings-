import { MongoClient } from "mongodb";

export const client = new MongoClient(
  "mongodb://admin:admin123@localhost:27017/todoApp?authSource=admin"
);

export async function connectDB() {
  await client.connect();
  const db = client.db();
  console.log("Database connected");
  return db;
}

process.on("SIGINT", async () => {
  await client.close();
  console.log("Client Disconnected!");
  process.exit(0);
});
