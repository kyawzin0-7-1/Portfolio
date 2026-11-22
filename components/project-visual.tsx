import { site } from "@/lib/site";

export function PortfolioVisual() {
  return (
    <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden bg-[#e5e0d2] p-8 sm:min-h-[290px]">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-12 size-44 rounded-full bg-accent/65"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-16 size-56 rounded-full border border-ink/10"
      />
      <div className="relative w-full max-w-[410px] -rotate-[1.5deg] rounded-xl border border-ink/15 bg-paper p-2.5 shadow-[0_18px_45px_rgba(22,32,25,0.14)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.02]">
        <div className="flex items-center gap-1.5 border-b border-ink/10 px-2 pb-2.5">
          <span className="size-1.5 rounded-full bg-ink/20" />
          <span className="size-1.5 rounded-full bg-ink/20" />
          <span className="size-1.5 rounded-full bg-ink/20" />
          <span className="ml-auto font-mono text-[8px] tracking-wider text-moss">
            PORTFOLIO / 2026
          </span>
        </div>
        <div className="px-3 pb-3 pt-5 sm:px-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-medium tracking-[0.16em] text-moss uppercase">
              Full-stack developer
            </span>
            <span className="flex size-6 items-center justify-center rounded-full bg-ink text-[8px] font-semibold text-paper">
              {site.initials}
            </span>
          </div>
          <p className="mt-7 max-w-[310px] text-[clamp(1.4rem,3vw,2.15rem)] leading-[1.02] font-medium tracking-[-0.055em] text-ink">
            Simple products. Solid foundations.
          </p>
          <div className="mt-5 flex gap-1.5">
            <span className="rounded-full bg-ink px-3 py-1.5 text-[8px] font-medium text-paper">
              View my work
            </span>
            <span className="rounded-full border border-ink/15 px-3 py-1.5 text-[8px] font-medium text-ink">
              About me
            </span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            <span className="h-11 rounded-lg bg-[#dbe6d2]" />
            <span className="h-11 rounded-lg bg-[#d9dfe8]" />
            <span className="h-11 rounded-lg bg-accent" />
          </div>
        </div>
      </div>
      <span className="absolute bottom-5 left-5 rounded-full border border-ink/10 bg-paper/90 px-3 py-1.5 font-mono text-[9px] tracking-[0.1em] text-ink uppercase backdrop-blur-sm">
        Responsive by default
      </span>
    </div>
  );
}

