import mongoose from "mongoose";

type connectionObject = {
    isConnected?: Number
}

const connection: connectionObject = {}

async function dbconnect(): Promise<void> {
    if(connection.isConnected){
        console.log("database is alrady connected !!");
        return;
    }

    try {
        
        const db = await mongoose.connect(process.env.MONGODB_URI || "")
        connection.isConnected = db.connections[0].readyState;
        console.log("database connection successfuly 👍");

    } catch (error) {
        console.log("database connection error", error);
        process.exit(1);
    }
}

export default dbconnect;