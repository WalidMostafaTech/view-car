import { useState } from "react";
import SectionTitle from "../../../components/common/SectionTitle";
import { FiMinus } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { getFaqs } from "../../../api/homeServices";
import { useQuery } from "@tanstack/react-query";
import FAQSkeleton from "../../../components/Loading/SkeletonLoading/FAQSkeleton";
import { useTranslation } from "react-i18next";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const FAQS = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const { t } = useTranslation();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["faqs"],
    queryFn: getFaqs,
  });

  const faqs = data?.data || [];
  const image = data?.faq_default_image_url || "";

  if (isLoading) return <FAQSkeleton />;
  if (isError || !data || faqs.length === 0) return null;

  return (
    <section id="Faqs" className="sectionPadding bg-gray-100 overflow-hidden">
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-8 gap-8 items-start container xl:max-w-7xl mx-auto">
        {/* ===== Image ===== */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative hidden lg:block lg:col-span-2 xl:col-span-3 aspect-square"
        >
          <img
            loading="lazy"
            src={image}
            alt="faq"
            className="w-full h-full object-cover rounded-xl"
          />
        </motion.div>

        {/* ===== Accordion ===== */}
        <div className="lg:col-span-3 xl:col-span-5 space-y-4 lg:space-y-8">
          {/* Title Animation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <SectionTitle
              title={t("faqsPage.title")}
              subtitle={t("faqsPage.subtitle")}
              description={t("faqsPage.description")}
            />
          </motion.div>

          {/* FAQ List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-3"
          >
            {faqs?.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="rounded-xl overflow-hidden border border-border bg-gray-200"
              >
                {/* Question */}
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center p-4 text-black cursor-pointer"
                >
                  <span className="font-medium flex-1 text-start">
                    {item.question}
                  </span>

                  <div className="relative w-6 h-6 text-xl">
                    <motion.span
                      animate={{ rotate: activeIndex === index ? 0 : 90 }}
                      transition={{ duration: 0.3 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                      <FiMinus />
                    </motion.span>

                    <FiMinus className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {activeIndex === index && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 text-sm leading-relaxed overflow-hidden bg-white"
                    >
                      <div
                        className="py-3 html_content"
                        dangerouslySetInnerHTML={{ __html: item.answer }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQS;
