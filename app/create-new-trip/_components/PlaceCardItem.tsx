"use client"
import { Button } from "@/components/ui/button";
import { Clock, ExternalLink, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Activity } from "./Chatbox";

type Props = {
    activity: Activity;
}

function PlaceCardItem({ activity }: Props) {

    const googleMapsUrl =
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            activity.place_name + " " + activity.place_address
        )}`;

    return (
        <div className="shadow-lg rounded-xl p-3 border-line">
            <Image alt="Activity-Image" src={'/activity_logo.png'} className="w-fit p-4 shadow-sm mx-auto m-4 rounded-xl" width={'100'} height={10}/>
            <h2 className='font-semibold text-xl'>{activity?.place_name}</h2>
            <p className='text-gray-500 clamp-line-2'>{activity?.place_details}</p>
            <h2 className='flex gap-2 text-blue-500 line-clamp-1'><Ticket />{activity?.ticket_pricing}</h2>
            <p className='flex text-orange-400 gap-2 line-clamp-1'><Clock />{activity?.best_time_to_visit}</p>
            <Link href={googleMapsUrl} target='_blank' rel="noopener noreferre">
                <Button size={'sm'} variant={'outline'} className={'w-full mt-2'}>View <ExternalLink /></Button>
            </Link>
        </div>

    )
}

export default PlaceCardItem