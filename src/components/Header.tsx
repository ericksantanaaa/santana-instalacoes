import { Button } from "./Button";
import logoImg from "../assets/Logotipo-eletricista-2.png";

export function Header() {
  return (
    <header className="w-full py-6 px-8 flex justify-between items center bg-transparent">
      <div className="flex items-center gap-2">
        <img
          src={logoImg}
          alt="Logo Eletricista"
          className="h-14 w-auto object-contain"
        />
        <span className="text-white text-x1 font-bold tracking-wide">
          Eletricista
        </span>
      </div>
      <nav className="hidden md:flex gap-8 text-gray-400 font-medium">
        <a href="#" className="hover:text-white transition-colors">
          Serviços
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Portifolio
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Especializações
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Contato
        </a>
      </nav>
      <div>
        <Button texto="Pedir Orçamento" variante="secundario" />
      </div>
    </header>
  );
}
