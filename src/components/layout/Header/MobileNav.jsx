import { IoMdClose } from "react-icons/io";
import { Link, NavLink, useLocation } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import { FaCar } from "react-icons/fa";

const MobileNav = ({ links, isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-[999] transition-opacity
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 h-full w-64 bg-background z-[9999]
          transform transition-all duration-300
          ${isOpen ? "end-0" : "-end-full"}`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            className="text-xl text-white bg-primary cursor-pointer p-1 rounded-full"
          >
            <IoMdClose />
          </button>
        </div>

        <nav className="flex flex-col px-4">
          {links.map((link) => {
            const isHashLink = link.href.includes("#");
            const isActive = isHashLink
              ? location.pathname + location.hash === link.href
              : false;

            return isHashLink ? (
              <Link
                key={link.id}
                to={link.href}
                onClick={onClose}
                className={`mobileNavLink ${isActive ? "active" : ""}`}
              >
                <span>{link.name}</span>
                <FaCar />
              </Link>
            ) : (
              <NavLink
                key={link.id}
                to={link.href}
                onClick={onClose}
                className="mobileNavLink"
              >
                <span>{link.name}</span>
                <FaCar />
              </NavLink>
            );
          })}
        </nav>

        <div className="flex flex-col gap-3 p-4">
          <LanguageSwitcher />

          <Link onClick={onClose} to="/" target="_blank" className="mainBtn">
            تسجيل الدخول
          </Link>
        </div>
      </aside>
    </>
  );
};

export default MobileNav;
