import iconColor from "@/assets/gs-icon-color.png.asset.json";
import iconOnDark from "@/assets/gs-icon-on-dark.png.asset.json";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "light" sits on white or pale surfaces, "dark" on navy. */
  tone?: "light" | "dark";
  layout?: "horizontal" | "stacked";
  className?: string;
};

export function Logo({ tone = "light", layout = "horizontal", className }: LogoProps) {
  const dark = tone === "dark";
  return (
    <span
      className={cn(
        "inline-flex items-center",
        layout === "stacked" ? "flex-col gap-3" : "gap-3",
        className,
      )}
    >
      <img
        src={dark ? iconOnDark.url : iconColor.url}
        alt=""
        width={638}
        height={484}
        className={layout === "stacked" ? "h-14 w-auto" : "h-9 w-auto"}
      />
      <span
        className={cn(
          "font-display text-[1.35rem] leading-none font-extrabold tracking-tight",
          dark ? "text-navy-foreground" : "text-navy",
        )}
      >
        GoSync
        <span className={cn("ml-1.5 font-medium", dark ? "text-brand-light" : "text-brand-strong")}>
          Global
        </span>
      </span>
    </span>
  );
}
