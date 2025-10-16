import Link from 'next/link'
import React from 'react'

export default function LoginNav() {
  return (
    <nav className='fixed bg-black w-full z-100'>
        <ul className='container flex justify-between items-center gap-30 list-none py-3'>
            <li className='cursor-pointer text-white'><Link href='/' >Home</Link></li>
            <li className='cursor-pointer text-white'><Link href='/products'>Products</Link></li>
            <li className='cursor-pointer text-white'><Link href='/login'>Login</Link></li>
        </ul>
    </nav>
  )
}
