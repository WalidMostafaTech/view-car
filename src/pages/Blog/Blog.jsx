import BlogCard from "../../components/cards/BlogCard";
import EmptyData from "../../components/commonSections/EmptyData";
import PageHeader from "../../components/common/PageHeader";
import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../../api/blogServices";
import BlogSkeleton from "../../components/Loading/SkeletonLoading/BlogSkeleton";
import { motion } from "framer-motion";
import SeoManager from "../../utils/SeoManager";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Blog = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  const blogs = data?.data || [];
  const title = data?.page_title || "";
  const subtitle = data?.page_subtitle || "";

  // Skeleton Loader أثناء التحميل
  if (isLoading) return <BlogSkeleton />;

  // حالة الخطاء
  if (isError || !data) return null;

  return (
    <>
      <SeoManager
        title={blogs?.seo_title || title}
        description={blogs?.seo_description || subtitle}
        keywords={blogs?.seo_keywords}
      />

      <article>
        <PageHeader title={title} description={subtitle} />

        {blogs.length === 0 ? (
          <EmptyData />
        ) : (
          <motion.section
            className="sectionPadding container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {blogs.map((item) => (
              <BlogCard key={item.id} item={item} />
            ))}
          </motion.section>
        )}
      </article>
    </>
  );
};

export default Blog;
