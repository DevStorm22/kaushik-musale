import { useState } from "react";
import menu from "../../assets/Others/menu.png";

function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Work", path: "/work" },
    { name: "Contact", path: "/contact" },
    { name: "Achievements", path: "/achievements" },
    { name: "Devstorm", path: "/devstorm" },
  ];

  return (
    <nav className="flex shrink-0 flex-col items-end">
      {/* Mobile hamburger */}
      <button
        type="button"
        className="flex size-10 items-center justify-center md:hidden"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close Menu" : "Open Menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <span className="text-3xl leading-none text-white">×</span>
        ) : (
          <img src={menu} alt="Menu" className="size-8 object-contain" />
        )}
      </button>

      {/* Navigation links */}
      <ul
        className={`
          ${isOpen ? "flex" : "hidden"}
          flex-col items-end gap-2 p-2 text-white md:flex md:flex-row md:items-center md:text-2xl md:gap-2 md:p-0
        `}
      >
        {navLinks.map((link) => (
          <li key={link.name}>
            <a
              href={link.path}
              className="
                block rounded-lg px-4 py-2
                transition-colors duration-200
                hover:bg-white hover:text-[#084ba5]
                md:p-3
              "
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavigationBar;
