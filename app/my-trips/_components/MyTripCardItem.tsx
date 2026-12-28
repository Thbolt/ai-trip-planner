import React from "react";
import { Trip } from "../page";
import Image from "next/image";
import { ArrowBigRight } from "lucide-react";
import Link from "next/link";

type Props = {
    trip: Trip
}

function MyTripCardItem({ trip }: Props) {
    return (
        <Link href={'/view-trip/' + trip?.tripID} className="relative p-5 shadow-xl rounded-xl z-10">
            <Image src={'./logo.svg'} alt={trip?.tripID} width={50} height={50}
                className="rounded-xl object-cover" />
            <h2 className="flex gap-2 mt-2 font-semibold text-xl z-0">
                {trip?.tripDetail?.origin}
                <ArrowBigRight className="shrink-0" />
                {trip?.tripDetail?.destination}
            </h2>
            <h2 className="mt-2 text-gray-500">
                {trip?.tripDetail?.duration} Trip with {trip?.tripDetail?.budget}
            </h2>
        </Link>
    )
}

export default MyTripCardItem