import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import Image from "next/image";
import { events } from "@/lib/constants";

export default function Home() {
  return (
    <div>
      <h1 className="text-center">Hub For Every Dev <br /> You don't wanna miss</h1>
      <p className="text-center py-5">Join the community of developers and stay up to date with the latest trends and technologies.</p>
      <ExploreBtn />


      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
