import type { ReactNode } from "react";

export function SectionCard({
  eyebrow,
  title,
  description,
  action,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`surface p-5 sm:p-6 ${className}`}>
      {(eyebrow || title || description || action) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {eyebrow && <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#5c8a7b]">{eyebrow}</p>}
            {title && <h2 className="mt-1 text-lg font-black tracking-[-0.025em] text-[#1a2c27]">{title}</h2>}
            {description && <p className="mt-1 max-w-2xl text-sm leading-5 text-[#71807a]">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
