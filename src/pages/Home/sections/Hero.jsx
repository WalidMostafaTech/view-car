import image from "../../../assets/images/map-img.png";
import { IoLocationOutline } from "react-icons/io5";

const Hero = () => {
  return (
    <section className="bg-primary-light">
      <div className="container sectionPadding">
        <div className="flex flex-col items-center justify-center gap-4 text-center max-w-xl m-auto">
          <h2 className="text-4xl font-bold text-primary">فيو كار</h2>
          <h3 className="text-3xl font-semibold text-black">
            منصتك لإدارة وتتبع المركبات
          </h3>
          <p>
            نظام احترافي متكامل يساعدك على مراقبة أسطولك من المركبات وإدارته
            بكفاءة عالية، مع تتبع مباشر وتقارير تفصيلية
          </p>

          <button className="mainBtn">سجل الان معنا</button>
        </div>

        <div className="mt-8 relative">
          <div className="w-9/12 mx-auto h-[250px] md:h-[500px] p-4 md:p-8 bg-linear-to-b from-primary/80 to-primary/20 rounded-3xl">
            <img
              src={image}
              alt="hero"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="absolute -top-4 end-4 flex items-start gap-2 bg-white rounded-xl py-2 px-3 w-[150px]">
            <div className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center">
              <IoLocationOutline />
            </div>

            <div>
              <p className="font-bold text-xs text-black">تتبع مباشر</p>
              <span className="text-[10px]">كل ثانية</span>
            </div>
          </div>

          <div className="absolute -bottom-4 start-4 flex items-start gap-2 bg-white rounded-xl py-2 px-3 w-[150px]">
            <div className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center">
              <IoLocationOutline />
            </div>

            <div>
              <p className="font-bold text-xs text-black">تتبع مباشر</p>
              <span className="text-[10px]">كل ثانية</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
