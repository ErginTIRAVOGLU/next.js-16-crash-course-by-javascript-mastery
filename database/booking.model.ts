import {
  Schema,
  model,
  models,
  Types,
  type Model,
  type HydratedDocument,
} from 'mongoose';
import { Event } from './event.model';

export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BookingDocument = HydratedDocument<IBooking>;

function isValidEmail(email: string): boolean {
  // Pragmatic email validation (sufficient for most apps).
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: isValidEmail,
        message: 'email must be a valid email address',
      },
    },
  },
  {
    timestamps: true,
    strict: true,
  },
);

BookingSchema.index({ eventId: 1 });

BookingSchema.pre('save', async function () {
  // Ensure the referenced Event exists before persisting a booking.
  if (this.isNew || this.isModified('eventId')) {
    const exists = await Event.exists({ _id: this.eventId });
    if (!exists) {
      throw new Error('Referenced event does not exist');
    }
  }
});

export const Booking: Model<IBooking> =
  (models.Booking as Model<IBooking> | undefined) ??
  model<IBooking>('Booking', BookingSchema);
