import mongoose, { type Mongoose } from 'mongoose';

/**
 * MongoDB connection string.
 *
 * Keep this in `.env.local` during development:
 * `MONGODB_URI=mongodb+srv://...`
 */
const MONGODB_URI_ENV = process.env.MONGODB_URI;

if (!MONGODB_URI_ENV) {
  // Fail fast during build/runtime if the env var is missing.
  throw new Error('Missing environment variable: MONGODB_URI');
}

// After the guard above, this is a non-empty string.
const MONGODB_URI: string = MONGODB_URI_ENV;

/**
 * In development, Next.js can hot-reload and re-run module code frequently.
 * We cache the connection across reloads on the Node.js global object to
 * prevent creating multiple connections.
 */
type MongooseConnectionCache = {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
};

declare global {
  var __mongooseCache: MongooseConnectionCache | undefined;
}

const globalCache = globalThis.__mongooseCache;

const cached: MongooseConnectionCache =
  globalCache ?? (globalThis.__mongooseCache = { conn: null, promise: null });

/**
 * Connect to MongoDB via Mongoose.
 *
 * - Safe to call multiple times: returns the existing cached connection.
 * - Intended for server-side usage only (Route Handlers, Server Actions, etc.).
 */
export async function connectToDatabase(): Promise<Mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    // `bufferCommands: false` avoids buffering model operations before the
    // connection is established (helps surface issues earlier).
    const options: mongoose.ConnectOptions = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, options);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    // If the initial connection fails, clear the promise so a later call can retry.
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
