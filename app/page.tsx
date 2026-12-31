import HomeCards from "@/components/home-cards";
import BlinkCursor from "@/components/blink-cursor";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-3xl font-bold">
        cbops.cloud
        <BlinkCursor />
      </h1>
      <div className="flex flex-col items-center justify-center">
        <HomeCards />
      </div>
    </div>
  )
}