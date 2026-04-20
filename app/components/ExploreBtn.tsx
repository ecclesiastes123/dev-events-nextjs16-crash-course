'use client'

import React from 'react'
import Image from "next/image";

const ExploreBtn = () => {
    return (
        <button type="button" id="explore-btn" className="mt-7 mx-auto text-center"
        onClick={() => console.log("Explore")}>
            Explore
        <Image src="/icons/arrow-down.svg"
               alt="arrow-down"
        width={30}
               height={30}
        />
        </button>
    )
}
export default ExploreBtn
