import { useState } from "react";
import image from "../../../assets/images/image.png";
import SectionTitle from "../../../components/common/SectionTitle";
import { FiMinus } from "react-icons/fi";

const FAQS = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      id: 1,
      question: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
      answer: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
    },
    {
      id: 2,
      question: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
      answer: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
    },
    {
      id: 3,
      question: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
      answer: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
    },
    {
      id: 4,
      question: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
      answer: "كيف يمكنني البدء في استخدام منصة فيو كار ؟",
    },
  ];

  return (
    <section id="Faqs" className="sectionPadding bg-gray-100">
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-8 gap-8 items-start container xl:max-w-7xl mx-auto">
        {/* ===== Image ===== */}
        <div className="relative hidden lg:block lg:col-span-2 xl:col-span-3 aspect-square">
          <img
            src={image}
            alt="faq"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

        {/* ===== Accordion ===== */}
        <div className="lg:col-span-3 xl:col-span-5 space-y-4 lg:space-y-8">
          <SectionTitle
            title={"المميزات"}
            subtitle={"منصة تتبع خاصة بك"}
            description={
              "كل ما تحتاجة لمساعدتك على بناء منصة تتبع خاصة بك ليست مجرد أدوات، إنها منصة متكاملة لإدارة الأسطول"
            }
          />

          <div className="space-y-3">
            {faqs.map((item, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden border border-border"
              >
                {/* Question */}
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between p-4 cursor-pointer text-black"
                >
                  <span className="font-medium flex-1 text-start">
                    {item.question}
                  </span>

                  <div className="relative w-6 h-6 text-xl">
                    <FiMinus
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 duration-300 ${activeIndex === index ? "rotate-0" : "rotate-90"}`}
                    />
                    <FiMinus
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
                    />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`px-4 bg-white text-sm leading-relaxed transition-all duration-300 ${
                    activeIndex === index
                      ? "max-h-52 py-2 overflow-y-auto"
                      : "max-h-0 overflow-hidden"
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQS;
