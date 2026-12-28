"use client"
import GlobalMap from "@/app/create-new-trip/_components/GlobalMap";
import Itinerary from "@/app/create-new-trip/_components/Itinerary";
import { useTripDetail, useUserDetail } from "@/app/Provider";
import { api } from "@/convex/_generated/api";
import { useConvex } from "convex/react";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

function ViewTrip() {

    const { tripid } = useParams<{ tripid: string }>();
    const { userDetail } = useUserDetail();
    const convex = useConvex();
    const tripDetailContext = useTripDetail();

    useEffect(() => {
        if (userDetail?._id && tripid) {
            void GetTrip();
        }
    }, [userDetail?._id, tripid]);

    const GetTrip = async () => {
        const result = await convex.query(api.tripDetail.GetTripById, {
            uid: userDetail._id,
            tripid
        });
        tripDetailContext?.setTripDetailInfo(result[0]?.tripDetail ?? null);
    }

    return (
        <div className="grid grid-cols-5">
            <div className="col-span-3 p-5">
                <Itinerary />
            </div>
            <div className="col-span-2 p-5">
                <GlobalMap />
            </div>
        </div>
    )
}

export default ViewTrip