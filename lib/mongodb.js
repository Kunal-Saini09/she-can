import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error("Please add your MongoDB URI to .env.local as MONGODB_URI");
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }

    // Inspect raw value to catch hidden characters
    console.log("connectDB using MONGODB_URI:", MONGODB_URI);
    console.log("connectDB using MONGODB_URI (json):", JSON.stringify(MONGODB_URI));

    const uri = String(MONGODB_URI).trim();

    if (!cached.promise) {
        cached.promise = mongoose.connect(uri, { dbName: uri.split('/').pop() || undefined }).then((mongoose) => {
            return mongoose;
        }).catch(err => {
            console.error('mongoose.connect error:', err);
            throw err;
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}

export default connectDB;