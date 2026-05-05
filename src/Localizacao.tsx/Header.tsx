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
          ? "bg-[#111111]/90 backdrop-blur-md py-3 border-b border-gray-800 shadow-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="relative flex items-center h-full min-w-[250px]">
        <a
          href="#"
          className="absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-300"
        >
          <img
            src={logoImg}
            alt="Santana Instalações"
            /* Adicionamos w-auto e min-w para a imagem não sumir */
            className={`transition-all duration-300 object-contain w-auto max-w-none ${
              rolou ? "h-11" : "h-16"
            }`}
          />
        </a>
      </div>
      <nav className="hidden md:flex gap-8 text-gray-400 font-medium">
        <a href="#servicos" className="hover:text-[#FDD71C] transition-colors">
          Serviços
        </a>
        <a href="#portfolio" className="hover:text-[#FDD71C] transition-colors">
          Portfólio
        </a>
        <a
          href="#certificacoes"
          className="hover:text-[#FDD71C] transition-colors"
        >
          Especializações
        </a>
        <a href="#contato" className="hover:text-[#FDD71C] transition-colors">
          Contato
        </a>
      </nav>

      <div className={`transition-all ${rolou ? "scale-90" : "scale-100"}`}>
        <Button texto="Pedir Orçamento" variante="secundario" />
      </div>
    </header>
  );
}
