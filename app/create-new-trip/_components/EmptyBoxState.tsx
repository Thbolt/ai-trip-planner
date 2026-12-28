import { suggestions } from "@/app/_components/Hero";
import React from "react";

function EmptyBoxState({onSelectOption}:any) {
    return (
        <div className="mt-7">
            <h2 className="font-bold text-3xl text-center">Start planning your new <strong className="text-primary">Trip</strong> with <strong className="text-primary">AI</strong></h2>
            <p className="text-center text-gray-400 mt-2">Discover personalised travel iterinaries, find the best destinations, and plan your dream vacation effortlessly with the power of AI. Let our smart assistant do the hardwork while you enjoy the journey.</p>

            <div className="flex gap-5 mt-5 flex-col">
                {suggestions.map((suggestions, index) => (
                    <div key={index} className="flex transition-all text-center hover:bg-primary/20 cursor-pointer hover:scale-105 item-center gap-2 border rounded-xl p-5"
                    onClick={()=>onSelectOption(suggestions.title)}>
                        {suggestions.icon}
                        <h2 className="text-lg">{suggestions.title}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EmptyBoxState