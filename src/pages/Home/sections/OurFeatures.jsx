import { TbLogin } from "react-icons/tb";
import SectionTitle from "../../../components/common/SectionTitle";

const OurFeatures = () => {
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
      <SectionTitle
        title={"المميزات"}
        subtitle={"منصة تتبع خاصة بك"}
        description={
          "كل ما تحتاجة لمساعدتك على بناء منصة تتبع خاصة بك ليست مجرد أدوات، إنها منصة متكاملة لإدارة الأسطول"
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {list.map((item) => (
          <div
            key={item.id}
            className="space-y-2 border border-border rounded-xl p-4"
          >
            <div className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-black">{item.title}</h3>
            <p className="text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurFeatures;
