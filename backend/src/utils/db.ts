import mongoose from 'mongoose';
import { MONGO_URI } from '../config';

export const connectDb = async () => {
  mongoose.set('strictQuery', true);
  await mongoose.connect(MONGO_URI, { dbName: 'cybersecure_portfolio' });
  console.log('Connected to MongoDB');
};
