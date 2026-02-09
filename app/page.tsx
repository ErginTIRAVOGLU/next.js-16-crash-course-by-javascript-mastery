import EventCard from '@/components/EventCard'
import ExplorerBtn from '@/components/ExplorerBtn'
import { events } from '@/lib/constans'
import { time } from 'console'
import React from 'react'

 
const Page = () => {
  return (
    <>
      <h1 className='text-center'>The Hub for every dev <br /> event you can't miss.</h1>
      <p className='text-center mt-5'>Hackatons, Meetups and Conferences, All in One Place</p>

      <ExplorerBtn />

      <div className='mt-20 space-y-7'>
        <h3>Feactured Events</h3>

        <ul className='events'>
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
        </ul>
      </div>
    </>
  )
}

export default Page