import { Schema, model, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  slug: string;
  category: string;
  description: string;
  techStack: string[];
  securityMeasures: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  techStack: { type: [String], default: [] },
  securityMeasures: { type: [String], default: [] },
  liveUrl: { type: String },
  githubUrl: { type: String },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

export default model<IProject>('Project', projectSchema);
