import type { ReactNode } from "react";

interface ButtonProps {
  texto: string;
  variante?: "primario" | "secundario" | "terciario";
  icone?: ReactNode;
}

export function Button({ texto, variante = "primario", icone }: ButtonProps) {
  const classesBase =
    "font-semibold py-3 px-8 rounded-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer";

  const classesVariante = {
    primario:
      "bg-[#FDD71C] text-black shadow-[0_0_20px_#FDD71C66] hover:shadow-[0_0_35px_#FDD71C99] transition-shadow",
    secundario:
      "bg-[#FDD71C] text-black shadow-[0_0_20px_#FDD71C66] hover:shadow-[0_0_35px_#FDD71C99] transition-shadow",
    terciario:
      "bg-transparent border border-gray-800 text-[#FDD71C] hover:bg-[#222] transition-colors",
  };

  return (
    <button className={`${classesBase} ${classesVariante[variante]}`}>
      {/* Se existir um ícone, ele aparece aqui */}
      {icone && <span className="w-5 h-5">{icone}</span>}
      {texto}
    </button>
  );
}
