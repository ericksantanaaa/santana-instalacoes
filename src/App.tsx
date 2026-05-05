import { Button } from "./components/Button";
import { Header } from "./components/Header";
import { Features, IconeRaioPreto } from "./components/Features";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portifolio";
import { Certificacoes } from "./components/Certificacoes";
import { Contato } from "./components/Contato";
import { Localizacao } from "./components/Localizacao";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-[#111111] font-sans overflow-hidden">
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[500px] bg-[#FDD71C] rounded-full blur-[150px] opacity-15 pointer-events-none"></div>

      <Header />

      <main className="pt-32 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 border border-gray-800 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FDD71C] shadow-[0_0_8px_#FDD71C]"></span>
              <span className="text-[#FDD71C] text-xs font-bold tracking-wider">
                Atendimento 24h · EMERGÊNCIAS
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl text-white font-bold tracking-tight mb-2">
              Energia segura.
            </h1>

            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              <span className="text-[#FDD71C]">Trabalho </span>
              <span className="text-white">impecável.</span>
            </h2>

            <p className="text-gray-400 text-lg max-w-md mb-10 leading-relaxed">
              Mais de 20 anos transformando projetos elétricos em soluções
              confiáveis para residências, comércios e indústrias.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contato">
                <Button
                  texto="Solicitar Orçamento"
                  variante="primario"
                  icone={<IconeRaioPreto />}
                />
              </a>

              <a href="#portifolio">
                <Button texto="Ver Projetos" variante="terciario" />
              </a>
            </div>

            <Features />
          </div>

          <div className="relative w-full h-[400px] md:h-[500px] mt-10 lg:mt-0">
            <img
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1000&auto=format&fit=crop"
              alt="Eletricista trabalhando"
              className="object-cover w-full h-full opacity-90 rounded-2xl"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl"></div>

            <div className="absolute bottom-6 left-6 md:-left-8 bg-[#1A1A1A] border border-gray-800 p-6 flex items-center gap-5 shadow-2xl rounded-xl w-max">
              <span className="text-[#FDD71C] text-4xl font-bold">+20</span>

              <div className="flex flex-col">
                <span className="text-white font-bold text-sm whitespace-nowrap">
                  Anos de Experiência
                </span>
                <span className="text-gray-400 text-xs whitespace-nowrap">
                  Centenas de obras entregues
                </span>
              </div>
            </div>
          </div>
        </div>

        <Services />
        <Portfolio />
        <Certificacoes />
        <Contato />
        <Localizacao />
      </main>
      <Footer />
    </div>
  );
}

export default App;
