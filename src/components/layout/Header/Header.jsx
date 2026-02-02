import { useState } from "react";
import logo from "../../../assets/images/logo/logo.png";
import NavBar from "./NavBar";
import MobileNav from "./MobileNav";
import { TbMenuDeep } from "react-icons/tb";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { t } = useTranslation();

  const links = [
    { id: 1, name: "الرئيسية", href: "/" },
    { id: 2, name: "من نحن", href: "/about-us" },
    { id: 3, name: "مزايانا", href: "/#Features" },
    { id: 4, name: "الاسئلة الشائعة", href: "/#Faqs" },
    { id: 5, name: "سياسة الخصوصية", href: "/privacy" },
    { id: 6, name: "اتصل بنا", href: "/#Contact" },
  ];

  return (
    <>
      <header className="bg-background py-4 sticky top-0 z-50 shadow-md">
        <div className="container flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-28 lg:w-36" />
          </Link>

          {/* Mobile menu */}
          <button
            onClick={() => setIsOpen(true)}
            className="text-2xl lg:hidden text-primary cursor-pointer border border-myGold p-1 rounded"
          >
            <TbMenuDeep />
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:block">
            <NavBar links={links} />
          </div>

          <div className="items-center gap-2 hidden lg:flex">
            <LanguageSwitcher />

            <Link
              onClick={() => setIsOpen(false)}
              to="/"
              target="_blank"
              className="mainBtn"
            >
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <MobileNav
        links={links}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        t={t}
      />
    </>
  );
};

export default Header;
