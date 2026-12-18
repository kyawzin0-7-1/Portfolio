"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { navigation } from "@/lib/content";
import { site } from "@/lib/site";

export function MobileNav() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        detailsRef.current &&
        !detailsRef.current.contains(event.target as Node)
      ) {
        detailsRef.current.removeAttribute("open");
      }
    }

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  function closeMenu() {
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <details ref={detailsRef} className="group relative md:hidden">
      <summary
        aria-label="Toggle navigation menu"
        className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-paper/15 transition-colors hover:bg-paper/6 [&::-webkit-details-marker]:hidden"
      >
        <span className="flex w-4 flex-col gap-1" aria-hidden="true">
          <span className="h-px w-full bg-paper/75" />
          <span className="h-px w-full bg-paper/75" />
          <span className="h-px w-2.5 self-end bg-paper/75" />
        </span>
      </summary>

      <div className="absolute top-full right-0 mt-3 w-52 rounded-2xl border border-ink/10 bg-paper p-2 text-ink shadow-[0_20px_50px_rgba(0,0,0,0.24)]">
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-xl px-3.5 py-3 text-sm transition-colors hover:bg-paper-deep"
            >
              {item.label}
            </a>
          ))}

          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            className="mt-1 flex items-center justify-between rounded-xl bg-ink px-3.5 py-3 text-sm text-paper"
          >
            GitHub
            <ArrowUpRightIcon className="size-4" />
          </a>
        </nav>
      </div>
    </details>
  );
}
