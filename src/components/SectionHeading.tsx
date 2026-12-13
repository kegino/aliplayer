import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  inverted = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
  inverted?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]",
            inverted ? "text-[#FBBF24]" : "text-[#B45309]",
          )}
        >
          <span
            className={cn("h-px w-6", inverted ? "bg-[#FBBF24]" : "bg-[#D97706]")}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] leading-[1.12]",
          inverted ? "text-[#FBF9F5]" : "text-[#132A2E]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            inverted ? "text-[#D5E6EA]" : "text-[#4B6369]",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
