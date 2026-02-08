import { motion } from "framer-motion";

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
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const SectionTitle = ({ title, subtitle, description, wide = true }) => {
  return (
    <motion.hgroup
      className={`${!wide ? "max-w-lg" : ""} space-y-2`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {title && (
        <motion.p className="text-black" variants={fadeUp}>
          {title}
        </motion.p>
      )}

      {subtitle && (
        <motion.h2
          className="text-3xl lg:text-4xl font-bold capitalize text-primary"
          variants={fadeUp}
        >
          {subtitle}
        </motion.h2>
      )}

      {description && <motion.p variants={fadeUp}>{description}</motion.p>}
    </motion.hgroup>
  );
};

export default SectionTitle;
