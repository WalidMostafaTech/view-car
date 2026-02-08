import Skeleton from "./Skeleton"; // تأكد من المسار

const BlogDetailsSkeleton = () => {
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

      {/* Main Content Skeleton */}
      <section className="sectionPadding container space-y-8 lg:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left content */}
          <div className="order-2 lg:order-1 space-y-4">
            <Skeleton width="w-3/5" height="h-6" rounded="rounded-md" />{" "}
            {/* Title */}
            <Skeleton width="w-full" height="h-4" />
            <Skeleton width="w-full" height="h-4" />
            <Skeleton width="w-5/6" height="h-4" />
            <Skeleton width="w-4/6" height="h-4" />
          </div>

          {/* Right image */}
          <div className="w-full aspect-video overflow-hidden rounded-xl order-1 lg:order-2">
            <Skeleton width="w-full" height="h-full" rounded="rounded-xl" />
          </div>
        </div>

        {/* Secondary content */}
        <div className="space-y-2">
          <Skeleton width="w-full" height="h-4" />
          <Skeleton width="w-full" height="h-4" />
          <Skeleton width="w-5/6" height="h-4" />
        </div>
      </section>
    </article>
  );
};

export default BlogDetailsSkeleton;
