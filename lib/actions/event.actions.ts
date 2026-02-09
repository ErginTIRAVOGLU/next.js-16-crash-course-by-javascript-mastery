'use server';

import { Types } from 'mongoose';
import { Event } from '@/database';
import { connectToDatabase } from '@/lib/mongodb';

export type SimilarEvent = {
    id: string;
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

type EventTagsLean = {
    _id: Types.ObjectId;
    tags: string[];
};

type SimilarEventLean = {
    _id: Types.ObjectId;
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

export const getSimilarEventsBySlug = async (slug: string): Promise<SimilarEvent[]> => {
    try {
        await connectToDatabase();

        // Use `lean()` to return plain objects (safe to pass to Client Components).
        const event = await Event.findOne({ slug })
            .select('_id tags')
            .lean<EventTagsLean>()
            .exec();

        if (!event) return [];

        const similarEvents = await Event.find({
            _id: { $ne: event._id },
            tags: { $in: event.tags },
        })
            .select('title image slug location date time')
            .limit(3)
            .lean<SimilarEventLean[]>()
            .exec();

        return similarEvents.map((doc) => ({
            id: doc._id.toString(),
            title: doc.title,
            image: doc.image,
            slug: doc.slug,
            location: doc.location,
            date: doc.date,
            time: doc.time,
        }));
    } catch (error) {
        console.error('Error fetching similar events:', error);
        return [];
    }
};