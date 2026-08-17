export default function Loading() {
  return (
    <div className="animate-pulse space-y-5" aria-label="Cargando vista demostrativa">
      <div className="h-10 w-2/3 rounded-xl bg-[#dfe7e3]" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-36 rounded-3xl bg-[#e5ebe8]" />)}</div>
      <div className="h-80 rounded-3xl bg-[#e5ebe8]" />
    </div>
  );
}
