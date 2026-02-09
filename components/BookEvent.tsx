'use client'
import React from 'react'

const BookEvent = () => {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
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