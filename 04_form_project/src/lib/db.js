import mongoose from "mongoose";

let isConnect = false;

const mongoUrl = process.env.MONGO_URI;

async function connectDB() {
    
    if(isConnect){
        console.log("DATABASE is connect .... !");
        return
    }

    try {
        const db = await mongoose.connect(mongoUrl);
        isConnect = db.connections[0].readyState == 1
        console.log("DATABASE conection success fully ... !!");
    } catch (error) {
        console.log("databse connection error", error);
        process.exit(1);
    }
}

export default connectDB;