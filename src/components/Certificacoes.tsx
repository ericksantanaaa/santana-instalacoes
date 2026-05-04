import { useState, useEffect, useRef } from "react";

export function Certificacoes() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.1 },
    );

    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  const certificados = [
    {
      titulo: "NR-10",
      subtitulo: "SEGURANÇA EM ELETRICIDADE",
      descricao:
        "Certificado em instalações e serviços em eletricidade conforme norma regulamentadora.",
      icone: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-shield-check w-7 h-7 text-primary-foreground"
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
          <path d="m9 12 2 2 4-4"></path>
        </svg>
      ),
    },
    {
      titulo: "NR-35",
      subtitulo: "TRABALHO EM ALTURA",
      descricao:
        "Habilitado para serviços em postes, telhados e estruturas elevadas com segurança.",
      icone: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-award w-7 h-7 text-primary-foreground"
        >
          <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
          <circle cx="12" cy="8" r="6"></circle>
        </svg>
      ),
    },
    {
      titulo: "Energia Solar",
      subtitulo: "SISTEMAS FOTOVOLTAICOS",
      descricao:
        "Especialização em projeto, instalação e homologação junto à concessionária.",
      icone: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-book-open w-7 h-7 text-primary-foreground"
        >
          <path d="M12 7v14"></path>
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
        </svg>
      ),
    },
    {
      titulo: "Automação",
      subtitulo: "CASA INTELIGENTE",
      descricao:
        "Integração de cenas, iluminação inteligente e controle remoto residencial.",
      icone: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-trophy w-7 h-7 text-primary-foreground"
        >
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
          <path d="M4 22h16"></path>
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
        </svg>
      ),
    },
  ];

  return (
    <section
      id="certificacoes"
      ref={domRef}
      /* Alteramos de bg-black para bg-[#111] para ser o fundo real 
       e removemos o -mx-8 se ele estiver causando conflito de cor com a lateral */
      className={`bg-[#111] px-8 py-24 md:py-32 border-t border-gray-800 transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl text-white font-bold mb-6">
            Certificações que garantem <br /> qualidade
          </h2>
          <p className="text-gray-400 text-lg">
            Formação técnica contínua para entregar serviços dentro das normas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificados.map((cert, index) => (
            <div
              key={index}
              /* bg-[#1A1A1A] para os cards ficarem levemente mais claros que o fundo da seção */
              className="group relative flex gap-6 p-8 bg-[#1A1A1A] border border-gray-800 rounded-lg hover:border-[#FDD71C]/40 transition-colors"
            >
              <div className="shrink-0 w-14 h-14 rounded-md bg-[#FDD71C] flex items-center justify-center shadow-[0_0_20px_rgba(253,215,28,0.3)]">
                {cert.icone}
              </div>

              <div>
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                  <h3 className="text-2xl text-white font-bold">
                    {cert.titulo}
                  </h3>
                  <span className="text-[#FDD71C] text-[10px] font-bold tracking-wider uppercase">
                    {cert.subtitulo}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {cert.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
