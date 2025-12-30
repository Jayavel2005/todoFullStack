import mongoose from "mongoose";


const connectDatabase = async () =>{
    try{
        const connectionStatus = await  mongoose.connect('mongodb://localhost:27017/')
        if (connectionStatus){
            console.log("MongoDB connection started");
        }
    }catch (error){
        console.log("MongoDB connection failed");
    }
}

export  default connectDatabase;