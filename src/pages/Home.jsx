import {Search,CalendarDays} from "lucide-react";
import CategoryCard from "../components/categoryCard";
import { categories } from "../constants/categories";
import OfferBanner from "../components/OfferBanner";
import HowItWorks from "../components/HowItWork";
import PartnerBanner from "../components/partnerBanner";
import Footer from "../components/Footer";
import TopSalon from "../components/TopSalon";
import Navbar from "../components/Navbar";
function  Home(){
    return(

        <main className=" min-h-screen bg-[#faf8f6]">
         <Navbar  />   
<section className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
  
  {/* Heading and Search */}
  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

    {/* Welcome Heading */}
    <div className="shrink-0">
  <h1 className="font-heading text-3xl font-bold leading-tight tracking-[-0.01em] text-[#4A1D3F] md:text-[40px] font-[Fraunces]">Welcome to UrSaloon</h1>
   
      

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
<section className="mt-5 grid h-auto overflow-hidden rounded-2xl border border-gray-200 bg-white md:h-[190px] md:grid-cols-[1fr_32%]">

  {/* Left Content */}
  <div className="flex items-center gap-4 px-5 py-5 md:px-6 md:py-3">

    {/* Calendar Icon */}
    <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f7e9ef] md:flex">
      <CalendarDays size={21} className="text-[#60264f]" />
    </div>

    {/* Text Content */}
    <div className="min-w-0">

      <p className="text-[11px] font-semibold tracking-wider text-gray-400">
        YOUR NEXT VISIT
      </p>

      <h2 className="mt-1 font-serif text-xl font-bold text-[#481b3d] md:text-[22px]">
        Book it in a few taps
      </h2>

      <p className="mt-1 text-xs leading-relaxed text-gray-600 md:text-[13px]">
        Pick a salon, a service and a time. Sign in to book and to see your visits here.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-full bg-[#60264f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#481b3d]"
        >
          Find a salon
        </button>

        <button
          type="button"
          className="rounded-full border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-100"
        >
          Sign in
        </button>
      </div>

    </div>
  </div>

  {/* Right Image */}
  <div className="hidden h-full min-h-0 md:block">
    <img
      src="/images/salon-banner.jpg"
      alt="Luxury salon interior"
      className="h-full w-full object-cover"
    />
  </div>

</section>
{/*categorycard*/}
<section  className="mt-5">
  <div className=" grid grid-cols-1 gap-3 sm:grid-cols-2   sm:grid-cols-4 ">
    {categories.map((category)=>(<CategoryCard 
    key={category.id}
    title={category.title}
     description={category.description}
    image={category.image}/>
   
     ))
    }
  </div>

</section>

{/* Featured Offer */}
<OfferBanner />
   <TopSalon/>
        </section>
        
        {/*howitwork*/}
       <HowItWorks/>
       <PartnerBanner/>
            <Footer/>
        </main>
   
    )
}
export default Home;
