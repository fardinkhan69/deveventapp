
"use client"
import Image from 'next/image'
import React from 'react'

const ExploreBtn = () => {
    return (
        <button className="mt-7 mx-auto" id="explore-btn" onClick={() => console.log("This is Explore button")}>
            <a href="#events">
                Explore MeetUps
                <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24} />
            </a>
        </button>
    )
}

export default ExploreBtn