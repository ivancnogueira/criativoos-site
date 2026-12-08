import React, { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSenseSlotProps {
  slot?: string;
  className?: string;
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({ slot, className = "" }) => {
  const pushedRef = useRef(false);
  const client = String(import.meta.env.VITE_ADSENSE_CLIENT || "").trim();
  const cleanSlot = String(slot || "").trim();

  useEffect(() => {
    if (!client || !cleanSlot) return;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    if (!pushedRef.current) {
      pushedRef.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense bloqueado por adblocker ou ainda carregando
      }
    }
  }, [client, cleanSlot]);

  if (!client || !cleanSlot) return null;

  return (
    <div className={`mx-auto max-w-5xl px-4 py-6 sm:px-6 ${className}`}>
      <div className="rounded-2xl border border-white/[0.07] bg-[#0d0f17]/80 p-3 text-center">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
          Publicidade
        </p>
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={cleanSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
};
