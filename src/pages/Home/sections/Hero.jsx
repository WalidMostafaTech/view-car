import image from "../../../assets/images/map-img.png";
import { IoLocationOutline } from "react-icons/io5";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getHero } from "../../../api/homeServices";
import { Link } from "react-router-dom";
import { FaCarSide } from "react-icons/fa";
import HeroSkeleton from "../../../components/Loading/SkeletonLoading/HeroSkeleton";
import { useTranslation } from "react-i18next";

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

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const floating = {
  animate: {
    y: [0, -12, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const Hero = () => {
  const { t } = useTranslation();

  const {
    data: hero,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["hero"],
    queryFn: getHero,
  });

  if (isLoading) return <HeroSkeleton />; // يظهر الـ Skeleton أثناء التحميل
  if (isError || !hero) return null;

  return (
    <section className="bg-primary-light overflow-hidden">
      <div className="container lg:max-w-5xl mx-auto sectionPadding">
        {/* Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center gap-4 text-center max-w-xl m-auto"
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-bold text-primary"
          >
            {hero?.subtitle}
          </motion.h2>

          <motion.h3
            variants={fadeUp}
            className="text-3xl font-semibold text-black"
          >
            {hero?.title}
          </motion.h3>

          <motion.p variants={fadeUp}>{hero?.text}</motion.p>

          <Link to={hero?.btn1?.url}>
            <motion.button
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mainBtn"
            >
              {hero?.btn1?.text}
            </motion.button>
          </Link>
        </motion.div>

        {/* Image Section */}
        <div className="mt-12 relative">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="aspect-[7/5] mx-auto p-4 md:p-6 bg-linear-to-b from-primary/80 to-primary/20 rounded-3xl"
          >
            <img
              loading="lazy"
              src={image}
              alt="hero"
              className="w-full h-full object-cover rounded-2xl"
            />
          </motion.div>

          {/* Top Floating Card */}
          <motion.div
            {...floating}
            className="absolute -top-4 -end-2 xl:-top-8 xl:-end-28 flex items-start gap-2 bg-white rounded-xl p-2 w-[150px] shadow-md"
          >
            <div className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center">
              <IoLocationOutline />
            </div>

            <div className="space-y-2 leading-0">
              <p className="font-bold text-xs text-black">
                {t("heroPage.liveTracking")}
              </p>
              <span className="text-[10px]">{t("heroPage.everySecond")}</span>
            </div>
          </motion.div>

          {/* Bottom Floating Card */}
          <motion.div
            {...floating}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -bottom-4 -start-2 xl:-bottom-8 xl:-start-28 flex items-start gap-2 bg-white rounded-xl p-2 w-[150px] shadow-md"
          >
            <div className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center">
              <FaCarSide />
            </div>

            <div className="space-y-2 leading-0">
              <p className="font-bold text-xs text-black">
                {t("heroPage.vehiclesConnected")}
              </p>
              <span className="text-[10px]">{t("heroPage.connectedNow")}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
