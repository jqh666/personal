import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { motion } from "framer-motion";
import { Plus, ChevronLeft, ChevronRight, Trash2, Edit3 } from "lucide-react";

const MOODS = [
  { key: "", emoji: "😊", label: "全部" },
  { key: "happy", emoji: "😄", label: "开心" },
  { key: "calm", emoji: "😌", label: "平静" },
  { key: "sad", emoji: "😢", label: "难过" },
  { key: "excited", emoji: "🤩", label: "兴奋" },
  { key: "anxious", emoji: "😰", label: "焦虑" },
];

export default function DiaryListPage() {
  const navigate = useNavigate();
  const [diaries, setDiaries] = useState<any[]>([]);
  const [mood, setMood] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [detail, setDetail] = useState<any>(null);

  const fetchDiaries = () => {
    const params: any = { page: 1, size: 50 };
    if (mood) params.mood = mood;
    if (selectedDate) { params.startDate = selectedDate; params.endDate = selectedDate; }
    api.get("/diaries", { params }).then(r => setDiaries(r.data.data?.records || [])).catch(() => {});
  };

  useEffect(() => { fetchDiaries(); }, [mood, selectedDate]);

  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();
  const diaryDates = diaries.map(d => d.diaryDate);

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除这篇日记？")) return;
    await api.delete(`/diaries/${id}`);
    fetchDiaries();
    setDetail(null);
  };

  return (
    <div className="p-6 flex gap-6 h-full">
      <div className="w-80 shrink-0">
        <div className="rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-4">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => { if (month === 1) { setYear(y => y - 1); setMonth(12); } else setMonth(m => m - 1); }} className="text-zinc-400 hover:text-white">
              <ChevronLeft size={16} />
            </button>
            <span className="text-white text-sm font-medium">{year}年{month}月</span>
            <button onClick={() => { if (month === 12) { setYear(y => y + 1); setMonth(1); } else setMonth(m => m + 1); }} className="text-zinc-400 hover:text-white">
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-7 text-center text-xs text-zinc-500 mb-2">
            {["日", "一", "二", "三", "四", "五", "六"].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 text-center">
            {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const date = `${year}-${String(month).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
              const hasDiary = diaryDates.includes(date);
              const isSelected = selectedDate === date;
              return (
                <button
                  key={i}
                  onClick={() => setSelectedDate(isSelected ? null : date)}
                  className={`py-1.5 text-sm rounded-full mx-auto w-8 h-8 flex items-center justify-center transition-all ${
                    isSelected ? "bg-white text-black font-medium" : hasDiary ? "text-white bg-zinc-800" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-1.5 mt-3 flex-wrap">
          {MOODS.map(m => (
            <button
              key={m.key}
              onClick={() => setMood(m.key)}
              className={`px-3 py-1 text-xs rounded-full transition-all ${
                mood === m.key ? "bg-white text-black" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-white">日记</h1>
          <button onClick={() => navigate("/diaries/new")} className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all">
            <Plus size={16} /> 写日记
          </button>
        </div>

        <div className="space-y-2">
          {diaries.length === 0 && (
            <div className="text-center py-16 text-zinc-500">
              <p className="text-4xl mb-3">📝</p>
              <p>还没有日记，开始记录吧</p>
            </div>
          )}
          {diaries.map((diary, i) => (
            <motion.div
              key={diary.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setDetail(diary)}
              className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/30 hover:border-zinc-700/50 cursor-pointer transition-all"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-zinc-500 text-xs">{diary.diaryDate}</span>
                {diary.mood && <span className="text-sm">{MOODS.find(m => m.key === diary.mood)?.emoji || "😊"}</span>}
              </div>
              <p className="text-white text-sm font-medium truncate">{diary.title || "无标题"}</p>
              <p className="text-zinc-500 text-xs mt-1 line-clamp-2">{diary.content?.replace(/[#*`\[\]]/g, "").slice(0, 100)}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setDetail(null)}>
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 w-full max-w-lg p-6 mx-4 max-h-[70vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-500 text-sm">{detail.diaryDate} {detail.mood && MOODS.find(m => m.key === detail.mood)?.emoji}</span>
              <div className="flex gap-2">
                <button onClick={() => { navigate(`/diaries/${detail.id}`); setDetail(null); }} className="p-2 text-zinc-400 hover:text-white transition-colors"><Edit3 size={14} /></button>
                <button onClick={() => handleDelete(detail.id)} className="p-2 text-zinc-400 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
            <h2 className="text-white text-lg font-bold mb-3">{detail.title || "无标题"}</h2>
            <div className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">{detail.content}</div>
          </div>
        </div>
      )}
    </div>
  );
}
