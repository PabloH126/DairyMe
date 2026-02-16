import { MongoClient, ObjectId } from 'mongodb';

const MONGO_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGO_INITDB_DATABASE;

if (!MONGO_URI) {
    throw new Error('MONGO URI faltante');
}

let cachedClient = null;
let cachedDb = null;

export async function connectDB() {
    if (cachedClient && cachedDb) {
        return { client: cachedClient, db: cachedDb};
    }

    try {
        const client = await MongoClient.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        const db = client.db(DB_NAME);
        
        cachedClient = client;
        cachedDb = db;

        console.log('Conectado a Mongo');

        return { client, db };
    } catch (error) {
        throw new Error('No se pudo conectar a Mongo: ', error);
    }
}

export { ObjectId } 


