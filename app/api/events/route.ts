import { connectToDatabase } from "@/lib/mongodb";
import { v2 as cloudinary } from 'cloudinary';

import { NextRequest, NextResponse } from "next/server";
import { Event } from "@/database/event.model";


export async function POST(req: NextRequest) {
    try {
        await connectToDatabase();

        const formData = await req.formData();

        let event;

        try {
            event = Object.fromEntries(formData.entries());
        } catch (error) {
            return NextResponse.json({ message: 'Invalid JSON data format' }, { status: 400 });
        }

        const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
        const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

        const file = formData.get('image') as File | null;
        if (!file) {
            return NextResponse.json({ message: 'Image file is required' }, { status: 400 });
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json({ message: 'Invalid file type. Allowed: JPEG, PNG, WebP, GIF' }, { status: 400 });
        }

        if (file.size > MAX_FILE_SIZE) {
            return NextResponse.json({ message: 'File too large. Maximum size: 5MB' }, { status: 400 });
        }

        let tags = JSON.parse(formData.get('tags') as string || '[]');
        let agenda = JSON.parse(formData.get('agenda') as string || '[]');

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload the image to Cloudinary
        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({ resource_type: 'image', folder: 'DevEvent' }, (error, results) => {
                if (error) {
                    return reject(error);
                }
                resolve(results);

            }).end(buffer);
        });


        event.image = (uploadResult as { secure_url: string }).secure_url;

        const createdEvent = await Event.create({
            ...event,
            tags: tags,
            agenda: agenda,
        });

        return NextResponse.json({ message: 'Event Created Successfully', event: createdEvent }, { status: 201 });
    }
    catch (error) {
        console.error('Error creating event:', error);
        //return new Response(JSON.stringify({ error: 'Failed to create event' }), { status: 500 });
        return NextResponse.json({ message: 'Event Creation Failed', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectToDatabase();

        const events = await Event.find().sort({ createdAt: -1 });

        return NextResponse.json({ message: 'Events fetched successfully', events }, { status: 200 });
    }
    catch (error) {
        console.error('Error fetching events:', error);
        return NextResponse.json({ message: 'Failed to fetch events', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
    }
}


