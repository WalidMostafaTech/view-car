import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const BlogCard = ({ item }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      variants={itemVariants}
      className="flex flex-col gap-2 p-2 border border-border rounded-xl"
    >
      <div className="w-full aspect-square overflow-hidden rounded-lg">
        <img
          loading="lazy"
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex justify-between gap-2">
        <h3 className="font-bold text-black text-lg line-clamp-2">
          {item.title}
        </h3>

        <p className="text-sm mt-1">{formatDate(item.created_at)}</p>
      </div>

      <div
        className="html_content"
        dangerouslySetInnerHTML={{ __html: item.short_description }}
      />

      <Link
        to={`/blog/${item.id}`}
        className="w-[150px] py-2 px-4 rounded-lg bg-gray-300 text-primary text-center mt-auto hover:brightness-75 transition"
      >
        {t("showMore")}
      </Link>
    </motion.div>
  );
};

export default BlogCard;
