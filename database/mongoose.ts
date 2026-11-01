import mongoose from "mongoose";
const MONGO_URI = process.env.MONGODB_URI ;




if (!MONGO_URI) {
    throw new Error("Please define the MONGO_URI environment variable inside .env");
    }

declare global {
    var mongooseCache: {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
    };
}

let cached = global.mongooseCache || (global.mongooseCache = { conn: null, promise: null });

export const connectToDatabase = async () => {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGO_URI,{ bufferCommands: false});
    }

    try{
        cached.conn = await cached.promise;
    }
    catch(e){
        cached.promise = null;
        console.error("Error connecting to MongoDB:", e);
        throw e;
    }
    console.info("Connected to MongoDB");
    return cached.conn;
   
    
        };