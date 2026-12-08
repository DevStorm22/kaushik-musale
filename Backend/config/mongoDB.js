import mongoose from "mongoose";

const connectMongo = async () => {
    try {
        const mongoDBConnection = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB Connected: ${mongoDBConnection.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
}

export default connectMongo;