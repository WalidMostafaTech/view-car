import { FaCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ListSection = ({ list }) => {
  return (
    <motion.ul
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {list.map((item) => (
        <motion.li
          key={item.id}
          className="flex gap-2"
          variants={itemVariants}
          whileHover={{ x: -4 }}
          transition={{ type: "spring", stiffness: 250 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            viewport={{ once: true }}
          >
            <FaCircle className="text-primary mt-1" />
          </motion.div>

          <p className="flex-1 text-md">{item.content}</p>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default ListSection;
