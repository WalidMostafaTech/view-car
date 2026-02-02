import { Link } from "react-router-dom";

const BlogCard = ({ item }) => {
  return (
    <div className="flex flex-col gap-2 p-2 border border-border rounded-xl">
      <div className="w-full h-[300px] sm:h-[250px] overflow-hidden rounded-lg">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex justify-between gap-2">
        <h3 className="font-bold text-black text-lg line-clamp-2">
          {item.title}
        </h3>

        <p className="text-sm mt-1">{item.date}</p>
      </div>

      <div
        className="line-clamp-2 text-sm"
        dangerouslySetInnerHTML={{ __html: item.description }}
      />

      <Link
        to={`/blog/${item.id}`}
        className="w-[150px] py-2 px-4 rounded-xl bg-gray-300 text-primary text-center mt-auto hover:brightness-75 transition"
      >
        {"اعرف المزيد"}
      </Link>
    </div>
  );
};

export default BlogCard;
