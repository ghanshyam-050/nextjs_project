import mongoose from "mongoose";

const mongoDbUri = process.env.MONGODB_URI;
let isConnect = false;

async function dbConnect(){

    if(isConnect){
        console.log("database alrady connect");
        return;
    }

    try {
        // console.log(mongoDbUri);
        const db = await mongoose.connect(mongoDbUri || "");
        isConnect = db.connections[0].readyState === 1;
        console.log("database connection successfuly !!", isConnect);

    } catch (error) {
        console.error("mongo db connection error", error);
        process.exit(1);
    }
}

export default dbConnect;
