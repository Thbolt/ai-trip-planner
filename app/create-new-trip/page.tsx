"use client"
import React, { useState } from 'react';
import Chatbox from './_components/Chatbox';
import Itinerary from './_components/Itinerary';
import GlobalMap from './_components/GlobalMap';
import { Button } from '@/components/ui/button';
import { Globe2, Plane } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function CreateNewTrip() {

    const [activeIndex, setActiveIndex] = useState(1);

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-10'>
            <div className='col-span-1'>
                <Chatbox />
            </div>
            <div className='col-span-2 h-screen relative'>
                {activeIndex == 0
                    ? <Itinerary />
                    : <GlobalMap />}
                <Tooltip>
                    <TooltipTrigger className='absolute bg-black hover:bg-gray-700 bottom-[20%] left-[50%] rounded-lg'>
                        <Button size={'lg'}
                            onClick={() => { setActiveIndex(activeIndex == 0 ? 1 : 0) }}>
                            {activeIndex == 0
                                ? <Plane />
                                : <Globe2 />}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        Switch between Map and Trip details
                    </TooltipContent>
                </Tooltip>
            </div>
        </div>
    )
}

export default CreateNewTrip