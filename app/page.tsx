import EventCard from '@/components/EventCard'
import ExplorerBtn from '@/components/ExplorerBtn'
import { IEvent } from '@/database/event.model'
import { events } from '@/lib/constans'
import { time } from 'console'
import { cacheLife } from 'next/cache'
import React from 'react'


const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
const Page = async () => {
  'use cache';
  cacheLife('hours');
  
  const response = await fetch(`${BASE_URL}/api/events`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const { events } = await response.json();


  return (
    <section>
      <h1 className='text-center'>The Hub for every dev <br /> event you can't miss.</h1>
      <p className='text-center mt-5'>Hackatons, Meetups and Conferences, All in One Place</p>

      <ExplorerBtn />

      <div className='mt-20 space-y-7'>
        <h3>Feactured Events</h3>

        <ul className='events'>
          {events && events.length > 0 && events.map((event: IEvent, index: number) => (
            <li key={index} className='list-none'>
              <EventCard key={index} {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Page