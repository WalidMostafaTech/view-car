import { Link } from "react-router-dom";
import image from "../../../assets/images/image.png";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getBanner } from "../../../api/homeServices";
import BannerSkeleton from "../../../components/Loading/SkeletonLoading/BannerSkeleton";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Banner = () => {
  const {
    data: banner,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["banner"],
    queryFn: getBanner,
  });

  if (isLoading) return <BannerSkeleton />;

  if (isError || !banner) return null;

  return (
    <section
      className="bg-no-repeat bg-center bg-cover relative overflow-hidden"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-primary/90 text-white sectionPadding"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center gap-4 max-w-2xl mx-auto p-4"
        >
          <motion.p variants={fadeUp} className="text-sm">
            {banner?.subtitle}
          </motion.p>

          <motion.h2 variants={fadeUp} className="text-3xl font-bold">
            {banner?.title}
          </motion.h2>

          <motion.p variants={fadeUp} className="text-sm leading-relaxed">
            {banner?.text}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center flex-wrap gap-4 mt-4"
          >
            <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={banner?.btn1?.url}
                className="py-2 px-4 rounded-lg bg-white text-primary border transition"
              >
                {banner?.btn1?.text}
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
              <Link
                // to={banner?.btn2?.url}
                to={`/blog`}
                className="py-2 px-4 rounded-lg bg-primary text-white border transition"
              >
                {banner?.btn2?.text}
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Banner;
