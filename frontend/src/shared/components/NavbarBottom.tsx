import React from 'react'

const NavbarBottom = () => {
  return (
    <div className='flex flex-row justify-between items-center'>
        <h1 className='text-5xl text-[#40E0D0]'>Trip<span className='text-yellow-300'>Nest</span></h1>
            <ul className='flex items-center gap-4 text-lg cursor-pointer'>
                <li className='hover:text-[#40E0D0] transition'>Home</li>
                <li className='hover:text-[#40E0D0] transition'>Destinations</li>
                <li className='hover:text-[#40E0D0] transition'>Offers</li>
                <li className='hover:text-[#40E0D0] transition'>Memberships</li>
            </ul>
        <div>
        <button className='bg-white text-black px-8 py-2 hover:text-[#40D0E0] transition transition-duration-100 cursor-pointer rounded-full '>Add Hotel</button>
        </div>
    </div>
  )
}

export default NavbarBottom