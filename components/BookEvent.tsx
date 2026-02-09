'use client'
import { createBooking } from '@/lib/actions/booking.actions';
import posthog from 'posthog-js';
import React from 'react'

const BookEvent = ({ eventId, slug }: { eventId: string; slug: string }) => {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await createBooking({ eventId, slug, email });

    if (result.success) {
      setSubmitted(true);
      
      posthog.capture('event_booked', {
        event_id: eventId,
        event_slug: slug,
        user_email: email,
      });

    } else {
      console.error('Booking failed:', result.error);
      posthog.captureException(result.error);
      alert('Failed to create booking. Please try again.');
    }
 
  }

  return (
    <div id="book-event">
      {submitted ? (
        <p className='success-message'>Thank you for booking! A confirmation email has been sent to {email}.</p>
      ) : (
        <form onSubmit={handleSubmit} >
          <div>
            <label htmlFor="email">Email Address:</label>
            <input type='email' value={email} onChange={(e) => setEmail(e.target.value)}
              id="email" placeholder='Enter your email address' />
          </div>
          <button type="submit" className='button-submit'>Book Now</button>
        </form>
      )}

    </div>
  )
}

export default BookEvent