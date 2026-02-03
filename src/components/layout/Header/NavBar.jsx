import { Link, NavLink, useLocation } from "react-router-dom";

const NavBar = ({ links }) => {
  const location = useLocation();

  return (
    <nav className="items-center gap-6 hidden lg:flex">
      {links.map((link) => {
        const isHashLink = link.href.includes("#");
        const isActive = isHashLink
          ? location.pathname + location.hash === link.href
          : false;

        return isHashLink ? (
          <Link
            to={link.href}
            key={link.id}
            className={`navLink ${isActive ? "active" : ""}`}
          >
            {link.name}
          </Link>
        ) : (
          <NavLink to={link.href} key={link.id} className="navLink">
            {link.name}
          </NavLink>
        );
      })}
    </nav>
  );
};

export default NavBar;
