import Skeleton from "./Skeleton";

const FAQSkeleton = ({ count = 4 }) => {
  return (
    <section id="Faqs" className="sectionPadding bg-gray-100 overflow-hidden">
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-8 gap-8 items-start container xl:max-w-7xl mx-auto">
        {/* ===== Image Skeleton ===== */}
        <div className="relative hidden lg:block lg:col-span-2 xl:col-span-3 aspect-square">
          <Skeleton width="w-full" height="h-full" rounded="rounded-xl" />
        </div>

        {/* ===== Title & FAQ Skeleton ===== */}
        <div className="lg:col-span-3 xl:col-span-5 space-y-4 lg:space-y-8">
          {/* Title Skeleton */}
          <div className="space-y-2">
            <Skeleton width="w-3/5" height="h-6" rounded="rounded-md" />{" "}
            {/* Subtitle */}
            <Skeleton width="w-4/5" height="h-5" rounded="rounded-md" />{" "}
            {/* Description */}
          </div>

          {/* FAQ List Skeleton */}
          <div className="space-y-3 mt-4">
            {[...Array(count)].map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl overflow-hidden border border-border bg-gray-200"
              >
                {/* Question Skeleton */}
                <div className="p-4">
                  <Skeleton width="w-3/4" height="h-5" rounded="rounded-md" />
                  {/* Answer Skeleton */}
                  <div className="mt-2">
                    <Skeleton width="w-full" height="h-4" />
                    <Skeleton width="w-full" height="h-4" className="mt-1" />
                    <Skeleton width="w-5/6" height="h-4" className="mt-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSkeleton;
