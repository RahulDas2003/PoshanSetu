import mongoose from 'mongoose';

let connectionPromise;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is not configured');
    }

    if (!connectionPromise || mongoose.connection.readyState === 0) {
        connectionPromise = mongoose.connect(process.env.MONGODB_URI)
            .then((conn) => {
                console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
                return conn;
            })
            .catch((error) => {
                connectionPromise = undefined;
                throw error;
            });
    }

    try {
        const conn = await connectionPromise;
        return conn.connection;
    } catch (error) {
        connectionPromise = undefined;
        throw error;
    }
};

// Handle connection events
mongoose.connection.on('disconnected', () => {
    console.log('⚠️ MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
    console.error(`❌ MongoDB error: ${err}`);
});

export default connectDB;
