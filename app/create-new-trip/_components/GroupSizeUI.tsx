import React from "react";

export const selectTravellersList = [
    {
        id: 1,
        title: "Just Me",
        desc: "A solo traveller in exploration.",
        icon: '✈️',
        people: '1',
    },
    {
        id: 2,
        title: "A Couple",
        desc: "Two travellers in tandem.",
        icon: '🥂',
        people: '2',
    },
    {
        id: 3,
        title: "A Family",
        desc: "A group of fun loving adv.",
        icon: '🏠',
        people: '3 to 5 people',
    },
    {
        id: 4,
        title: 'Friends',
        desc: "A bunch of thrill seekers.",
        icon: '⛵',
        people: '5 to 10 people',
    }
]

function GroupSizeUI({onSelectedOption}:any) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 items-center mt-1">
            {selectTravellersList.map((item, index) => (
                <div key={index} className="p-3 border rounded-2xl bg-white hover:border-primary cursor-pointer"
                onClick={()=>onSelectedOption(item.title+":"+item.people)}>
                    <h2>{item.icon}</h2>
                    <h2>{item.title}</h2>
                </div>
            ))}
        </div>
    )
}

export default GroupSizeUI