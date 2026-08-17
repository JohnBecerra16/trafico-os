import type { ReactNode } from "react";

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#4d7c6d]">{eyebrow}</p>
        <h1 className="mt-2 text-balance text-3xl font-black tracking-[-0.045em] text-[#15231f] sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#66746f] sm:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}
