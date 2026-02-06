import EventCard from '@/components/EventCard'
import ExplorerBtn from '@/components/ExplorerBtn'
import React from 'react'

const events = [
  { image: '/images/event1.png', title: 'Event 1' },
  { image: '/images/event2.png', title: 'Tech Conference 2024' },
  { image: '/images/event3.png', title: 'Developer Meetup 2024' },
  { image: '/images/event4.png', title: 'AI Symposium 2024' },
  { image: '/images/event5.png', title: 'Web Dev Summit 2024' },
]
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