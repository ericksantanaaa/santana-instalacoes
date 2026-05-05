import { useState, useEffect, useRef } from "react";
import {
  IconeCasa,
  IconePredio,
  IconeIndustria,
  IconeSol,
  IconeCarregador,
  IconeLampada,
  IconeChave,
  IconeChip,
} from "./Features";

export function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  const servicos = [
    {
      icone: <IconeCasa />,
      titulo: "Instalações Residenciais",
      descricao:
        "Projetos completos, reformas e adequação de quadros para sua casa.",
    },
    {
      icone: <IconePredio />,
      titulo: "Comercial & Predial",
      descricao: "Lojas, escritórios e condomínios com infraestrutura segura.",
    },
    {
      icone: <IconeIndustria />,
      titulo: "Industrial",
      descricao: "Painéis, motores e manutenção de média e baixa tensão.",
    },
    {
      icone: <IconeSol />,
      titulo: "Energia Solar",
      descricao: "Dimensionamento e instalação de sistemas fotovoltaicos.",
    },
    {
      icone: <IconeCarregador />,
      titulo: "Carregador Veicular",
      descricao: "Wallbox para carros elétricos com infraestrutura adequada.",
    },
    {
      icone: <IconeLampada />,
      titulo: "Iluminação & LED",
      descricao: "Projetos luminotécnicos, sancas e iluminação inteligente.",
    },
    {
      icone: <IconeChave />,
      titulo: "Manutenção Corretiva",
      descricao: "Diagnóstico e reparo rápido de falhas e curtos.",
    },
    {
      icone: <IconeChip />,
      titulo: "Automação Residencial",
      descricao: "Casa inteligente, persianas, cenas e controle por app.",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 },
    );

    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <section
      id="servicos"
      ref={domRef}
      className={`py-24 md:py-32 bg-[#111111] px-8 transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl text-white font-bold leading-tight mb-6">
            Tipos de serviço para <br />
            <span className="text-white">qualquer demanda</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicos.map((servico, index) => (
            <div
              key={index}
              className="group bg-[#1A1A1A] border border-gray-800 p-8 rounded-lg transition-all duration-300 hover:border-[#FDD71C]/50 hover:bg-[#222]"
            >
              <div className="mb-8 text-[#FDD71C] group-hover:scale-110 transition-transform origin-left">
                {servico.icone}
              </div>
              <h3 className="text-white text-xl font-bold mb-4 group-hover:text-[#FDD71C] transition-colors">
                {servico.titulo}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {servico.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
