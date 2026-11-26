import { Schema, model, Document } from 'mongoose';

export interface IRoom extends Document {
  name: string;
  capacity: number;
  equipments: string[];
}

const roomSchema = new Schema<IRoom>({
  name: { type: String, required: true },
  capacity: { type: Number, required: true },
  equipments: { type: [String], default: [] }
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

export const RoomModel = model<IRoom>('Room', roomSchema);