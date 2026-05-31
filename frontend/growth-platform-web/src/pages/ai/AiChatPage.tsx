import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Settings2, User, Sparkles } from "lucide-react";

const SAMPLE = [
  { role: "ai", text: "你好！我是你的成长助手 🌱\n有什么想聊的吗？我可以帮你回顾日记、分析成长轨迹。" },
  { role: "user", text: "最近我有什么进步？" },
  { role: "ai", text: "让我看看你的近期记录…\n\n📊 过去 7 天你写了 **3 篇日记**，记录了 **2 个时间线事件**。\n\n亮点发现：\n- 你完成了 Spring Boot 项目的用户模块\n- 连续 3 天保持了学习记录\n\n继续保持！🎉" },
  { role: "user", text: "能给我一些建议吗？" },
  { role: "ai", text: "当然可以！根据你的成长数据，我给你几个建议：\n\n1️⃣ **保持日记习惯** — 你状态好的时候日记更频繁，低落时也不要停下来哦\n2️⃣ **挑战自己** — 最近没有记录「挑战」类型的事件，试试给自己设定一个小目标\n3️⃣ **回顾时间线** — 翻看你过去的成就，会发现你已经走了很远 ✨\n\n加油，你可以的！💪" },
  { role: "user", text: "谢谢你，我会继续努力的！" },
  { role: "ai", text: "不用谢！记住：**每一步都算数** 📈\n\n我随时在这里，有需要就来找我聊～ 😊" },
];

function TypewriterText({ text }: { text: string }) {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplay(text.slice(0, i));
      if (i >= text.length) { clearInterval(timer); setDone(true); }
    }, 25);
    return () => clearInterval(timer);
  }, [text, done]);

  return (
    <span className="whitespace-pre-wrap">
      {display.split(/(\*\*[^*]+\*\*)/g).map((seg, i) =>
        seg.startsWith("**") && seg.endsWith("**")
          ? <strong key={i} className="text-white font-semibold">{seg.slice(2, -2)}</strong>
          : seg
      )}
      {!done && <span className="animate-pulse">▍</span>}
    </span>
  );
}

export default function AiChatPage() {
  const [messages, setMessages] = useState([SAMPLE[0]]);
  const [step, setStep] = useState(0);
  const [showPanel, setShowPanel] = useState(false);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const nextStep = step + 1;
    if (nextStep >= SAMPLE.length) return;

    setMessages(prev => [...prev, { role: "user", text }]);
    setStep(nextStep);

    setTimeout(() => {
      setMessages(prev => [...prev, SAMPLE[nextStep]]);
    }, 600);
  };

  return (
    <div className="p-6 h-full flex gap-4">
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-medium text-sm">AI 成长助手</h1>
              <p className="text-zinc-500 text-xs">基于你的成长数据分析</p>
            </div>
          </div>
          <button onClick={() => setShowPanel(!showPanel)} className={`p-2 rounded-lg transition-colors ${showPanel ? "bg-zinc-700 text-white" : "text-zinc-400 hover:text-white"}`}>
            <Settings2 size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-auto space-y-4 pr-2 scrollbar-thin">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
              >
                {msg.role === "ai" && (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0 mt-1">
                    <Bot size={14} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[70%] ${msg.role === "user" ? "order-first" : ""}`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-white text-black rounded-tr-md"
                      : "bg-zinc-800/70 text-zinc-200 rounded-tl-md border border-zinc-800/50"
                  }`}>
                    {msg.role === "ai" && i === messages.length - 1 && msg === SAMPLE[step]
                      ? <TypewriterText text={msg.text} />
                      : <span className="whitespace-pre-wrap">
                          {msg.text.split(/(\*\*[^*]+\*\*)/g).map((seg, j) =>
                            seg.startsWith("**") && seg.endsWith("**")
                              ? <strong key={j} className="text-white font-semibold">{seg.slice(2, -2)}</strong>
                              : seg
                          )}
                        </span>
                    }
                  </div>
                </div>
                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-zinc-700 flex items-center justify-center shrink-0 mt-1">
                    <User size={14} className="text-zinc-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={endRef} />
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-800/50">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={step >= SAMPLE.length - 1 ? "演示对话已结束 👋" : "输入你的问题..."}
              disabled={step >= SAMPLE.length - 1}
              onKeyDown={e => {
                if (e.key === "Enter" && input.trim()) {
                  handleSend(input);
                  setInput("");
                }
              }}
              className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 outline-none focus:border-zinc-600 transition-colors disabled:opacity-50 text-sm"
            />
            <button
              disabled={step >= SAMPLE.length - 1 || !input.trim()}
              onClick={() => {
                handleSend(input);
                setInput("");
              }}
              className="px-4 py-3 bg-white text-black rounded-xl hover:bg-zinc-200 transition-all disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="overflow-hidden shrink-0"
          >
            <div className="w-[260px] p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/50">
              <h3 className="text-white text-sm font-medium mb-3">上下文配置</h3>
              <div className="space-y-3">
                {[
                  { label: "最近 7 天日记", on: true },
                  { label: "本月时间线事件", on: true },
                  { label: "个人信息摘要", on: false },
                ].map(item => (
                  <label key={item.label} className="flex items-center justify-between py-2">
                    <span className="text-zinc-400 text-sm">{item.label}</span>
                    <div className={`w-8 h-4 rounded-full transition-colors ${item.on ? "bg-violet-500" : "bg-zinc-700"}`}>
                      <div className={`w-3 h-3 rounded-full bg-white mt-0.5 transition-transform ${item.on ? "translate-x-4" : "translate-x-0.5"}`} />
                    </div>
                  </label>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/50">
                <p className="text-zinc-500 text-xs leading-relaxed">
                  AI 助手会根据你选择的上下文，结合你的成长数据给出个性化建议。
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
