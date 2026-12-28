// "use client"
// import { Button } from "@/components/ui/button";
// import Image from "next/image";
// import Link from "next/link";
// import React, { useEffect } from "react";
// import { Hotel } from "./Chatbox";
// import { Star, Wallet } from "lucide-react";
// import axios from "axios";

// type Props = {
//     hotel: Hotel;
// }

// function HotelCardItem({ hotel }: Props) {

//     useEffect(() => {
//         hotel && GetGooglePlaceDetail();
//     }, [hotel])

//     const GetGooglePlaceDetail = async () => {
//         const result = await axios.post('/api/google-place-detail', {
//             placeName: hotel?.hotel_name
//         });
//         console.log("Google Place Details:")
//         console.log(result?.data);

//     }

//     return (
//         <div className='flex flex-col gap-1'>
//             <Image src={'/logo.svg'} alt='place-image' width={100} height={200}
//                 className='rounded-xl shadow-lg object-cover mb-2' />
//             <h2 className='font-semibold text-lg'>{hotel.hotel_name}</h2>
//             <h2 className='text-gray-500'>{hotel.hotel_address}</h2>
//             <div className='flex justify-between items-center'>
//                 <p className='flex gap-2 text-green-600'><Wallet />{hotel.price_per_night}</p>
//                 <p className='flex gap-2 text-yellow'><Star />{hotel.rating}</p>
//             </div>
//             <Link href={'https://www.google.com/maps/search/?api=1?query=' + hotel?.hotel_name} target='_blank'>
//                 <Button variant={'outline'} className={'mt-1 w-full'} >View</Button>
//             </Link>
//             {/* <p className='line-clamp-2 text-gray-500'>{Hotel.description}</p> */}
//         </div>
//     )
// }

// export default HotelCardItem


"use client"

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { Hotel } from "./Chatbox";
import { Star, Wallet, MapPin } from "lucide-react";
import Image from "next/image";

type Props = {
    hotel: Hotel;
}

function HotelCardItem({ hotel }: Props) {

    const googleMapsUrl =
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            hotel.hotel_name + " " + hotel.hotel_address
        )}`;

    return (
        <div className=" shadow-xl p-3 rounded-xl">
            <Image src={"/hotel.png"} alt="Hotel-Image" height={50} width={100} className="shadow-sm rounded-xl mx-auto p-4" />
            <h2 className="font-semibold text-lg">
                {hotel.hotel_name}
            </h2>

            <h2 className="text-gray-500">
                {hotel.hotel_address}
            </h2>

            <div className="flex justify-between items-center">
                <p className="flex gap-2 text-green-600">
                    <Wallet />
                    {hotel.price_per_night}
                </p>

                <p className="flex gap-2 text-yellow-500">
                    <Star />
                    {hotel.rating}
                </p>
            </div>

            <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="mt-1 w-fit" >
                    <MapPin className="mr-2 h-4 w-4" />
                    View on Google Maps
                </Button>
            </Link>

        </div>
    )
}

export default HotelCardItem;