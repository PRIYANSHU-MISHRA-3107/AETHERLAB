import mongoose from "mongoose";

let db = global.db || { conn: null, promise: null };

const CONNECT_OPTIONS = {
  dbName: "ecommorce",
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 10000,
  maxPoolSize: 10,
};

export async function DBCONNECTION() {
  const mongoDb_url = process.env.MONGODB_URL;
  if (!mongoDb_url) {
    throw new Error("MONGODB_URL is not set in .env");
  }

  try {
    if (db.conn && mongoose.connection.readyState === 1) {
      return db.conn;
    }

    if (!db.promise) {
      db.promise = mongoose.connect(mongoDb_url, CONNECT_OPTIONS);
    }

    db.conn = await db.promise;
    global.db = db;
    return db.conn;
  } catch (err) {
    db.promise = null;
    db.conn = null;
    global.db = db;
    console.error("Database connection error:", err.message);
    throw err;
  }
}
