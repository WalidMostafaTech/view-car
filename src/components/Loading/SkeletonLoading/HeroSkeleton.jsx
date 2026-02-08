import Skeleton from "./Skeleton"; // تأكد من المسار الصحيح

const HeroSkeleton = () => {
  return (
    <section className="bg-primary-light overflow-hidden">
      <div className="container lg:max-w-5xl mx-auto sectionPadding">
        {/* Text Content Skeleton */}
        <div className="flex flex-col items-center justify-center gap-4 text-center max-w-xl m-auto">
          <Skeleton width="w-2/5" height="h-6" rounded="rounded-md" />{" "}
          {/* subtitle */}
          <Skeleton width="w-3/5" height="h-10" rounded="rounded-md" />{" "}
          {/* title */}
          <Skeleton width="w-full" height="h-4" />
          <Skeleton width="w-5/6" height="h-4" />
          <Skeleton width="w-4/6" height="h-4" />
          {/* Button Skeleton */}
          <div className="mt-4">
            <Skeleton width="w-32" height="h-10" rounded="rounded-lg" />
          </div>
        </div>

        {/* Image Skeleton */}
        <div className="mt-12 relative">
          <Skeleton width="w-full" height="h-80" rounded="rounded-3xl" />

          {/* Top Floating Card Skeleton */}
          <div className="absolute -top-4 -end-2 xl:-top-8 xl:-end-28 flex items-start gap-2 w-[150px]">
            <Skeleton width="w-8" height="h-8" rounded="rounded-lg" />
            <div className="space-y-2 leading-0 flex-1">
              <Skeleton width="w-3/4" height="h-3" />
              <Skeleton width="w-1/2" height="h-2" />
            </div>
          </div>

          {/* Bottom Floating Card Skeleton */}
          <div className="absolute -bottom-4 -start-2 xl:-bottom-8 xl:-start-28 flex items-start gap-2 w-[150px]">
            <Skeleton width="w-8" height="h-8" rounded="rounded-lg" />
            <div className="space-y-2 leading-0 flex-1">
              <Skeleton width="w-3/4" height="h-3" />
              <Skeleton width="w-1/2" height="h-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSkeleton;
