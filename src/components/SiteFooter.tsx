import { MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { InstallAppButton } from "@/components/InstallAppButton";
import { site } from "@/lib/menu";

export function SiteFooter() {
  return (
    <footer className="brand-gradient mt-16 text-primary-foreground">
      <div className="mx-auto max-w-3xl px-5 py-12 pb-28">
        <div className="flex flex-col items-center text-center">
          <Logo className="max-w-[180px]" />
          <p className="mt-4 font-display text-lg italic opacity-90">{site.tagline.join(" ")}</p>
        </div>
        <div className="mt-10">
          <InstallAppButton />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <a href={site.phoneHref} className="tap flex min-w-0 items-center gap-3 rounded-2xl bg-card/12 px-4 py-4 ring-1 ring-white/20 backdrop-blur-sm">
            <Phone className="size-5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 truncate text-base font-semibold tracking-wide">{site.phone}</span>
          </a>
          <div className="flex min-w-0 items-start gap-3 rounded-2xl bg-card/12 px-4 py-4 ring-1 ring-white/20 backdrop-blur-sm">
            <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <address className="min-w-0 text-sm leading-relaxed not-italic opacity-95">
              {site.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
        </div>
        <p className="mt-8 text-center text-xs tracking-wide opacity-75">{site.taxNote} · {site.vegNote}</p>
      </div>
    </footer>
  );
}
