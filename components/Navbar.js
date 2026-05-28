'use client'
import React from 'react'
import Link from 'next/link'
import { SignInButton, SignOutButton, UserButton, useUser } from '@clerk/nextjs'


const Navbar = () => {
    const { isSignedIn } = useUser();
    return (
        <div className='bg-gray-200 opacity-90'>
            <div className='flex justify-between items-center p-3 max-w-7xl mx-auto'>
                <div className='flex items-center gap-4 ml-2'>

                    <Link href={"/"} className='flex gap-1 items-center'>
                        <span className=''>
                            <img src="/1.avif" alt="Logo" className='w-8 h-8' />
                        </span>
                        <span className='text-xl hidden sm:inline'></span>
                        <span className=' text-xl font-bold bg-amber-500 py-1 px-2 rounded-lg sm:inline'>SHE CAN FOUNDATION</span>
                    </Link>
                </div>
                <ul className='flex gap-4 mr-2 items-center'>
                    {!isSignedIn ? (
                        <li>
                            <SignInButton>
                                <button className='px-3 py-1 bg-white font-bold text-green-400 border-2 rounded-full border-black hover:bg-black hover:text-white'>Sign In</button>
                            </SignInButton>
                        </li>
                    ) : (
                        <>
                            <li>
                                <UserButton />
                            </li>
                            <li>
                                <SignOutButton>
                                    <button className='px-3 py-1 bg-white font-bold text-red-500 border-2 rounded-full border-black hover:bg-black hover:text-white'>Sign Out</button>
                                </SignOutButton>
                            </li>
                        </>
                    )}
                </ul>
            </div>

        </div >
    )
}

export default Navbar
