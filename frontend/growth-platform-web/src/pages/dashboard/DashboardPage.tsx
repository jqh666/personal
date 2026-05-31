import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import api from "../../lib/api";
import { motion } from "framer-motion";
import { BookOpen, FileText, Clock, Bot, Plus, Sparkles } from "lucide-react";

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === 0) { setDisplay(0); return; }
    const duration = 800;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    diaryCount: 0, blogCount: 0, publicBlogCount: 0, timelineCount: 0, aiCount: 0,
  });
  const [greeting, setGreeting] = useState("");
  const [sign, setSign] = useState<any>(null);

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 6) setGreeting("夜深了");
    else if (h < 9) setGreeting("早上好");
    else if (h < 12) setGreeting("上午好");
    else if (h < 14) setGreeting("中午好");
    else if (h < 18) setGreeting("下午好");
    else setGreeting("晚上好");
  }, []);

  useEffect(() => {
    api.get("/dashboard/stats").then((r) => setStats(r.data.data)).catch(() => {});
    api.get("/bazi/daily-sign").then((r) => setSign(r.data.data)).catch(() => {});
  }, []);

  const cards = [
    { label: "日记总数", value: stats.diaryCount, icon: BookOpen, color: "from-blue-600/20 to-blue-900/10", border: "border-blue-500/20", iconColor: "text-blue-400", href: "/diaries" },
    { label: "公开博客", value: stats.publicBlogCount, icon: FileText, color: "from-emerald-600/20 to-emerald-900/10", border: "border-emerald-500/20", iconColor: "text-emerald-400", href: "/blogs" },
    { label: "时间线事件", value: stats.timelineCount, icon: Clock, color: "from-violet-600/20 to-violet-900/10", border: "border-violet-500/20", iconColor: "text-violet-400", href: "/timeline" },
    { label: "AI 对话", value: stats.aiCount, icon: Bot, color: "from-amber-600/20 to-amber-900/10", border: "border-amber-500/20", iconColor: "text-amber-400", href: "/ai" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-800/50 p-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-white/5 to-transparent rounded-full blur-3xl" />
        <div className="relative">
          <h1 className="text-2xl font-bold text-white">
            {greeting}，{user?.nickname || user?.username}
          </h1>
          <p className="text-zinc-500 mt-1">这是你的个人成长仪表盘</p>
          {sign && (
            <div className="mt-4 inline-flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10">
              <span className="text-2xl">{sign.emoji}</span>
              <div>
                <p className="text-white text-sm font-medium">{sign.title}</p>
                <p className="text-zinc-400 text-xs">{sign.content}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <motion.button
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3 }}
            onClick={() => navigate(card.href)}
            className={`relative overflow-hidden rounded-xl border ${card.border} bg-gradient-to-br ${card.color} p-5 text-left group hover:scale-[1.02] transition-all duration-200`}
          >
            <card.icon className={`${card.iconColor} mb-3`} size={24} />
            <p className="text-zinc-400 text-sm">{card.label}</p>
            <p className="text-3xl font-bold text-white mt-1">
              <AnimatedNumber value={card.value} />
            </p>
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Sparkles size={14} className="text-zinc-500" />
            </div>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-5">
          <h2 className="text-white font-medium mb-3">快速操作</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "写日记", icon: BookOpen, color: "text-blue-400", href: "/diaries/new" },
              { label: "写博客", icon: FileText, color: "text-emerald-400", href: "/blogs/new" },
              { label: "记录事件", icon: Clock, color: "text-violet-400", href: "/timeline" },
              { label: "AI 对话", icon: Bot, color: "text-amber-400", href: "/ai" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.href)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 transition-colors text-left"
              >
                <Plus size={16} className={item.color} />
                <span className="text-zinc-300 text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-5">
          <h2 className="text-white font-medium mb-3">成长概览</h2>
          <div className="space-y-3">
            {[
              { label: "全部博客", value: stats.blogCount, total: "" },
              { label: "公开率", value: stats.blogCount > 0 ? Math.round(stats.publicBlogCount / stats.blogCount * 100) : 0, total: "%" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2">
                <span className="text-zinc-400 text-sm">{item.label}</span>
                <span className="text-white font-medium">{item.value}{item.total}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
