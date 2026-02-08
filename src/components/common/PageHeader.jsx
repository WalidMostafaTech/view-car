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

const PageHeader = ({ title, description }) => {
  return (
    <div className="bg-primary-light min-h-64 content-center">
      <motion.hgroup
        className="container space-y-4 py-8 text-center lg:text-start"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {title && (
          <motion.h2
            className="text-3xl lg:text-4xl font-bold capitalize text-primary"
            variants={fadeUp}
          >
            {title}
          </motion.h2>
        )}
        {description && (
          <motion.p className="lg:max-w-4xl" variants={fadeUp}>
            {description}
          </motion.p>
        )}
      </motion.hgroup>
    </div>
  );
};

export default PageHeader;
