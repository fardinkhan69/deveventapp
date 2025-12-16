"use client"
import Image from 'next/image'
import React from 'react'
import posthog from 'posthog-js'

const ExploreBtn = () => {
    const handleClick = () => {
        // Capture PostHog event for explore button click
        posthog.capture('explore_btn_clicked', {
            button_location: 'hero_section',
            target_section: 'events',
        });
    };

    return (
        <button className="mt-7 mx-auto" id="explore-btn" onClick={handleClick}>
            <a href="#events">
                Explore MeetUps
                <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24} />
            </a>
        </button>
    )
}

export default ExploreBtn