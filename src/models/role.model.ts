import { Schema, model, Document } from 'mongoose';

export interface IRole extends Document {
  label: string;
}

const roleSchema = new Schema<IRole>({
  label: { type: String, required: true },
}, {
  toJSON: {
    virtuals: true,
    transform: (_doc: any, ret: any) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
    }
  }
});

export const RoleModel = model<IRole>('Role', roleSchema);