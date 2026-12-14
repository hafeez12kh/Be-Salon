import {Search,CalendarDays} from "lucide-react";

function  Home(){
    return(
        <main className=" min-h-screen bg-[#faf8f6]">
            
<section className="mx-auto w-full max-w-[1440px] px-6 pt-8 md:px-10 md:pt-10">

  {/* Heading and Search */}
  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

    {/* Welcome Heading */}
    <div className="shrink-0">
      <h1 className="font-serif text-4xl font-bold text-[#481b3d] md:text-5xl">
        Welcome to UrSaloon
      </h1>

      <p className="mt-2 text-base text-gray-600 md:text-lg">
        Find and book salons, beauty parlours and spas near you.
      </p>
    </div>

    {/* Search Bar */}
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full max-w-[570px] items-center rounded-full border border-gray-200 bg-white p-1.5 shadow-sm lg:shrink-0"
    >
      <Search size={21} className="ml-4 shrink-0 text-gray-400" />

      <input
        type="text"
        placeholder="Search salons, services..."
        className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none"
      />

      <button
        type="submit"
        className="shrink-0 rounded-full bg-[#60264f] px-7 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-[#481b3d]"
      >
        Search
      </button>
    </form>

  </div>

  {/* Booking Banner */}
  <div className="mt-7 flex min-h-[240px] overflow-hidden rounded-3xl border border-gray-200 bg-white">

    <div className="flex flex-1 items-center gap-7 p-6 md:p-8">

      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#f7e9ef]">
        <CalendarDays size={30} className="text-[#60264f]" />
      </div>

      <div>
        <p className="text-sm font-semibold tracking-wider text-gray-400">
          YOUR NEXT VISIT
        </p>

        <h2 className="mt-2 font-serif text-2xl font-bold text-[#481b3d] md:text-3xl">
          Book it in a few taps
        </h2>

        <p className="mt-2 text-base text-gray-600 md:text-lg">
          Pick a salon, a service and a time. Sign in to book and to see your visits here.
        </p>
        <div className=" mt-4 flex flex-wrap gap-2">
            <button type="submit" className="shrink=0 text-sm rounded-full bg-[hsl(315,84%,25%)] hover:bg-[#390e2d]  text-white transition-all duration-200 font-semibold p-2 ">Find a salon</button>
            <button className="rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:bg-gray-100">
                Sign in
                </button>
        </div>
        
        </div>

        </div>
        <div className="hidden w-[32%] md:block">
  <img
    src="/images/salon-banner.jpg"
    alt="Luxury salon interior"
    className="h-full w-full object-cover"
  />
</div>
        </div>
        </section>
        </main>
    )
}
export default Home;
