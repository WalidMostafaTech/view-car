import Skeleton from "./Skeleton";
const PagesSkeleton = () => {
  return (
    <article className="space-y-8">
      {/* Page Header Skeleton */}
      <div className="bg-primary-light min-h-64 flex items-center">
        <div className="container space-y-4 py-8 text-center lg:text-start">
          <Skeleton width="w-2/5" height="h-8" rounded="rounded-md" />{" "}
          {/* Title */}
          <Skeleton width="w-4/5" height="h-4" rounded="rounded-md" />{" "}
          {/* Description */}
        </div>
      </div>

      <div className="container sectionPadding space-y-4">
        <Skeleton width="w-3/5" height="h-6" rounded="rounded-md" />{" "}
        {/* Title */}
        <Skeleton width="w-full" height="h-4" />
        <Skeleton width="w-full" height="h-4" />
        <Skeleton width="w-5/6" height="h-4" />
        <Skeleton width="w-4/6" height="h-4" />
      </div>
    </article>
  );
};

export default PagesSkeleton;
