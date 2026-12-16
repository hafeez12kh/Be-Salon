
function CategoryCard({ title, description, image }) {
  return (
    <div className="flex min-h-[90px] w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3 py-3 transition-shadow duration-300 hover:shadow-md sm:min-h-[100px] sm:gap-4 sm:px-4 sm:py-4">

      {/* Category Image */}
      <img
        src={image}
        alt={title}
        className="h-11 w-11 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
      />

      {/* Category Text */}
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold text-gray-900 sm:text-base">
          {title}
        </h3>

        <p className="mt-0.5 text-xs text-gray-400 sm:text-sm">
          {description}
        </p>
      </div>

    </div>
  );
}

export default CategoryCard;
