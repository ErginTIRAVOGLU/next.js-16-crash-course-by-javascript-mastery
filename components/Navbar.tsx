'use client'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import posthog from 'posthog-js';

const Navbar = () => {
  const handleNavClick = (linkName: string) => {
    posthog.capture('nav_link_clicked', {
      link_name: linkName,
      link_location: 'navbar',
    });
  };

  return (
    <header>
        <nav>
            <Link href="/" className='logo' onClick={() => handleNavClick('logo')}>
                <Image src="/icons/logo.png" alt="DevEvent Logo" width={24} height={24} />
                <p>DevEvent</p>
            </Link>
            <ul>
                <li><Link href="/" onClick={() => handleNavClick('home')}>Home</Link></li>
                <li><Link href="/" onClick={() => handleNavClick('events')}>Events</Link></li>
                <li><Link href="/" onClick={() => handleNavClick('create_event')}>Create Event</Link></li>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar