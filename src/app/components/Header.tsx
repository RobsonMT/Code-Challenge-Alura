"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header: React.FC = () => {
  const pathname = usePathname();
  return (
    <header className="max-w-6xl mx-auto flex justify-between items-center py-6 px-4">
      <div className="flex items-center text-xl font-bold text-[#284260] space-x-2">
        <span className="text-2xl font-light">&lt;&gt;</span>
        <span>FERNANDA MASCHETI</span>
      </div>
      <nav role="navigation" aria-label="Navegação Principal">
        <ul className="flex space-x-6">
          <li>
            <Link
              href="/"
              className={`${
                pathname === "/" ? "text-cyan-500" : "text-gray-900"
              } font-semibold hover:text-cyan-500 transition`}
            >
              Início
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className={`${
                pathname.includes("/posts/") ? "text-cyan-500" : "text-gray-900"
              } font-semibold hover:text-cyan-500 transition`}
            >
              Blog
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
