import { partnerBannerText } from "../constants/text";
 
function PartnerBanner(){
    return(
        <section className=" w-full py-16 text-white bg-[#431135] text-center sm:py-20  ">
            {/*div centered content*/}

        <div  className="mx-auto  max-w-2xl px-4">
            <h2 className=" font-serif text-3xl font-bold leading-tight  sm:text-[38px]">
                {partnerBannerText.heading}
            </h2>
            <p className="mt-4 text-[#b9b4b4] text-sm mb-8">
                {partnerBannerText.description}
            </p>
            {/*button*/}
            <div className="flex flex-wrap items-center   justify-center gap-3">
                <button type="button "className="rounded-full  text-white text-sm  bg-[#70335e] font-semibold px-6 py-2.5  transition-colors hover:bg-[#701125]">
                    {partnerBannerText.primaryButton}
                </button>
                <button type="button " className="rounded-full bg-[#431135] text-white text-sm font-semibold border px-6 py-2.5  border-white transition-colors hover:bg-[#70335e]">
                    {partnerBannerText.secondaryButton}
                </button>
            </div>
        </div>
        </section>
    )

}
export default PartnerBanner;