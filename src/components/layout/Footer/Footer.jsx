import logo from "../../../assets/images/logo/logo-white.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Footer = () => {
  const { setting } = useSelector((state) => state.setting);
  const { t } = useTranslation();

  // Quick Links
  const quickLinks = [
    { id: 1, name: t("footer.quickLinks.home"), href: "/" },
    { id: 2, name: t("footer.quickLinks.about"), href: "/about-us" },
    { id: 3, name: t("footer.quickLinks.features"), href: "/#Features" },
    { id: 4, name: t("footer.quickLinks.faqs"), href: "/#Faqs" },
    { id: 5, name: t("footer.quickLinks.contact"), href: "/#Contact" },
  ];

  // Privacy Links
  const privacyLinks = [
    { id: 1, name: t("footer.privacyLinks.privacyPolicy"), href: "/privacy" },
    { id: 2, name: t("footer.privacyLinks.terms"), href: "/terms" },
    {
      id: 3,
      name: t("footer.privacyLinks.userAgreement"),
      href: "/user-agreement",
    },
  ];

  return (
    <motion.footer
      className="bg-primary"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <motion.div
        className="container text-white grid grid-cols-1 lg:grid-cols-7 gap-8 lg:gap-16 py-8 lg:py-16"
        variants={containerVariants}
      >
        {/* Logo & Description */}
        <motion.div className="space-y-3 lg:col-span-3" variants={fadeUp}>
          <motion.img
            loading="lazy"
            src={logo}
            alt="logo"
            className="w-40"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          />
          <h2 className="text-3xl font-bold">{setting?.footer?.title}</h2>
          <h4 className="text-xl font-semibold">{setting?.footer?.subtitle}</h4>
          <p className="leading-relaxed text-sm">
            {setting?.footer?.paragraph}
          </p>
        </motion.div>

        {/* Platform Links */}
        <motion.div className="lg:col-span-2" variants={fadeUp}>
          <h4 className="font-bold mb-2 lg:mb-4 text-lg">
            {t("footer.platform")}
          </h4>

          <ul className="space-y-1">
            {quickLinks.map((link) => (
              <motion.li key={link.id}>
                <Link
                  to={link.href}
                  className="hover:underline transition text-sm inline-block"
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Privacy Links */}
        <motion.div className="lg:col-span-2" variants={fadeUp}>
          <h4 className="font-bold mb-2 lg:mb-4 text-lg">
            {t("footer.privacy")}
          </h4>

          <ul className="space-y-1">
            {privacyLinks.map((link) => (
              <motion.li key={link.id}>
                <Link
                  to={link.href}
                  className="hover:underline transition text-sm inline-block"
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
