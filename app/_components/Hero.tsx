"use client"
import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Globe, Send, ArrowDown } from "lucide-react";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";


export const suggestions = [
    {
        title: "Create new Trip",
        icon: <Globe className="text-blue-400 h-5 w-5" />
    },
    {
        title: "Inspire me where to go",
        icon: <Globe className="text-green-500 h-5 w-5" />
    },
    {
        title: "Discover hidden gems",
        icon: <Globe className="text-orange-500 h-5 w-5" />
    },
    {
        title: "Adventure destinations",
        icon: <Globe className="text-yellow-600 h-5 w-5" />
    }
]

function Hero() {

const {user} = useUser();
const router = useRouter();
const onSend=()=>{
    if(!user){
        router.push("/sign-in")
        return ;
    }
    //Navigate to Create Trip Planner web page
    router.push('/create-new-trip');
}

    return (
        <div className="mt-24 w-full flex justify-center">

            {/* Content */}
            <div className="max-w-3xl w-full text-center space-y-6">
                <h1 className="text-xl md:text-5xl font-bold">Hey, I'm your personal <span className="text-primary">Trip Planner</span></h1>
                <p className="text-lg">Tell me what you want, and i'll handle the rest: Flights, Hotels, trip planner- all in seconds</p>

                {/* input */}
                <div>
                    <div className="p-4 relative hover:scale-102 focus:scale-102 transition-all">
                        <Textarea placeholder="Create a trip from paris to newyork for 3 days"
                            className="w-full h-28 bg-transparent border-line focus-visible:ring-0 transition-all shadow-none" />
                        <Button size={'icon'} className={'absolute bottom-6 right-6 hover:scale-110'} onClick={()=>onSend()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* suggestion */}
                <div className="flex gap-5">
                    {suggestions.map((suggestions, index) => (
                        <div key={index} className="flex transition-all hover:bg-primary/20 cursor-pointer hover:scale-105 item-center gap-2 border rounded-full p-2">
                            {suggestions.icon}
                            <h2 className="text-sm">{suggestions.title}</h2>
                        </div>
                    ))}
                </div>

                {/* video section */}
                <div className="flex flex-col items-center justify-center">
                    <h2 className="my-7 mt-14 flex gap-2">Not sure where to start? <strong>See how it works</strong> <ArrowDown /></h2>
                    <HeroVideoDialog
                        className="block dark:hidden"
                        animationStyle="from-center"
                        videoSrc="https://www.youtube.com/embed/BAW3retoM5g"
                        thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
                        thumbnailAlt="Video Thumbnail"
                        
                    />
                </div>

            </div>
        </div>
    )
}

export default Hero