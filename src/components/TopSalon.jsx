import SalonCard from "./saloncard";
import { topSalons } from "../constants/saloncard";
import { topSalonsText } from "../constants/text";

function TopSalon(){
    return(
        <section className="max-w-6xl  mx-auto px-1 py-4">
            <div className=" flex items-center justify-between gap-5 p-4">
                <div className="text-left">
                <h3 className="font-semibold  font-serif   text-fuchsia-950 text-2xl">
                    {topSalonsText.heading}
                </h3>
                <p className="  text-sm  text-gray-600 ">{
                topSalonsText.subtitle}</p>
                </div>
                <a className="text-fuchsia-950 text-sm px-2 ">
                    {topSalonsText.seeAll}
                </a>
                
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4    gap-5 justify-center">
                  
                   {topSalons.map((salon) => (
                    <SalonCard key={salon.id}salon={salon}/>
                   ))}
                
            
               <div className="flex flex-col items-center justify-center rounded-2xl bg-gray-100 px-4 py-6 text-center">
                    <h3 className="font-semibold font-serif items-center  text-xl  text-black">
                        {topSalonsText.seeEverySalon}
                    </h3>
                    <p className="text-sm  mt-1  text-gray-500">
                        {topSalonsText.filterDescription}
                    </p>
                    <a href="#salon"  className="rounded-2xl border px-2 py-2    mb-3  mt-4  font-sans  font-semibold  border-black text-sm justify-center text-fuchsia-900  items-center">
                        {topSalonsText.exploreSalons}
                    </a>

                </div>
            </div>
           
            
        </section>
    )
}

export default TopSalon;