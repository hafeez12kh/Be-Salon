import { Search, CalendarDays, Sparkles } from "lucide-react";
import { howItWorksSteps, howItWorksText } from "../constants/howItWork";

const iconMap = {
  search: Search,
  calendar: CalendarDays,
  sparkles: Sparkles,
};

function HowItWorks() {
  return (
    <section className="w-full  mt-8 border-t border-gray-200/70 bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <h2 className="text-center font-serif text-3xl font-bold text-[#2b1223] sm:text-[32px]">
          {howItWorksText.heading}
        </h2>

        {/* 3-Column Steps Grid */}
        <div className="mt-11 grid grid-cols-1 gap-10 mx:auto  md:grid-cols-3">
          {howItWorksSteps.map((step) => {
            const IconComponent = iconMap[step.iconName];

            return (
              <div
                key={step.id}
                className="flex flex-col items-center text-center"
              >
                {/* Soft Pink Icon Badge */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f4e6ec] text-[#60264f]">
                  {IconComponent && (
                    <IconComponent size={20} strokeWidth={2} />
                  )}
                </div>

                {/* Step Title */}
                <h3 className="mt-4 text-[20px] font-bold text-[#2b1223]">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="mt-1.5 max-w-[320px] text-sm   text-mute   leading-relaxed text-[#6e656a]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;