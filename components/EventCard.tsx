
import Link from 'next/link';
import Image from 'next/image';
import React from 'react'

interface Props {
    title: string;
    image: string;
}

const EventCard = ({ title, image }: Props) => {
    return (
        <Link href={'/events'} id="event-card">
            <div className='relative h-[300px] w-full' >
                <Image src={image} alt={title} width={410} height={300} className='poster' />
                <p className='title'>{title}</p>
            </div>
        </Link>
    )
}

export default EventCard