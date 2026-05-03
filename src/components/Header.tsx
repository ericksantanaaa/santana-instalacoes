import { useState, useEffect } from "react";
import { Button } from "./Button";
import logoImg from "../assets/Logotipo-eletricista-2.png";

export function Header() {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const monitorarScroll = () => {
      setRolou(window.scrollY > 20);
    };

    window.addEventListener("scroll", monitorarScroll);
    return () => window.removeEventListener("scroll", monitorarScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-8 flex justify-between items-center ${
        rolou
          ? "bg-[#111111]/90 backdrop-blur-md py-4 border-b border-gray-800 shadow-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="flex items-center gap-2">
        <img
          src={logoImg}
          alt="Logo Eletricista"
          className={`transition-all duration-300 drop-shadow-[0_0_15px_rgba(253,215,28,0.4)] ${
            rolou ? "h-10" : "h-14"
          }`}
        />
        <span className="text-white text-xl font-bold tracking-wide">
          Eletricista.
        </span>
      </div>

      <nav className="hidden md:flex gap-8 text-gray-400 font-medium">
        <a href="#" className="hover:text-[#FDD71C] transition-colors">
          Serviços
        </a>
        <a href="#" className="hover:text-[#FDD71C] transition-colors">
          Portfólio
        </a>
        <a href="#" className="hover:text-[#FDD71C] transition-colors">
          Especializações
        </a>
        <a href="#" className="hover:text-[#FDD71C] transition-colors">
          Contato
        </a>
      </nav>

      <div className={`transition-all ${rolou ? "scale-90" : "scale-100"}`}>
        <Button texto="Pedir Orçamento" variante="secundario" />
      </div>
    </header>
  );
}
