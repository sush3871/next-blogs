import React from "react";
import events from "@/lib/constants";
import EventCard from "./components/EventCard";
import ExploreBtn from "./components/ExploreBtn";

const HomePage: React.FC = () => {
  return (
    <main className="mx-auto container flex flex-col sm:px-10 px-5 py-10">
      <section>
        <h1 className="text-center">
          The hub for Every Dev <br />
          You cant Miss
        </h1>
        <p className="text-center mt-5">Lorem ipsum dolor sit amet.</p>
        <ExploreBtn />
        <div className="mt-20 space-y-7">
          <h3>Featured Events</h3>
          <ul className="events grid md:grid-cols-3 gap-10 sm:grid-cols-2 grid-cols-1 list-none">
            {events.map((event) => (
              <li key={event.title}>
                <EventCard {...event} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
