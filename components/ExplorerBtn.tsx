'use client'
import React from 'react'
import Image from "next/image";
import posthog from 'posthog-js';


const ExplorerBtn = () => {
  const handleExploreClick = () => {
    posthog.capture('explore_events_clicked', {
      button_location: 'homepage_hero',
    });
  };

  return (
    <div className='flex justify-center'>
      <button type="button" id="explore-btn" className='mt-7' onClick={handleExploreClick}>
        <a href="#events">
          Explore DevEvents
          <Image src="/icons/arrow-down.svg" alt="arrow down" width={24} height={24} />
        </a>
      </button>
    </div>
  )
}

export default ExplorerBtn