import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../lib/api";
import MDEditor from "@uiw/react-md-editor";
import { ArrowLeft, Save } from "lucide-react";
import { motion } from "framer-motion";

const MOODS = [
  { key: "happy", emoji: "😄", label: "开心" },
  { key: "calm", emoji: "😌", label: "平静" },
  { key: "sad", emoji: "😢", label: "难过" },
  { key: "excited", emoji: "🤩", label: "兴奋" },
  { key: "anxious", emoji: "😰", label: "焦虑" },
];

export default function DiaryEditorPage() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [diaryDate, setDiaryDate] = useState(new Date().toISOString().slice(0, 10));
  const [mood, setMood] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      api.get(`/diaries/${id}`).then(r => {
        const d = r.data.data;
        setTitle(d.title || "");
        setContent(d.content || "");
        setDiaryDate(d.diaryDate);
        setMood(d.mood || "");
      }).catch(() => navigate("/diaries"));
    }
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    const body = { title, content, diaryDate, mood };
    try {
      if (isNew) await api.post("/diaries", body);
      else await api.put(`/diaries/${id}`, body);
      navigate("/diaries");
    } catch {}
    setSaving(false);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/diaries")} className="text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="日记标题"
            className="bg-transparent text-white text-lg font-bold outline-none placeholder-zinc-600 w-80"
          />
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={diaryDate}
            onChange={e => setDiaryDate(e.target.value)}
            className="bg-zinc-800 text-zinc-300 text-sm px-3 py-1.5 rounded-lg border border-zinc-700 outline-none"
          />
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all disabled:opacity-50"
          >
            <Save size={16} /> {saving ? "保存中..." : "保存"}
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {MOODS.map(m => (
          <button
            key={m.key}
            onClick={() => setMood(mood === m.key ? "" : m.key)}
            className={`px-3 py-1 text-xs rounded-full transition-all ${
              mood === m.key ? "bg-white text-black" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
            }`}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 rounded-xl overflow-hidden border border-zinc-800/50"
        data-color-mode="dark"
      >
        <MDEditor
          value={content}
          onChange={(v) => setContent(v || "")}
          height="100%"
          preview="live"
        />
      </motion.div>
    </div>
  );
}
