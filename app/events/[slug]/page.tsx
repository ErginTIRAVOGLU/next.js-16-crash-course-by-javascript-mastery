import BookEvent from '@/components/BookEvent';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getSimilarEventsBySlug, type SimilarEvent } from '@/lib/actions/event.actions';
import EventCard from '@/components/EventCard';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

const EventDetailItem = ({ icon, alt, label }: { icon: string, alt: string, label: string }) => {
    return (
        <div className='flex-row-gap-2 items-center'>
            <Image src={icon} alt={alt} width={17} height={17} />
            <p>{label}</p>
        </div>
    )
}

const EventAgenda = ({ agenda }: { agenda: string[] }) => {
    return (
        <div className='agenda'>
            <h2>Agenda</h2>
            <ul>
                {agenda.map((item, index) => (
                    <li key={index} >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}

const EventTags = ({ tags }: { tags: string[] }) => {
    return (
        <div className='flex flex-row gap-1.5 flex-wrap'>
            {tags.map((tag, index) => (
                <div className='pill' key={index}>
                    {tag}
                </div>
            ))}
        </div>
    )
}

const bookings = 10;



const EventDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const request = await fetch(`${BASE_URL}/api/events/${slug}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!request.ok) {
        return notFound();
    }

    const data = await request.json();
    const event = data?.event;

    if (!event?.description) {
        return notFound();
    }

    const { description, image, overview, date, time, location, mode, agenda, audience, tags, organizer } = event;

    const similarEvents: SimilarEvent[] = await getSimilarEventsBySlug(slug);

    return (
        <section id="event">
            <div className='header'>
                <h1>Event Description</h1>
                <p>{description}</p>
            </div>
            <div className='details'>
                <div className="content">
                    <Image src={image} alt="Event Image" width={800} height={800} className='banner' />
                    <section className='flex-col-gap-2'>
                        <h2>Overview</h2>
                        <p>{overview}</p>
                    </section>
                    <section className='flex-col-gap-2'>
                        <h2>Event Details</h2>
                        <EventDetailItem icon="/icons/calendar.svg" alt="date Icon" label={date} />
                        <EventDetailItem icon="/icons/clock.svg" alt="time Icon" label={time} />
                        <EventDetailItem icon="/icons/pin.svg" alt="location Icon" label={location} />
                        <EventDetailItem icon="/icons/mode.svg" alt="mode Icon" label={mode} />
                        <EventDetailItem icon="/icons/audience.svg" alt="audience Icon" label={audience} />
                    </section>
                    <EventAgenda agenda={agenda} />
                    <section className='flex-col-gap-2'>
                        <h2>About the Organizer</h2>
                        <p>{organizer}</p>
                    </section>
                    <EventTags tags={tags} />
                </div>
                <aside className='booking'>
                    <div className='signup-card'>
                        <h2>Book Your Spot</h2>
                        {bookings > 0 ? (
                            <p className='text-sm'>
                                Join {bookings} others who have booked for this event.
                            </p>
                        ) : (
                            <p className='text-sm'>
                                Be the first to book for this event!
                            </p>
                        )}
                        <BookEvent />
                    </div>
                </aside>
            </div>
            <div className='flex w-full flex-col gap-4 pt-20'>
                <h2>Similar Events</h2>
                <div className='events'>
                    {similarEvents.length > 0 && similarEvents.map((similarEvent: SimilarEvent) => (
                     <EventCard  {...similarEvent} key={similarEvent.title} /> 
                    ))}
                </div>
            </div>
        </section>
    )
}

export default EventDetailsPage
