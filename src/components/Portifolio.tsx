import { useState, useEffect, useRef } from "react";

export function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  const projetosOriginais = [
    {
      categoria: "ILUMINAÇÃO",
      titulo: "Design em LED",
      descricao: "Projeto luminotécnico completo em sala de estar.",
      imagem:
        "https://images.unsplash.com/photo-1553095066-5014bc7b7f2d?q=80&w=1000",
    },
    {
      categoria: "COMERCIAL",
      titulo: "Infra elétrica comercial",
      descricao:
        "Eletrocalhas e cabeamento estruturado em loja de grande porte.",
      imagem:
        "https://images.unsplash.com/photo-1558402529-d2638a7023e9?q=80&w=1000",
    },
    {
      categoria: "SOLAR",
      titulo: "Sistema fotovoltaico 5kWp",
      descricao: "Instalação completa em telhado residencial com homologação.",
      imagem:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1000",
    },
    {
      categoria: "INDUSTRIAL",
      titulo: "Manutenção Painéis",
      descricao: "Manutenção preventiva e corretiva em quadros industriais.",
      imagem:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000",
    },
    {
      categoria: "RESIDENCIAL",
      titulo: "Reforma Geral",
      descricao: "Troca de fiação e atualização de padrão de entrada.",
      imagem:
        "https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=1000",
    },
    {
      categoria: "AUTOMAÇÃO",
      titulo: "Casa Inteligente",
      descricao: "Controle de iluminação e acesso via smartphone.",
      imagem:
        "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000",
    },
  ];

  const projetos = [
    ...projetosOriginais.slice(-2),
    ...projetosOriginais,
    ...projetosOriginais.slice(0, 2),
  ];

  const [slideAtivo, setSlideAtivo] = useState(2);
  const [comAnimacao, setComAnimacao] = useState(true);

  const proximoSlide = () => {
    setComAnimacao(true);
    setSlideAtivo((prev) => prev + 1);
  };

  const slideAnterior = () => {
    setComAnimacao(true);
    setSlideAtivo((prev) => prev - 1);
  };

  // Temporizador automático de 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      proximoSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [slideAtivo]);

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

  useEffect(() => {
    const totalReal = projetosOriginais.length;
    if (slideAtivo === totalReal + 2) {
      setTimeout(() => {
        setComAnimacao(false);
        setSlideAtivo(2);
      }, 700);
    }
    if (slideAtivo === 1) {
      setTimeout(() => {
        setComAnimacao(false);
        setSlideAtivo(totalReal + 1);
      }, 700);
    }
  }, [slideAtivo, projetosOriginais.length]);

  return (
    <section
      id="portifolio"
      ref={domRef}
      className={`bg-[#151515] -mx-8 px-8 py-32 border-t border-gray-800 overflow-hidden transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-1">
          <div>
            <h2 className="text-4xl md:text-5xl text-white font-bold mb-4">
              Projetos, obras e curiosidades
            </h2>
            <p className="text-gray-400 text-lg">
              Cada instalação é uma assinatura. Veja alguns trabalhos entregues.
            </p>
          </div>

          <div className="hidden md:flex gap-2">
            <button
              onClick={slideAnterior}
              className="p-4 border border-gray-800 text-white hover:bg-[#FDD71C] hover:text-black transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={proximoSlide}
              className="p-4 border border-gray-800 text-white hover:bg-[#FDD71C] hover:text-black transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative h-[550px] flex items-center justify-center">
          <div
            className={`flex ${comAnimacao ? "transition-transform duration-700 ease-in-out" : ""}`}
            style={{
              transform: `translateX(calc(-${slideAtivo * 33.333}% + 33.333%))`,
            }}
          >
            {projetos.map((p, i) => {
              const estaAtivo = slideAtivo === i;
              return (
                <div
                  key={i}
                  className={`min-w-[100%] md:min-w-[33.333%] max-w-[420px] px-6 transition-all duration-700 ease-in-out ${
                    estaAtivo
                      ? "scale-100 z-10 opacity-100"
                      : "scale-90 opacity-40 blur-[1px]"
                  }`}
                >
                  <div className="bg-[#1A1A1A] rounded-sm overflow-hidden border border-gray-800 shadow-2xl">
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={p.imagem}
                        className="w-full h-full object-cover"
                        alt={p.titulo}
                      />
                      <span className="absolute top-3 left-3 bg-[#FDD71C] text-black text-[9px] font-bold px-2 py-1">
                        {p.categoria}
                      </span>
                    </div>
                    <div className="p-7">
                      <h3
                        className={`text-lg font-bold mb-2 transition-colors ${estaAtivo ? "text-[#FDD71C]" : "text-white"}`}
                      >
                        {p.titulo}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {p.descricao}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {projetosOriginais.map((_, i) => {
            const indiceRealAtivo =
              (((slideAtivo - 2) % projetosOriginais.length) +
                projetosOriginais.length) %
              projetosOriginais.length;
            return (
              <div
                key={i}
                onClick={() => {
                  setComAnimacao(true);
                  setSlideAtivo(i + 2);
                }}
                className={`h-1 cursor-pointer transition-all duration-300 ${indiceRealAtivo === i ? "w-12 bg-[#FDD71C]" : "w-3 bg-gray-800"}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
