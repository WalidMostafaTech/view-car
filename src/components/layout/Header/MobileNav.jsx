import { IoMdClose } from "react-icons/io";
import { Link, NavLink, useLocation } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import { FaCar } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const sidebarVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: {
    x: "100%",
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

const MobileNav = ({ links, isOpen, onClose }) => {
  const location = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[999]"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
          />

          {/* Sidebar */}
          <motion.aside
            className="fixed top-0 h-full w-64 bg-background z-[9999]"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={sidebarVariants}
          >
            <div className="flex justify-end p-4">
              <motion.button
                onClick={onClose}
                className="text-xl text-white bg-primary cursor-pointer p-1 rounded-full"
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.1 }}
              >
                <IoMdClose />
              </motion.button>
            </div>

            <motion.nav
              className="flex flex-col px-4 gap-2"
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {links.map((link) => {
                const isHashLink = link.href.includes("#");
                const isActive = isHashLink
                  ? location.pathname + location.hash === link.href
                  : false;

                return isHashLink ? (
                  <motion.div key={link.id} variants={linkVariants}>
                    <Link
                      to={link.href}
                      onClick={onClose}
                      className={`mobileNavLink ${isActive ? "active" : ""}`}
                    >
                      <span>{link.name}</span>
                      <FaCar />
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div key={link.id} variants={linkVariants}>
                    <NavLink
                      to={link.href}
                      onClick={onClose}
                      className="mobileNavLink"
                    >
                      <span>{link.name}</span>
                      <FaCar />
                    </NavLink>
                  </motion.div>
                );
              })}
            </motion.nav>

            <motion.div
              className="flex flex-col gap-3 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.2 } }}
              exit={{ opacity: 0 }}
            >
              <LanguageSwitcher />

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  onClick={onClose}
                  to="/"
                  target="_blank"
                  className="mainBtn"
                >
                  تسجيل الدخول
                </Link>
              </motion.div>
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileNav;
