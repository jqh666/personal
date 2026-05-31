import { useEffect, useState } from "react";

declare global {
  interface Window { L2Dwidget: any; }
}

export default function Live2DPet() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mod = await import("live2d-widget");
        if (!cancelled) {
          window.L2Dwidget = (mod as any).L2Dwidget;
          setReady(true);
        }
      } catch {}
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!ready || !window.L2Dwidget?.init) return;
    document.querySelectorAll("canvas").forEach(el => el.remove());
    document.querySelectorAll("[id*='live2d']").forEach(el => el.remove());
    setTimeout(() => {
      try {
        window.L2Dwidget.init({
          model: { jsonPath: "https://unpkg.com/live2d-widget-model-shizuku@1.0.5/assets/shizuku.model.json" },
          display: { position: "left", width: 280, height: 380, hOffset: 0, vOffset: -30 },
          mobile: { show: true, scale: 0.7 },
          react: { opacity: 0.85 },
          dev: { log: false },
        });
      } catch {}
    }, 500);
  }, [ready]);

  return null;
}
