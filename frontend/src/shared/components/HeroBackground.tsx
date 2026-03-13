import Image from 'next/image'
import React from 'react'
import assets from '../../../public/images'

interface HeroBackgroundProps {
    children: React.ReactNode
}

const HeroBackground = ({children}: HeroBackgroundProps) => {
  return (
    <div className='relative w-full h-[95vh] overflow-hidden'>
        <Image 
            src={assets.bg}
            alt="Hero-Images"
            className='object-cover'
            fill
            priority
        />
        <div
        className="absolute inset-0"
        style={{
            background: `linear-gradient(
            to bottom,
            hsla(220, 30%, 5%, 0.2) 0%,
            hsla(220, 30%, 5%, 0.4) 60%,
            hsla(220, 30%, 5%, 0.6) 100%
            )`,
        }}
        aria-hidden="true"
        />
        <div className='relative w-full h-full z-10'>
            {children}
        </div>
    </div>
  )
}

export default HeroBackground