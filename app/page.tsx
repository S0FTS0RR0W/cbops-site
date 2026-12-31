import HomeCards from "@/components/home-cards";
import BlinkCursor from "@/components/blink-cursor";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-between gap-12 px-6 py-16 sm:px-12 lg:px-24">
      <h1 className="text-3xl font-bold sm:text-4xl">
        cbops.cloud
        <BlinkCursor />
      </h1>
      <div className="flex flex-col items-center justify-center">
        <HomeCards />
      </div>
    </div>
  )
}