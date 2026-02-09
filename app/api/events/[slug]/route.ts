import { NextResponse, type NextRequest } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Event } from '@/database';

type RouteContext = {
  params: {
    slug: string;
  } | Promise<{ slug: string }>;
};

function isValidSlug(slug: string): boolean {
  // Keep this conservative: slugs are generated from titles and should be URL-safe.
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const resolvedParams = await Promise.resolve(params);
    const slug = resolvedParams?.slug?.trim();

    // Validate route param early to return clear 4xx responses.
    if (!slug) {
      return NextResponse.json({ message: 'Missing required parameter: slug' }, { status: 400 });
    }
    if (!isValidSlug(slug)) {
      return NextResponse.json({ message: 'Invalid slug format' }, { status: 400 });
    }

    await connectToDatabase();

    const event = await Event.findOne({ slug });

    if (!event) {
      return NextResponse.json({ message: 'Event not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Event fetched successfully', event }, { status: 200 });
  } catch (error) {
    // Avoid leaking internals; log server-side and return a safe message.
    console.error('Error fetching event by slug:', error);
    return NextResponse.json(
      {
        message: 'Failed to fetch event',
      },
      { status: 500 },
    );
  }
}
