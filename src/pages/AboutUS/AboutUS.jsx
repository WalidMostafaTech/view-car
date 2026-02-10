import PageHeader from "../../components/common/PageHeader";
import ContactUsSection from "../../components/commonSections/ContactUsSection";
import { useQuery } from "@tanstack/react-query";
import { getPages } from "../../api/pagesServices";
import PagesSkeleton from "../../components/Loading/SkeletonLoading/PagesSkeleton";
import { motion } from "framer-motion";
import SeoManager from "../../utils/SeoManager";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.3 },
  },
};

const AboutUS = () => {
  const {
    data: page,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pages" + "aboutus"],
    queryFn: () => getPages("aboutus"),
  });

  // Skeleton Loader أثناء التحميل
  if (isLoading) return <PagesSkeleton />;

  // حالة الخطاء
  if (isError || !page) return null;

  return (
    <>
      <SeoManager
        title={page?.seo_title || page?.title}
        description={page?.seo_description || page?.subtitle}
        keywords={page?.seo_keywords}
      />

      <article>
        <PageHeader title={page?.title} description={page?.subtitle} />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="container sectionPadding space-y-8"
        >
          <div
            className="html_content"
            dangerouslySetInnerHTML={{ __html: page?.content }}
          />
        </motion.div>

        <ContactUsSection />
      </article>
    </>
  );
};

export default AboutUS;
