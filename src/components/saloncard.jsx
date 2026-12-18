import { useState } from "react";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";

  import { topSalonsText } from "../constants/text";


function SalonCard({salon}){
    const [isFavourite,setIsFavourite]=useState(false);
    return(
        <article className="overflow-hidden rounded-xl  border border-[#eee9e8] bg-white transition-shadow duration-200 hover:shadow-md">
          {/* Image */}
<div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-[#eee9e8]">
  <img
    src={salon.image}
    alt={salon.name}
    className="h-full w-full object-cover object-center"
  />
  {/* ...your heart button... */}

            <button type="button" onClick={() =>setIsFavourite(!isFavourite)}

             airea-label={topSalonsText.favourite}
             className="absolute right-2 top-2.5 flex  items-center justify-center h-8 w-8 rounded-full bg-white shadow-sm">
                {isFavourite ? (
                    <FaHeart className="text-red-500" size={14} />
                ) : (
                    <FaRegHeart className="text-gray-500" size={14} />
                )}


             </button> 
            </div>

            {/*salon information*/}
            <div className="p-3">
                <h3 className="text-[#292329]  truncate text-sm font-semibold">
                    {salon.name}
                </h3>
             <p className="mt-1 text-xs text-gray-500">
                {salon.category} · {salon.location}
                </p>
                <div className="flex flex-wrap mt-2  items-center gap-1 text-sm">
                    <FaStar className="text-yellow-500"size={13}/>
                   <span className="font-semibold text-gray-800">
                        {salon.rating}
                    </span>
                    <span className="text-gray-200">
                        {salon.reviews}
                    </span>
                    <span className="ml-1 text-gray-500">
                        {topSalonsText.from}
                    </span>
                    <span className="text-semibold text-sm  text-black">
                         ₹{salon.price.toLocaleString("en-IN")}
                    </span>
                </div>
                {/*avilablity and booking*/}
                <div className=" mt-3 flex items-center  justify-between gap-2">
                
                    <p className="text-[11px] text-gray-400">
                        {topSalonsText.open}.{topSalonsText.closes}{salon.closingTime}
                    </p>
                 <button
            type="button"
            className="rounded-full bg-[#70245f] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#551b49]"
          >
            {topSalonsText.book}
          </button>

                </div>
                    </div>
        </article>
    )
}
export default SalonCard;