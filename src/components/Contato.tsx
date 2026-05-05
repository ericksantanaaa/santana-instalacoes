import { useState, useEffect, useRef } from "react";

export function Contato() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  // Estados para armazenar os dados do formulário
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    servico: "Selecione...",
    endereco: "",
    descricao: "",
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 },
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  // Ajustada a tipagem para evitar o erro de 'deprecated' e melhorar a precisão
  const handleEnviarWhatsapp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Lembre-se de substituir pelo seu número real (DDI + DDD + Número)
    const numeroWhatsApp = "5515988203829"; 

    const mensagem =
      `*Novo Orçamento - Santana Instalações*%0A%0A` +
      `*Nome:* ${formData.nome}%0A` +
      `*Telefone:* ${formData.telefone}%0A` +
      `*Serviço:* ${formData.servico}%0A` +
      `*Endereço:* ${formData.endereco || "Não informado"}%0A` +
      `*Descrição:* ${formData.descricao}`;

    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagem}`, "_blank");
  };

  return (
    <section
      id="contato"
      ref={domRef}
      className={`bg-[#111111] px-8 py-24 md:py-32 border-t border-gray-800 transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <span className="text-[#FDD71C] font-mono text-sm tracking-[0.2em] block mb-4">
            // 05 — ORÇAMENTO
          </span>
          <h2 className="text-4xl md:text-6xl text-white font-bold mb-6 leading-tight">
            Conte seu projeto. <br />
            <span className="text-[#FDD71C]">Receba um orçamento</span> sem
            compromisso.
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-md">
            Preencha os dados e envie pelo WhatsApp. Respondemos em poucas
            horas, no horário comercial.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-gray-800 p-8 md:p-10 rounded-sm shadow-2xl">
          <form onSubmit={handleEnviarWhatsapp} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">
                  Nome*
                </label>
                <input
                  required
                  type="text"
                  placeholder="Seu nome"
                  className="w-full bg-[#111111] border border-gray-800 p-4 text-white outline-none focus:border-[#FDD71C] transition-colors"
                  onChange={(e) =>
                    setFormData({ ...formData, nome: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-white text-sm font-medium mb-2 block">
                  Telefone / WhatsApp*
                </label>
                <input
                  required
                  type="text"
                  placeholder="(11) 99999-9999"
                  className="w-full bg-[#111111] border border-gray-800 p-4 text-white outline-none focus:border-[#FDD71C] transition-colors"
                  onChange={(e) =>
                    setFormData({ ...formData, telefone: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">
                Tipo de serviço*
              </label>
              <select
                required
                className="w-full bg-[#111111] border border-gray-800 p-4 text-gray-400 outline-none focus:border-[#FDD71C] transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, servico: e.target.value })
                }
              >
                <option value="">Selecione...</option>
                <option value="Residencial">Residencial</option>
                <option value="Comercial">Comercial</option>
                <option value="Industrial">Industrial</option>
                <option value="Automação">Automação</option>
              </select>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">
                Endereço / bairro (opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: Vila Mariana, São Paulo"
                className="w-full bg-[#111111] border border-gray-800 p-4 text-white outline-none focus:border-[#FDD71C] transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, endereco: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">
                Descreva o serviço*
              </label>
              <textarea
                required
                rows={4}
                placeholder="Ex: Preciso trocar o quadro de distribuição..."
                className="w-full bg-[#111111] border border-gray-800 p-4 text-white outline-none focus:border-[#FDD71C] transition-colors resize-none"
                onChange={(e) =>
                  setFormData({ ...formData, descricao: e.target.value })
                }
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FDD71C] text-black font-bold py-5 flex items-center justify-center gap-3 hover:bg-[#e5c31a] transition-all uppercase text-sm tracking-widest"
            >
              Enviar pelo WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}