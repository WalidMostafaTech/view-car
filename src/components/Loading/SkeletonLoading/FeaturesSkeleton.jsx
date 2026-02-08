import Skeleton from "./Skeleton";

const FeaturesSkeleton = ({ count = 3 }) => {
  return (
    <section
      id="Features"
      className="sectionPadding container space-y-4 lg:space-y-8"
    >
      {/* Title Skeleton */}
      <div className="space-y-2">
        <Skeleton width="w-3/5" height="h-6" rounded="rounded-md" />{" "}
        {/* Subtitle */}
        <Skeleton width="w-4/5" height="h-5" rounded="rounded-md" />{" "}
        {/* Description */}
      </div>

      {/* Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-4">
        {[...Array(count)].map((_, idx) => (
          <div
            key={idx}
            className="space-y-2 border border-border rounded-xl p-4 bg-white"
          >
            {/* Icon Skeleton */}
            <Skeleton width="w-8" height="h-8" rounded="rounded-lg" />

            {/* Title Skeleton */}
            <Skeleton width="w-3/4" height="h-5" rounded="rounded-md" />

            {/* Description Skeleton */}
            <div className="space-y-1 mt-2">
              <Skeleton width="w-full" height="h-4" />
              <Skeleton width="w-5/6" height="h-4" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSkeleton;
