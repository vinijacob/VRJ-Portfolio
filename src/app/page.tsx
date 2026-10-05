import { Hero } from "@/components/sections/Hero";
import { MeetMe } from "@/components/sections/MeetMe";

export default function HomePage() {
  return (
    <div className="space-y-24 sm:space-y-32">
      <Hero />
      <MeetMe />
    </div>
  );
}
