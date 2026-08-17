import Link from "next/link";

export function MockDataBanner() {
  return (
    <div className="mb-5 flex flex-col gap-2 rounded-2xl border border-[#efbd62]/45 bg-[#fff8e9] px-4 py-3 text-sm text-[#6b542c] sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-[#e8a836] shadow-[0_0_0_4px_rgba(232,168,54,.14)]" />
        <strong>Entorno demostrativo.</strong> Todos los datos de esta vista son ficticios.
      </p>
      <Link href="/mock-data" className="font-bold underline decoration-[#d79a2f]/40 underline-offset-4 hover:decoration-current">
        Ver alcance de los mocks
      </Link>
    </div>
  );
}
