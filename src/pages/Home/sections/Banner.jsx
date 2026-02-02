import { Link } from "react-router-dom";
import image from "../../../assets/images/image.png";

const Banner = () => {
  return (
    <section
      className="bg-no-repeat bg-center bg-cover relative"
      style={{
        background: `url(${image})`,
      }}
    >
      <div className="bg-primary/90 text-white inset-0 sectionPadding">
        <div className="flex flex-col items-center justify-center text-center gap-4 max-w-2xl mx-auto p-4">
          <p className="text-sm">ابدأ رحلتك الآن</p>
          <h2 className="text-3xl font-bold">هل أنت مستعد للانطلاق؟</h2>
          <p className="text-sm">
            انضم إلى آلاف الشركات التي تثق بمنصة الفرسان لإدارة أساطيلها. جرّب
            المنصة مجاناً اليوم واكتشف الفرق انضم إلى آلاف الشركات التي تثق
            بمنصة الفرسان لإدارة أساطيلها. جرّب المنصة مجاناً اليوم واكتشف الفرق
          </p>

          <div className="flex items-center justify-center flex-wrap gap-4">
            <Link
              to="/"
              className="w-[150px] py-2 px-4 rounded-lg cursor-pointer bg-white text-primary border hover:brightness-75 transition"
            >
              سجل الان معنا
            </Link>
            <Link
              to="/blog"
              className="w-[150px] py-2 px-4 rounded-lg cursor-pointer bg-primary text-white border hover:brightness-75 transition"
            >
              المدونة
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
