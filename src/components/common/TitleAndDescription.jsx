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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const TitleAndDescription = ({ title, description }) => {
  return (
    <motion.hgroup
      className="space-y-2"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {title && (
        <motion.h2
          className="text-2xl lg:text-3xl font-bold capitalize text-primary"
          variants={fadeUp}
        >
          {title}
        </motion.h2>
      )}
      {description && (
        <motion.p className="text-black max-w-4xl" variants={fadeUp}>
          {description}
        </motion.p>
      )}
    </motion.hgroup>
  );
};

export default TitleAndDescription;
