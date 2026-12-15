import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "bronze" | "secondary" | "whatsapp" | "ghost" | "ghostLight";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]";

const variants = {
  primary:
    "bg-[#0F4C5C] text-white hover:bg-[#0B3C49] shadow-[0_14px_30px_-14px_rgba(15,76,92,0.55)]",
  bronze:
    "bg-[#D97706] text-white hover:bg-[#B45309] shadow-[0_14px_30px_-14px_rgba(217,119,6,0.5)]",
  secondary:
    "bg-white text-[#132A2E] border border-[#E6DFD3] hover:bg-[#F2EDE4] hover:border-[#D4C9B8]",
  whatsapp:
    "bg-[#15803D] text-white hover:bg-[#166534] shadow-[0_14px_30px_-14px_rgba(22,163,74,0.45)]",
  ghost:
    "text-[#0F4C5C] border border-[#0F4C5C]/20 hover:bg-[#0F4C5C]/8",
  ghostLight:
    "text-[#FBF9F5] border border-white/25 hover:bg-white/10",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base",
};

export function WhatsAppButton({
  href,
  keyword = "Aliplayer",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} — Aliplayer`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4 sm:size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
