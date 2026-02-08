import { useState } from "react";
import logo from "../../../assets/images/logo/logo.png";
import NavBar from "./NavBar";
import MobileNav from "./MobileNav";
import { TbMenuDeep } from "react-icons/tb";
import { Link } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

const headerVariants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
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

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setting } = useSelector((state) => state.setting);

  const loginLink = setting?.login_url;

  const { t } = useTranslation();

  const links = [
    { id: 1, name: t("header.home"), href: "/" },
    { id: 2, name: t("header.about"), href: "/about-us" },
    { id: 3, name: t("header.features"), href: "/#Features" },
    { id: 4, name: t("header.faqs"), href: "/#Faqs" },
    { id: 5, name: t("header.privacy"), href: "/privacy" },
    { id: 6, name: t("header.contact"), href: "/#Contact" },
  ];

  return (
    <>
      <motion.header
        className="bg-background py-4 sticky top-0 z-50 shadow-md"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="container flex items-center justify-between"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeScale}>
            <Link to="/" className="flex items-center gap-3">
              <motion.img
                loading="lazy"
                src={logo}
                alt="Logo"
                className="w-28 lg:w-36"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </Link>
          </motion.div>

          {/* Mobile menu */}
          <motion.button
            onClick={() => setIsOpen(true)}
            className="text-3xl lg:hidden text-primary cursor-pointer"
            whileHover={{ scale: 1.2 }}
          >
            <TbMenuDeep />
          </motion.button>

          {/* Desktop nav */}
          <motion.div className="hidden lg:block" variants={fadeScale}>
            <NavBar links={links} />
          </motion.div>

          <motion.div
            className="items-center gap-2 hidden lg:flex"
            variants={fadeScale}
          >
            <LanguageSwitcher />

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                onClick={() => setIsOpen(false)}
                to={loginLink}
                target="_blank"
                className="mainBtn"
              >
                {t("login")}
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Mobile Sidebar */}
      <MobileNav
        links={links}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        loginLink={loginLink}
        t={t}
      />
    </>
  );
};

export default Header;
