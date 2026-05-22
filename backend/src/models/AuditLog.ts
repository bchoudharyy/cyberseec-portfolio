import { Schema, model, Document } from 'mongoose';

export interface IAuditLog extends Document {
  action: string;
  level: 'info' | 'warning' | 'alert';
  source: string;
  details: string;
}

const auditLogSchema = new Schema<IAuditLog>({
  action: { type: String, required: true },
  level: { type: String, enum: ['info', 'warning', 'alert'], default: 'info' },
  source: { type: String, default: 'system' },
  details: { type: String, default: '' },
}, { timestamps: true });

export default model<IAuditLog>('AuditLog', auditLogSchema);
