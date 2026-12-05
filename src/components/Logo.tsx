import logo from "@/assets/logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img src={logo.url} alt="Wonder Waffles logo" className={cn("h-auto w-full max-w-[220px] object-contain", className)} width={726} height={576} />
  );
}
