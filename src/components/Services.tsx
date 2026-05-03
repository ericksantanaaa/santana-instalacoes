import { 
  IconeCasa, IconePredio, IconeIndustria, IconeSol, 
  IconeCarregador, IconeLampada, IconeChave, IconeChip 
} from "./features";

export function Services() {
  const servicos = [
    { icone: <IconeCasa />, titulo: "Instalações Residenciais", descricao: "Projetos completos, reformas e adequação de quadros para sua casa." },
    { icone: <IconePredio />, titulo: "Comercial & Predial", descricao: "Lojas, escritórios e condomínios com infraestrutura segura." },
    { icone: <IconeIndustria />, titulo: "Industrial", descricao: "Painéis, motores e manutenção de média e baixa tensão." },
    { icone: <IconeSol />, titulo: "Energia Solar", descricao: "Dimensionamento e instalação de sistemas fotovoltaicos." },
    { icone: <IconeCarregador />, titulo: "Carregador Veicular", descricao: "Wallbox para carros elétricos com infraestrutura adequada." },
    { icone: <IconeLampada />, titulo: "Iluminação & LED", descricao: "Projetos luminotécnicos, sancas e iluminação inteligente." },
    { icone: <IconeChave />, titulo: "Manutenção Corretiva", descricao: "Diagnóstico e reparo rápido de falhas e curtos." },
    { icone: <IconeChip />, titulo: "Automação Residencial", descricao: "Casa inteligente, persianas, cenas e controle por app." }
  ];

  return (
    <section className="mt-40 mb-20">
      <div className="mb-16">
        <h2 className="text-5xl md:text-6xl text-white font-bold leading-tight mb-6">
          Tipos de serviço para <br />
          <span className="text-white">qualquer demanda</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {servicos.map((servico, index) => (
          <div key={index} className="group bg-[#1A1A1A] border border-gray-800 p-8 rounded-xl transition-all duration-300 hover:border-[#FDD71C]/50 hover:bg-[#222]">
            <div className="mb-8 text-[#FDD71C] group-hover:scale-110 transition-transform">{servico.icone}</div>
            <h3 className="text-white text-xl font-bold mb-4 group-hover:text-[#FDD71C] transition-colors">{servico.titulo}</h3>
            <p className="text-gray-400 text-sm">{servico.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}