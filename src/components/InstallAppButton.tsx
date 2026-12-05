import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallAppButton() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as InstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  const onClick = async () => {
    if (promptEvent) {
      await promptEvent.prompt();
      setPromptEvent(null);
      return;
    }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    toast(
      ios
        ? "Tap the Share button in Safari, then choose “Add to Home Screen”."
        : "Open your browser menu (⋮) and choose “Install app” or “Add to Home screen”.",
      { duration: 6000 },
    );
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="tap flex w-full min-w-0 items-center justify-center gap-3 rounded-2xl bg-card px-4 py-4 text-base font-semibold text-secondary-foreground shadow-card"
    >
      <Download className="size-5 shrink-0" aria-hidden="true" />
      Download the App
    </button>
  );
}
