import { Schema, model, Document } from 'mongoose';
import type { Types } from 'mongoose';

export interface IUser extends Document {
  lastname: string;
  firstname: string;
  email: string;
  password: string;
  roleId: Types.ObjectId;
}

const userSchema = new Schema<IUser>({
  lastname: { type: String, required: true },
  firstname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  roleId: { type: Schema.Types.ObjectId, ref: 'Role', required: true }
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

export const UserModel = model<IUser>('User', userSchema);