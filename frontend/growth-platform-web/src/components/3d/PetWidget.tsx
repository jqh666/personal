import { useEffect, useState, useCallback } from "react";

const QUOTES = [
  "今天也加油呀！💪", "你超棒的！✨", "继续努力，未来可期！🌟",
  "休息一下，喝杯水吧 ☕", "我相信你可以的！💖", "又是元气满满的一天！🌈",
  "慢慢来，比较快 🐢", "你已经做得很好了！🎉", "代码写累了吗？看看我呀 😊",
  "今天也要开心哦！🌸", "你是最厉害的开发者！🚀", "每一步都算数 📈",
];

export default function PetWidget() {
  const [bubble, setBubble] = useState({ text: "", visible: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancel = false;
    (async () => {
      try {
        const mod = await import("live2d-widget");
        if (!cancel) {
          (window as any).L2Dwidget = mod.L2Dwidget;
          setReady(true);
        }
      } catch {}
    })();
    return () => { cancel = true; };
  }, []);

  useEffect(() => {
    if (!ready || typeof (window as any).L2Dwidget?.init !== "function") return;
    document.querySelectorAll("canvas").forEach(el => el.remove());
    setTimeout(() => {
      try {
        (window as any).L2Dwidget.init({
          model: { jsonPath: "https://unpkg.com/live2d-widget-model-shizuku@1.0.5/assets/shizuku.model.json" },
          display: { position: "left", width: 160, height: 240, hOffset: 10, vOffset: -40 },
          mobile: { show: true, scale: 0.5 },
          react: { opacity: 0.8 },
          dev: { log: false },
        });
      } catch {}
    }, 300);
  }, [ready]);

  const showBubble = useCallback(() => {
    const text = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setBubble({ text, visible: true });
    setTimeout(() => setBubble(prev => ({ ...prev, visible: false })), 2500);
  }, []);

  return (
    <>
      <div className="fixed z-50 pointer-events-none" style={{ left: 30, bottom: 320 }}>
        <div
          className={`transition-all duration-200 ${
            bubble.visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <div className="bg-zinc-800/90 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-xl border border-zinc-700/50 whitespace-nowrap shadow-lg">
            {bubble.text}
            <div className="absolute -bottom-1 left-6 w-2 h-2 bg-zinc-800/90 rotate-45 border-r border-b border-zinc-700/50" />
          </div>
        </div>
      </div>

      <div
        className="fixed z-50 cursor-pointer"
        style={{ left: 10, bottom: 10, width: 160, height: 240 }}
        onDoubleClick={showBubble}
      />
    </>
  );
}
