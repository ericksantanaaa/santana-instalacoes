import logoImg from "../assets/Logotipo-eletricista-1.png";

export function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800 px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* LADO ESQUERDO: LOGOTIPO SOLICITADO */}
        <div className="flex items-center">
          <img 
            src={logoImg} 
            alt="Santana Instalações" 
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* CENTRO: COPYRIGHT ATUALIZADO */}
        <div className="text-gray-500 text-sm text-center">
          <p>© {anoAtual} Santana Instalações. Todos os direitos reservados.</p>
        </div>

        {/* LADO DIREITO: LINKS RÁPIDOS */}
        <nav className="flex gap-6 text-gray-500 text-sm font-medium">
          <a href="#contato" className="hover:text-[#FDD71C] transition-colors">
            Orçamento
          </a>
          <a href="#localizacao" className="hover:text-[#FDD71C] transition-colors">
            Contato
          </a>
        </nav>

      </div>
    </footer>
  );
}