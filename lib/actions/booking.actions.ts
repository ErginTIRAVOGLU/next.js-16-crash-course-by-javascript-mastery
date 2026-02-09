'use server'

import { Types } from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { Booking } from '@/database';

type CreateBookingInput = {
    eventId: string;
    email: string;
    // `slug` may be provided by the UI for analytics/UX, but it is not stored.
    slug?: string;
};

type CreateBookingResult =
    | {
            success: true;
            message: string;
            booking: {
                id: string;
                eventId: string;
                email: string;
                createdAt: string;
                updatedAt: string;
            };
        }
    | {
            success: false;
            message: string;
            error: string;
        };

function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export const createBooking = async ({ eventId, email }: CreateBookingInput): Promise<CreateBookingResult> => {
    try {
        const trimmedEmail = email.trim().toLowerCase();

        if (!Types.ObjectId.isValid(eventId)) {
            return { success: false, message: 'Invalid eventId', error: 'Invalid eventId' };
        }
        if (!trimmedEmail) {
            return { success: false, message: 'Email is required', error: 'Email is required' };
        }
        if (!isValidEmail(trimmedEmail)) {
            return { success: false, message: 'Invalid email address', error: 'Invalid email address' };
        }

        await connectToDatabase();

        // The Booking model verifies `eventId` exists (pre-save hook).
        const bookingDoc = await Booking.create({
            eventId: new Types.ObjectId(eventId),
            email: trimmedEmail,
        });

        return {
            success: true,
            message: 'Booking created successfully',
            booking: {
                id: bookingDoc._id.toString(),
                eventId: bookingDoc.eventId.toString(),
                email: bookingDoc.email,
                createdAt: bookingDoc.createdAt.toISOString(),
                updatedAt: bookingDoc.updatedAt.toISOString(),
            },
        };
    } catch (error) {
        console.error('Error creating booking:', error);
        return {
            success: false,
            message: 'Failed to create booking',
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
};