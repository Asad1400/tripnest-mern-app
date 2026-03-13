import React from 'react'
import { NavbarBottom, NavbarMobile, NavbarTop } from '../components'

const Navbar = () => {
  return (
    <div className='sm:my-5'>
      <div className='hidden sm:block'>
        <div className='sm:mx-[10%] my-2'>
          <NavbarTop />
        </div>
        <hr className="w-full h-px bg-gradient-to-r from-transparent via-white/40 to-transparent border-none" />
        <div className='mx-[5%] sm:mx-[10%] my-8'>
          <NavbarBottom />
        </div>
        <hr className="w-full h-px bg-gradient-to-r from-transparent via-white/40 to-transparent border-none" />
      </div>
      {/* Mobile View */}
      <div className='block sm:hidden'>
        <NavbarMobile />
      </div>
    </div>

  )
}

export default Navbar;