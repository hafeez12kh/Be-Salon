import { offerText } from "../constants/offer";

function OfferBanner() {
  return (
    <section className="mt-5 mb-8 grid overflow-hidden rounded-2xl bg-[#f5e5eb] md:h-[120px] md:grid-cols-[1fr_200px]">
      
     

      {/* Offer Content (Second = Right Side) */}
      <div className="flex flex-col justify-center gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between md:py-0">
        
        {/* Offer Text */}
        <div>
          <p className="text-[11px] font-bold tracking-wider text-[#60264f] uppercase">
            {offerText.label}
          </p>

          <h2 className="mt-0.5 font-serif text-xl font-bold leading-tight text-[#481b3d] sm:text-[24px]">
            {offerText.title}
          </h2>

          <p className="mt-1 text-xs text-gray-600">
            {offerText.description}
          </p>
        </div>

        {/* Offer Buttons */}
        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            className="whitespace-nowrap text-xs font-semibold text-[#60264f] hover:underline"
          >
            {offerText.allOffers}
          </button>

          <button
            type="button"
            className="whitespace-nowrap rounded-full bg-[#60264f] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#481b3d]"
          >
            {offerText.button}
          </button>
        </div>

      </div>
       {/* Offer Image (First = Left Side) */}
      <div className="h-32 min-h-0 md:h-full">
        <img
          src="/images/category.spa.jpeg"
          alt="Relaxing spa treatment room"
          className="h-full w-full object-cover"
        />
      </div>

    </section>
  );
}

export default OfferBanner;