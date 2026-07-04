import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { afterAll, afterEach, beforeAll } from "vitest";

let mongo: MongoMemoryServer;

beforeAll(async () => {
  process.env.JWT_SECRET = "test-secret";
  process.env.ADMIN_INVITE_TOKEN = "test-token";
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterEach(async () => {
  const collections = await mongoose.connection.db?.listCollections().toArray();
  if (collections) {
    for (const collection of collections) {
      await mongoose.connection.db?.dropCollection(collection.name);
    }
  }
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});
