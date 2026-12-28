"use client"
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { useConvex } from "convex/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useUserDetail } from "../Provider";
import { TripInfo } from "../create-new-trip/_components/Chatbox";
import MyTripCardItem from "./_components/MyTripCardItem";

export type Trip = {
    tripID: any,
    tripDetail: TripInfo,
    _id: string,
}

function myTrips() {

    const [myTrips, setMyTrips] = useState<Trip[]>([]);
    const { userDetail, setUserDetail } = useUserDetail();
    const convex = useConvex();

    useEffect(() => {
        userDetail && GetTripsByUser();
    }, [userDetail])

    const GetTripsByUser = async () => {
        const result = await convex.query(api.tripDetail.GetTripsByUser, {
            uid: userDetail?._id
    });
        setMyTrips(result);
        console.log(result);
    }

    return (
        <div className="px-10 p-10 md:px-24 lg:px-48">
            <h2 className="font-bold text-3xl">My Trips</h2>
            {
                myTrips?.length == 0 &&
                <div className="p-7 border rounded-2xl bg-primary/20 flex flex-col items-center justify-center gap-5 mt-6">
                    <h2>You have'nt planned any trips till now...</h2>
                    <Button>
                        <Link href={'/create-new-trip'}>
                            Create New Trip
                        </Link>
                    </Button>
                </div>
            }

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-10 absolute">
                {
                    myTrips?.map((trip, index) => (
                        (trip?.tripDetail?.itinerary)
                        &&
                        <MyTripCardItem trip={trip} key={index} />
                    ))
                }
            </div>
        </div>
    )
}

export default myTrips