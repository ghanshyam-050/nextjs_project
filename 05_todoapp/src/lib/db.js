import mongoose from "mongoose";


const MONGODB_URL = process.env.MONGODB_URI

if (!MONGODB_URL) {
    console.log("check mongo db url is coreect... and update env file");
    return;
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
}

async function connectDB() {

    if (cached.conn) {
        return cached.conn
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URL).then((mongoose) => {
            return mongoose
        })
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        console.log("mongoDB connection error", error);
        cached.promise = null;
        throw error
        process.exitCode(1)
    }

    return cached.conn
}

export default connectDB;