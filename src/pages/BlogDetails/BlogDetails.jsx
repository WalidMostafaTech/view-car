import PageHeader from "../../components/common/PageHeader";
import { useQuery } from "@tanstack/react-query";
import { getBlogDetails } from "../../api/blogServices";
import { useParams } from "react-router-dom";
import BlogDetailsSkeleton from "../../components/Loading/SkeletonLoading/BlogDetailsSkeleton";
import { motion } from "framer-motion";
import SeoManager from "../../utils/SeoManager";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const BlogDetails = () => {
  const { id } = useParams();

  const {
    data: blogsDetails,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["blogsDetails" + id],
    queryFn: () => getBlogDetails(id),
  });

  // Skeleton Loader أثناء التحميل
  if (isLoading) return <BlogDetailsSkeleton />;

  // حالة الخطأ
  if (isError || !blogsDetails) return null;

  return (
    <>
      <SeoManager
        title={blogsDetails?.seo_title || blogsDetails?.title}
        description={
          blogsDetails?.seo_description || blogsDetails?.short_description
        }
        keywords={blogsDetails?.seo_keywords}
      />

      <article>
        {/* PageHeader مع أنيميشن */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <PageHeader
            title={blogsDetails?.title}
            description={blogsDetails?.short_description}
          />
        </motion.div>

        <motion.section
          className="sectionPadding container space-y-8 lg:space-y-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            {/* المحتوى */}
            <motion.div className="order-2 md:order-1" variants={fadeUp}>
              <motion.h2
                className="text-2xl lg:text-3xl font-bold capitalize text-primary"
                variants={fadeUp}
              >
                {blogsDetails?.title}
              </motion.h2>

              <motion.div
                className="mt-4 html_content"
                dangerouslySetInnerHTML={{ __html: blogsDetails?.content }}
                variants={fadeUp}
              />
            </motion.div>

            {/* الصورة */}
            <motion.div
              className="w-full aspect-square overflow-hidden rounded-xl order-1 md:order-2"
              variants={fadeUp}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                loading="lazy"
                src={blogsDetails?.image}
                alt={blogsDetails?.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* المحتوى الثاني */}
          <motion.div
            className="html_content"
            dangerouslySetInnerHTML={{ __html: blogsDetails?.content2 }}
            variants={fadeUp}
          />
        </motion.section>
      </article>
    </>
  );
};

export default BlogDetails;
