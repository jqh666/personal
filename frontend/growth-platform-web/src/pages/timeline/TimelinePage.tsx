import { useEffect, useState } from "react";
import api from "../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Star, Filter } from "lucide-react";

const TYPE_OPTIONS = [
  { key: "", label: "全部", color: "" },
  { key: "achievement", label: "🏆 成就", color: "text-amber-400" },
  { key: "learning", label: "📚 学习", color: "text-blue-400" },
  { key: "work", label: "💼 工作", color: "text-emerald-400" },
  { key: "life", label: "🏠 生活", color: "text-pink-400" },
  { key: "challenge", label: "⚡ 挑战", color: "text-red-400" },
];

export default function TimelinePage() {
  const [events, setEvents] = useState<any[]>([]);
  const [filterType, setFilterType] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", eventDate: new Date().toISOString().slice(0, 10), description: "", eventType: "achievement", importance: 3 });

  const fetch = () => {
    const params: any = {};
    if (filterType) params.eventType = filterType;
    api.get("/timeline", { params }).then(r => setEvents(r.data.data || [])).catch(() => {});
  };

  useEffect(() => { fetch(); }, [filterType]);

  const handleSubmit = async () => {
    try {
      if (form.title) await api.post("/timeline/events", form);
      setShowForm(false);
      setForm({ title: "", eventDate: new Date().toISOString().slice(0, 10), description: "", eventType: "achievement", importance: 3 });
      fetch();
    } catch {}
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除？")) return;
    await api.delete(`/timeline/events/${id}`);
    fetch();
  };

  const grouped: Record<string, any[]> = {};
  events.forEach(e => {
    const year = e.eventDate?.slice(0, 4) || "未知";
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push(e);
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-bold text-white">成长时间线</h1>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all">
          <Plus size={16} /> 记录事件
        </button>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {TYPE_OPTIONS.map(t => (
          <button key={t.key} onClick={() => setFilterType(t.key)} className={`px-3 py-1 text-xs rounded-full transition-all ${filterType === t.key ? "bg-white text-black" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-zinc-800" />
        {Object.entries(grouped).reverse().map(([year, items]) => (
          <div key={year} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-white relative z-10" />
              <span className="text-white font-bold text-lg">{year}</span>
            </div>
            <div className="space-y-3 ml-6">
              {(items as any[]).reverse().map((ev, i) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="relative p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/30 hover:border-zinc-700/50 transition-all group"
                >
                  <div className="absolute -left-[22px] top-5 w-2 h-2 rounded-full bg-zinc-700 border-2 border-zinc-900" />
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-zinc-500">{ev.eventDate}</span>
                        <span className={`text-xs ${TYPE_OPTIONS.find(t => t.key === ev.eventType)?.color || "text-zinc-400"}`}>
                          {TYPE_OPTIONS.find(t => t.key === ev.eventType)?.label || ev.eventType}
                        </span>
                        <span className="flex text-xs">{Array.from({ length: ev.importance || 0 }).map((_, i) => <Star key={i} size={10} className="text-amber-400 fill-amber-400" />)}</span>
                      </div>
                      <h3 className="text-white font-medium">{ev.title}</h3>
                      {ev.description && <p className="text-zinc-400 text-sm mt-1">{ev.description}</p>}
                    </div>
                    <button onClick={() => handleDelete(ev.id)} className="p-1 text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                      ✕
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
        {events.length === 0 && (
          <div className="text-center py-16 text-zinc-500 ml-6">
            <p className="text-4xl mb-3">⏱</p>
            <p>还没有时间线事件</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setShowForm(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-900 rounded-2xl border border-zinc-800 w-full max-w-md p-6 mx-4" onClick={e => e.stopPropagation()}>
              <h2 className="text-white font-bold mb-4">记录新事件</h2>
              <div className="space-y-3">
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="事件标题" className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 outline-none" />
                <input type="date" value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white outline-none" />
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="详细描述" rows={3} className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 outline-none resize-none" />
                <div>
                  <label className="text-zinc-400 text-xs block mb-1">类型</label>
                  <div className="flex gap-2 flex-wrap">
                    {TYPE_OPTIONS.filter(t => t.key).map(t => (
                      <button key={t.key} onClick={() => setForm({ ...form, eventType: t.key })} className={`px-3 py-1 text-xs rounded-full transition-all ${form.eventType === t.key ? "bg-white text-black" : "bg-zinc-800 text-zinc-400"}`}>{t.label}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-zinc-400 text-xs block mb-1">重要性</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(n => (
                      <button key={n} onClick={() => setForm({ ...form, importance: n })} className={`p-2 rounded-lg transition-all ${form.importance >= n ? "text-amber-400" : "text-zinc-600"}`}>
                        <Star size={18} className={form.importance >= n ? "fill-amber-400" : ""} />
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={handleSubmit} disabled={!form.title} className="w-full py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-all disabled:opacity-50 mt-2">保存</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
