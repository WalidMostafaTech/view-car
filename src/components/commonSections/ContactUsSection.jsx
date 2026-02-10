import { useState } from "react";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { sendContact } from "../../api/mainServices";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import image from "../../assets/images/image.png";
import SectionTitle from "../common/SectionTitle";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const slideFromRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const ContactUsSection = () => {
  const { t } = useTranslation();
  const { setting } = useSelector((state) => state.setting);

  const contactsList = [
    {
      id: 1,
      title: t("ContactUsSection.contacts.email"),
      description: setting?.email,
      icon: <HiOutlineMail />,
      link: `mailto:${setting?.email || ""}`.replace(/\s/g, ""),
    },
    {
      id: 2,
      title: t("ContactUsSection.contacts.phone"),
      description: setting?.phone,
      icon: <FiPhone />,
      link: `tel:${(setting?.phone || "").replace(/\s/g, "")}`.replace(
        /\s/g,
        "",
      ),
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "966",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("ContactUsSection.errors.name");
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t("ContactUsSection.errors.phoneRequired");
    } else if (formData.phone.replace(/\D/g, "").length < 11) {
      newErrors.phone = t("ContactUsSection.errors.phoneInvalid");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("ContactUsSection.errors.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t("ContactUsSection.errors.emailInvalid");
    }

    if (!formData.message.trim()) {
      newErrors.message = t("ContactUsSection.errors.message");
    }

    return newErrors;
  };

  const { mutate, isPending } = useMutation({
    mutationFn: sendContact,
    onSuccess: () => {
      setFeedback({
        type: "success",
        message: t("ContactUsSection.feedback.success"),
      });

      setFormData({
        name: "",
        phone: "966",
        email: "",
        message: "",
      });

      setErrors({});
    },
    onError: () => {
      setFeedback({
        type: "error",
        message: t("ContactUsSection.feedback.error"),
      });
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setFeedback(null);
    mutate({
      ...formData,
      phone: `+${formData.phone}`,
    });
  };

  return (
    <motion.section
      id="Contact"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="sectionPadding container xl:max-w-7xl mx-auto space-y-4 lg:space-x-8"
    >
      <SectionTitle
        title={t("ContactUsSection.title")}
        subtitle={t("ContactUsSection.subtitle")}
        description={t("ContactUsSection.description")}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.form
          onSubmit={handleSubmit}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4 content-center"
        >
          <motion.div variants={fadeUp}>
            <label htmlFor="name" className="text-black inline-block mb-1">
              {t("ContactUsSection.labels.name")}
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder={t("ContactUsSection.placeholders.name")}
              value={formData.name}
              onChange={handleChange}
              className={`text-black w-full p-2 rounded-lg outline-none border-none duration-300 ${
                errors.name
                  ? "ring-red-700 ring-2"
                  : "ring-border ring-1 focus:ring-2 focus:ring-primary"
              }`}
            />
            {errors.name && (
              <p className="text-red-700 text-xs mt-2">{errors.name}</p>
            )}
          </motion.div>

          <motion.div variants={fadeUp}>
            <label htmlFor="email" className="text-black inline-block mb-1">
              {t("ContactUsSection.labels.email")}
            </label>
            <input
              type="text"
              name="email"
              id="email"
              placeholder={t("ContactUsSection.placeholders.email")}
              value={formData.email}
              onChange={handleChange}
              className={`text-black w-full p-2 rounded-lg outline-none border-none duration-300 ${
                errors.email
                  ? "ring-red-700 ring-2"
                  : "ring-border ring-1 focus:ring-2 focus:ring-primary"
              }`}
            />
            {errors.email && (
              <p className="text-red-700 text-xs mt-2">{errors.email}</p>
            )}
          </motion.div>

          <motion.div variants={fadeUp}>
            <label className="text-black inline-block mb-1">
              {t("ContactUsSection.labels.phone")}
            </label>
            <div
              dir="ltr"
              className={`rounded-lg ${
                errors.phone
                  ? "ring-red-700 ring-2"
                  : "ring-border ring-1 focus-within:ring-2 focus-within:ring-primary"
              }`}
            >
              <PhoneInput
                country={"sa"}
                value={formData.phone}
                placeholder={t("ContactUsSection.placeholders.phone")}
                onChange={(phone) => {
                  setFormData((prev) => ({ ...prev, phone }));
                  if (errors.phone)
                    setErrors((prev) => ({ ...prev, phone: "" }));
                }}
                inputProps={{
                  name: "phone",
                  required: true,
                }}
                containerClass="!w-full"
                inputClass="!w-full !text-black !border-none !rounded-lg !h-[42px]"
                buttonClass="!bg-myDark !border-none hover:bg-myDark-2! rounded-l-lg!"
                dropdownClass="!bg-myDark !text-gray-700"
              />
            </div>
            {errors.phone && (
              <p className="text-red-700 text-xs mt-2">{errors.phone}</p>
            )}
          </motion.div>

          <motion.div variants={fadeUp}>
            <label htmlFor="message" className="text-black inline-block mb-1">
              {t("ContactUsSection.labels.message")}
            </label>
            <textarea
              name="message"
              id="message"
              placeholder={t("ContactUsSection.placeholders.message")}
              value={formData.message}
              onChange={handleChange}
              className={`text-black w-full p-2 rounded-lg outline-none border-none min-h-26 duration-300 ${
                errors.message
                  ? "ring-red-700 ring-2"
                  : "ring-border ring-1 focus:ring-2 focus:ring-primary"
              }`}
            />
            {errors.message && (
              <p className="text-red-700 text-xs mt-2">{errors.message}</p>
            )}
          </motion.div>

          <motion.div variants={fadeUp}>
            <button className="mainBtn w-full" disabled={isPending}>
              {isPending
                ? t("ContactUsSection.buttons.sending")
                : t("ContactUsSection.buttons.send")}
            </button>
          </motion.div>

          {feedback && (
            <motion.div
              variants={fadeUp}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-3 rounded-lg text-sm text-center wrap-break-word ${
                feedback.type === "success"
                  ? "bg-green-700/15 text-green-700 border border-green-700"
                  : "bg-red-700/15 text-red-700 border border-red-700"
              }`}
            >
              {feedback.message}
            </motion.div>
          )}
        </motion.form>

        <div className="space-y-4">
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="aspect-[3/2] hidden lg:block rounded-2xl overflow-hidden bg-white"
          >
            <img
              loading="lazy"
              src={image}
              alt="map"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="flex flex-wrap items-center gap-6">
            {contactsList.map((item) => (
              <motion.div
                key={item.id}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to={item.link}
                  target="_blank"
                  className="flex items-center gap-2 bg-white"
                >
                  <div className="w-8 h-8 bg-primary-light text-primary text-xl rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div className="space-y-2 leading-0">
                    <p className="font-bold text-xs text-black">{item.title}</p>
                    <span className="text-[12px]">{item.description}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactUsSection;
