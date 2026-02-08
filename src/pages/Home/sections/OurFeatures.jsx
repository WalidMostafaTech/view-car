import SectionTitle from "../../../components/common/SectionTitle";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getFeatures } from "../../../api/homeServices";
import FeaturesSkeleton from "../../../components/Loading/SkeletonLoading/FeaturesSkeleton";
import { useTranslation } from "react-i18next";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const OurFeatures = () => {
  const { t } = useTranslation();

  const {
    data: features,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["features"],
    queryFn: getFeatures,
  });

  if (isLoading) return <FeaturesSkeleton />;
  if (isError || !features || features.length === 0) return null;

  return (
    <section
      id="Features"
      className="sectionPadding container space-y-4 lg:space-y-8"
    >
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <SectionTitle
          title={t("featuresPage.title")}
          subtitle={t("featuresPage.subtitle")}
          description={t("featuresPage.description")}
        />
      </motion.div>

      {/* Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
      >
        {features?.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            whileHover={{
              y: -8,
              transition: { duration: 0.3 },
            }}
            className="space-y-2 border border-border rounded-xl p-4 bg-white hover:shadow-lg transition-shadow duration-300"
          >
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-8 h-8 p-1 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center"
            >
              <img
                loading="lazy"
                src={item.icon_url}
                alt={item.title}
                className="w-full h-full object-contain"
              />
            </motion.div>

            <h3 className="text-xl font-bold text-black">{item.title}</h3>

            <div
              className="html_content"
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default OurFeatures;
