import { Schema, model, Document } from 'mongoose';

export interface IMessage extends Document {
  name: string;
  email: string;
  message: string;
  source: string;
  read: boolean;
}

const messageSchema = new Schema<IMessage>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  source: { type: String, default: 'public' },
  read: { type: Boolean, default: false },
}, { timestamps: true });

export default model<IMessage>('Message', messageSchema);
