import Skeleton from "./Skeleton";

const BlogSkeleton = ({ count = 8 }) => {
  return (
    <article>
      {/* Page Header Skeleton */}
      <div className="bg-primary-light min-h-64 flex items-center">
        <div className="container space-y-4 py-8 text-center lg:text-start">
          <Skeleton width="w-2/5" height="h-8" rounded="rounded-md" />{" "}
          {/* Title */}
          <Skeleton width="w-4/5" height="h-4" rounded="rounded-md" />{" "}
          {/* Description */}
        </div>
      </div>

      <section className="sectionPadding container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(count)].map((_, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-2 p-2 border border-border rounded-xl"
          >
            {/* Image Skeleton */}
            <Skeleton width="w-full" height="h-48" rounded="rounded-lg" />

            {/* Title Skeleton */}
            <Skeleton width="w-3/4" height="h-5" rounded="rounded-md" />

            {/* Date Skeleton */}
            <Skeleton width="w-1/2" height="h-4" rounded="rounded-md" />

            {/* Description Skeleton */}
            <Skeleton width="w-full" height="h-4" rounded="rounded-md" />
            <Skeleton width="w-5/6" height="h-4" rounded="rounded-md" />

            {/* Button Skeleton */}
            <Skeleton width="w-[150px]" height="h-8" rounded="rounded-lg" />
          </div>
        ))}
      </section>
    </article>
  );
};

export default BlogSkeleton;
