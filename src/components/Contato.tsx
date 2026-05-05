import { useState, useEffect, useRef } from "react";

export function Contato() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.1 });
    
    if (domRef.current) observer.observe(domRef.current);
    return () => { if (domRef.current) observer.unobserve(domRef.current); };
  }, []);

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
          <h2 className="text-4xl md:text-6xl text-white font-bold mb-6 leading-tight">
            Conte seu projeto. <br />
            <span className="text-[#FDD71C]">Receba um orçamento</span> sem compromisso.
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-md">
            Preencha os dados e envie pelo WhatsApp. Respondemos em poucas horas, no horário comercial.
          </p>

          <div className="bg-[#1A1A1A] border border-gray-800 p-6 rounded-sm flex items-center gap-5 max-w-sm">
            <div className="text-[#FDD71C]">
              {/* ÍCONE SVG MANUAL (Substituindo o MessageCircle) */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
            </div>
            <div>
              <span className="text-gray-500 text-[10px] uppercase tracking-widest block mb-1">WhatsApp Direto</span>
              <span className="text-white text-xl font-bold">(11) 99999-9999</span>
            </div>
          </div>
        </div>

        <div className="bg-[#1A1A1A] border border-gray-800 p-8 md:p-10 rounded-sm shadow-2xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Nome*</label>
                <input type="text" placeholder="Seu nome" className="w-full bg-[#111111] border border-gray-800 p-4 text-white placeholder-gray-600 focus:border-[#FDD71C] outline-none transition-colors" />
              </div>
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Telefone / WhatsApp*</label>
                <input type="text" placeholder="(11) 99999-9999" className="w-full bg-[#111111] border border-gray-800 p-4 text-white placeholder-gray-600 focus:border-[#FDD71C] outline-none transition-colors" />
              </div>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">Tipo de serviço*</label>
              <select className="w-full bg-[#111111] border border-gray-800 p-4 text-gray-400 focus:border-[#FDD71C] outline-none transition-colors appearance-none cursor-pointer">
                <option>Selecione...</option>
                <option>Residencial</option>
                <option>Comercial</option>
                <option>Industrial</option>
                <option>Automação</option>
              </select>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">Endereço / bairro (opcional)</label>
              <input type="text" placeholder="Ex: Vila Mariana, São Paulo" className="w-full bg-[#111111] border border-gray-800 p-4 text-white placeholder-gray-600 focus:border-[#FDD71C] outline-none transition-colors" />
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">Descreva o serviço*</label>
              <textarea rows={4} placeholder="Ex: Preciso trocar o quadro de distribuição e instalar 4 tomadas novas..." className="w-full bg-[#111111] border border-gray-800 p-4 text-white placeholder-gray-600 focus:border-[#FDD71C] outline-none transition-colors resize-none"></textarea>
            </div>

            <button type="submit" className="w-full bg-[#FDD71C] text-black font-bold py-5 flex items-center justify-center gap-3 hover:bg-[#e5c31a] transition-all uppercase text-sm tracking-widest">
              {/* ÍCONE SVG MANUAL (Substituindo o Send) */}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
              Enviar pelo WhatsApp
            </button>
            <p className="text-center text-gray-500 text-[11px]">Seus dados são usados apenas para responder ao orçamento.</p>
          </form>
        </div>
      </div>
    </section>
  );
}