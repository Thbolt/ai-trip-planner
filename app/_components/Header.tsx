"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import { usePathname } from 'next/navigation'

const menuOptions = [
    {
        name: 'Home',
        path: '/'
    },
    {
        name: 'Pricing',
        path: '/pricing'
    },
    {
        name: 'Contact us',
        path: '/contact-us'
    }
]

function Header() {

    const { user } = useUser();
    const path = usePathname();
    console.log(path);

    return (
        <div className='flex justify-between item-center p-4'>
            {/* Logo */}
            <div className='flex gap-2 item-center'>
                <Image src={'./logo.svg'} alt='logo' width={30} height={30} className='h-auto w-auto' />
                <h2 className='font-bold text-2xl'>AI Trip Planner</h2>
            </div>

            {/* Menu options */}
            <div className='flex gap-8 item-center'>
                {menuOptions.map((menu, index) => (
                    <Link href={menu.path} key={index}>
                        <h2 className='text-lg hover:scale-105 transition-all hover:text-primary'>{menu.name}</h2>
                    </Link>
                ))}
            </div>

            {/* get started button */}
            <div className='flex gap-5 items-center'>
                {!user ?
                    <SignInButton mode="modal">
                        <Button className={'text-black font-bold hover:scale-105 hover:cursor-pointer'}>Get Started</Button>
                    </SignInButton> :

                    path == "/create-new-trip"
                        ? <Link href={'/my-trips'}>
                            <Button className={'text-black font-bold hover:scale-105 hover:cursor-pointer'}>My Trips</Button>
                        </Link>
                        : <Link href={'/create-new-trip'}>
                            <Button className={'text-black font-bold hover:scale-105 hover:cursor-pointer'}>Create New Trip</Button>
                        </Link>
                }
                <UserButton />
            </div>
        </div>
    )
}

export default Header