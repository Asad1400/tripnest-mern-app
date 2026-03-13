import { HeroBackground } from '@/shared/components'
import { Navbar } from '@/shared/modules'
import React from 'react'

const page = () => {
  return (
    <div>
      <HeroBackground>
        <div className='text-white'>
          <Navbar />
        </div>
      </HeroBackground>
    </div>
  )
}

export default page