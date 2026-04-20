import React from 'react'
import Link from "next/link";
import Image from "next/image";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCards = ({ title, image,location,date,time } : Props) => {
    return (
        <Link
        href={'/events'}
        id={'event-card'}
        >
            <Image src={image} alt={title}
                width={300}
                   height={300}
            className={"poster"}
            />
            <div className="flex flex-col gap-2">
                <Image src="/icons/pin.svg" alt="location" width={14} height={14} />
                <p>{location}</p>
                <p className="title">{title}</p>

                <div className="datetime">
                    <div>
                        <Image src="/icons/calendar.svg" alt="date" width={14} height={14} />
                        <p>{date}</p>
                </div>
                <div>
                    <Image src="/icons/clock.svg" alt="time" width={14} height={14} />
                    <p>{time}</p>
                </div>
                </div>
            </div>
        </Link>
    )
}
export default EventCards
