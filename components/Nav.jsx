import Link from 'next/link'
import React from 'react'

export default function Nav() {
  return (
    <nav className='fixed bg-amber-50 w-full z-100 top-0'>
        <ul className='container flex justify-between items-center gap-30 list-none py-3'>
            <li className='cursor-pointer text-black'><Link href='/' >Home</Link></li>
            <li className='cursor-pointer text-black'><Link href='/products'>Products</Link></li>
            <li className='cursor-pointer text-black'><Link href='/todos'>Todos</Link></li>
            <li className='cursor-pointer text-black'><Link href='/login'>Login</Link></li>
        </ul>
    </nav>
  )
}
