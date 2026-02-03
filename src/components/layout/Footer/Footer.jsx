import logo from "../../../assets/images/logo/logo-white.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { id: 1, name: "الرئيسية", href: "/" },
    { id: 2, name: "من نحن", href: "/about-us" },
    { id: 3, name: "مزايانا", href: "/#Features" },
    { id: 4, name: "الاسئلة الشائعة", href: "/#Faqs" },
    { id: 6, name: "اتصل بنا", href: "/#Contact" },
  ];

  const privacyLinks = [
    { id: 1, name: "سياسة الخصوصية", href: "/privacy" },
    { id: 2, name: "الشروط والاحكام", href: "/terms" },
    { id: 3, name: "اتفاقية المستخدم", href: "/user-agreement" },
  ];

  return (
    <footer className="bg-primary">
      <div className="container text-white grid grid-cols-1 lg:grid-cols-7 gap-8 lg:gap-16 py-8 lg:py-16">
        {/* Logo & Description */}
        <div className="space-y-3 lg:col-span-3">
          <img src={logo} alt="logo" className="w-40" />

          <h2 className="text-3xl font-bold">فيو كار</h2>

          <h4 className="text-xl font-semibold">منصتك لإدارة وتتبع المركبات</h4>

          <p className="leading-relaxed text-sm">
            نظام احترافي متكامل يساعدك على مراقبة أسطولك من المركبات وإدارته
            بكفاءة عالية، مع تتبع مباشر وتقارير تفصيلية
          </p>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="font-bold mb-2 lg:mb-4 text-lg">المنصة</h4>

          <ul className="space-y-1">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.href}
                  className="hover:underline transition text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="font-bold mb-2 lg:mb-4 text-lg">الخصوصية</h4>

          <ul className="space-y-1">
            {privacyLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.href}
                  className="hover:underline transition text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
