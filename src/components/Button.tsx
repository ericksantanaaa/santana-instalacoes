interface ButtonProps {
  texto: string;
  variante?: "primario" | "secundario" | "terciario";
}

export function Button({ texto, variante = "primario" }: ButtonProps) {
  const classesBase =
    "font-semibold py-3 px-8 rounded-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer";

  const classesVariante = {
    primario:
      "bg-[#FDD71C] hover:bg-yellow-400 text-black shadow-[0_0_15px_rgba(234,179,8,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.4)]",
    secundario:
      "bg-[#FDD71C] hover:bg-yellow-400 text-black shadow-[0_0_15px_rgba(234,179,8,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.4)]",
    terciario:
      "bg-transparent border border-gray-800 text-[#FDD71C] hover:bg-[#222] transition-colors",
  };

  return (
    <button className={`${classesBase} ${classesVariante[variante]}`}>
      {variante === "primario" && <span>⚡</span>}
      {texto}
    </button>
  );
}
