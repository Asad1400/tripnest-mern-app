import React from 'react'
import { Globe, Mail, Phone, User } from 'lucide-react';
import Link from 'next/link';

const NavbarTop = () => {
  return (
    <div className='flex flex-row justify-between items-center'>
        <div className='flex gap-5'>
          <div className='flex gap-1 cursor-pointer'>
            <Mail/>
            <p>muhammadasadullah838@gmail.com</p>  
          </div>
          <div className='flex gap-1 cursor-pointer items-center'>
            <Phone/>
            <p>+92 3093292127</p>
          </div>          
        </div>
        <div className='flex gap-5'>
          <div className='flex gap-1 items-center'>
            <Globe />
            <p>English</p>
          </div>
          <div className='flex gap-1 cursor-pointer hover:bg-white px-4 py-2 group rounded-full'>
            <User className='group-hover:text-[#40E0D0]'/>
            <Link href={'/signin'}>
              <p className='group-hover:text-[#40E0D0]'>Sign In</p>
            </Link>
          </div>
        </div>
    </div>
  )
}

export default NavbarTop