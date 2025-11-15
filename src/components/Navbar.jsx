import { Link } from "react-router-dom";

import { useState } from "react";

import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const navItems = [
    "Home",
    "Skills",
    "Projects",
    "Certificates",
    "Experience",
    "Education",
    "Contact",
  ];
  return (
    <nav className="fixed top-0 left-1/2 transform -translate-x-1/2 z-50 mt-1 backdrop-blur-md px-6 py-3 flex border rounded-full whitespace-nowrap">
      <ul className="flex gap-6 items-center">
        <Link href="#home" className="font-bold text-lg tracking-wide">
          Ibrahim Saad
        </Link>

        {navItems.map((item) => (
          <li key={item}>
            <Link
              href={`#${item.toLowerCase()}`}
              className="text-black hover:text-primary transition-colors duration-300"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
