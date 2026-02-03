import BlogCard from "../../components/cards/BlogCard";
import EmptyData from "../../components/commonSections/EmptyData";
import PageHeader from "../../components/common/PageHeader";
import image from "../../assets/images/image.png";

const Blog = () => {
  const blogs = [
    {
      id: 1,
      image: image,
      title: "تتبع علي الطريق",
      description:
        "نلتزم بخدمة ما بعد البيع والمتابعة المستمرة لضمان استقرار الأنظمة وسهولة استخدامها دون ",
      date: "2023-01-01",
    },
    {
      id: 2,
      image: image,
      title: "تتبع علي الطريق",
      description:
        "نلتزم بخدمة ما بعد البيع والمتابعة المستمرة لضمان استقرار الأنظمة وسهولة استخدامها دون ",
      date: "2023-01-01",
    },
    {
      id: 3,
      image: image,
      title: "تتبع علي الطريق",
      description:
        "نلتزم بخدمة ما بعد البيع والمتابعة المستمرة لضمان استقرار الأنظمة وسهولة استخدامها دون ",
      date: "2023-01-01",
    },
  ];

  return (
    <article>
      <PageHeader
        title={"المدونة"}
        description={
          "فيو كار لتأجير السيارات والتتبع هي شريكك الموثوق لتجربة تنقل أكثر أمانًا وذكاءً واحترافية. نجمع بين خدمات تأجير السيارات عالية الجودة وحلول التتبع والمراقبة الذكية لنقدم لعملائنا مستوى متقدمًا من التحكم، الأمان، والكفاءة في إدارة المركبات"
        }
      />

      {blogs.length > 0 ? (
        <section className="sectionPadding container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {blogs.map((item) => (
            <BlogCard key={item.id} item={item} />
          ))}
        </section>
      ) : (
        <EmptyData />
      )}
    </article>
  );
};

export default Blog;
