import { TbLogin } from "react-icons/tb";
import SectionTitle from "../../../components/common/SectionTitle";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getFeatures } from "../../../api/homeServices";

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
  const { data, isLoading, isError } = useQuery({
    queryKey: ["features"],
    queryFn: getFeatures,
  });

  const list = [
    {
      id: 1,
      title: "يدعم جميع الأجهزة",
      description: "يمكنك متابعة وتتبع مركباتك من أي جهاز بسهولة وبدون مشاكل",
      icon: <TbLogin />,
    },
    {
      id: 2,
      title: "يدعم جميع الأجهزة",
      description: "يمكنك متابعة وتتبع مركباتك من أي جهاز بسهولة وبدون مشاكل",
      icon: <TbLogin />,
    },
    {
      id: 3,
      title: "يدعم جميع الأجهزة",
      description: "يمكنك متابعة وتتبع مركباتك من أي جهاز بسهولة وبدون مشاكل",
      icon: <TbLogin />,
    },
    {
      id: 4,
      title: "يدعم جميع الأجهزة",
      description: "يمكنك متابعة وتتبع مركباتك من أي جهاز بسهولة وبدون مشاكل",
      icon: <TbLogin />,
    },
    {
      id: 5,
      title: "يدعم جميع الأجهزة",
      description: "يمكنك متابعة وتتبع مركباتك من أي جهاز بسهولة وبدون مشاكل",
      icon: <TbLogin />,
    },
    {
      id: 6,
      title: "يدعم جميع الأجهزة",
      description: "يمكنك متابعة وتتبع مركباتك من أي جهاز بسهولة وبدون مشاكل",
      icon: <TbLogin />,
    },
  ];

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
          title={"المميزات"}
          subtitle={"منصة تتبع خاصة بك"}
          description={
            "كل ما تحتاجة لمساعدتك على بناء منصة تتبع خاصة بك ليست مجرد أدوات، إنها منصة متكاملة لإدارة الأسطول"
          }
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
        {list.map((item) => (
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
              className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center"
            >
              {item.icon}
            </motion.div>

            <h3 className="text-xl font-bold text-black">{item.title}</h3>

            <p className="text-sm">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default OurFeatures;
