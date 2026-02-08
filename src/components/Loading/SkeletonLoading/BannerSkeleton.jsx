import Skeleton from "./Skeleton"; // تأكد من مسار الملف الصحيح

const BannerSkeleton = () => {
  return (
    <section className="relative overflow-hidden bg-gray-200">
      {/* Overlay */}
      <div className="bg-primary/90 text-white sectionPadding">
        <div className="flex flex-col items-center justify-center text-center gap-4 max-w-2xl mx-auto p-4">
          {/* Subtitle */}
          <Skeleton width="w-2/5" height="h-4" rounded="rounded-md" />

          {/* Title */}
          <Skeleton width="w-3/5" height="h-8" rounded="rounded-md" />

          {/* Text */}
          <Skeleton width="w-full" height="h-4" />
          <Skeleton width="w-5/6" height="h-4" />
          <Skeleton width="w-4/6" height="h-4" />

          {/* Buttons */}
          <div className="flex items-center justify-center flex-wrap gap-4 mt-4">
            <Skeleton width="w-32" height="h-10" rounded="rounded-lg" />
            <Skeleton width="w-32" height="h-10" rounded="rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSkeleton;
