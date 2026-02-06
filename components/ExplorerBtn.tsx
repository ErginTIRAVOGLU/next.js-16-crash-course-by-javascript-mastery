'use client'
import React from 'react'
import Image from "next/image";


const ExplorerBtn = () => {
  return (
    <button type="button" id="explore-btn" className='mt-7' onClick={() => console.log('Click')}>
        <a href="#events">
            Explore DevEvents
            <Image src="/icons/arrow-down.svg" alt="arrow down" width={24} height={24} />
        </a>
    </button>
  )
}

export default ExplorerBtn